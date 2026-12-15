---
source: https://learn.microsoft.com/windows-365/enterprise/overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "dux6HH/P1XrMsnfOyJKgixqwkM8="
last_modified: Fri, 04 Dec 2026 08:29:42 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/overview
sha256: a6efae0bb68a79161f665585bbb0c61ea6bed4a4b653fc154afc7f9d8ea0203b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is Windows 365 Enterprise?

Windows 365 Enterprise is a cloud-based service that automatically creates a new type of Windows virtual machine (Cloud PCs) for your end users. It provides the productivity, security, and collaboration benefits of Microsoft 365. Windows 365 Enterprise uses:

- [Microsoft Intune](/en-us/mem/) to manage the Cloud PCs.
- Microsoft Entra ID for identity and access control.
- Azure Virtual Desktop for remote connectivity.

Each Cloud PC is assigned to an individual user and is their dedicated Windows device. Assigning a Cloud PC to a user is just like assigning an Exchange Online mailbox to a user. When a [Windows 365 license](https://www.microsoft.com/windows-365/enterprise/compare-plans-pricing) is assigned to a user:

- Provisioning of a new Cloud PC automatically starts.
- The Cloud PC is enrolled into Microsoft Intune.

With the Windows 365 service, you can:

- Automatically provision on-demand Windows Enterprise Cloud PCs for your users. [Provisioning](provisioning) is the automatic creation of Cloud PCs for your end users. After you set up Cloud PC support in Microsoft Intune, a Cloud PC is automatically provisioned whenever you assign a user with a Cloud PC license to an appropriate Microsoft Entra user group. To set up Cloud PC support, you’ll:

    - [Optional] Create [Azure network connections](azure-network-connections), which are links between the Cloud PCs and your on-premises resources.
    - Choose a built-in, optimized Windows [image](device-images) (or create your own) to use as the basis for each Cloud PC.
- Manage your Cloud PCs like your organization’s other devices in [Microsoft Intune](https://go.microsoft.com/fwlink/?linkid=2109431). Based on your configuration, Cloud PCs are either:

    - Joined to your enterprise Active Directory domain and synced to Microsoft Entra ID.
    - Directly joined to Microsoft Entra ID.

    Regardless of the join type, your Cloud PCs are fully managed by Microsoft Intune. Windows 365 is fully integrated into the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431). Cloud PCs are seamlessly managed in Microsoft Intune like any other supported device, including configuration, apps, and updates.
- [Configure provisioning policies](create-provisioning-policy) to create custom Cloud PC configurations.
- Use device groups, policies, and security baselines to customize your Cloud PC configurations to support different user needs.
- Pre-install [apps](app-overview) in your custom Cloud PC image and push more apps to them through Microsoft Intune.

### Other versions of Windows 365

There are other versions available for Windows 365. For more information, see [What is Windows 365?](../overview).

## What is a Cloud PC?

A Cloud PC is a highly available, optimized, and scalable virtual machine that gives end users a rich Windows desktop experience. The Windows 365 service hosts it, and you can access it from anywhere, on any device.

In Windows 365 Enterprise, Business, and Government, end users have a 1:1 relationship with their Cloud PC. It’s their own personal PC in the cloud. With [Windows 365 Flex](/en-us/windows-365/enterprise/introduction-windows-365-flex), multiple users can nonconcurrently access a single Cloud PC.

Users can connect to their Cloud PC by using [windows365.microsoft.com](https://windows365.microsoft.com/). [Browser and app-based access](/en-us/windows-365/end-user-access-cloud-pc) is available for Windows, Mac, iOS, and Android devices. Desk-based users can also use [Windows 365 Link](/en-us/windows-365/link/) to connect securely to your Windows 365 Cloud PC in seconds.

### Creating a Cloud PC

The Windows 365 service automatically creates Cloud PCs when you assign a Windows 365 license to an end user in an appropriate Microsoft Entra user group.

Admins don't manually create Cloud PCs.

## Billing

Cloud PCs are billed in a per-user per-month cost model. This model means your organization doesn’t have to manage the variability of compute and storage costs of a traditional hosted desktop model.

By default, Cloud PCs are joined to your enterprise Active Directory domain, synced to Microsoft Entra ID, and fully managed by Microsoft Intune.

## Microsoft 365 Lighthouse

Managed Server Providers (MSPs) can manage Cloud PCs in Microsoft 365 Lighthouse for their customer tenants. For more information, see [Windows 365 (Cloud PCs) page overview](/en-us/microsoft-365/lighthouse/m365-lighthouse-win365-page-overview).
