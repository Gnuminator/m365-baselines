---
source: https://learn.microsoft.com/windows/deployment/volume-activation/local-reactivation-vamt
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VWYFKoP1SuvzWiR5gLeVcnPdpYQ="
last_modified: Fri, 04 Dec 2026 05:39:51 GMT
learn_updated_at: 2025-05-20T11:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/volume-activation/local-reactivation-vamt
sha256: 72418f43f7b3b11a1368216aa5b06851c3d4b98e6fce76167bdf05f92c1165d1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run local reactivation

If you reinstall Windows® or Microsoft® Office 2010 on a computer that was initially activated using proxy activation (MAK, retail, or CSLVK (KMS host)), and have not made significant changes to the hardware, use this local reactivation procedure to reactivate the program on that computer. Local reactivation relies upon data that was created during the initial proxy activation and stored in the Volume Activation Management Tool (VAMT) database. The database contains the installation ID (IID) and confirmation ID (Pending CID). Local reactivation uses this data to reapply the CID and reactivate those products. Reapplying the same CID conserves the remaining activations on the key.

Note

During the initial proxy activation, the CID is bound to a digital "fingerprint", which is calculated from values assigned to several different hardware components in the computer. If the computer has had significant hardware changes, this fingerprint will no longer match the CID. In this case, you must obtain a new CID for the computer from Microsoft.

## To run a local reactivation

1. Open VAMT. Make sure that you're connected to the desired database.
2. In the left-side pane, select the product you want to reactivate to display the products list.
3. In the product list view in the center pane, select the desired products to be reactivated. You can sort the list by computer name by clicking on the **Computer Name** heading. You can also use the **Filter** function to narrow your search for computers by clicking **Filter** in the right-side pane to open the **Filter Products** dialog box.
4. In the **Filter Products** dialog box, you can filter the list by computer name, product name, product key type, license status, or by any combination of these options.

    - To filter the list by computer name, enter a name in the **Computer Name** box.
    - To filter the list by Product Name, Product Key Type, or License Status, select the list you want to use for the filter and select an option. If necessary, select **clear all filters** to create a new filter.
5. Select **Filter**. VAMT displays the filtered list in the center pane.
6. In the right-side pane, select **Activate**, and then select **Apply Confirmation ID**.
7. Select a credential option. Choose **Alternate credentials** only if you're reactivating products that require administrator credentials different from the ones you're currently using.
8. If you're supplying alternate credentials, in the **Windows Security** dialog box type the appropriate user name, and password and select **OK**.

    VAMT displays the **Apply Confirmation ID** dialog box.
9. If you're using a different product key than the product key used for initial activation, you must complete a new activation to obtain a new CID.
10. If you're activating a product that requires administrator credentials different from the ones you're currently using, select the **Use Alternate Credentials** check box.
11. Select **OK**.

## Related article

[Run online activation](online-activation-vamt)

[Run proxy activation](proxy-activation-vamt)

[Run KMS activation](kms-activation-vamt)
