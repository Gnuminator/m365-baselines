---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/data-files/change-the-default-save-folder
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "CSasl8b8iZVjS03dvwFy/0Iw0xk="
last_modified: Sat, 05 Dec 2026 21:19:48 GMT
learn_updated_at: 2025-05-07T19:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/data-files/change-the-default-save-folder
sha256: 4072d3c5544f509189f3be7097917869d5473a77a76ebc0867d61a3e288a1e01
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Change the folder where emails and attachments are saved in Outlook

*Original KB number:* 823131

When you use the **Save As** command to save e-mail messages and attachments in Outlook, these items are saved by default in your **Documents** folder in the following path:

`drive:\Users\username\Documents`

Where *drive* is the drive where Microsoft Windows is installed, and *username* is your user name.

You can change this default location by adding the following registry value to point to the location of your choice:

`HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Options** **\DefaultPath`

Follow these steps:

Important

This section, method, or task contains steps that tell you how to modify the registry. However, serious problems might occur if you modify the registry incorrectly. Therefore, make sure that you follow these steps carefully. For protection, back up the registry before you modify it so that you can restore it if a problem occurs. For more information about how to back up and restore the registry, see [How to back up and restore the registry in Windows](https://support.microsoft.com/help/322756).

1. Select **Start**, and then select **Run**.
2. In the **Open** box, type *regedit*, and then press Enter.
3. Locate the following subkey in the registry by using Registry Editor: `HKEY_CURRENT USER\Software\Microsoft\Office\16.0\Outlook\Options`
4. On the **Edit** menu, point to **New**, and then select **String Value**.
5. Type *DefaultPath*, and then press Enter.
6. Double-click the `DefaultPath` value.
7. In the **Edit String** dialog box, type the path, including the drive letter, to the folder that you want to use for your saved Outlook items in the **Value data** box, and then select **OK**.
8. Exit Registry Editor.
