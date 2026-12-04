# Container

EXT:container adds nested content elements ("containers" or "grids") to TYPO3. Each container is its own content type (CType) with its own columns, registered with one PHP call and rendered with Fluid.

There are no predefined containers. You build exactly the grids a project needs.

## Features

- Containers as custom TYPO3 content elements, each with its own CType
- Multilanguage support, connected and free mode (mixed mode is not supported)
- Workspaces support
- Column restrictions (allowed and disallowed content types, maximum items) when EXT:content_defender is installed
- Frontend rendering through a data processor and Fluid templates
- Console commands to check and repair container data

## Chapters

1. [Why Container](Introduction.md)
2. [Installation](Installation.md)
3. [Registering a container](Registration.md)
4. [Frontend rendering with ContainerProcessor](FrontendRendering.md)
5. [Frontend rendering with ContentAreaProcessor (TYPO3 v14+)](ContentAreaProcessor.md)
6. [PSR-14 events](Events.md)
7. [How it works](Concepts.md)
8. [Migrating to Container](Migration.md)
9. [Console commands](ConsoleCommands.md)
10. [Tests and coding guidelines](Development.md)

A complete minimal example lives in [EXT:container_example](https://github.com/b13/container-example).
