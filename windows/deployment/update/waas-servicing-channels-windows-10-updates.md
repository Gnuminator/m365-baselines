---
source: https://learn.microsoft.com/windows/deployment/update/waas-servicing-channels-windows-10-updates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vW1PaXHVtHsq85yngEVItFhcyn0="
last_modified: Sat, 05 Dec 2026 09:00:12 GMT
learn_updated_at: 2025-12-09T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/waas-servicing-channels-windows-10-updates
sha256: 6f94656a9d06a3b848c75360898497aa5a048e35223cb8eb0a5ddcb74356ebbe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign devices to servicing channels for updates

>
> **Looking for consumer information?** See [Windows Update: FAQ](https://support.microsoft.com/help/12373/windows-update-faq)

Tip

If you're not familiar with the servicing or release channels, read [Servicing Channels](waas-overview#servicing-channels) first.

The General Availability Channel is the default servicing channel for all Windows 10 and Windows 11 devices except devices with the LTSC edition installed. The following table shows the servicing channels available to each edition.

| Edition | General Availability Channel | Long-Term Servicing Channel | Insider Program |
| --- | --- | --- | --- |
| Home | No | No | Yes |
| Pro | Yes | No | Yes |
| Enterprise | Yes | No | Yes |
| Enterprise LTSC | No | Yes | No |
| Pro Education | Yes | No | Yes |
| Education | Yes | No | Yes |

Note

The LTSC edition is only available through the [Microsoft Volume Licensing Center](https://www.microsoft.com/Licensing/servicecenter/default.aspx).

Note

Devices will automatically receive updates from the General Availability Channel, unless they are configured to receive preview updates through the Windows Insider Program.

## Enroll devices in the Windows Insider Program

To get started with the Windows Insider Program for Business, follow these steps:

1. On the [Windows Insider](https://www.microsoft.com/windowsinsider/for-business-getting-started) website, select **Register** to register your organizational Microsoft Entra account.
2. Follow the prompts to register your tenant. **Note:** The signed-in user needs to be a **Global Administrator** of the Microsoft Entra domain in order to be able to register.
3. Make sure the **Allow Telemetry** setting is set to **2** or higher.
4. For Windows devices, set policies to manage preview builds and their delivery:

The **Manage preview builds** setting gives administrators control over enabling or disabling preview build installation on a device. You can also decide to stop preview builds once the release is public.

- Group Policy: **Computer Configuration/Administrative Templates/Windows Components/Windows Update/Windows Update for Business** - *Manage preview builds*
- MDM: **Update/ManagePreviewBuilds**

The **Branch Readiness Level** settings allow you to choose between preview flight rings, and allows you to defer or pause the delivery of updates.

- Group Policy: **Computer Configuration/Administrative Templates/Windows Components/Windows Update/ Windows Update for Business** - *Select when Preview Builds and feature updates are received*
- MDM: **Update/BranchReadinessLevel**

For more information, see [Windows Insider Program for Business](/en-us/windows-insider/business/register).

## Block access to Windows Insider Program

To prevent devices in your organization from being enrolled in the Insider Program for early releases of Windows 10:

- Group Policy: Computer Configuration\Administrative Templates\Windows Components\Data Collection and Preview Builds\**Toggle user control over Insider builds**
- MDM: Policy CSP - [System/AllowBuildPreview](/en-us/windows/client-management/mdm/policy-configuration-service-provider#System_AllowBuildPreview)

Important

Starting with Windows 10, version 1709, this policy is replaced by **Manage preview builds** policy.

- Group Policy: **Computer Configuration/Administrative Templates/Windows Components/Windows Update/Windows Update for Business** - *Manage preview builds*
- MDM: **Update/ManagePreviewBuilds**
