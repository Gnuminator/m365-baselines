---
source: https://learn.microsoft.com/microsoft-365-apps/licensing-activation/troubleshoot-shared-computer-activation
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "R9zs1xXG06SyJ6tspD3xn/gsJLQ="
last_modified: Fri, 04 Dec 2026 18:08:01 GMT
learn_updated_at: 2025-08-22T20:26:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/licensing-activation/troubleshoot-shared-computer-activation
sha256: 41e2a2f98722f7e9351e157dbe7d2606e35516884ba1bf3483176a13fcbf8735
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with shared computer activation for Microsoft 365 Apps - Microsoft 365 Apps

If you're having problems getting shared computer activation to work when you deploy Microsoft 365 Apps to shared computers in your organization, try the following to fix the problem.

Tip

You can download and run the [Microsoft Support and Recovery Assistant](https://aka.ms/SaRA_TshootOfficeSCA_Docs) to install Microsoft 365 Apps in shared computer activation mode.

## Check that your Office 365 plan supports shared computer activation

To use shared computer activation, you must have an Office 365 (or Microsoft 365) plan that includes Microsoft 365 Apps and that supports shared computer activation.

Note

You also can use shared computer activation with the subscription versions of the Project and Visio desktop apps. You just need a subscription plan that includes those products.

## Verify that shared computer activation is enabled for Microsoft 365 Apps

Here are two ways that you can check whether shared computer activation is enabled on the computer that has Microsoft 365 Apps installed.

- Open any Office program, such as Word. Go to **File** &gt; **Account** &gt; **About Word** (or whatever the name of the app is). On the second line from the top, underneath the MSO version number, you should see **Shared Computer Activation**, instead of a Product ID, like in the following screenshot.

    ![Screenshot of Shared Computer Activation information in the About Microsoft Word section.](../media/troubleshoot-shared-computer-activation/shared-computer-activation.png)
- Use Registry Editor, and go to **HKEY\_LOCAL\_MACHINE\SOFTWARE\Microsoft\Office\ClickToRun\Configuration**. There should be a value for SharedComputerLicensing with a setting of 1.

## Verify that activation for Microsoft 365 Apps succeeded

On the shared computer, after you open any Office program, go to the following folder:

%localappdata%\Microsoft\Office\16.0\Licensing

If activation succeeded, there are some text files in the folder, like in the following screenshot. Don't make any changes to these files.

![Screenshot of file path showing Office licensing files in the local AppData folder.](../media/troubleshoot-shared-computer-activation/office-licensing-files.png)

If you configure the licensing token to roam, these text files appear in the folder that you specified.

## Review error messages for shared computer activation

If you're having problems using shared computer activation, you might get one of the following error messages.

### The products we found in your account cannot be used to activate Office in shared computer scenarios.

This error means that you don't have an Office 365 (or Microsoft 365) plan that includes Microsoft 365 Apps and that supports shared computer activation. Therefore, you can't use shared computer activation.

![Screenshot of activation error message indicating the products found can't be used to activate Office in shared computer scenarios.](../media/troubleshoot-shared-computer-activation/activation-error-0x40e.png)

### UNLICENSED PRODUCT Most features are turned off because a shared computer license isn't available.

This error means that a licensing token wasn't obtained from the Office Licensing Service on the internet. Office is now in reduced functionality mode. The user can view and print Office documents, but can't create or edit documents.

You can try these steps to fix this problem:

- [Check that the user is assigned a license](/en-us/microsoft-365/admin/manage/assign-licenses-to-users) for Microsoft 365 Apps.
- Check that the user signs in with their user account for Office 365 if the **Activate Office** dialog box appears when the user opens an Office program.
- Check that there's connectivity between the shared computer and the internet.

![Unlicensed product notification with instructions to close and restart Word, then sign in with an Office 365 account.](../media/troubleshoot-shared-computer-activation/unlicensed-product-notification.png)

### Sorry, we cannot verify the license currently installed for this product.

This error means that Office has a problem with the user's licensing token on the shared computer. The user should make sure to sign in to Office with their user account for Office 365 so that Office can obtain a new licensing token from the Office Licensing Service on the internet.

![Screenshot of error message indicating that the license can't be verified, with error code 0x8004005.](../media/troubleshoot-shared-computer-activation/license-verification-error.png)

### PRODUCT NOTICE Your shared computer license expires on &lt;date&gt; and we're having trouble renewing it.

This error means that Office tried to renew the licensing token automatically, but there was a problem. One possible cause for this is that the shared computer wasn't connected to the internet when Office tried to renew the licensing token with the Office Licensing Service.

The licensing token is valid until the date listed in the error message. The user can continue to use Office apps to create, edit, and print documents. The user can choose **Renew** to try to renew the license before the license token expires.

![Screenshot of product notice indicating shared computer license is expiring and needs renewal.](../media/troubleshoot-shared-computer-activation/product-notice.png)

### Sorry, this Office 365 account has recently been used to activate too many computers.

Microsoft places a limit on the number of shared computers that a user can activate Office on in a given time period. This error means that the user exceeded that limit.

![Screenshot of activation error message for Office 365 account with error code 0x420.](../media/troubleshoot-shared-computer-activation/activation-error-0x420.png)
