-- Seed for the documentation images (Tests/playwright/screenshots/README.md).
-- Placeholder content only. Re-imported on every `ddev start`.
--
-- One page with an introduction and a "2 Column Container With Header" from
-- EXT:container_example: one element in the header column, one in each of the
-- two columns below it.

DELETE FROM pages;
DELETE FROM tt_content;
DELETE FROM sys_refindex;

INSERT INTO pages (uid, pid, title, slug, doktype, is_siteroot, sorting, perms_userid, perms_groupid, perms_user, perms_group, perms_everybody, tstamp, crdate)
VALUES (1, 0, 'Home', '/', 1, 1, 256, 1, 0, 31, 27, 0, 1773738000, 1773738000);

INSERT INTO tt_content (uid, pid, sorting, CType, colPos, tx_container_parent, header, header_layout, bodytext, tstamp, crdate)
VALUES
    (1, 1, 256, 'text', 0, 0, 'Welcome', 0,
        '<p>A short introduction that sits above the container, in the main column of the page.</p>', 1773738000, 1773738000),
    (2, 1, 512, 'b13-2cols-with-header-container', 0, 0, 'Our services', 0, NULL, 1773738000, 1773738000),
    (3, 1, 768, 'header', 200, 2, 'What we do for you', 0, NULL, 1773738000, 1773738000),
    (4, 1, 1024, 'text', 201, 2, 'Planning', 0,
        '<p>Workshops, concept and a plan that fits your team.</p>', 1773738000, 1773738000),
    (5, 1, 1280, 'text', 202, 2, 'Support', 0,
        '<p>Updates, monitoring and help when something breaks.</p>', 1773738000, 1773738000);
