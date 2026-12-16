---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/email-security/block-additional-attachment-file-name-extensions
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "n7rygm5hgUhKhSYOKFbYYAWQm4w="
last_modified: Sat, 05 Dec 2026 21:19:51 GMT
learn_updated_at: 2025-05-20T07:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/email-security/block-additional-attachment-file-name-extensions
sha256: 08235cb25e80cd480976b100ce4e345f41f67e99a238edc744dd7735dc4d0838
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to block additional attachment file name extensions

*Original KB number:* 837388

This article describes how to configure Microsoft Outlook to block attachment file name extensions that Outlook doesn't block by default. If you use Outlook in a Microsoft Exchange environment, you can configure the server to block certain attachment file name extensions by using the Outlook E-mail Security Administrator Package.

Additionally, this article includes information about how to customize your security settings for different Outlook configurations with and without Exchange.

## How to customize your security settings to block additional attachment file name extensions

The following methods describe how to customize your security settings for different Outlook configurations with and without Exchange.

### How to block attachment file name extensions in an Exchange environment with the Outlook Security Administrator Package

If you have an Exchange environment that uses the Outlook Security Administrator Package and you want to add more attachment file name extensions that you want to block in your Outlook configuration, you can add more attachment file name extensions to the Level 1 file list. To do this, follow these steps:

1. Start Outlook with an account that has permissions to change the Outlook Security Form in the Outlook 10 Security Settings public folder.
2. In the **folder list** pane, locate the version-specific Outlook Security Settings public folder.
3. Double-click **Default Security Form**.
4. Under **Miscellaneous Attachment Settings**, clear the **Show level 1 attachments** check box.
5. Under **Level 1 File Extensions**, type the attachment file name extensions that you want to block in the **Add** box.

    If you want to add more attachment file name extensions in the **Add** box, you can separate them with a semicolon. For example, if you want to block both the .zip and the .gif attachment file name extensions, type .zip; .gif
6. Select **Close**, and then select **Yes** to save your changes.
7. Repeat these steps for each Outlook Security Form that you have in the public folder for each security group that you want to add more attachment file name extensions to.

The next time that your users start Outlook, the new settings will be applied.

Note

If you the **Show Level 1 File Attachments** check box from step 4 was already selected to allow all Level 1 attachment file name extensions types to appear in the e-mail message as an attachment, you must add the attachment file name extensions that you don't want to appear in the e-mail message as an attachment by following this one additional step:

- Under **Level 1 File Extensions**, locate the **Remove** box. In the **Remove** box, type the attachment file name extensions that you don't want to appear in the e-mail message as an attachment.

If you want to add more attachment file name extensions in the **Add** box, you can separate them with a semicolon. For example, if you want to block both the .zip and the .gif attachment file name extensions, type .zip; .gif

### How to block attachments in a non-Exchange environment

Important

This section, method, or task contains steps that tell you how to modify the registry. However, serious problems might occur if you modify the registry incorrectly. Therefore, make sure that you follow these steps carefully. For added protection, back up the registry before you modify it. Then, you can restore the registry if a problem occurs. For more information about how to back up and restore the registry, see [How to back up and restore the registry in Windows](https://support.microsoft.com/help/322756).

Use the information that is in this section if you're running Outlook in a non-Exchange environment and you want to block more attachment file name extensions than those that Outlook already blocks.

Outlook uses the `Level1Add` registry key to permit you to add additional attachment file name extensions types that you want to block.

To add additional attachment file name extensions types that you want to block, you must add the `Level1Add` key to the registry. To do this, follow these steps:

1. Select **Start**, select **Run**, type *regedit*, and then select **OK**.
2. Locate and then select the following key in the registry: `HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Security`
3. On the **Edit** menu, point to **New**, and then select **String Value**.
4. Type *Level1Add*, and then press Enter.
5. On the **Edit** menu, select **Modify**.
6. Type &lt;file\_name\_extensions&gt;, and then select **OK**.

Note

**file\_name\_extensions** is a list of the attachment file name extensions. Each attachment file name extension is separated by a semicolon. For example, type .zip; .gif if you want to block both .zip and .gif files from appearing in the e-mail message as an attachment.
