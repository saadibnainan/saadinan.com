# Project showcase videos

Five short launch videos for the portfolio. Each project has `<name>.mp4`, `<name>.jpg` (poster) and `<name>.txt` (share text).

| File | Shape | Length | Look | Music (vol.) |
|---|---|---|---|---|
| plotaviz | 1920x1080 | 20.2 s | dark screens, app captures (first version) | 12 |
| lecturex | 1920x1080 | 18.4 s | dark day planner | 9 |
| secondpostcode | 1080x1920 (vertical) | 20.2 s | the live website, section by section | 12 |
| kochidesk | 1920x1080 | 21.8 s | seal red, one turning phone | 10 |
| scraperx | 1920x1080 | 17.5 s | one terminal session | 1 |

## Before publishing on the portfolio
- **Music credit is required** (CC BY 4.0): "Happy Beats / Business Moves vol. N" by ende.app, https://ende.app
- **LectureX:** the app views are mock-ups with example data, not screenshots.
- **KochiDesk:** keep the PhoneBox by ersinkoc credit. The AI, remote and deck features are text, not screens.
- **scraperX:** recorded against a local demo page.
- Sound is not needed to follow any of them, so they can autoplay muted.

## Re-render
Edit `source/<name>/brag-output/work/video.html` (timings, music and sounds are in `cfg2.json`), then:

    cd source
    python3 make2.py <name>/brag-output/work stills 3 10   # check frames
    python3 make2.py <name>/brag-output/work full          # writes ../<name>.mp4, .jpg

Needs ffmpeg, the `brag` Claude Code plugin (music and sounds), and Playwright from `~/Projects/saadinan.com`.
For LectureX and Second Postcode, `brag-v2.mp4` is the light planner and the postcards.
Each previous version is `source/<name>/brag-output/brag-v1.mp4`. PlotaViz is the exception: the published file **is** v1 (source `work/video-v1.html`), and the graph-paper restyle is kept as `brag-v2.mp4` (source `work/video.html`), so do not run `make2.py ... full` for PlotaViz, which would overwrite it.
