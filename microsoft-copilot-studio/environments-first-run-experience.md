---
source: https://learn.microsoft.com/microsoft-copilot-studio/environments-first-run-experience
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bwkjeAblos0pHyupc0asm1K3xOE="
last_modified: Fri, 04 Dec 2026 04:03:59 GMT
learn_updated_at: 2026-11-23T19:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/environments-first-run-experience
sha256: 50d149123cc9c6bb1d4eb8150d927d4c79ef3f2e4f31da802a8a18a2c9a6659c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Work with Power Platform environments - Microsoft Copilot Studio

By using Copilot Studio, you can create agents in different environments and easily switch between them.

An environment is a space to store, manage, and share your organization's business data. You store the agents you create in an environment. You also store apps and flows in environments. Environments might have different roles, security requirements, and target audiences. Each environment is created in a separate location. Learn more in:

- [Data locations](data-location)
- [Power Platform environments overview](/en-us/power-platform/admin/environments-overview)
- [Power Platform environment routing](/en-us/power-platform/admin/default-environment-routing)

## Use environments

Many strategies exist for using multiple environments. For example, you can:

- Create separate environments that correspond to specific teams or departments in your company, each containing the relevant data and agents for its audience.
- Create separate environments for different global branches of your company.
- Create separate environments to satisfy data residency requirements.

You can also [enable maker welcome content for your environments](/en-us/power-platform/admin/welcome-content), and [configure environment routing](/en-us/power-platform/admin/default-environment-routing?tabs=ppac) in the Power Platform admin center.

You can also build all your agents in a single environment if you don't need or want to use different ones.

Note

Use a non-default production environment for agents that you want to deploy to production. Learn more in [Power Platform environments overview](/en-us/power-platform/admin/environments-overview#types-of-environments).

## Create a new environment for your agents

When you first sign in and create a new agent, the portal creates a default environment for you.

You can, however, create more environments as needed by using the [Power Platform admin center](/en-us/power-platform/admin/create-environment).

1. Sign in to [Power Platform admin center](https://admin.powerplatform.com) by using your work account. Use the same Microsoft Entra tenant that you use for Copilot Studio.
2. On the side bar, select **Manage**.
3. Select **Environments**.
4. Select **New**. The **New environment** pane opens. Provide the following information:

    1. **Name**: Specify a unique name for the environment.
    2. **Region**: Select the [support data region](data-location) where you want the environment to be created.
    3. **Get new features early**: Set this option to **Yes** to receive early access to new features.
    4. **Type**: Select the environment type.

        Note

        A production environment is intended for production scenarios and isn't subject to the same restrictions as a trial environment. If you're trying out Copilot Studio for free, make sure you set the environment to **Trial**. The standard limitations for trial environments apply.
    5. **Purpose**: Provide a description of the environment's purpose.
    6. **Add a Dataverse data store?**: Set this option to **Yes** to add a Dataverse data store to the environment.
    7. **Pay-as-you-go-with Azure**: Set this option to **Yes** to enable pay-as-you-go billing for the environment.
    8. Select **Next**.

    Note

    You must create the environment in a supported region. Learn more in [data locations](data-location).
5. Specify the details of the Dataverse data store, such as the language, currency type, and security group, and then select **Save**. This operation takes you back to the **Environments** tab.
6. Select **Refresh** to see the new environment. It might take a few minutes before the environment becomes available.

After the environment is created, you can return to [Copilot Studio](https://copilotstudio.microsoft.com/) and use the environment to create a new agent.

## Create an agent in an existing environment

Select the environment in the environment switcher on the top menu bar.

## Create an agent in an existing environment where you don't have access

To create an agent in an environment, you need access to the environment. If you don't have access, you need to be a system administrator or contact the system administrator to grant access. Then, complete the following steps:

1. Create an agent in the environment. This step installs the necessary Copilot Studio solutions.
2. [Assign the security role of "agent author" to yourself](/en-us/power-platform/admin/create-users-assign-online-security-roles#assign-a-security-role-to-a-user) in the environment.
3. Return to [Copilot Studio](https://copilotstudio.microsoft.com) and create an agent in the environment.

## Trial environments

When you trial Copilot Studio, you can create trial environments that expire after 30 days. When the environment expires, all the agents in the environment are deleted. This deletion causes all the data associated with the agent, including any flows and resources you're using, to be lost.

If you created your own environment and selected **Trial** as the environment type, you receive email messages shortly before the environment expires. In Copilot Studio, you also see a notification if you have agents created in a trial environment that's going to expire in less than two weeks.

Important

There's a difference between an expiring environment and an expiring license. If your license is expiring, you can [extend it without losing any data](requirements-licensing-subscriptions#sign-up-for-a-copilot-studio-trial).

## Converting a trial environment to a production environment

When using a trial environment and you want to retain the agents for longer than 30 days, you must [convert the trial environment to a production environment](/en-us/power-platform/admin/trial-environments#convert-a-trial-environment-to-production).

## Supported operations

Copilot Studio supports the following environment lifecycle operations, as described in [Power Platform environments overview](/en-us/power-platform/admin/environments-overview):

- [Back up and restore](/en-us/power-platform/admin/backup-restore-environments)
- [Delete](/en-us/power-platform/admin/delete-environment)
- [Recover](/en-us/power-platform/admin/recover-environment)
- [Copy](/en-us/power-platform/admin/copy-environment)
- [Reset](/en-us/power-platform/admin/reset-environment)

The following operation isn't supported:

- [Move](/en-us/power-platform/admin/move-environment-tenant)

## Known issues with creating an agent

When you're creating an agent, you might encounter the following issues.

### Insufficient permissions for the selected environment

In this case, you see this error: "You don't have permissions to any environments. Get access from an administrator."

You need to [create a new environment](environments-first-run-experience). Use that environment to create your agent.

### The environment doesn't appear in the drop-down menu of Copilot Studio

Your environment might not appear in the drop-down menu due to one of the following causes:

- The environment doesn't have a database created. To resolve this issue, go to https://admin.powerplatform.com to [create a database in your environment](/en-us/power-platform/admin/create-database).
- The environment is created in an unsupported region. Learn more in [data locations](data-location).

Important

Copilot Studio doesn't show the **Microsoft Copilot Chat** environment because it isn't meant for agent creation in full Copilot Studio. This environment is meant for billing management for Microsoft 365 scenarios. You shouldn't build agents in this environment.

## Related information

- [Power Platform - Environments overview](/en-us/power-platform/admin/environments-overview)
- [Power Platform - Configure environment security](/en-us/power-platform/admin/database-security)
