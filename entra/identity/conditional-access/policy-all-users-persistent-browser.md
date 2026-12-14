---
source: https://learn.microsoft.com/entra/identity/conditional-access/policy-all-users-persistent-browser
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "ZPBbw4ZhPIfqUQEtL1xaOrsPibg="
last_modified: Sat, 05 Dec 2026 09:53:16 GMT
learn_updated_at: 2026-04-07T22:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-all-users-persistent-browser
sha256: 4f971c962d1ada1b31a3105d085873382ff953e6372b5b3c432eb6088815308d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Require reauthentication with Conditional Access - Microsoft Entra ID

## Overview

Protect user access on unmanaged devices by preventing browser sessions from remaining signed in after the browser is closed and setting a sign-in frequency to 1 hour.

## User exclusions

Conditional Access policies are powerful tools. We recommend excluding the following accounts from your policies:

- **Emergency access** or **break-glass** accounts to prevent lockout due to policy misconfiguration. In the unlikely scenario where all administrators are locked out, your emergency access administrative account can be used to sign in and recover access.
    - More information can be found in the article, [Manage emergency access accounts in Microsoft Entra ID](../role-based-access-control/security-emergency-access).
- **Service accounts** and **Service principals**, such as the Microsoft Entra Connect Sync Account. Service accounts are noninteractive accounts that aren't tied to any specific user. They're typically used by backend services to allow programmatic access to applications, but they're also used to sign in to systems for administrative purposes. Calls made by service principals aren't blocked by Conditional Access policies scoped to users. Use Conditional Access for workload identities to define policies that target service principals.
    - If your organization uses these accounts in scripts or code, replace them with [managed identities](../managed-identities-azure-resources/overview).

## Template deployment

Organizations can deploy this policy by following the steps outlined below or by using the [Conditional Access templates](concept-conditional-access-policy-common).

## Create a Conditional Access policy

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Conditional Access Administrator](../role-based-access-control/permissions-reference#conditional-access-administrator).
2. Browse to **Entra ID** &gt; **Conditional Access** &gt; **Policies**.
3. Select **New policy**.
4. Give your policy a name. Create a meaningful standard for the names of your policies.
5. Under **Assignments**, select **Users or workload identities**.
    1. Under **Include**, select **All users**
    2. Under **Exclude**, select **Users and groups** and choose your organization's emergency access or break-glass accounts.
6. Under **Target resources** &gt; **Resources (formerly cloud apps)** &gt; **Include**, select **All resources (formerly 'All cloud apps')**.
7. Under **Conditions** &gt; **Filter for devices**, set **Configure** to **Yes**.
    1. Under **Devices matching the rule:**, set to **Include filtered devices in policy**.
    2. Under **Rule syntax** select the **Edit** pencil and paste the following expressing in the box, then select **Apply**.
        1. device.trustType -ne "ServerAD" -or device.isCompliant -ne True
    3. Select **Done**.
8. Under **Access controls** &gt; **Session**
    1. Select **Sign-in frequency**, specify **Periodic reauthentication**, and set the duration to **1** and the period to **Hours**.
    2. Select **Persistent browser session**, and set **Persistent browser session** to **Never persistent**.
    3. Select, **Select**
9. Confirm your settings and set **Enable policy** to **Report-only**.
10. Select **Create** to enable your policy.

After confirming your settings using [policy impact or report-only mode](concept-conditional-access-report-only#reviewing-results), move the **Enable policy** toggle from **Report-only** to **On**.
