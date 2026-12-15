---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-identify-operating-system-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NVeJEnBwv8C9uvhW1wsYdrDRus8="
last_modified: Sat, 05 Dec 2026 09:00:23 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-identify-operating-system-settings
sha256: abec5008befb686990bbda4b7185ad4c38dcada949ac0c685e2d1ca0b9009431
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identify Operating System Settings

When the migration is being planned, which operating system settings need to be migrated should be identified. Additionally, to what extent a new standard environment should be created on each of the computers should also be identified. User State Migration Tool (USMT) enables migrating select settings and keep the default values for all others. The operating system settings include the following parameters:

- **Appearance**

    The appearance factor includes items such as wallpaper, colors, sounds, and the location of the taskbar.
- **Action**

    The action factor includes items such as:

    - The key-repeat rate.
    - Whether double-clicking a folder opens it in a new window or the same window.
    - Whether single-clicking or double-clicking an item opens it.
- **Internet**

    The Internet factor includes the settings needed to connect to the Internet and controls how the browser operates. The settings include items such as the home page URL, favorites, bookmarks, cookies, security settings, and proxy settings. These settings might not be supported in all browsers.
- **Mail**

    The mail factor includes the information needed to connect the mail server, the signature file, views, mail rules, local mail, and contacts. These settings might not be supported in all email applications.

To help determine which settings to migrate, consider any previous migration experiences and the results of any conducted surveys and tests. Also consider the number of help-desk calls related to operating-system settings from the past, and are able to handle in the future. Also decide how much of the new operating-system functionality needs to be taken advantage of.

Settings that should be migrated include:

- Settings that allow users need to get their jobs done.
- Settings that make the work environment comfortable.
- Settings that will reduce help-desk calls after the migration.

Although it's easy to dismiss migrating user preferences, the factor should be considered of users spending time restoring items such as:

- Wallpaper.
- Screen savers.
- Other customizable user-interface features.

Most users don't remember how these settings were applied. Although these items aren't critical to migration success, migrating these items increases user productivity and overall satisfaction of the migration process.

Note

For more information about how to change the operating-system settings that are migrated, see [User State Migration Tool (USMT) how-to articles](usmt-how-to).

For information about the operating-system settings that USMT migrates, see [What does USMT migrate?](usmt-what-does-usmt-migrate)
