# About

The build's version line and commit, as `--version` prints it, and what its
updates follow, checked at each start. The menu bar's **About** opens it;
while an update is ready the item reads **About (update ready)**.

![About with a main build ready: Check now and Restart to update](../../shots/about.png)

| Control | Does |
|---|---|
| Off, Official releases, Main builds | what this copy's updates follow, kept in `settings.txt` ([Settings](../Settings.md)) |
| Check now | asks the channel again; greyed while updates are off, a check runs or a build downloads |
| Cancel | beside a check or a download: ends it, keeping a build that was ready before |
| Restart to update | shown once a build is ready: closes Loupe, puts the new build in and starts it |
| Close | closes About; a check or download keeps running. × and Escape do the same |

A local build says it does not update, and shows none of the update's controls.
The update's line says where it stands:

| State | When |
|---|---|
| Updates are off | updates follow nothing |
| Not checked yet | before the first check |
| Cancelled | Cancel ended the last check |
| Checking for updates | asking GitHub what the channel offers |
| Up to date | the channel offers nothing newer than this copy |
| Downloading | a newer build is on its way |
| Ready | a newer build is downloaded and checked; Restart to update puts it in |
| Failed | a check or a restart did not go through, with the reason, in red; hovering it shows more |

An update that did not go in, as when a second Loupe window was open, is said under
the version line at the next start. Close every window and restart to update again.

See also: [Download](../../start/Download.md#updates) for the channels and how a copy is swapped.
