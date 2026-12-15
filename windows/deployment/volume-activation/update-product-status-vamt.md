---
source: https://learn.microsoft.com/windows/deployment/volume-activation/update-product-status-vamt
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sqlgwiVfu9dWnRXiKnsVsUI3DiY="
last_modified: Fri, 04 Dec 2026 09:40:36 GMT
learn_updated_at: 2025-05-20T11:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/volume-activation/update-product-status-vamt
sha256: 00146fd7f5adf66d774633cbac0d82d7e1a1c29a6bd87f6d23dea85fb60a0aa2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update product status

After computers are added to the Volume Activation Management Tool (VAMT) database, the **Update license status** function needs to be used to add the products that are installed on the computers. The **Update license status** can also be used at any time to retrieve the most current license status for any products in the VAMT database. To retrieve license status, VAMT must have administrative permissions on all selected computers and Windows Management Instrumentation (WMI) must be accessible through the Windows Firewall. In addition, for workgroup computers, a registry key must be created to enable remote administrative actions under User Account Control (UAC). For more information, see [Configure client computers](configure-client-computers-vamt).

Note

The license-status query requires a valid computer name for each system queried. If the VAMT database contains computers that were added without Personally Identifiable Information, computer names will not be available for those computers, and the status for these computers will not be updated.

## Update the license status of a product

1. Open VAMT.
2. In the **Products** list, select one or more products that need to have their status updated.
3. In the right-side **Actions** pane, select **Update license status** and then select a credential option. Choose **Alternate Credentials** only if updating products that require administrator credentials different from the ones used to log into the computer.
4. If supplying alternate credentials, in the **Windows Security** dialog box type the appropriate user name and password and select **OK**.

    VAMT displays the **Collecting product information** dialog box while it collects the status of all selected products. When the process is finished, the updated licensing status of each product appears in the product list view in the center pane.

    Note

    If a previously discovered Microsoft Office product is uninstalled from the remote computer, updating its licensing status causes the entry to be deleted from the **Office** product list view that results in the total number of discovered products being smaller. However, the Windows installation of the same computer isn't deleted and is always be shown in the **Windows** products list view.
