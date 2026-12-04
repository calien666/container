# Installation

Install the extension with Composer:

```bash
composer require b13/container
```

Without Composer, download it from the [TYPO3 Extension Repository](https://extensions.typo3.org/extension/container/) and activate it in the Extension Manager.

Container ships no containers of its own. After installing, add your first container to your site package or theme extension:

1. Register the container as a new content type in `Configuration/TCA/Overrides/tt_content.php`, see [Registering a container](Registration.md).
2. Add TypoScript and a Fluid template for the frontend, see [Frontend rendering with ContainerProcessor](FrontendRendering.md) or, on TYPO3 v14 and later, [ContentAreaProcessor](ContentAreaProcessor.md).
3. Add an icon, for example `Resources/Public/Icons/<CType>.svg`.

## Optional: EXT:content_defender

With [EXT:content_defender](https://extensions.typo3.org/extension/content_defender) installed, you can restrict each container column with `allowed`, `disallowed` and `maxitems`.
