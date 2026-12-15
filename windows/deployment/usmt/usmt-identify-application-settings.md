---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-identify-application-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5O66w17NNgv/RkVat/Pu4GMpGqA="
last_modified: Sat, 05 Dec 2026 09:00:23 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-identify-application-settings
sha256: d89d89ddd202b30079d95358d1535f698ce5c42a58a51fe549672e800a55b042
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identify Applications Settings

Which applications and settings need to be migrated should be identified when planning a migration. For more information about how to create a custom **.xml** file to migrate the settings of another application, see [Customize USMT XML files](usmt-customize-xml-files).

## Applications

First, create and prioritize a list of applications that need to be migrated. It might be helpful to review the application lists and decide which applications need to be redeployed and which applications need to be retired. Often, how the application is used and how complex the application is determines the priority of what applications are migrated.

Next, identify an application owner to be in charge of each application. Application ownership identification is necessary because the developers aren't be experts on all of the applications in the organization. The application owner should have the most experience with an application. The application owner provides insight into how the organization installs, configures, and uses the application.

## Application settings

Next, determine and locate the application settings to be migrated. Much of the information that is needed for this step can be acquired when testing the new applications for compatibility with the new operating system.

After completing the list of applications to be migrated, review the list, and work with each application owner on a list of settings to be migrated. For each setting, determine whether it needs to be migrated or if the default settings are adequate. Then, determine where the setting is located, for example, in the registry or in an **.ini** file. Next, consider the following questions to determine what needs to be done to migrate the setting successfully:

- Is the destination version of the application newer than the source version?
- Do these settings work with the new version?
- Do the settings need to be moved or altered?
- Can the first-run process force the application to appear as if it ran already? If so, does this work correctly, or does it break the application?

After answering these questions, create a custom **.xml** file to migrate settings. Work with the application owner to develop test cases and to determine the file types that need to be migrated for the application.

## Locating where settings are stored

See [Migrate application settings](migrate-application-settings) and follow the directions.
