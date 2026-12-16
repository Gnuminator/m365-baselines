---
source: https://learn.microsoft.com/microsoft-365-apps/deploy/use-the-office-deployment-tool-to-install-volume-licensed-editions-of-visio-2016
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "v5WJBq8s9JefPKSPzinM/bT+yik="
last_modified: Sat, 05 Dec 2026 21:07:38 GMT
learn_updated_at: 2026-07-11T03:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/use-the-office-deployment-tool-to-install-volume-licensed-editions-of-visio-2016
sha256: 2d3f31fdc39e023d79d0607099fc47d393cf50fda6638a3789536b1b7f719860
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use the Office Deployment Tool to install volume licensed versions of Project 2016 and Visio 2016 - Microsoft 365 Apps

Usually you deploy volume licensed versions of Project 2016 and Visio 2016 by using the Windows Installer (MSI) installation technology. But that doesn't work if you're trying to install volume licensed versions of Project 2016 and Visio 2016 on the same computer as Microsoft 365 Apps. Microsoft 365 Apps uses Click-to-Run for installation. Therefore, having MSI and Click-to-Run installations on the same computer isn't supported.

To help you deploy volume licensed versions of Project 2016 and Visio 2016 on the same computer as Microsoft 365 Apps, we provide an alternative installation method: you can use the Office Deployment Tool to do the installation of Project and Visio. The Office Deployment Tool uses Click-to-Run to do the installation, instead of using Windows Installer (MSI). But, Project and Visio are still activated by volume activation methods, such as [Key Management Service (KMS)](/en-us/office/volume-license-activation/activate-office-by-using-kms) or [Multiple Activation Key (MAK)](/en-us/office/volume-license-activation/activate-office-by-using-mak).

Important

- MAK keys that you use for Windows Installer (MSI) installations of Project and Visio won't work with the Office Deployment Tool. You need a different MAK key to deploy volume licensed versions of Project and Visio with the Office Deployment Tool. To get that MAK key, log into the Volume Licensing Service Center (VLSC) and use the key listed under "C2R-P for use with the Office Deployment Tool."
- These steps don't apply to volume licensed versions of Project 2019 and Visio 2019. For more information about deploying volume licensed versions of Project 2019 and Visio 2019, see [Deploy Office 2019](/en-us/office/2019/deploy).
- These steps don't apply to volume licensed versions of Project 2021 and Visio LTSC 2021. For more information about deploying volume licensed versions of Project 2021 and Visio LTSC 2021, see [Deploy Office LTSC 2021](/en-us/office/ltsc/2021/deploy).

To begin, [download the most current version](https://go.microsoft.com/fwlink/p/?LinkID=626065) of the Office Deployment Tool from the Microsoft Download Center. Then, edit the Product element in the configuration file, using the appropriate ID from the following table. To use a Generic Volume License Key (GVLK) for volume activation with KMS, use the appropriate value in the table for the PIDKEY attribute.

| **Product** | **ID** | **PIDKEY** |
| --- | --- | --- |
| Project Standard 2016 | ProjectStdXVolume | D8NRQ-JTYM3-7J2DX-646CT-6836M |
| Project Professional 2016 | ProjectProXVolume | WGT24-HCNMF-FQ7XH-6M8K7-DRTW9 |
| Visio Standard 2016 | VisioStdXVolume | NY48V-PPYYH-3F4PX-XJRKJ-W4423 |
| Visio Professional 2016 | VisioProXVolume | 69WXN-MBYV6-22PQG-3WGHK-RM6XC |

Tip

Instead of using a text editor to create your configuration file, we recommend that you use the [Office Customization Tool (OCT)](https://config.office.com). The OCT provides a web-based interface for making your selections and creating your configuration file to be used with the Office Deployment Tool. For more information, see [Overview of the Office Customization Tool](../admin-center/overview-office-customization-tool).

If you're using the Office Customization Tool or want to specify the update channel manually, you must pick the same update channel as your existing Office installation is already using. For example, if you want to add Project to devices that already have Microsoft 365 Apps installed and configured for Monthly Enterprise Channel, you need to specify the same update channel for Project 2016 in the configuration file.

You can also edit the Updates element in the configuration file to determine how the installation of Project or Visio is updated. For example, you can configure it so that updates are automatically installed from the Office Content Delivery Network (CDN) on the internet, which is the default, or from a file share on your local network.

If you're not familiar with the Office Deployment Tool, it's used to customize deployments of Click-to-Run versions of Office products, such as Microsoft 365 Apps. For more information, see [Overview of the Office Deployment Tool](overview-office-deployment-tool).

Here's an example of a configuration file that can be used to install a 64-bit version of Visio Professional 2016 in English from the Office CDN using a GVLK.

```xml
<Configuration>
  <Add OfficeClientEdition="64" >
    <Product ID="VisioProXVolume" PIDKEY="69WXN-MBYV6-22PQG-3WGHK-RM6XC">
        <Language ID="en-us" />
     </Product>
   </Add>
</Configuration>
```

For information about other settings, see [Configuration options for the Office Deployment Tool](office-deployment-tool-configuration-options).

Then, use the Office Deployment Tool to download and install Project or Visio.
