---
source: https://learn.microsoft.com/entra/global-secure-access/tutorial-microsoft-traffic-tenant-restrictions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fNCc2h2IbKKazFQZQU5+706DVz0="
last_modified: Sat, 05 Dec 2026 09:50:59 GMT
learn_updated_at: 2026-06-30T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/tutorial-microsoft-traffic-tenant-restrictions
sha256: 042f4879984c28b90c1412b31da646509dd145556c60e788143eba32b57114e0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial: Configure universal tenant restrictions - Global Secure Access

Universal tenant restrictions enhance [tenant restrictions v2](../external-id/tenant-restrictions-v2) by using Global Secure Access to tag authentication traffic. When you enable universal tenant restrictions, Global Secure Access adds tenant restrictions v2 policy information to authentication-plane traffic for Microsoft Entra ID and Microsoft Graph.

In this tutorial, you learn how to:

- Recognize what universal tenant restrictions do and why they matter.
- Configure the underlying tenant restrictions v2 policy.
- Enable Global Secure Access signaling for tenant restrictions.
- Validate that sign-ins to unauthorized tenants are blocked.

## Key concepts

Universal tenant restrictions help prevent data exfiltration across browsers, devices, and networks by enabling Microsoft Entra ID, Microsoft accounts, and Microsoft applications to look up and enforce the associated tenant restrictions v2 policy.

Universal tenant restrictions support devices with the Global Secure Access client and remote network connectivity. This tutorial validates the experience with the Global Secure Access client.

## Step 1: Configure the tenant restrictions v2 policy

Universal tenant restrictions enforce the tenant restrictions v2 policy. Before you turn on signaling, define the default policy and any partner-specific exceptions.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as an administrator with the Security Administrator role.
2. Browse to **Entra ID** &gt; **External Identities** &gt; **Cross-tenant access settings**.
3. On the **Default settings** tab, configure the default tenant restrictions v2 policy. For example, block all external users and external apps.
4. On the **Organizational settings** tab, add any partner tenants that you want to allow and configure tenant restrictions v2 for those partners.

For step-by-step guidance, see [Set up tenant restrictions v2](../external-id/tenant-restrictions-v2).

## Step 2: Enable Universal tenant restrictions

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as an administrator with the Global Secure Access Administrator role.
2. Go to **Global Secure Access** &gt; **Settings** &gt; **Session Management**.
3. On the **Universal Tenant Restrictions** tab, turn on the **Enable Tenant Restrictions for Microsoft Entra ID and Microsoft Graph** toggle.

    [![Screenshot that shows the Enable Tenant Restrictions for Microsoft Entra ID and Microsoft Graph toggle enabled.](media/tutorial-microsoft-traffic/universal-tenant-restrictions.png)](media/tutorial-microsoft-traffic/universal-tenant-restrictions.png#lightbox)

Global Secure Access now adds tenant restrictions v2 headers to authentication-plane traffic for users who connect through the Microsoft traffic profile.

## Step 3: Validate authentication-plane protection

1. With the Global Secure Access client running, attempt to sign in using an identity from a different tenant that isn't on the allow list.
2. Confirm that Microsoft Entra ID blocks authentication to the external tenant.

    [![Screenshot that shows a Microsoft access blocked message stating that the user can't get there from here.](media/tutorial-microsoft-traffic/tenant-restrictions-blocked.png)](media/tutorial-microsoft-traffic/tenant-restrictions-blocked.png#lightbox)

## What you learned

In this exercise, you accomplished the following tasks:

- **Configured a tenant restrictions v2 policy:** You defined which external tenants your users can access.
- **Enabled Global Secure Access signaling for tenant restrictions:** Global Secure Access can tag authentication-plane traffic with tenant restrictions v2 policy information.
- **Validated authentication-plane protection:** You confirmed that an identity from a tenant not on the allow list was blocked.
