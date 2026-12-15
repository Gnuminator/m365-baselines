---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-delete-traffic-forwarding-profile
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0Kts/yZ0SjXesOwUNGx7hWsdh3Y="
last_modified: Sat, 05 Dec 2026 09:50:42 GMT
learn_updated_at: 2026-09-22T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-delete-traffic-forwarding-profile
sha256: 060e12d218791baacdc33c0f11beb235e9ce8f7383e938153500fd4323789c44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delete a Microsoft Entra Private Access traffic forwarding profile - Global Secure Access

You can delete a custom Private Access traffic forwarding profile when your organization no longer needs its acquisition rules or assignments.

Default traffic forwarding profiles are created by the service and can't be deleted. Deleted custom profiles can't be restored.

Important

Before deleting a custom profile, review its application, user, group, device, and device-platform assignments. Move any required configuration to another profile before you delete it.

## Prerequisites

To delete a custom Private Access traffic forwarding profile, you must have:

- A [Global Secure Access Administrator](../identity/role-based-access-control/permissions-reference#global-secure-access-administrator) role in Microsoft Entra ID.
- A custom Private Access traffic forwarding profile.

## Delete a custom profile

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a Global Secure Access Administrator.
2. Browse to **Global Secure Access** &gt; **Connect** &gt; **Traffic forwarding**.
3. Select the custom Private Access traffic forwarding profile that you want to delete.
4. Select **Delete** from the command bar.

    ![Screenshot of a custom Private Access traffic forwarding profile with Delete highlighted.](media/how-to-delete-traffic-forwarding-profile/delete-private-access-profile.png)
5. Review the confirmation, and then confirm the deletion.

The deleted profile no longer applies to its assigned users or devices.
