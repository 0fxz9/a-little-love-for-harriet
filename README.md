# A Little Love for Harriet

A nine-day keepsake calendar for December 24, 2026 through January 1, 2027. Each day has a letter, a drawing, and a photo. The site uses relative asset paths and needs no build step, so it is ready to serve from a GitHub Pages project site.

## Quick start

1. **Add the day's three images.** Put them in that day's folder with these exact filenames: `assets/day-01/letter.jpg`, `assets/day-01/drawing.jpg`, and `assets/day-01/photo.jpg`. Repeat for `day-02` through `day-09`. Optionally add `assets/music.mp3`.
2. **Activate a day.** In `script.js`, find the day in `DAYS_CONFIG` and change `unlocked: false` to `unlocked: true`. You may also add a short `note` for any item. Commit and push your changes to the repository.
3. **Publish with GitHub Pages.** In repository **Settings → Pages**, choose the `main` branch and `/ (root)` as the publishing source, then save. Once published, open the Pages URL shown in those settings; later commits and pushes update the calendar.

**Privacy:** This is a public repository. Personal photos, letters, drawings, and other uploaded files will be publicly accessible.

## Optional date-based unlocking

To unlock days automatically at midnight in Europe/London, uncomment `applyLondonAutoUnlock();` near the top of `script.js`. This overrides the manual `unlocked` values while enabled. The helper is off by default; all days start locked.
