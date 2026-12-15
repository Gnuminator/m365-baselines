---
source: https://learn.microsoft.com/entra/identity/conditional-access/migrate-approved-client-app
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "zvcEP/ChBqoOhhfcRYvYWwRMW8I="
last_modified: Sat, 05 Dec 2026 09:53:14 GMT
learn_updated_at: 2026-05-30T07:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/conditional-access/migrate-approved-client-app
sha256: 960386f05cc85c130c4b9cd8015eefd4b88bfa7419716defbe29ed488ce33220
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Migrate approved client app to application protection policy in Conditional Access - Microsoft Entra ID

## Overview

In this article, you learn how to migrate from the "Require approved client app" Conditional Access grant control to the "Require app protection policy" grant control. App protection policies provide the same data loss and protection as approved client app policies, but with other benefits. For more information about the benefits of using app protection policies, see the article [App protection policies overview](/en-us/mem/intune/apps/app-protection-policy).

The **Require approved client app** grant retirement date is extended from March 2026 to June 30, 2026. Organizations must transition all current Conditional Access policies that use **only** the **Require approved client app** grant to **Require approved client app** **or** **Require app protection policy** by June 2026. Additionally, for any new Conditional Access policy, **only** apply the **Require app protection policy** grant.

Important

On **June 30, 2026**, the Conditional Access **Require approved client app** control in Microsoft Entra and any Conditional Access policies that include the approved client app grant control move to a read-only state. Admins can no longer create new policies or edit existing ones that use this control. Admins can still disable or delete existing policies. Existing policies continue to be enforced for end users as long as they remain enabled.

## Edit an existing Conditional Access policy

Require approved client apps or app protection policy with mobile devices

The following steps make an existing Conditional Access policy require an approved client app or an app protection policy when using an iOS/iPadOS or Android device. This policy works in tandem with an app protection policy created in Microsoft Intune.

Organizations can choose to update their policies using the following steps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Conditional Access Administrator](../role-based-access-control/permissions-reference#conditional-access-administrator).
2. Browse to **Entra ID** &gt; **Conditional Access** &gt; **Policies**.
3. Select a policy that uses the approved client app grant.
4. Under **Access controls** &gt; **Grant**, select **Grant access**.
    1. Select **Require approved client app** and **Require app protection policy**.
    2. Under **For multiple controls**, select **Require one of the selected controls**.
5. Confirm your settings and set **Enable policy** to **Report-only**.
6. Select **Create** to enable your policy.

After confirming your settings using [policy impact or report-only mode](concept-conditional-access-report-only#reviewing-results), move the **Enable policy** toggle from **Report-only** to **On**.

Repeat the previous steps on all of your policies that use the approved client app grant.

Warning

Not all applications that are supported as approved applications support application protection policies. For a list of some common client apps, see [App protection policy requirement](concept-conditional-access-grant#require-app-protection-policy). If your application isn't listed there, contact the application developer.

## Create a Conditional Access policy

Require app protection policy with mobile devices

The following steps help create a Conditional Access policy requiring an approved client app or an app protection policy when using an iOS/iPadOS or Android device. This policy works in tandem with an [app protection policy created in Microsoft Intune](/en-us/mem/intune/apps/app-protection-policies).

Organizations can choose to deploy this policy using the following steps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Conditional Access Administrator](../role-based-access-control/permissions-reference#conditional-access-administrator).
2. Browse to **Entra ID** &gt; **Conditional Access** &gt; **Policies**.
3. Select **New policy**.
4. Give your policy a name. Create a meaningful standard for the names of your policies.
5. Under **Assignments**, select **Users or workload identities**.
    1. Under **Include**, select **All users**.
    2. Under **Exclude**, select **Users and groups** and exclude at least one account to prevent yourself from being locked out. If you don't exclude any accounts, you can't create the policy.
6. Under **Target resources** &gt; **Resources (formerly cloud apps)** &gt; **Include**, select **All resources (formerly 'All cloud apps')**.
7. Under **Conditions** &gt; **Device platforms**, set **Configure** to **Yes**.
    1. Under **Include**, **Select device platforms**.
    2. Choose **Android** and **iOS**.
    3. Select **Done**.
8. Under **Access controls** &gt; **Grant**, select **Grant access**.
    1. Select **Require approved client app** and **Require app protection policy**.
        1. Under **For multiple controls**, select **Require one of the selected controls**.
9. Confirm your settings and set **Enable policy** to **Report-only**.
10. Select **Create** to enable your policy.

After confirming your settings using [policy impact or report-only mode](concept-conditional-access-report-only#reviewing-results), move the **Enable policy** toggle from **Report-only** to **On**.

Note

If an app doesn't support **Require app protection policy**, end users trying to access resources from that app are blocked.
