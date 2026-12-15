---
source: https://learn.microsoft.com/windows/deployment/update/waas-integrate-wufb
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "usVtFs8zq6BOaCMOgJnYqJcrFLo="
last_modified: Fri, 04 Dec 2026 09:40:38 GMT
learn_updated_at: 2025-10-02T15:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/waas-integrate-wufb
sha256: e4074e02b88b8b0bd746a345a9bae6f2a05adaab58566bc193b1183d27d59b62
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Integrate Windows Update client policies

>
> **Looking for consumer information?** See [Windows Update: FAQ](https://support.microsoft.com/windows/windows-update-faq-8a903416-6f45-0718-f5c7-375e92dddeb2).

You can integrate Windows Update client policy deployments with existing management tools such as Windows Server Update Services (WSUS) and Microsoft Configuration Manager.

Tip

This feature was formerly known as *Windows Update for Business*.

## Integrate Windows Update client policies with Windows Server Update Services

For Windows 10, version 1607 and later, devices can be configured to receive updates from both Windows Update (or Microsoft Update) and Windows Server Update Services (WSUS). When using both WSUS and Windows Update client policies:

- Devices receive their Windows content from Microsoft and defer these updates according to Windows Update client policies
- All other content synced from WSUS will be directly applied to the device; that is, updates to products other than Windows won't follow your deferral policies.

### Configuration example #1: Deferring Windows Update updates with other update content hosted on WSUS

**Configuration:**

- Device is configured to defer Windows quality updates using Windows Update client policies
- Device is also configured to be managed by WSUS
- Device isn't configured to enable Microsoft Update (**Update/AllowMUUpdateService** = not enabled)
- Admin has opted to put updates to Office and other products on WSUS
- Admin has also put third-party drivers on WSUS

| Content | Metadata source | Payload source | Deferred? |
| --- | --- | --- | --- |
| Updates to Windows | Windows Update | Windows Update | Yes |
| Updates to Office and other products | WSUS | WSUS | No |
| Third-party drivers | WSUS | WSUS | No |

![diagram of content flow](images/wufb-config1a.png)

### Configuration example #2: Excluding drivers from Windows quality updates using Windows Update client policies

**Configuration:**

- Device is configured to defer Windows quality updates and to exclude drivers from Windows Update quality updates (**ExcludeWUDriversInQualityUpdate** = enabled)
- Device is also configured to be managed by WSUS
- Admin has opted to put Windows Update drivers on WSUS

| Content | Metadata source | Payload source | Deferred? |
| --- | --- | --- | --- |
| Updates to Windows (excluding drivers) | Windows Update | Windows Update | Yes |
| Updates to Office and other products | WSUS | WSUS | No |
| Drivers | WSUS | WSUS | No |

![diagram of content flow 2](images/wufb-config2.png)

### Configuration example #3: Device configured to receive Microsoft updates

**Configuration:**

- Device is configured to defer quality updates using Windows Update client policies and to be managed by WSUS
- Device is configured to **receive updates for other Microsoft products** along with updates to Windows (**Update/AllowMUUpdateService** = enabled)
    - For a list of other Microsoft products that might be updated, see [Update other Microsoft products](update-other-microsoft-products).
- Admin has also placed Microsoft Update, non-Microsoft, and locally published update content on the WSUS server

In this example, the deferral behavior for updates to Office and other non-Windows products is slightly different than if WSUS weren't enabled.

- In a non-WSUS case, these updates would be deferred just as any update to Windows would be.
- However, with WSUS also configured, these updates are sourced from Microsoft but deferral policies aren't applied.

| Content | Metadata source | Payload source | Deferred? |
| --- | --- | --- | --- |
| Updates to Windows (excluding drivers) | Microsoft Update | Microsoft Update | Yes |
| Updates to Office and other products | Microsoft Update | Microsoft Update | No |
| Drivers, third-party applications | WSUS | WSUS | No |

![diagram of content flow 3](images/wufb-config3a.png)

Note

Because the admin enabled **Update/AllowMUUpdateService**, placing the content on WSUS was not needed for the particular device, as the device will always receive Microsoft Update content from Microsoft when configured in this manner.

## Integrate Windows Update client policies with Microsoft Configuration Manager

For Windows 10, version 1607, organizations already managing their systems with a Configuration Manager solution can also have their devices configured for Windows Update client policies (that is, setting deferral policies on those devices). Such devices are visible in the Configuration Manager console, however they appear with a detection state of **Unknown**.

[![Example of unknown devices.](images/wufb-sccm.png)](images/wufb-sccm.png#lightbox)

For more information, see [Integration with Windows Update client policies](/en-us/mem/configmgr/sum/deploy-use/integrate-windows-update-for-business-windows-10).
