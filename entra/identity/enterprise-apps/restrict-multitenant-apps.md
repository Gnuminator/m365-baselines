---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/restrict-multitenant-apps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DHdkoQR3j/H9xwfcFgYKZ+WRVfI="
last_modified: Sat, 05 Dec 2026 09:39:05 GMT
learn_updated_at: 2026-11-24T23:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/restrict-multitenant-apps
sha256: 83a42af7ead295e9fef1e5d661032af42f766b24b5abfed6250a8ef23a4c4bdf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restrict multitenant Microsoft Entra apps - Microsoft Entra ID

Applications that accept tokens from any Microsoft Entra tenant significantly expand their attack surface. When an app doesn't explicitly restrict which tenants it can authenticate, any external tenant - including one controlled by a bad actor - can attempt to obtain tokens and interact with the app. Microsoft recommends that applications explicitly constrain the tenants they trust, limiting authentication to a defined set of known tenants. This reduces lateral movement risk and helps ensure apps are only accessed from environments they're designed to operate in.

Tenant administrators can require applications in their tenant to declare the tenants they're allowed to authenticate from. When this control is enabled, going forward, applications in the tenant must specify an allow list of tenant IDs they'll operate in. Over time, this drives a more secure-by-default posture as apps are created or updated, ensuring tenant boundaries are explicitly enforced. Existing applications aren't automatically restricted when the policy is applied; administrators can accelerate risk reduction by identifying unrestricted apps and updating them to declare their allowed tenants.

## Restrict app audience

Multitenant apps can be restricted in the Microsoft 365 admin center.

For required roles and access instructions, see [Baseline security mode settings](/en-us/microsoft-365/baseline-security-mode/baseline-security-mode-settings#before-you-begin).

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com) and go to **Settings** &gt; **Org settings** &gt; **Security and Privacy**.
2. Select **Baseline Security Mode**, find the **New apps require assignment of the tenants allowed to access them** setting, and switch the toggle to **On**.

Apps can also be restricted using the [Microsoft Entra admin center](https://aka.ms/app-mgmt-policy-ux). For more information, see [Configure app management policies](configure-app-management-policies).

Enabling this setting blocks both new and existing apps from becoming multitenant without restrictions. You can gauge the impact of enabling this setting by identifying recent creations of multitenant apps. From the Microsoft 365 admin center:

1. In the Microsoft 365 admin center, go to **Settings** &gt; **Org settings** &gt; **Security and Privacy**.
2. Select **Baseline Security Mode** and find the **New apps require assignment of the tenants allowed to access them** setting.
3. Select **download report** to view recent multitenant app creations in your organization.

## Restrict existing app audiences

Blocking creation of new unrestricted apps doesn't affect existing apps. Existing apps that already allow any tenant can be identified using the Microsoft 365 admin center.

1. In the Microsoft 365 admin center, go to **Settings** &gt; **Org settings** &gt; **Security and Privacy**.
2. Select **Baseline Security Mode** and find the **New apps require assignment of the tenants allowed to access them** setting.
3. Select **download report** to view existing unrestricted multitenant apps.

Identify the tenants where an existing multitenant app operates before adding them to its audience restrictions. Existing application audiences can be restricted using the [Microsoft Entra admin center](https://entra.microsoft.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade/quickStartType%7E/null/sourceType/Microsoft_AAD_IAM), [Microsoft Graph PowerShell](/en-us/powershell/module/microsoft.graph.beta.applications/update-mgbetaapplication?view=graph-powershell-beta&amp;preserve-view=true), or the [Microsoft Graph API](/en-us/graph/api/resources/signinaudiencerestrictionsbase?view=graph-rest-beta&amp;preserve-view=true).
