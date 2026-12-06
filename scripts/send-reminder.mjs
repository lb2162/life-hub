// Sends the daily Life Hub reminder as a web push notification.
// Needs secrets: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION (JSON from the app's Settings).
import webpush from 'web-push';

const force = process.env.FORCE === 'true';
const now = new Date();
const londonHour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Europe/London' }).format(now));
if (!force && londonHour !== 8) {
  console.log(`London hour is ${londonHour}, not 8. Skipping (the other scheduled run covers daylight saving).`);
  process.exit(0);
}

const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'Europe/London' }).format(now);
const workday = !['Saturday', 'Sunday'].includes(weekday);
const affirmations = [
  'You are allowed to go at your own pace.',
  'Small steps still move you forward.',
  'Rest is part of the plan, not a break from it.',
  'You are building a life that feels like yours.',
  'Be as kind to yourself as you would be to a friend.',
  'Every pound saved is a step closer to your own front door.',
  'You don\'t have to do it all today. Just the next thing.',
];
const dayIndex = Math.floor(now.getTime() / 86400000);
const body = `Happy ${weekday}! ${workday ? 'Check in before work: how\'s your energy?' : 'Weekend check-in: how are you feeling today?'} ${affirmations[dayIndex % affirmations.length]}`;

webpush.setVapidDetails('https://lb2162.github.io/life-hub/', process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
const sub = JSON.parse(process.env.PUSH_SUBSCRIPTION);
await webpush.sendNotification(sub, JSON.stringify({ title: 'Good morning 🌿', body, url: './' }));
console.log('Reminder sent.');
