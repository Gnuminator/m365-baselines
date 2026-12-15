---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/prepare/windows-autopatch-start-using-autopatch
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "g8WB+9D2eJBDgmexggxnyxbcXGg="
last_modified: Sat, 05 Dec 2026 09:00:43 GMT
learn_updated_at: 2026-11-18T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/prepare/windows-autopatch-start-using-autopatch
sha256: b9642d368fb38babe677a615f1fce42d8e2760d07e99d35a0e0af760ce235184
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Start using Windows Autopatch

Before deploying updates with Windows Autopatch, ensure you meet the [prerequisites](windows-autopatch-prerequisites). Use either Microsoft Intune or Microsoft Graph to manage updates with Windows Autopatch.

## Use Microsoft Intune for Windows Autopatch

Microsoft Intune provides a full-service management suite for Windows devices with Windows Autopatch embedded natively in that console.

### Patch compliance and velocity

Windows Autopatch aims to update 95% of devices by their [target compliance date](../manage/windows-autopatch-windows-quality-update-overview). That date is calculated based on when the content is offered and when the client is configured to finish the installation. Configure those settings in Intune using a [Windows Autopatch group](../manage/windows-autopatch-manage-autopatch-groups) or [Update Ring policy](../manage/windows-autopatch-update-rings).

To get secure as fast as possible, enable hotpatching on your devices. Full security updates are applied as soon as the content is installed, instead of waiting for a restart. Hotpatching often gets devices up to date days sooner. [Learn more about hotpatch updates](../manage/windows-autopatch-hotpatch-updates).

### Content controls

Windows Autopatch lets you control which Windows updates get deployed to your devices. For each content type, you can choose to either deploy those updates automatically or require manual approval.

Once content is approved for deployment, it’s best practice to roll it out gradually to your devices. That way, if an update causes an issue, you detect it early and can respond quickly.

The easiest way to set up a safe rollout and configure the approval strategy for a group of devices is to create a [Windows Autopatch group](../manage/windows-autopatch-manage-autopatch-groups). They help you do three things:

1. Distribute devices into Microsoft Entra groups on an ongoing basis.
2. Let you configure your approval strategy for different content types.
3. Let you configure your rollout schedule for each ring.

Alternatively, you can do the same things by creating individual policies for each content type:

- [Windows quality updates](../manage/windows-autopatch-windows-quality-update-overview)
- [Windows feature updates](../manage/windows-autopatch-windows-feature-update-overview)
- [Driver and firmware updates](../manage/windows-autopatch-manage-driver-and-firmware-updates)
- [Update rings](../manage/windows-autopatch-update-rings)

### Update reporting

Once a device is a member of a policy, Windows Autopatch provides reporting on [both quality and feature updates](../monitor/windows-autopatch-windows-quality-and-feature-update-reports-overview). Client devices reflect changes in [under four hours](../monitor/windows-autopatch-windows-quality-and-feature-update-reports-overview#about-data-latency). Reports allow you to see both trends over time and detailed status for each device. [Device alerts](../monitor/windows-autopatch-windows-quality-and-feature-update-reports-overview#about-data-latency) help you understand any issues preventing a device from updating.

## Windows Autopatch in Microsoft Graph

You can use Windows Autopatch programmatic controls to approve and schedule software updates through [Microsoft Graph API](/en-us/graph/use-the-api). Choose whether to call the API directly, through a [Graph SDK](/en-us/graph/sdks/sdks-overview), or integrate them with a management tool such as [Microsoft Intune](/en-us/mem/intune).

There are currently programmatic controls for the following features of Windows Autopatch:

1. [Windows quality updates](../manage/windows-autopatch-windows-quality-update-programmatic-controls)
2. [Windows feature updates](../manage/windows-autopatch-windows-feature-update-programmatic-controls)
3. [Driver and firmware updates](../manage/windows-autopatch-driver-and-firmware-update-programmatic-controls)
