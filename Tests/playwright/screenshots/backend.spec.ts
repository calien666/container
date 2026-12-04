import type { Locator } from '@playwright/test';
import { capture, expect, fitViewportToModule, openPageModule, test } from '../support/screenshots';

/** All three seeded children, each in its own column of the grid. */
async function expectChildren(container: Locator): Promise<void> {
    for (const header of ['What we do for you', 'Planning', 'Support']) {
        await expect(container.getByRole('button', { name: header, exact: true })).toBeVisible();
    }
}

/**
 * The documentation images of the backend side of EXT:container.
 *
 * These specs record rather than test, but they assert enough to fail loudly
 * instead of writing a wrong picture: a page module without the container,
 * or a wizard on the wrong tab, would otherwise land in Documentation/Images
 * looking perfectly plausible.
 *
 * Content: Tests/playwright/fixtures/seed.sql, containers: EXT:container_example.
 */
test.describe('documentation images — backend', () => {
    test('page module with a container and its children', async ({ page }) => {
        const frame = await openPageModule(page);

        // The container with all three children rendered inside its grid.
        const container = frame.locator('.t3-page-ce', { has: frame.locator('.t3-grid-container') }).first();
        await expect(container).toBeVisible();
        await expectChildren(container);

        await fitViewportToModule(page, frame);
        await capture(frame.locator('.module'), {
            name: 'page-module-container',
            alt: 'The TYPO3 page module with a "2 Column Container With Header" below an ordinary text element. '
                + 'The container shows its own grid: a header column spanning the full width with one element, '
                + 'and a left and a right column below it with one text element each. Every column has its own '
                + '"Create new content" button, except "right side", which takes one element and already holds it.',
        });
    });

    test('container preview with its grid', async ({ page }) => {
        // Tall enough that the module does not scroll: scrolled to the top of
        // the viewport, the element would slide under the sticky docheader,
        // and the capture would show the docheader instead of its own top.
        await page.setViewportSize({ width: 1440, height: 1600 });
        const frame = await openPageModule(page);

        const container = frame.locator('.t3-page-ce', { has: frame.locator('.t3-grid-container') }).first();
        await expectChildren(container);

        // The card itself, without the "Create new content" button that the
        // page module puts below every element.
        await capture(container.locator(':scope > .t3-page-ce-element'), {
            name: 'container-backend-preview',
            alt: 'The backend preview of a single "2 Column Container With Header" element: the container\'s '
                + 'header bar on top, below it the grid with the column names "header", "left side" and '
                + '"right side", each holding the content element placed in it: "What we do for you", "Planning" '
                + 'and "Support".',
        });
    });

    test('new content element wizard with the container tab', async ({ page }) => {
        // The dialog takes its height from the viewport, not from its content:
        // at 900 px it is two thirds empty space below two entries.
        await page.setViewportSize({ width: 1440, height: 440 });
        const frame = await openPageModule(page);

        // The "+ Content" button of the page's main column, not one inside the
        // container: the wizard shows the same tabs either way, but outside
        // the container no column restriction narrows the list.
        await frame.getByRole('button', { name: 'Create new content' }).first().click();

        const wizard = page.getByRole('dialog', { name: 'New Page Content' });
        await expect(wizard).toBeVisible();

        // The tab EXT:container registers its group under; the label carries
        // the number of entries ("Container 2").
        await wizard.getByRole('tab', { name: /^Container\b/ }).click();
        await expect(wizard.getByText('2 Column Container With Header')).toBeVisible();

        await capture(wizard, {
            name: 'new-content-element-wizard',
            alt: 'The "New Page Content" wizard of the TYPO3 backend on its "Container" tab, next to the tabs '
                + '"Typical page content", "Lists", "Menu" and "Special elements". The tab lists the two containers '
                + 'registered by EXT:container_example, "2 Column Container With Header" and "2 Column", each with '
                + 'its icon, label and description.',
        });
    });
});
