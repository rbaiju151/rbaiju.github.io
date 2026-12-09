# Engineering Portfolio

A static portfolio with a home page, five case studies, and a résumé page. GitHub Pages can serve these files directly.

## Preview

Open `index.html` in a browser, or run `python3 -m http.server 3000` in this folder and visit `http://localhost:3000/`.

## Add your images

Case-study images live in `assets/images/`. Unfilled slots contain a small transparent PNG. Replace a placeholder with your image using the same filename. The new image will appear wherever that slot is used. If your image is a JPG, WebP, or GIF, save it as that format and change the corresponding `src` in the HTML. Update the `alt` text and case-study caption to describe the actual image.

| Page | Image filenames inside `assets/images/` |
| --- | --- |
| Home banner | `hero.png` is a generated concept image. Replace it with a wide photo, ideally with the subject on the right. |
| Suspension | `suspension-car-cover.webp` (homepage cover), `suspension-skidpad-settling.png`, `suspension-damper-response.png`, `suspension-assembly.png`, `suspension-clearance-study.png`, `suspension-bellcrank-fea.png`, `suspension-tab-fea.png`, `suspension-lathe-parts.jpg`, `suspension-cnc-bellcranks.jpg`, `suspension-monocoque-scan.png`, `suspension-track-mmd.png` |
| Anti-roll bar | `bar-assembly.png`, `bar-packaging.png`, `bar-sizing.png`, `bar-fabrication.webp`, `bar-fea.png`, `bar-validation.webp` |
| Vehicle dynamics | `dynamics-cover.png`, `dynamics-test.png`, `dynamics-signals.png`, `dynamics-model.png`, `dynamics-comparison.png`, `dynamics-validation.png` |
| CarMaker automation | `automation-cover.png`, `automation-scenario.png`, `automation-workflow.png`, `automation-batch.png`, `automation-results.png`, `automation-validation.png` |
| Milwaukee Tool internship | `milwaukee-logo.jpg` (homepage cover), `milwaukee-rocky-example.jpg`, `milwaukee-m18-cp30.jpg` |

The home grid displays project covers in a wide frame. Case-study frames show the full image, so plots and CAD annotations will stay in view.

## Personalize the content

Vehicle Dynamics Development and CarMaker Simulation Automation are temporarily unlisted. Their cards are inside the `unlisted-project-cards` template in `index.html`. Move the cards back into the active grid and update the project count to relist them.

- Edit the About section in `index.html` to update your bio.
- To update your résumé, edit `resume.html` and replace `assets/Baiju_Rishon_Resume.pdf` with the new version.
- Add specific methods, design decisions, and verified outcomes as you document each project. The 12% mounting-tab mass reduction in the planning chat appeared in an example. Confirm it against your records before including it.
- Add public code repository links to the relevant project pages when ready.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, and save. The portfolio’s address for this repository is [rbaiju151.github.io/rbaiju.portfolio/](https://rbaiju151.github.io/rbaiju.portfolio/).
