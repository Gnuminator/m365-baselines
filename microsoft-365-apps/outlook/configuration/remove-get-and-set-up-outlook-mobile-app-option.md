---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/remove-get-and-set-up-outlook-mobile-app-option
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "yQAVzEbi2IF3sL2TQO4v2XVUho0="
last_modified: Sat, 05 Dec 2026 21:19:45 GMT
learn_updated_at: 2025-05-07T19:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/configuration/remove-get-and-set-up-outlook-mobile-app-option
sha256: 916ff0832689849f34f32b7fdc9aad8288fcf10bbe6a3bd5d955fefbcd0645ee
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove Get and set up Outlook mobile app on my phone option

*Original KB number:* 4010175

## About the Get and set up the Outlook Mobile app on my phone option

Microsoft Outlook 2019, Outlook 2016, Outlook for Microsoft 365, and Outlook on the web (OWA) offer an option to set up the Outlook mobile app for your phone. The option appears in four places in Outlook:

- When you select the **Inbox** folder, the following option appears on top of the navigation pane:

    **IOS OR ANDROID? Take your Outlook on the go.**

    ![Screenshot of the Take your Outlook on the go option.](../media/how-to-remove-get-and-set-up-outlook-mobile-app-on-my-phone-option/take-outlook-on-the-go.png)
- When you select the **Drafts** folder, the following link appears in the right side panel:

    **Get to your drafts on the go with the Outlook mobile app**

    ![Screenshot of the Get to your drafts on the go with the Outlook mobile app link.](../media/how-to-remove-get-and-set-up-outlook-mobile-app-on-my-phone-option/get-to-your-drafts-on-the-go-with-the-outlook-mobile-app.png)
- When you select the **File** tab, the following link appears under **Account Settings**:

    **Get the Outlook app for iPhone, iPad, Android, or Windows 10 Mobile.**

    ![Screenshot of the Outlook app for iPhone, iPad, Android, or Windows 10 Mobile link in the Info page.](../media/how-to-remove-get-and-set-up-outlook-mobile-app-on-my-phone-option/get-the-outlook-app-for-iphone-ipad-android-or-windows-10-mobile.png)
- The final page of the **Add Account** wizard contains a check box that has the following label:

    **Set up Outlook Mobile on my phone, too**

    ![Screenshot of the Account setup is complete page.](../media/how-to-remove-get-and-set-up-outlook-mobile-app-on-my-phone-option/set-up-outlook-mobile-on-my-phone.png)

## How to remove this option in Outlook 2019, Outlook 2016, and Outlook for Microsoft 365

### Method 1

You can remove this option by adding and configuring the `DisableOutlookMobileHyperlink` registry entry as follows:

Important

Follow the steps in this section carefully. Serious problems might occur if you modify the registry incorrectly. Before you modify it, [back up the registry for restoration](https://support.microsoft.com/help/322756) in case problems occur.

1. Exit Outlook 2016, Outlook 2019, or Outlook for Microsoft 365.
2. Start Registry Editor. (To do this, press Windows logo key+R, type *regedit.exe* in the **Open** box, and then select **OK**.)
3. In Registry Editor, locate and select one of the following subkeys:

    - `HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Options\General\`
    - `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook\Options\General\`
4. On the **Edit** menu, select **New**, and then select **DWORD (32-bit) Value**.
5. Type *DisableOutlookMobileHyperlink*.
6. Select and hold (or right-click) **DisableOutlookMobileHyperlink**, and then select **Modify**.
7. In the **Value data** box, type *1*, and then select **OK**.
8. Exit Registry Editor.

### Method 2

You can remove this option in the Local Group Policy Editor. To do this, set **Disable Outlook Mobile Hyperlink** to **Enabled** as follows:

1. Select **Search**, type *gpedit*, and then select **Edit Group Policy**.
2. Select **User Configuration** &gt; **Policies** &gt; **Administrative Templates**, and then select **Microsoft Outlook 2016** &gt; **Outlook Options** &gt; **Other**.

    ![Screenshot of the Disable Outlook Mobile Hyperlink group policy option.](../media/how-to-remove-get-and-set-up-outlook-mobile-app-on-my-phone-option/other.png)
3. Right-click **Disable Outlook Mobile Hyperlink**, and then select **Edit**.
4. Select **Enabled**, and then select **OK**.
5. Exit the Local Group Policy Editor.

## How to remove this option in Outlook on the web

You can remove this option by using Exchange Online PowerShell as follows:

1. [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
2. Run the [Set-OrganizationConfig](/en-us/powershell/module/exchange/set-organizationconfig) cmdlet as follows:

    ```powershell
    Set-OrganizationConfig -MobileAppEducationEnabled $false
    ```
