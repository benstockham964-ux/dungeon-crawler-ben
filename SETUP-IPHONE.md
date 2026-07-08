# 📱 Dungeon Crawler Ben on your iPhone (+ Apple Watch sync)

The app lives at: **https://benstockham964-ux.github.io/dungeon-crawler-ben/**

## Install it as an app (2 minutes)

1. Open that link in **Safari** on your iPhone.
2. Tap the **Share** button (square with arrow).
3. Tap **Add to Home Screen** → **Add**.

You now have a "DC Ben" app with the acid-yellow icon. It opens full-screen,
works offline, and saves your progress on the phone.

> ⚠️ Saves are **per device** — your iPhone and your Mac each keep their own
> character. Pick one as your main tracker (the phone is the obvious choice,
> it's the one in the kitchen and the gym).

## Apple Watch sync (via a Shortcut)

Apple only lets *native* apps read Health data directly, but a Shortcut can
read it and hand it to the app through the URL. Anything your Watch records
(active energy, exercise minutes, sleep) lands in the app and earns XP.

> 💤 Sleep only syncs if your Watch tracks it — turn on **Sleep tracking** in
> the Watch app (Sleep → Track Sleep with Apple Watch) and wear it to bed.

### Build the Shortcut (once, ~4 minutes)

1. Open the **Shortcuts** app → **+** to create a new shortcut. Name it **"Report to the System"**.
2. Add action: **Find Health Samples** →
   - Type: **Active Energy**, Start Date: **is today**
   - Add a **Calculate Statistics** action → **Sum** (gives total kcal burned today).
3. Add a second **Find Health Samples** →
   - Type: **Exercise Minutes**, Start Date: **is today**
   - Add another **Calculate Statistics** → **Sum**.
4. Add a third **Find Health Samples** →
   - Type: **Sleep**, add filter: **Value is Asleep**, Start Date: **is in the last 18 hours**
   - Add another **Calculate Statistics** → **Sum** (total time asleep last night).
   - Hours or minutes both work — the app spots a minutes-sized number and
     converts it automatically.
5. Add a fourth **Find Health Samples** →
   - Type: **Steps**, Start Date: **is today**
   - Add another **Calculate Statistics** → **Sum**.
6. Add action: **URL** and set it to (insert the four variables in place of the placeholders):
   ```
   https://benstockham964-ux.github.io/dungeon-crawler-ben/?burn=[ActiveEnergySum]&mins=[ExerciseMinutesSum]&sleep=[SleepSum]&steps=[StepsSum]
   ```
7. Add action: **Open URLs**.

Run it and the app opens with a System announcement absorbing your Watch data.
Re-running it later the same day *replaces* that day's numbers (no double-counting),
so run it whenever — after a workout, before bed.

### Make it automatic (optional)

Shortcuts app → **Automation** tab → **+** →
**Time of Day** → 9:00 PM, Daily → **Run Immediately** → pick "Report to the System".

Every evening your Watch files its report without you touching anything.
First sync unlocks an achievement. That's all you get told in advance.

## Updating the app

The app is served from the `dungeon-crawler-ben` GitHub repo. Ask Claude to
"refresh the supermarket prices" (or change anything else) and push — both the
iPhone and Mac apps pick up the new version on next launch.
