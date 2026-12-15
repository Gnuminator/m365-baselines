---
source: https://learn.microsoft.com/microsoft-copilot-studio/admin-upgrade-dataverse-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Kb1q8hii3Dr6G3pu6d0OY81vIB0="
last_modified: Fri, 04 Dec 2026 10:07:33 GMT
learn_updated_at: 2026-07-21T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-upgrade-dataverse-teams
sha256: 9509f56021f5d37bc94f146ba4c15e72b87ca424908cd343bd2b93b4be82acf6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Upgrade a Dataverse for Microsoft Teams environment - Microsoft Copilot Studio

When a user creates a bot in Microsoft Teams using the [Microsoft Copilot Studio for Teams app](fundamentals-what-is-copilot-studio), a Dataverse for Teams environment gets created for the team the customer selected. [Learn more about Dataverse for Teams](/en-us/power-platform/admin/about-teams-environment).

## Upgrading a Dataverse for Teams environment

Tenant admins can upgrade a Dataverse for Teams environment to reach full functionality (see this [comparison](/en-us/power-platform/admin/about-teams-environment#conceptual-model) between Dataverse for Teams and Dataverse environments). Upgrading an environment can be useful, for example, if you're running into Dataverse for Teams [capacity limits](/en-us/power-platform/admin/about-teams-environment#capacity-limits).

Admins can start the upgrade process from the [Power Platform admin center](https://admin.powerplatform.microsoft.com/). For more information about upgrading Dataverse for Teams environments, see [Upgrade process](/en-us/power-platform/admin/about-teams-environment#upgrade-process).

## Impact of upgrading an environment on Microsoft Copilot Studio

When an environment is being upgraded, users can't edit or create bots in the environment. The users are told about the upgrade in the Microsoft Copilot Studio for Teams app, and they're blocked from making or editing bots in the environment.

During the upgrade, users might experience issues if they try to chat with your bot. You should notify your users of an expected downtime.

After an environment is successfully upgraded, users can continue to edit bots in the Microsoft Copilot Studio for Teams app.

Users can also choose to edit the bot in the Copilot Studio web app at https://copilotstudio.microsoft.com.

Bots in an upgraded environment are marked with a diamond icon next to their name in the left pane.

Note

To access the Copilot Studio web app, users need a [standalone subscription or an individual trial license](requirements-licensing-subscriptions) for Microsoft Copilot Studio.

After the upgrade, the bot will continue to work as it did before the upgrade without you having to take any action.

If bot authors want to share a bot with other authors after an environment upgrade, you must add the authors as team owners in the team where the environment was created. You can't add authors as team owners if the **Teams Owner** security group was removed from the environment in the Power Platform admin center. When this bug is resolved, you'll be able to [share agents with other users](admin-share-bots) as you currently can in standard Dataverse environments.

Important

After an environment upgrade, qualified sessions will be considered as billed even if they don't use premium functionality such as premium connectors, non-Microsoft Teams channels, or Azure Framework extensibility. For more information, see the [Licensing guide](https://go.microsoft.com/fwlink/?linkid=2085130).
