---
source: https://learn.microsoft.com/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-customize-contact-information
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZxYHffG87Tfq2iHTqwgkXwghxzI="
last_modified: Sat, 05 Dec 2026 17:17:20 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/windows-defender-security-center/wdsc-customize-contact-information
sha256: fa3ff5f719cf5adaa268d43cad5adad0900290a0a785f2731169abcfab64598f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customize Windows Security contact information in Windows Security

You can add information about your organization in a contact card in **Windows Security**. You can include a link to a support site, a phone number for a help desk, and an email address for email-based support.

![The Windows Security custom fly-out.](images/security-center-custom-flyout.png)

This information is shown in some enterprise-specific notifications (including notifications for the [Block at first sight feature](/en-us/microsoft-365/security/defender-endpoint/configure-block-at-first-sight-microsoft-defender-antivirus), and [potentially unwanted applications](/en-us/microsoft-365/security/defender-endpoint/detect-block-potentially-unwanted-apps-microsoft-defender-antivirus)).

Users can select the displayed information to initiate a support request:

- Select **Call** or the phone number to open Skype to start a call to the displayed number.
- Select **Email** or the email address to create a new email in the machine's default email app addressed to the displayed email.
- Select **Help portal** or the website URL to open the machine's default web browser and go to the displayed address.

## Requirements

You must have Windows 10, version 1709 or later. The ADMX/ADML template files for earlier versions of Windows don't include these Group Policy settings.

## Use Group Policy to enable and customize contact information

There are two stages to using the contact card and customized notifications. First, you have to enable the contact card or custom notifications (or both), and then you must specify at least a name for your organization and one piece of contact information.

1. On your Group Policy management machine, open the [Group Policy Management Console](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731212%28v=ws.11%29). Right-click the Group Policy Object you want to configure and select **Edit**.
2. In the **Group Policy Management Editor**, go to **Computer configuration** and select **Administrative templates**.
3. Expand the tree to **Windows components &gt; Windows Security &gt; Enterprise Customization**.
4. Enable the contact card and the customized notifications by configuring two separate Group Policy settings. They both use the same source of information (explained in Steps 5 and 6). You can enable both, or select one or the other:

    1. To enable the contact card, open the **Configure customized contact information** setting and set it to **Enabled**. Select **OK**.
    2. To enable the customized notifications, open the **Configure customized notifications** setting and set it to **Enabled**. Select **OK**.
5. After you enable the contact card or the customized notifications (or both), you must configure the **Specify contact company name** to **Enabled**. Enter your company or organization's name in the field in the **Options** section. Select **OK**.
6. To ensure the custom notifications or contact card appear, you must also configure at least one of the following settings. Open the setting, select **Enabled**, and then add the contact information in the field under **Options**:

    1. **Specify contact email address or Email ID**
    2. **Specify contact phone number or Skype ID**
    3. **Specify contact website**

    Note

    If you enable **Configure customized notifications** and **Specify contact website** policies, the contact website must begin with `http:` or `https:` (for example, `https://contoso.com/help`) to allow the user to interact with the notification and navigate to the specified URL.
7. Select **OK** after you configure each setting to save your changes.

To enable the customized notifications and add the contact information in Intune, see these articles:

- [Manage device security with endpoint security policies in Microsoft Intune](/en-us/mem/intune/protect/endpoint-security-policy).
- [Settings for the Windows Security experience profile in Microsoft Intune](/en-us/mem/intune/protect/antivirus-security-experience-windows-settings).

Important

You must specify the contact company name and at least one contact method - email, phone number, or website URL. If you don't specify the contact name and a contact method, the contact card isn't visible, and notifications aren't customized.
