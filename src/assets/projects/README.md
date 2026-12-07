# Project pictures & demo videos

Each project has its own folder here. Drop your files inside it:

```
src/assets/projects/
├─ smart-vehicle-dashboard/      cover.jpg   demo.mp4
├─ traffic-sign-detection/       cover.jpg   demo.mp4
├─ micromouse-robot/             cover.jpg   demo.mp4
├─ smart-wiper-controller/       cover.jpg   demo.mp4
├─ cad-fundamentals/             cover.jpg   demo.mp4
├─ open-differential-gear-model/ cover.jpg   demo.mp4
├─ quarter-car-ride-model/       cover.jpg   demo.mp4
└─ battery-management-system/    cover.jpg   demo.mp4
```

| File        | What it does                                                         | Formats              |
| ----------- | -------------------------------------------------------------------- | -------------------- |
| `cover.*`   | Picture on the project card (and the video's poster in the popup)    | jpg, png, webp       |
| `demo.*`    | Video that plays when the card is opened                             | mp4 (H.264), webm    |

- **The file names must be exactly `cover` and `demo`** (any capitalisation of the extension is fine).
- You can add just one of them. Only a picture → the card shows it. Only a video → the card shows its first frame and a play badge.
- Nothing to edit in the code: the site finds the files by itself. If `npm run dev` is running it updates live.
- **Picture size:** about 1600 × 1000 px (16:10), under 400 KB. **Video:** under ~30 MB — compress with HandBrake (H.264, 720p) if it's bigger.
- **Video too big, or already on YouTube?** In `src/data/projects.js` add `youtube: 'VIDEO_ID'` to that project (the part after `v=` in the link). The popup will embed it.
- Folder names must match the `slug` in `src/data/projects.js`. To add a 9th project, add an entry there and create a folder with the same name.
