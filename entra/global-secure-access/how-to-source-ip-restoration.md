---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-source-ip-restoration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Y2c7y7XAKbsv/euY0Yo9ZGlr+DU="
last_modified: Sat, 05 Dec 2026 09:50:47 GMT
learn_updated_at: 2026-06-22T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-source-ip-restoration
sha256: 5cf701c955f5b2573afc001ce7cabc218c809deedbbc3166494732f62e8cdc14
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable Source IP Restoration with Global Secure Access - Global Secure Access

When you use cloud-based network proxy and SSE solutions, they abstract the original source IP of the user from the service that the user connects to. Instead, the service detects the user's IP address as the egress address of the cloud-based network proxy. While this abstraction helps with privacy-related concerns in consumer scenarios, not having the original source IP information makes it difficult to achieve enterprise security goals. For example, without an actual client egress IP address, you can't apply Microsoft Entra ID Conditional Access policies based on your organization's well-known IP addresses, and audit logs don't reflect accurate location information.

Source IP restoration is part of the Adaptive Access feature of Microsoft Entra Internet Access for Microsoft Services. Source IP restoration detects and securely communicates the original egress IP address of the end user to Microsoft Entra ID and Microsoft Graph, bringing the following benefits to your organization:

- You can continue to enforce IP-based location policies in [Microsoft Entra ID Conditional Access](/en-us/azure/active-directory/conditional-access/overview).
- It improves the accuracy of risk detection in [Microsoft Entra ID Protection risk detections](/en-us/entra/id-protection/concept-identity-protection-risks).
- It elevates your threat detection and response by recording accurate source IP in [Microsoft Entra sign-in logs](/en-us/azure/active-directory/reports-monitoring/concept-all-sign-ins) and in [Microsoft Entra audit logs](/en-us/entra/identity/monitoring-health/concept-audit-logs).

## Prerequisites

- Administrators who configure source IP restoration settings must have one of the following role assignments:
    - The [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference)
    - The [Global Administrator role](/en-us/azure/active-directory/roles/permissions-reference)
- The product requires Microsoft Entra ID P1 licenses. For details, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).
- You must enable the [Microsoft Traffic Profile](concept-microsoft-traffic-profile) to use source IP restoration.

### Known limitations

For detailed information about known issues and limitations, see [Known limitations for Global Secure Access](reference-current-known-limitations).

## Enable Global Secure Access signaling for Microsoft Entra ID and Microsoft Graph

Note

Source IP restoration is now enabled by default for new tenants. If you enabled Global Secure Access features in your tenant before June 2025, you might need to explicitly enable source IP restoration.

To enable the required setting to allow source IP restoration, an administrator must take the following steps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Secure Access Administrator](/en-us/azure/active-directory/roles/permissions-reference#global-secure-access-administrator).
2. Browse to **Global Secure Access** &gt; **Settings** &gt; **Session management** &gt; **Adaptive Access**.
3. Select the toggle to **Enable Conditional Access Signaling for Microsoft Entra ID**.

By using this functionality, Microsoft Entra ID and Microsoft Graph receive the public egress source IP address of the user.

[![Screenshot showing the toggle to enable Conditional Access Signaling for Microsoft Entra ID.](media/how-to-source-ip-restoration/enable-conditional-access-signaling.png)](media/how-to-source-ip-restoration/enable-conditional-access-signaling.png#lightbox)

Caution

If you create Conditional Access policies based on IP location checks, and you disable Global Secure Access signaling, you might unintentionally block targeted end users from accessing the resources. If you must disable this feature, first delete any corresponding Conditional Access policies.

## Sign-in log behavior

To see source IP restoration in action, administrators can take the following steps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Security Reader](/en-us/azure/active-directory/roles/permissions-reference#security-reader).
2. Browse to **Entra ID** &gt; **Users** &gt; select one of your test users &gt; **Sign-in logs**.
3. When you enable source IP restoration, you see IP addresses that include the user's actual IP address.
    - When you disable source IP restoration, you can't see the user's actual IP address.

Sign-in log data might take some time to appear. This delay is normal because the data undergoes some processing before it appears.

[![Screenshot of the sign-in logs showing events with source IP restoration on, then off, then on again.](media/how-to-source-ip-restoration/user-log-data.png)](media/how-to-source-ip-restoration/user-log-data.png#lightbox)
