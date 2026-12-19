---
layout: minknote-docs
title: "External Markdown Files"
category: importing-and-exporting
category_label: "Importing and Exporting"
nav_order: 50
permalink: /apps/minknote/docs/importing-and-exporting/external-markdown-files/
uuid: DB9E18C9-00C5-452C-84B7-3D3EA48B85F1
generated: true
---
MinkNote works seamlessly with Markdown files created in other applications. However, external files don't initially support certain features like *tags* or *favourites* because they lack the metadata that MinkNote uses to store this information.

## What is Frontmatter?

When MinkNote creates a new note, it automatically adds invisible metadata at the top of the file called **Frontmatter**. This YAML-formatted block stores information such as:

* Tags
* Favourite status
* A unique identifier
* and more

## Adding Frontmatter to External Files

To enable full MinkNote features on an external Markdown file:

1. Right-click on the note in the note list
2. Select **Add Frontmatter** from the context menu

![](/apps/minknote/docs/images/importing-and-exporting/CleanShot_2026-02-04_at_17.39.27%402x.png)

Once Frontmatter is added, you can tag the file, mark it as a favourite, and use all other MinkNote features.

## Viewing and Editing Frontmatter

By default, Frontmatter is hidden to keep your notes clean. Additionally, Frontmatter only appears in **Markdown** view.

If you need to view or manually edit the Frontmatter:

* Right-click a note in the Note List and choose **Show Frontmatter**.
* The option toggles to **Hide Frontmatter** to hide it again

This allows you to see and edit the metadata block at the top of your notes.

## Using the Toolbar Button

If you work with many imported Markdown files, you can add a Frontmatter button to the main toolbar. To learn how to customise the toolbar, see [Minimal Interface](/apps/minknote/docs/customising-minknote/minimal-interface/).

The button changes depending on the selected note:

* **Add Frontmatter** appears when the note has no Frontmatter. Click it to add Frontmatter, which is then shown.
* **Show Frontmatter** or **Hide Frontmatter** appears when the note already has Frontmatter. Click it to show or hide it.
* The button is dimmed when no note is selected, or when the note has no Frontmatter and can't be edited.

The note list's context menu offers the same options.
![](/apps/minknote/docs/images/importing-and-exporting/CleanShot_2026-12-19_at_07.46.29.png)

## Why Tags And Favourites Depend On It

MinkNote stores tags in Frontmatter. Because of that:

* tags cannot be used unless a document has Frontmatter
* favourites also cannot be used unless a document has Frontmatter

If a note was created outside MinkNote or imported from another app, it may not have Frontmatter yet. The note can still open and edit normally, but tag and favourite features will stay unavailable until Frontmatter is added.
