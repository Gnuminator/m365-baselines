---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-migrate-efs-files-and-certificates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JLAOvXAt7Rhdyv0+alwnY4dNPgY="
last_modified: Sat, 05 Dec 2026 09:00:24 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-migrate-efs-files-and-certificates
sha256: c9b717918c7c9f3f70e319929123f9c61b2253fe7f7652dea523a020deed26e9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Migrate EFS Files and Certificates

This article describes how to migrate Encrypting File System (EFS) certificates. For more information about the `/efs` option, see [Encrypted file options](usmt-scanstate-syntax#encrypted-file-options) in [ScanState syntax](usmt-scanstate-syntax).

## To migrate EFS files and certificates

Encrypting File System (EFS) certificates are migrated automatically. However, by default, the User State Migration Tool (USMT) fails if an encrypted file is found unless the `/efs` option is specified. Therefore when a device has EFS encrypted files, the `/efs` option must be specified with any one of the following parameters:

- `abort`
- `skip`
- `decryptcopy`
- `copyraw`
- `hardlink`

when running the `ScanState.exe` command to migrate the encrypted files. Then, when the `LoadState.exe` command is run on the destination computer, the encrypted file and the EFS certificate are automatically migrated.

Note

The `/efs` options aren't used with the `LoadState.exe` command.

Before using the **ScanState** tool for a migration that includes encrypted files and EFS certificates, all files in an encrypted folder must also be encrypted. Otherwise, remove the encryption attribute from folders that contain unencrypted files. If the encryption attribute is removed from a file but not from the parent folder, the file is encrypted during the migration using the credentials of the account used to run the **LoadState** tool.

The [Cipher.exe](/en-us/windows-server/administration/windows-commands/cipher) tool can be run at a Windows command prompt to review and change encryption settings on files and folders. For example, to remove encryption from a folder, at a command prompt enter:

```cmd
cipher.exe /D /S:<PATH>
```

where *&lt;Path&gt;* is the full path of the topmost parent directory where the encryption attribute is set.
