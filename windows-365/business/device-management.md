---
source: https://learn.microsoft.com/windows-365/business/device-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "p6wZH7prUy8Rtri/m6oy1RUftvA="
last_modified: Sat, 05 Dec 2026 04:42:43 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business/device-management
sha256: a51b19bf42e9f4ca4c2fd7107a37994ca0a952ae4c66f56eafcb60c00a31540b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage your Windows 365 Business Cloud PCs

You can remotely manage Windows 365 Business Cloud PCs by using the Microsoft 365 admin center or the [Windows App](https://windows.cloud.microsoft). Each supports several remote management actions. To use these remote actions, you must have the following Microsoft Entra role-based access role:

- Windows 365 administrator

As a user with one of the above admin roles assigned, you can manage Cloud PCs in your organization in various ways:

## Windows App

You can sign in using the [Windows App](https://windows.cloud.microsoft) to:

- [Add a user and assign a license](add-user-assign-licenses).
- [Assign or unassign licenses](assign-unassign-license).
- [Change organization default settings](change-organization-default-settings).
- [Use remote actions on Cloud PCs](remotely-manage-business-cloud-pcs).
- [Reset a user's password](reset-user-password).

## Microsoft 365 admin center

You can sign in to the [Microsoft 365 admin center](https://admin.microsoft.com) to [use remote actions on Cloud PCs](remotely-manage-business-cloud-pcs).

## Intune

Unlike Windows 365 Enterprise, Windows 365 Business Cloud PCs do not require Microsoft Intune. You can fully provision, license, and run remote actions on Business Cloud PCs using the [Windows App](https://windows.cloud.microsoft) experience or the Microsoft 365 admin center — no Intune subscription or MDM configuration is needed to get users up and running.

**However, if your organization already uses Intune (or wants the additional management capabilities it provides), Business Cloud PCs can be enrolled in Intune and managed alongside your physical Windows endpoints.** Once enrolled, you can use Intune to:

- Deploy and manage apps (including Microsoft 365 Apps) on Business Cloud PCs.
- Apply configuration profiles and compliance policies.
- Use the same management procedures you use for Windows 10/11 physical devices.

Note

Enrolling Windows 365 Business Cloud PCs in Intune does not unlock Windows 365 Enterprise–only capabilities such as custom images, provisioning policies, or Endpoint Analytics connection reports. Those remain exclusive to Windows 365 Enterprise.

To set up Intune management for Business Cloud PCs:

1. Ensure you meet the prerequisites — the Windows 365 Administrator role and an Intune license for each Cloud PC user. See [Intune Fundamentals](/en-us/mem/intune/fundamentals/licenses).
2. Confirm the MDM Authority in Intune is set to Intune MDM Authority in the https://intune.microsoft.com.
3. Turn on automatic enrollment for new Cloud PCs:
    - In the [Windows App](https://windows.cloud.microsoft), select Admin &gt; Update organization settings &gt; Setup tab, and enable Enroll new Cloud PCs in Microsoft Intune, or
    - In the Microsoft 365 admin center, go to Settings &gt; Org settings &gt; Services &gt; Windows 365, enable Enroll new Cloud PCs in Microsoft Intune, and select Save.

After enrollment, follow the standard Windows enrollment procedure used for Windows 10/11 devices in Intune.

**For full step-by-step guidance, see:**

- [Admins deploying apps to Windows 365 Business Cloud PCs](/en-us/windows-365/business/apps-install-admin) — the canonical doc for enabling Intune enrollment on Business Cloud PCs.
- [Enroll Windows devices in Intune](/en-us/intune/user-help/enrollment/enroll-windows) — the same enrollment procedure used for physical Windows 10/11 machines applies to Business Cloud PCs.
- [Device management overview for Cloud PCs](/en-us/windows-365/enterprise/device-management-overview) — overview of what management looks like in the Intune admin center once Cloud PCs are enrolled.

## Microsoft Graph

You can also use the Microsoft Graph APIs to manage Cloud PCs. For more information, see [Overview for Windows 365 Cloud PC on Microsoft Graph](/en-us/graph/cloudpc-concept-overview).
