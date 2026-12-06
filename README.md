# Life Hub

A personal life organiser that installs on your phone's home screen: daily check-in with an energy dial, cycle-aware day plans, week view, habits, money and a move-out fund, plus an 8:30 morning reminder.

## Install on iPhone
1. Open the site in Safari.
2. Tap Share, then **Add to Home Screen**.
3. Open Life Hub from your home screen, go to **Settings → Morning reminder** and tap **Turn on 8:30 reminders**.

Your data is stored on your device only. Use **Settings → Backup** to copy it now and then.

## How the reminder works
`.github/workflows/morning-reminder.yml` runs every morning and sends a web push notification using the secrets `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` and `PUSH_SUBSCRIPTION`. GitHub's scheduled runs can be a few minutes late.
