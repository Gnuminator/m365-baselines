---
source: https://learn.microsoft.com/windows/deployment/usmt/verify-the-condition-of-a-compressed-migration-store
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GOYtDVhN5h4g2YUiMXzXYo+bBDY="
last_modified: Sat, 05 Dec 2026 09:00:27 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/verify-the-condition-of-a-compressed-migration-store
sha256: 25702e3b5cc63791f56c73656e087b6275171d8b3bf3f6562b61d28e8fa9cd84
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Verify the Condition of a Compressed Migration Store

When files and settings are migrated during a typical PC-refresh migration, the user state is normally stored in a compressed folder on the intermediate store. This compressed folder, also called the compressed migration store, is a single image file that contains:

- All of the files being migrated.
- The user's settings.
- A catalog file that contains metadata for all files in the migration store.

When the `LoadState.exe` command is run to load the data from these files to the destination computer, **LoadState** requires a valid catalog file in order to open the migration store. The `UsmtUtils.exe` command can be run with the `/verify` option to determine whether the compressed migration store is intact, or whether it contains corrupted files or a corrupted catalog. The `/verify` option should be run on the migration store before overwriting the original user-state files and settings.

When the `/verify` option is used, what type of information to report in the **UsmtUtils** log file can be specified. These report types are:

- **Catalog**: Displays the status of only the catalog file.
- **All**: Displays the status of all files, including the catalog file.
- **Failure only**: Displays only the files that are corrupted.

The following sections demonstrate how to run the `UsmtUtils.exe` command with the `/verify` option, and how to specify the information to display in the **UsmtUtils** log file.

## The UsmtUtils syntax for the /verify option

To verify the condition of a compressed migration store, use the following UsmtUtils syntax:

>
> UsmtUtils.exe /verify[:&lt;*reportType*&gt;] &lt;*filePath*&gt; [/l:&lt;*logfile*&gt;] [/decrypt [:&lt;*AlgID*&gt;] {/key:&lt;*keystring*&gt; | /keyfile:&lt;*filename*&gt;}]

Where the placeholders have the following values:

- *&lt;USMTpath&gt;* is the location where the USMT files and tools are saved.
- *&lt;reportType&gt;* specifies whether to report on all files, corrupted files only, or the status of the catalog.
- *&lt;filePath&gt;* is the location of the compressed migration store.
- *&lt;logfile&gt;* is the location and name of the log file.
- *&lt;AlgID&gt;* is the cryptographic algorithm that was used to create the migration store on the `ScanState.exe` command line.
- *&lt;keystring&gt;* is the encryption key that was used to encrypt the migration store.
- *&lt;filename&gt;* is the location and name of the text file that contains the encryption key.

## To verify that the migration store is intact

To verify whether the migration store is intact or whether it contains corrupted files or a corrupted catalog, enter:

```cmd
UsmtUtils.exe /verify D:\MyMigrationStore\store.mig
```

Because no report type is specified, **UsmtUtils** displays the default summary report.

## To verify the status of only the catalog file

To verify whether the catalog file is corrupted or intact, enter:

```cmd
UsmtUtils.exe /verify:catalog D:\MyMigrationStore\store.mig
```

## To verify the status of all files

To verify whether there are any corrupted files in the compressed migration store, and to specify the name and location of the log file, enter:

```cmd
UsmtUtils.exe /verify:all D:\MyMigrationStore\store.mig /decrypt /l:D:\UsmtUtilsLog.txt`
```

In addition to verifying the status of all files, this example decrypts the files. Because no encryption algorithm is specified, **UsmtUtils** uses the default 3DES cryptographic algorithm.

## To verify the status of the files and return only the corrupted files

In this example, the log file only lists the files that became corrupted during the **ScanState** process. This list includes the catalog file if the catalog file is also corrupted.

```cmd
UsmtUtils.exe /verify:failureonly D:\MyMigrationStore\USMT\store.mig /decrypt:AES_192 /keyfile:D:\encryptionKey.txt
```

This example also decrypts the files by specifying the cryptographic algorithm and the location of the file that contains the encryption key.
