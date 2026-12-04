# Registering a container

A container is registered with one call to the container registry. Put it in your site package or theme extension under `Configuration/TCA/Overrides/`. Any file name works; `tt_content.php` is the usual choice because it matches the table.

This example registers a two-column container with a full-width header row:

```php
\TYPO3\CMS\Core\Utility\GeneralUtility::makeInstance(\B13\Container\Tca\Registry::class)->configureContainer(
    (
        new \B13\Container\Tca\ContainerConfiguration(
            'b13-2cols-with-header-container', // CType
            '2 Column Container With Header', // label
            'Some Description of the Container', // description
            [
                [
                    ['name' => 'header', 'colPos' => 200, 'colspan' => 2, 'allowed' => ['CType' => 'header, textmedia']]
                ],
                [
                    ['name' => 'left side', 'colPos' => 201],
                    ['name' => 'right side', 'colPos' => 202]
                ]
            ] // grid configuration
        )
    )
    // optional icon
    ->setIcon('EXT:container_example/Resources/Public/Icons/b13-2cols-with-header-container.svg')
);
```

The grid configuration is a list of rows, each row a list of columns. Every column needs a `name` and a `colPos` that is unique within the container. `colspan` works like in backend layouts.

## What the registry does

- adds the CType to the content type select field
- registers the icon
- adds the Page TSconfig for the New Content Element Wizard
- sets `showitem` for the CType (`header`)
- stores the configuration in `$GLOBALS['TCA']['tt_content']['containerConfiguration'][<CType>]` for further use

## Column restrictions

With EXT:content_defender installed, each column accepts `allowed`, `disallowed` and `maxitems`, as `header` does with `allowed` in the example above.

## ContainerConfiguration reference

All setters return the configuration object, so calls can be chained.

| Method | Description | Parameter | Default |
| --- | --- | --- | --- |
| `setIcon` | Icon file or existing icon identifier | `string $icon` | `EXT:container/Resources/Public/Icons/Extension.svg` |
| `setDescription` | Description shown in the New Content Element Wizard | `string $description` | constructor argument |
| `setBackendTemplate` | Template for the backend preview | `?string $backendTemplate` | `EXT:container/Resources/Private/Templates/Container.html` |
| `disableBackendTemplate` | Disables the backend template for this CType, shortcut for `setBackendTemplate(null)`. Use it when another preview mechanism renders the element | none | none |
| `setGridTemplate` | Template for the grid | `string $gridTemplate` | `EXT:container/Resources/Private/Templates/Grid.html` |
| `setGridPartialPaths` / `addGridPartialPath` | Partial root paths for the grid | `array $gridPartialPaths` / `string $gridPartialPath` | `['EXT:backend/Resources/Private/Partials/', 'EXT:container/Resources/Private/Partials/']` |
| `setGridLayoutPaths` / `addGridLayoutPath` | Layout root paths for the grid | `array $gridLayoutPaths` / `string $gridLayoutPath` | `[]` |
| `setSaveAndCloseInNewContentElementWizard` | Save and close directly from the New Content Element Wizard | `bool` | `true` |
| `setRegisterInNewContentElementWizard` | Show the container in the New Content Element Wizard | `bool` | `true` |
| `setGroup` | Group used as optgroup in the CType select and as tab in the New Content Element Wizard | `string $group` | `container` |
| `setRelativeToField` | Insert the CType item relative to an existing item | `string $relativeToField` | `''` |
| `setRelativePosition` | `before`, `after` or `replace`, used with `setRelativeToField` | `string $relativePosition` | `''` |
| `setDefaultValues` | Default values for the New Content Element Wizard item | `array $defaultValues` | `[]` |

## Icons shipped with Container

You can use these icons from `EXT:container/Resources/Public/Icons/`:

- `container-1col.svg`
- `container-2col.svg`
- `container-2col-left.svg`
- `container-2col-right.svg`
- `container-3col.svg`
- `container-4col.svg`
