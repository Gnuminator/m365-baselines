---
source: https://learn.microsoft.com/entra/identity-platform/troubleshoot-required-resource-access-limits
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "7XFkpuFrz3Kkz7oXbr3R4S8M1/k="
last_modified: Sat, 05 Dec 2026 09:52:13 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity-platform/troubleshoot-required-resource-access-limits
sha256: 2aaa2395ad2a8640013b9869badb9fff3a6fbb40fd28d92eaab5fb295c57354b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting the configured permissions limits - Microsoft identity platform

The `RequiredResourceAccess` collection (RRA) on an application object contains all the configured API permissions that an app requires for its default consent request. This collection has various limits depending on which types of identities the app supports. For more information on the limits for supported account types, see [Validation differences by supported account types](supported-accounts-validation).

The limits on maximum permissions were updated in May 2022, so some apps may have more permissions in their RRA than are now allowed. In addition, apps that change their supported account types after configuring permissions may exceed the limits of the new setting. When apps exceed the configured permissions limit, no new permissions may be added until the number of permissions in the `RequiredResourceAccess` collection is brought back under the limits.

This document offers additional information and troubleshooting steps to resolve this issue.

## Identifying when an app has exceeded the `RequiredResourceAccess` limits

In general, all applications with more than 400 permissions have exceeded the configuration limits. Apps may also be subject to lower limits if they support sign-in for personal Microsoft accounts (MSA). An app that has exceeded the permission limits will receive the following error when trying to add more permissions in the Azure portal:

>
> `Failed to save permissions for <AppName>. This configuration exceeds the global application object limit. Remove some items and retry your request.`

## Resolution steps

If the application isn't needed anymore, the first option you should consider is to delete the app registration entirely. (You can [restore recently deleted applications](../architecture/recover-from-deletions#applications-and-service-principals), in case you discover soon afterwards that it was still needed.)

If you still need the application or are unsure, the following steps will help you resolve this issue:

1. **Remove duplicate permissions.** In some cases, the same permission is listed multiple times. Review the required permissions and remove permissions that are listed two or more times. See the related PowerShell script on the additional resources section of this article.
2. **Remove unused permissions.** Review the permissions required by the application and compare them to what the application or service does. Remove permissions that are configured in the app registration, but which the application or service doesn’t require. For more information on how to review permissions, see [Review application permissions](../identity/enterprise-apps/manage-application-permissions)
3. **Remove redundant permissions.** In many APIs, including Microsoft Graph, some permissions aren't necessary when other more privileged permissions are included. For example, the Microsoft Graph permission User.Read.All (read all users) isn't needed when an application also has User.ReadWrite.All (read, create and update all users). To learn more about Microsoft Graph permissions, see [Microsoft Graph permissions reference](/en-us/graph/permissions-reference).

## Frequently asked questions (FAQ)

### *Why has Microsoft revised the limit on total permissions?*

This limit is important for two reasons:

- To help prevent an app from being configured to require more permissions than can be granted during consent.
- To keep the total size of the app registration within the limits required for stability and performance of the underlying storage platform.

### *What will happen if I don’t do anything?*

If your app exceeds the total permissions limit, you'll no longer be able to increase the total number of required permissions for your application.

### *Does the limit change how many permissions my application can be granted?*

No. This limit affects only the list of requested API permissions configured on the app registration. This is different from the list of permissions that have been granted to your application.

Even if it isn't listed in the required API permissions list, a delegated permission can still be requested dynamically by an application. Both delegated permissions and app roles (application permissions) can also be granted directly, using Microsoft Graph API or Microsoft Graph PowerShell.

### *Can the limit be raised for my application?*

No, the limit can't be raised for individual applications or organizations.

### *Are there other limits on the list of required API permissions?*

Yes. The limits can vary depending on the supported account types for the app. Apps that support personal Microsoft Accounts for sign-in (for example, Outlook.com, Hotmail.com, Xbox Live) generally have lower limits. See [Validation differences by supported account types](supported-accounts-validation) to learn more.
