# Documentation images

The screenshots in `Documentation/Images/` are recorded, not taken by hand:

```bash
ddev start
ddev playwright test -c playwright.screenshots.config.ts
```

`ddev start` sets up a TYPO3 v14 instance under `Build/ddev/` with
EXT:container from this checkout and EXT:container_example, and imports the
seed from `Tests/playwright/fixtures/seed.sql`. The Playwright run then writes
each image as one PNG plus a `<name>.alt.txt` holding its alt text. Both are
committed. A run takes about 15 seconds once the instance is up.

The DDEV setup exists for this alone. Unit, functional and acceptance tests
still run through `Build/Scripts/runTests.sh`.

## What is recorded

| File | Shows | Used in |
|---|---|---|
| `page-module-container` | The page module with a text element and a "2 Column Container With Header" holding three children | `Introduction.md` |
| `container-backend-preview` | The container element alone: header bar and grid with its three columns | `Registration.md` |
| `new-content-element-wizard` | The New Content Element Wizard on its "Container" tab | `Registration.md` |

This table is the register of what the run owns. The run writes exactly these
files and never clears the directory, so an image added to
`Documentation/Images/` by hand survives every run. List such an image here
too, with a note where it came from, so the next person knows which files a
rerun overwrites. Give it an `.alt.txt` as well.

| File | Shows | Where it came from |
|---|---|---|
| *(none at the moment)* | | |

## Rules the captures follow

**Placeholders only.** The seed is invented content on an empty instance.
Nothing from a real installation goes into these images.

**An alt text per image, written with the image.** The alt text lives in the
spec, next to the capture, and is written to the `.alt.txt` in the same step.
The documentation repeats it in the Markdown image.

**1440 × 900 at 2×, elements not viewports.** A viewport capture brings the
backend top bar with the installation name and the logged-in user. Each spec
captures one element instead: the module, the container, the dialog. Two specs
change the viewport height first, and say why.

**Byte-identical between runs.** Fixed seed, transitions switched off, the
element has to render identically for a while before the shutter opens. If a
rerun changes a file, the backend changed.

## When to regenerate

After a change to the backend preview or the wizard registration, and after a
TYPO3 major upgrade. Regenerate, look at the images, commit them, then tag.

Renaming a file means fixing its references in `Documentation/` as well; a
site that imports the documentation keys images by file name, so a renamed
image is a new image there.
