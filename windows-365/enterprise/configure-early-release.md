---
source: https://learn.microsoft.com/windows-365/enterprise/configure-early-release
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "T4foD8VcuAzpazLBxDwydSM2ooA="
last_modified: Sat, 05 Dec 2026 08:16:01 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/configure-early-release
sha256: d7a10b6b89dd54c13c6fd8df65bc6f63c5e2779e51f728ca5c9b5142f808bb31
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Windows 365 Early Release (Preview)

This article explains how to change the Windows 365 service release setting from Standard Release, the default, to Early Release in a test or QA tenant. It also explains how to check the service release state of your Cloud PCs, validate each new service release, and return the tenant to Standard Release. For background on what Early Release is and when to use it, see [Windows 365 Early Release overview](early-release).

Important

Don't enable Early Release on a tenant that serves your production users. The setting applies to the entire tenant, so every user and Cloud PC in the tenant receives eligible service changes early. Configure Early Release only in a separate, secondary test, QA, or validation tenant, and keep your production tenant on Standard Release.

## Prerequisites

- A separate test, QA, or validation tenant that isn't your production tenant.
- Windows 365 licenses in that tenant. Early Release supports Windows 365 Enterprise, Frontline, Flex, Cloud Apps, Reserve, and Agents. Windows 365 Business isn't supported.
- An account in the test tenant that's assigned one of the following roles: Global Administrator, Intune Administrator, Windows 365 Administrator, or Cloud PC Administrator. Users with the Cloud PC Reader role can view the setting but can't change it. For more information, see [Role-based access control for Windows 365](role-based-access).
- Representative Cloud PCs, users, applications, and policies in the test tenant, and a baseline that confirms users can access and connect to those Cloud PCs before you change the setting.
- Access to the [Microsoft Intune admin center](https://intune.microsoft.com). Sign in with your test tenant administrator account.

## Set the tenant to Early Release

Every Windows 365 tenant is on Standard Release by default. Change the service release setting to Early Release only in your test tenant.

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com) with an account in your test tenant that has a supported role.
2. Select **Tenant administration** &gt; **Windows 365 administration** &gt; **Service release**.
3. Confirm that the current setting is **Standard release**.
4. Select **Edit**.
5. Select **Early release**.
6. Select **Update**.

After you update the setting, newly provisioned and reprovisioned Cloud PCs in the tenant are in Early Release.

## Check the service release state of Cloud PCs

Use the Cloud PC views to confirm which Cloud PCs are on Early Release while the transition completes.

1. In the Intune admin center, select **Devices** &gt; **Windows 365** &gt; **All Cloud PCs**.
2. If the **Service release** column isn't visible, select **Columns** and add **Service release**.
3. To view a single Cloud PC, select it and review its **Service release** information.

Start validation with new or reprovisioned Cloud PCs.

## Return the tenant to Standard Release

If you no longer want your test tenant to receive service changes early, change the setting back to the default.

1. In the Intune admin center, select **Tenant administration** &gt; **Windows 365 administration** &gt; **Service release**.
2. Select **Edit**.
3. Select **Standard release**.
4. Select **Update**.
