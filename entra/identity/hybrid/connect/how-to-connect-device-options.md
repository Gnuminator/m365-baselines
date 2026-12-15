---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-device-options
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nMoO0KPX761KvRHQ7OupS4ok5J0="
last_modified: Tue, 08 Dec 2026 19:52:43 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-device-options
sha256: d3db3d60a20636c8021f9692a525221c53495c2b670f11574d4147ab4aed7756
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect: Device options - Microsoft Entra ID

The following documentation provides information about the various device options available in Microsoft Entra Connect. You can use Microsoft Entra Connect to configure the following two operations:

- **Microsoft Entra hybrid join**: If your environment has an on-premises AD footprint and you want the benefits of Microsoft Entra ID, you can implement Microsoft Entra hybrid joined devices. These devices are joined both to your on-premises Active Directory, and your Microsoft Entra ID.
- **Device writeback**: Device writeback is used to enable Conditional Access based on devices to AD FS (2012 R2 or higher) protected devices

## Configure device options in Microsoft Entra Connect

1. Run Microsoft Entra Connect. In the **Additional tasks** page, select **Configure device options**. Click **Next**. ![Configure device options](media/how-to-connect-device-options/deviceoptions.png)

    The **Overview** page displays the details. ![Overview](media/how-to-connect-device-options/deviceoverview.png)

    Note

    The new Configure device options is available only in version 1.1.819.0 and newer.
2. After providing the credentials for Microsoft Entra ID, you can chose the operation to be performed on the Device options page. ![Device operations](media/how-to-connect-device-options/deviceoptionsselection.png)
