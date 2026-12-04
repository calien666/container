![CI](https://github.com/b13/container/actions/workflows/ci.yml/badge.svg)

# EXT:container - A TYPO3 Extension for creating nested content elements

Container adds nested content elements ("containers" or "grids") to TYPO3. Each container is its own content type with its own columns, registered with one PHP call and rendered with Fluid. There are no predefined containers: you build exactly the grids your project needs.

- Supports multilanguage (connected and free mode) and workspaces
- Column restrictions with EXT:content_defender
- Frontend rendering with `ContainerProcessor`, or `ContentAreaProcessor` on TYPO3 v14+
- Console commands to check and repair container data

## Installation

```bash
composer require b13/container
```

Or download it from the [TYPO3 Extension Repository](https://extensions.typo3.org/extension/container/).

## Quick start

```php
// Configuration/TCA/Overrides/tt_content.php in your site package
\TYPO3\CMS\Core\Utility\GeneralUtility::makeInstance(\B13\Container\Tca\Registry::class)->configureContainer(
    new \B13\Container\Tca\ContainerConfiguration(
        'b13-2cols', // CType
        '2 Columns', // label
        'Two columns side by side', // description
        [
            [
                ['name' => 'left', 'colPos' => 201],
                ['name' => 'right', 'colPos' => 202],
            ],
        ]
    )
);
```

Then add TypoScript and a Fluid template for the frontend. A complete example: [EXT:container_example](https://github.com/b13/container-example).

## Documentation

The full documentation is in [`Documentation/`](Documentation/Index.md) and on [b13.com](https://b13.com/?utm_source=container&utm_medium=readme) <!-- TODO: Doku-URL auf b13.com eintragen -->:
registration and configuration reference, frontend rendering, PSR-14 events, migration from other grid extensions and console commands.

## Credits

Container was created by Achim Fritz and is maintained by
[b13 GmbH](https://b13.com/?utm_source=container&utm_medium=readme), Stuttgart, Germany.

Find examples, use cases, and best practices in our [container blog series on b13.com](https://b13.com/knowledge/flexible-containers-and-grids-for-typo3?utm_source=container&utm_medium=readme).

[Find more TYPO3 extensions we have developed](https://b13.com/typo3-extensions?utm_source=container&utm_medium=readme)
that help us deliver value in client projects. As part of our work, we focus on
testing and best practices to ensure long-term performance, reliability, and
results in all our code.
