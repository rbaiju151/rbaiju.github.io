# rbaiju.github.io
Engineering Portfolio

A static portfolio with a home page and four case studies. GitHub Pages can serve these files directly.

## Preview

Open `index.html` in a browser, or run `python3 -m http.server 3000` in this folder and visit `http://localhost:3000/`.

## Add your images

There are 25 labeled image slots in `assets/images/`. Each is a small transparent PNG. Replace it with your image using the same filename. The new image will appear wherever that slot is used. If your image is a JPG, WebP, or GIF, save it as that format and change the corresponding `src` in the HTML. Update the `alt` text and case-study caption to describe the actual image.

| Page | Image filenames inside `assets/images/` |
| --- | --- |
| Home banner | `hero.png` is a generated concept image. Replace it with a wide photo, ideally with the subject on the right. |
| Suspension | `suspension-cover.png`, `suspension-baseline.png`, `suspension-loads.png`, `suspension-iterations.png`, `suspension-fea.png`, `suspension-results.png`, `suspension-convergence.png` |
| Anti-roll bar | `bar-cover.png`, `bar-packaging.png`, `bar-sizing.png`, `bar-fabrication.png`, `bar-hardware.png`, `bar-validation.png` |
| Vehicle dynamics | `dynamics-cover.png`, `dynamics-test.png`, `dynamics-signals.png`, `dynamics-model.png`, `dynamics-comparison.png`, `dynamics-validation.png` |
| CarMaker automation | `automation-cover.png`, `automation-scenario.png`, `automation-workflow.png`, `automation-batch.png`, `automation-results.png`, `automation-validation.png` |

Cover images appear on both the home page and the case-study page. The home grid crops covers to a wide frame. Case-study frames show the full image, so plots and CAD annotations will stay in view.

## Personalize the content

- Edit the About section in `index.html` to update your bio and add links to your resume, LinkedIn, and GitHub. A commented example is included there.
- The case-study copy is based on your planning chat. Add your specific role, methods, design decisions, and verified outcomes before sharing with employers. The 12% mass reduction in the source chat appeared in an example. Confirm it against your records before including it.
- Add public code repository links to the relevant project pages when ready.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, and save. The portfolio’s address for this repository is [rbaiju151.github.io/rbaiju.github.io/](https://rbaiju151.github.io/rbaiju.github.io/).
