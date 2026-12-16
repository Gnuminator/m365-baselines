---
source: https://learn.microsoft.com/copilot/manage/scheduled-prompts-environment
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "TgDdZKX2KYPMkw069hhbSfOGBg4="
last_modified: Mon, 14 Dec 2026 18:56:25 GMT
learn_updated_at: 2026-12-14T18:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts-environment
sha256: 1c5f78dc043f062b243e9c83905475510320f0b5248724a7123fca2a4ba0d625
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 Environment for Scheduled Prompts

Important

This article applies only to Power Platform scheduled prompts.

We are updating scheduled prompts. Scheduled prompts that use Power Platform retire on January 25, 2027. The new scheduling experience doesn't use the Microsoft 365 environment in Power Platform. The new experience processes and stores scheduled task data within the Microsoft 365 compliance boundary.

After January 25, 2027, the Microsoft 365 environment no longer supports scheduled prompts. To keep a schedule running, users must recreate it as a new scheduled task before that date. Scheduled tasks support up to 10 active and 50 total schedules per user.

This change doesn't result in data loss. Responses from earlier runs remain available in users' Copilot chat history. No administrator action or policy change is required.

The **Microsoft 365** environment is a production Power Platform environment. When users in your tenant first use legacy scheduled prompts, Power Platform automatically creates it. This environment supports runtime operations required by scheduled prompts. It's created and governed differently than typical environments. New scheduled tasks don't create or use this environment.

This article provides details about the environment's characteristics, behavior, permissions, and limitations. As a Power Platform or Microsoft 365 administrator, it can help you understand and manage the environment appropriately.

## Environment provisioning

When a user with a Copilot license uses scheduled prompts for the first time, Power Platform automatically creates the Microsoft 365 environment. It creates the environment in the region closest to the default region of your organization's Microsoft Entra tenant.

You don't need to take any manual steps to create this environment. It only creates one environment per tenant. The name appears as **Microsoft 365** in the Power Platform admin center.

If you delete the environment, and a user creates a scheduled prompt, Power Platform automatically recreates the environment.

## Permissions and access

### App and connection usage

Power Platform creates a security role for the environment named **Microsoft Copilot Actions Access**. It also assigns this role to the default team, which provides users with the permissions to use scheduled prompts.

Note

By default, users aren't given **Environment Maker** permissions.

Users don't have direct access to the following functionality:

- Create, execute, or share connections.
- Create apps, flows, custom connectors, dataflows, or bots.
- Runtime operations are strictly limited to Microsoft-owned apps.

### Data loss prevention (DLP)

The Microsoft 365 environment has a fixed DLP policy:

- All connectors are blocked, except for a set of connectors used by scheduled prompts that include:
    - Microsoft Copilot actions
    - Microsoft Teams
    - Outlook (Office 365 Outlook)

Important

Tenant-level and environment-level DLP policies don't apply to the **Microsoft 365** environment.

## Lifecycle and operations

Power Platform treats the **Microsoft 365** environment as a standard production environment with certain exceptions in lifecycle operations:

- Restore to same org
- Restore from backup
- Copy from other environments
- VNet/private link integration
- Identity configuration

## Frequently asked questions

### What triggers the creation of the Microsoft 365 environment?

Power Platform creates the environment when a Copilot-licensed user in the tenant uses scheduled prompts for the first time. New scheduled tasks don't trigger creation of this environment.

### What license or app does the user require?

The user must be assigned a Microsoft Copilot license with the Microsoft Copilot with Graph-grounded chat app for the user to be provisioned in the environment.

### Can I delete the Microsoft 365 environment?

Yes. As an admin, you can delete the Microsoft 365 environment through the Power Platform admin center. However, if a user uses scheduled prompts again, Power Platform automatically recreates the environment.

### Does this environment consume storage from my tenant's entitlement?

No. For any storage that this environment uses, Power Platform excludes it from your tenant's capacity calculations. It also doesn't appear on capacity pages.

### Can I apply custom DLP policies to this environment?

No. Power Platform governs this environment with a fixed DLP policy. Tenant or environment-level policies don't apply to this environment.

### Can users create custom apps, flows, or bots in this environment?

No. Power Platform blocks the creation of all apps, flows, and connections by default. It only permits runtime operations by Microsoft-owned apps.
