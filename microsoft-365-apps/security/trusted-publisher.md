---
source: https://learn.microsoft.com/microsoft-365-apps/security/trusted-publisher
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "XCJONoshSZ9nDlWhL2G8c3qszP8="
last_modified: Mon, 07 Dec 2026 09:04:44 GMT
learn_updated_at: 2025-12-09T09:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/security/trusted-publisher
sha256: b0fe24a86634f81c45f509e7e180b580bb89b8b89ceab13c1fb00023e024bae3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Trusted publishers for Office files - Microsoft 365 Apps

***Applies to:*** *Volume licensed versions of Office Long Term Service Channel (LTSC) 2024, Office LTSC 2021, Office 2019, and Office 2016 (including Project and Visio)*

A publisher is a person or a company who publishes software, such as a macro, an ActiveX control, or an add-in. Before you decide to trust a publisher, make sure you know who the publisher is and if their credentials are valid.

If Office warns you about potentially unsafe code in a file, you can view more information about the code and the publisher before deciding whether to trust the code or the publisher. If you see a warning about a missing or invalid signature, don’t enable the content or trust the publisher unless you're sure the code comes from a reliable source. Usually, a message that the signature is invalid means that the code was tampered with after the author signed it.

If a macro in an Office file is signed, and you validated the certificate and trust the source, you can mark the source as a trusted publisher. If possible, manage trusted publishers centrally to reduce user prompts and ensure macro security.

Note

If your organization creates and shares macros in Office files—either with internal users or external customers—your macro developers should sign their Visual Basic for Applications (VBA) code as a best practice. The code is typically signed with a digital certificate from a commercial certificate authority (CA) before the macros are distributed.

To be a trusted publisher, the public code-signing certificate used to sign the macro needs to be added to the Trusted Publishers certificate store on the device.

Warning

- All macros validly signed with the same certificate are recognized as coming from a trusted publisher and are run.
- Adding a trusted publisher affects more than just Office. Because it's a Windows-wide setting, it can apply to other scenarios beyond Office.

## Use Group Policy to manage trusted publishers

You can use Group Policy to distribute to devices in your organization the public code-signing certificate used to sign the macro. To distribute the certificate, you can do the following steps in the Group Policy Management tool:

1. Go Computer Configuration\Policies\Windows Settings\Security Settings\Public Key Policies, right-click **Trusted Publishers**, and then choose **Import**.
2. Run the **Certificate Import Wizard** and import the appropriate certificate file to the Trusted Publishers certificate store.

For users who should only run VBA macros signed by a trusted publisher, you should set the [VBA Macro Notification Settings](internet-macros-blocked#vba-macro-notification-settings) policy to **Enabled** and do the following steps under **Options**:

- Select **Disable all except digitally signed macros** from the drop-down list.
- Select the **Require macros to be signed by a trusted publisher** checkbox.

Note

If you choose these settings for Excel, Excel 4.0 macros are blocked.

If you want to provide more restrictions, under **Options** you can select the **Block certificates from trusted publishers that are only installed in the current user certificate store** checkbox. That setting prevents users from manually adding a trusted publisher on their device, unless they have admin permissions on their device.

## Use a command-line program to distribute a certificate for a trusted publisher

If your organization doesn’t use Group Policy, you can distribute the public code-signing certificate manually or by using the [certutil](/en-us/windows-server/administration/windows-commands/certutil) command in a script. You can use the [-addstore parameter](/en-us/windows-server/administration/windows-commands/certutil#-addstore) to add the code-signing certificate to the TrustedPublisher store on the device.

## Have a user add a trusted publisher manually

If you have just a few users that need to set up a trusted publisher, you can do it manually on each device. Users only need to do this one time for each publisher.

Users can [follow these instructions](https://support.microsoft.com/office/87b3d5a3-b68c-4023-87c4-7cc78a44d7ed) to add the source as a trusted publisher. If the file has Mark of the Web, users first must remove Mark of the Web from the file before they can add the source as a trusted publisher. For more information, [review the information in this article](https://support.microsoft.com/topic/0952faa0-37e7-4316-b61d-5b5ed6024216).
