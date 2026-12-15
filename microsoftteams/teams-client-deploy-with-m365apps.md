---
source: https://learn.microsoft.com/microsoftteams/teams-client-deploy-with-m365apps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lv/5ksy7l5pvTX4VTOXTmS5spXs="
last_modified: Fri, 04 Dec 2026 08:59:52 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-client-deploy-with-m365apps
sha256: 441a5447595669fd313ddfee2a4d04bee294ec5436b2ca46c3f2e73fa7f6b165
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy the Microsoft Teams client with Microsoft 365 Apps - Microsoft Teams

The Teams app automatically installs with new and existing installations of Microsoft 365 Apps on Windows. Administrators may exclude the Teams client from automatically installing with Microsoft 365 Apps on Windows.

## Prerequisites for target computers

See [Teams system requirements](teams-client-system-requirements) for information on requirements for the Teams client.

Note

Learn more: [**Update History for Microsoft 365 Apps**](/en-us/officeupdates/update-history-microsoft365-apps-by-date#supported-versions).

## How to exclude Teams from new installations

Admins who don't want Teams included with Microsoft 365 Apps on devices running Windows can follow these steps to opt out.

1. Sign in to the Microsoft 365 Apps admin center (https://config.office.com) with an admin account.
2. Go to **Customization &gt; Device Configuration &gt; Modern Apps Settings**.
3. Select **Microsoft Teams (work or school)**, then clear the **Enable automatic installation of new Microsoft Teams** check box.

Note

For the best Teams experience, we recommend leaving the setting as is.

Note

If you set Teams update policy to **Not enabled**, but users still receive the Teams client with Microsoft 365 Apps, follow the instructions in our [How to uninstall the Teams client](teams-client-uninstall) article to uninstall it for your users.

## Office 365 plans that don't include Microsoft Teams

Some Office 365 plans include Microsoft 365 Apps, but don't include the Teams service. Teams is still installed with Microsoft 365 Apps even if a plan doesn't have the Teams service.

For Office 365 plans that don't include the Teams service, a free trial version of Teams, valid for one year, is available. Your users can start using it when they sign in to Teams. For more information about this free trial version and providing your users access, see the [Manage the Microsoft Teams Commercial Cloud Trial offer](teams-exploratory).
