# Changelog

All notable changes to `b13/container` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Documentation
- **The manual moved from the README into `Documentation/`,** split into chapters with screenshots. It is also published on [b13.com](https://b13.com/typo3-extensions/container/documentation?utm_source=readme&utm_medium=referral&utm_campaign=container).
- **This changelog** covers all releases since 3.0.0.
- **Column restrictions for TYPO3 v14** (`allowedContentTypes`, `disallowedContentTypes`) are documented next to the EXT:content_defender syntax for v13.
- **Updated README links and credits.**

## [4.1.3] — 2026-12-02

### Fixed
- **Purging deleted records keeps children.** Purging a container that is already deleted no longer deletes its child elements.
- **Copying keeps the child order.** Children of a copied container stay in their original order.

## [4.1.2] — 2026-11-04

### Fixed
- **Copy to language moves children into the right column.** When children of a container are moved with "copy to language", their `colPos` is passed along.

## [4.1.1] — 2026-10-09

### Changed
- **Hidden children stay hidden.** Copying, moving, localizing, or using "copy to language" on a container keeps the hidden state of its children.
- **`typo3/cms-core` is an explicit requirement** in `composer.json`.

### Fixed
- **Content type restrictions can be overridden.** `allowedContentTypes` and `disallowedContentTypes` can now be changed through `ContainerConfiguration::changeGridColumnConfiguration()`, for example in a listener for `BeforeContainerConfigurationIsAppliedEvent`. Before, they were silently ignored.
- **`creationOptions` apply when the wizard is skipped.** If a column allows exactly one content type, the new content element form opens directly. It now applies that type's `creationOptions` (default values, `saveAndClose`), like the core wizard does.
- **No duplicate children.** A container and its children in the same DataHandler command map are no longer copied twice.
- **Detached translations show their children** in the page module.

## [4.1.0] — 2026-08-13

### Added
- **The container backend template can be disabled.** `setBackendTemplate()` accepts `null`, and `disableBackendTemplate()` is a shortcut for it. Container then registers no `mod.web_layout.tt_content.preview.<CType>` page TSconfig for that CType, so another preview mechanism (for example `b13/backendpreviews`) can take over.

### Fixed
- **Content Defender configuration** is read from the container record.
- **Copy and move to another language** keep the child order.
- **Headings in the page module are no longer nested.**
- **The localization summary** no longer drops hidden records.

### Documentation
- **The README describes the constraints of the content structure.**

## [4.0.2] — 2026-06-26

### Fixed
- **Drag and drop in translations keeps the language.** Moving an element inside a container on a translated page no longer resets it to the default language.
- **No warning for an outdated `colPos`** after an element was dragged into another column.

## [4.0.1] — 2026-06-19

### Fixed
- **No PHP warning about `allowedContentTypes`** when a page uses a backend layout without container columns.
- **`ContentAreaProcessor` returns resolved records,** so relations such as images are available in Fluid.

## [4.0.0] — 2026-05-22

### Added
- **`ContentAreaProcessor` for TYPO3 v14.** A new data processor based on the TYPO3 Record API.
- **Core content type restrictions on TYPO3 v14.** Use `allowedContentTypes` and `disallowedContentTypes` per column. `maxItems` per column is supported on v14 as well. On TYPO3 v13, restrictions still need EXT:content_defender.
- **Visual feedback** in the page module when a content type is not allowed in a column (TYPO3 v14).
- **Insert position** can be specified when registering a container.

### Changed
- **Breaking: custom backend layout templates must be updated.** Replace `{tx_container_grid}` with `{record.tx_container_grid}`. Backend previews now use the TYPO3 Record API. The [container-example migration commit](https://github.com/b13/container-example/commit/bd1af7f23f1ddd2a590636cbc7e3dbb348ff14d3) shows a complete migration.
- **The legacy restriction syntax is deprecated** and triggers a deprecation notice.

### Removed
- **Breaking: TYPO3 v11 and v12 are no longer supported.** TYPO3 v13.4 is the minimum. Stay on 3.x for older TYPO3 versions.
- **Upgrade wizards.** They are not needed when upgrading from 3.x. The console commands for fixing sorting remain.
- **Restrictions for `list_type` (`CType=list`)** are no longer supported.

### Fixed
- **Copying a container by drag and drop onto the page tree** copies its children too.
- **The container grid shows in the language comparison view.**
- **Workspaces: a child can no longer be published without its container,** and workspace versions resolve correctly in the backend.

## [3.2.4] — 2026-09-30

### Fixed
- **Runs on PHP versions below 8.1 again.** A class that used `readonly` constructor promotion broke TYPO3 v11 setups on older PHP versions.

## [3.2.3] — 2026-03-19

### Fixed
- **Copying a container by drag and drop onto the page tree** copies its children too.

## [3.2.2] — 2026-02-10

### Fixed
- **Paste button in container columns** is no longer shown twice.

## [3.2.1] — 2026-01-29

### Fixed
- **Column width in the page module** fixes a `colspan` issue.
- **Custom backend layouts** work on TYPO3 v14.
- **Localization summary** for container records.
- **No PHP warning in the Install Tool.**

## [3.2.0] — 2026-01-08

### Added
- **Container labels in TCA select fields.** The CType select field shows the container's label.

### Fixed
- **Default value** for new `tt_content` records.
- **Duplicate paste buttons** in the page module after copying or cutting content.

## [3.1.12] — 2025-12-12

### Fixed
- **Page TSconfig for the new content element wizard** on TYPO3 v13 and later: removes a condition that was added to this handling.

## [3.1.11] — 2025-12-03

### Added
- **Console command to delete child records with an unused `colPos`.**

### Fixed
- **`setRegisterInNewContentElementWizard(false)` works on TYPO3 v13.** The container no longer shows in the new content element wizard.
- **Backend previews of children show images** on TYPO3 v14.
- **Page module markup** matches TYPO3 13.4.20 and 12.4.39.
- **Preparations for TYPO3 v14** (`PageContentPreviewRenderingEvent`).

## [3.1.10] — 2025-06-02

### Fixed
- **No "unused elements" after translating in connected mode.** "Copy to language" and "localize" are handled separately for container children.

## [3.1.9] — 2025-05-15

### Changed
- **TYPO3 v14 development versions** can be installed.

### Fixed
- **Copying an element into a container** works again with 3.1.x.
- **Children keep their order** when a container is copied and pasted.

## [3.1.8] — 2025-04-23

### Fixed
- **New element at the top of a column** is placed correctly.

## [3.1.7] — 2025-04-22

### Fixed
- **Sorting when pasting into containers.** A pasted element lands at the chosen position, also between nested containers.

## [3.1.6] — 2025-03-31

### Changed
- **Supports the current EXT:content_defender version.**

### Fixed
- **PHP errors from a type issue in the backend preview and an unchecked array access.**

## [3.1.5] — 2025-03-11

### Fixed
- **Drag and drop** works with TYPO3 13.4.5 and later.

## [3.1.4] — 2025-02-28

### Fixed
- **Custom backend templates.** The rendered grid is passed to the template as `tx_container_grid` instead of being appended after the content.

### Removed
- **Outdated version check for EXT:content_defender.**

## [3.1.3] — 2025-02-05

### Fixed
- **Frontend order of container elements** after updating to 3.1.2.
- **Container elements from other pages render again** after updating to 3.1.2.

## [3.1.2] — 2025-02-03

### Fixed
- **"Copy to language"** with nested containers, and the sorting it produces.

## [3.1.1] — 2024-11-28

### Fixed
- **Workspace version of a hidden child.**
- **DataHandler logging setting** is inherited.

## [3.1.0] — 2024-11-08

### Added
- **`$grid` and `$item` in `BeforeContainerPreviewIsRenderedEvent`.** Listeners can modify columns and access record data.

### Fixed
- **Container CTypes are registered in the `default` item group** of the CType field.
- **Content Defender `maxitems`** no longer blocks copy and move operations.
- **New content element wizard from the record context menu** shows the content types allowed in the container column.
- **Upgrade wizard registration.**

## [3.0.0] — 2024-10-15

### Added
- **TYPO3 v13 support.**
- **The new content element wizard is skipped** when a column allows only one content type. The form opens directly.
- **Alias for the container data processor.**

### Changed
- **Breaking: drag and drop in the page module was refactored.** The combined `colPos`/`tx_container_parent` value is no longer sent. Columns carry a `data-tx-container-parent` attribute instead. Check custom JavaScript or templates that relied on the old behavior.
- **Grid partials were renamed.**
- **Clearer console command output.**

### Removed
- **Breaking: TYPO3 v10 is no longer supported.** Use 2.x for TYPO3 v10.

### Fixed
- **Sorting in the integrity check** with nested containers.
- **Cross-page drag and drop.**
- **Content elements are no longer unhidden** by the "content used on page" listener.

## [2.3.6] and earlier

See the [README](README.md) for supported TYPO3 versions and the [GitHub releases](https://github.com/b13/container/releases) for older release notes.
