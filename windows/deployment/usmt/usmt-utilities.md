---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-utilities
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QdnSzWRWH6jGVolBc+xMWErojPQ="
last_modified: Sat, 05 Dec 2026 09:00:27 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-utilities
sha256: 495506e578c2c9c9d88b7d7dacde4e4614293ed5530ac80b2babfa4307a55f18
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UsmtUtils Syntax

This article describes the syntax for the utilities available in User State Migration Tool (USMT) through the command-line interface. These utilities:

- Improve the ability to determine cryptographic options for the migration.
- Help removing hard-link stores that can't otherwise be deleted due to a sharing lock.
- Verify whether the catalog file or any of the other files in the compressed migration store are corrupted.
- Extract files from the compressed migration store created when files and settings are migrated to the destination computer.

## UsmtUtils.exe

The following table lists command-line options for `UsmtUtils.exe`. The sections that follow provide further command-line options for the `/verify` and the `/extract` options.

The syntax for `UsmtUtils.exe` is:

>
> UsmtUtils.exe [/ec | /rd *&lt;storeDir&gt;* | /verify *&lt;filepath&gt;* [options] | /extract *&lt;filepath&gt;* *&lt;destinationPath&gt;* [options]]

| Command-line Option | Description |
| --- | --- |
| **/ec** | Returns a list of supported cryptographic algorithms (AlgIDs) on the current system. This option can be used on a destination computer to determine which algorithm to use with the `/encrypt` command before running the **ScanState** tool on the source computer. |
| **/rd** *&lt;storeDir&gt;* | Removes the directory path specified by the *&lt;storeDir&gt;* argument on the computer. This command can be used to delete hard-link migration stores that can't otherwise be deleted at a command prompt due to a sharing lock. If the migration store spans multiple volumes on a given drive, the migration store is deleted from all of these volumes. For example: `UsmtUtils.exe /rd D:\MyHardLinkStore` |
| **/y** | Overrides the prompt to accept deletions when used with the `/rd` option. When the `/y` option is used with the `/rd` option, a prompt isn't displayed to accept the deletions before USMT deletes the directories. |
| **/verify** | Returns information on whether the compressed migration store is intact or whether it contains corrupted files or a corrupted catalog. See Verify options for syntax and options to use with `/verify`. |
| **/extract** | Recovers files from a compressed USMT migration store. See Extract options for syntax and options to use with `/extract`. |

## Verify options

Use the `/verify` option to determine whether a compressed migration store is intact or whether it contains corrupted files or a corrupted catalog. For more information on how to use the `/verify` option, see [Verify the condition of a compressed migration store](verify-the-condition-of-a-compressed-migration-store).

The syntax for `/verify` is:

>
> UsmtUtils.exe /verify[:*&lt;reportType&gt;*] *&lt;filePath&gt;* [/l:*&lt;logfile&gt;*] [/v:*VerbosityLevel*] [/decrypt [:*&lt;AlgID&gt;*] {/key:*&lt;keystring&gt;* | /keyfile:*&lt;filename&gt;*}]

| Command-line Option | Description |
| --- | --- |
| *&lt;reportType&gt;* | Specifies whether to report on all files, corrupted files only, or the status of the catalog. <br>- **Summary**. Returns both the number of files that are intact and the number of files that are corrupted in the migration store. If no algorithm is specified, the summary report is displayed as a default.<br>- **all**. Returns a tab-delimited list of all of the files in the compressed migration store and the status for each file. Each line contains the file name followed by a tab spacing, and either **CORRUPTED** or **OK** depending on the status of the file. The last entry reports the corruption status of the **CATALOG** of the store. A catalog file contains metadata for all files in a migration store. The **LoadState** tool requires a valid catalog file in order to open the migration store. Returns "OK" if the catalog file is intact and **LoadState** can open the migration store and "CORRUPTED" if the migration store is corrupted.<br>- **failureonly**. Returns a tab-delimited list of only the files that are corrupted in the compressed migration store.<br>- **Catalog**. Returns only the status of the catalog file. |
| **/l:** *&lt;logfilePath&gt;* | Specifies the location and name of the log file. |
| **/v:** *&lt;VerbosityLevel&gt;* | **(Verbosity)** Enables verbose output in the **UsmtUtils** log file. The default value is 0.The *VerbosityLevel* can be set to one of the following levels:<br>- **0** - Only the default errors and warnings are enabled.<br>- **1** - Enables verbose output.<br>- **4** - Enables error and status output.<br>- **5** - Enables verbose and status output.<br>- **8** - Enables error output to a debugger.<br>- **9** - Enables verbose output to a debugger.<br>- **12** - Enables error and status output to a debugger.<br>- **13** - Enables verbose, status, and debugger output. |
| **/decrypt** *&lt;AlgID&gt;* **/**:*&lt;KeyString&gt;* or **/decrypt** *&lt;AlgID&gt;* **/**:*&lt;"Key String"&gt;* or **/decrypt:** *&lt;AlgID&gt;* **/keyfile**:*&lt;FileName&gt;* | Specifies that the `/encrypt` option was used to create the migration store with the **ScanState** tool. To decrypt the migration store, specify a `/key` or `/keyfile` option as follows:<br>- *&lt;AlgID&gt;* specifies the cryptographic algorithm that was used to create the migration store on the `ScanState.exe` command line. If no algorithm is specified, **ScanState** and **UsmtUtils** use the 3DES algorithm as a default. *&lt;AlgID&gt;* valid values include: `AES_128`, `AES_192`, `AES_256`, `3DES`, or `3DES_112`.<br>- `/key:` *&lt;KeyString&gt;* specifies the encryption key. If there's a space in *&lt;KeyString&gt;*, the argument must be surrounded with quotation marks.<br>- `/keyfile`: *&lt;FileName&gt;* specifies the location and name of a text (.txt) file that contains the encryption key.<br><br>For more information about supported encryption algorithms, see [Migration Store Encryption](usmt-migration-store-encryption). |

Some examples of `/verify` commands:

- `UsmtUtils.exe /verify D:\MyMigrationStore\store.mig`
- `UsmtUtils.exe /verify:catalog D:\MyMigrationStore\store.mig`
- `UsmtUtils.exe /verify:all D:\MyMigrationStore\store.mig /decrypt /l:D:\UsmtUtilsLog.txt`
- `UsmtUtils.exe /verify:failureonly D:\MyMigrationStore\store.mig /decrypt:AES_192 /keyfile:D:\encryptionKey.txt`

## Extract options

Use the `/extract` option to recover files from a compressed USMT migration store if it doesn't restore normally with **LoadState**. For more information on how to use the `/extract` option, see [Extract files from a compressed USMT migration store](usmt-extract-files-from-a-compressed-migration-store).

The syntax for `/extract` is:

>
> /extract *&lt;filePath&gt;* *&lt;destinationPath&gt;* [/i:*&lt;includePattern&gt;*] [/e: *&lt;excludePattern&gt;*] [/l: *&lt;logfile&gt;*] [/v: *VerbosityLevel&gt;*] [/decrypt[:*&lt;AlgID&gt;*] {key: *&lt;keystring&gt;* | /keyfile: *&lt;filename&gt;*}] [/o]

| Command-line Option | Description |
| --- | --- |
| *&lt;filePath&gt;* | Path to the USMT migration store. For example: `D:\MyMigrationStore\USMT\store.mig` |
| *&lt;destinationPath&gt;* | Path to the folder where the tool puts the individual files. |
| **/i**: *&lt;includePattern&gt;* | Specifies a pattern for files to include in the extraction. More than one pattern can be specified. Separate patterns with a comma or a semicolon. The `/i`: *&lt;includePattern&gt;* and `/e`: *&lt;excludePattern&gt;* options can be used in the same command. When both include and exclude patterns are used on the command line, include patterns take precedence over exclude patterns. |
| **/e**:*&lt;excludePattern&gt;* | Specifies a pattern for files to omit from the extraction. More than one pattern can be specified. Separate patterns with a comma or a semicolon. The `/i`: *&lt;includePattern&gt;* and `/e`: *&lt;excludePattern&gt;* options can be used in the same command. When both include and exclude patterns are used on the command line, include patterns take precedence over exclude patterns. |
| **/l**:*&lt;logfilePath&gt;* | Specifies the location and name of the log file. |
| **/v:***&lt;VerbosityLevel&gt;* | **(Verbosity)** Enables verbose output in the **UsmtUtils** log file. The default value is 0.The *VerbosityLevel* can be set to one of the following levels:<br>- **0** - Only the default errors and warnings are enabled.<br>- **1** - Enables verbose output.<br>- **4** - Enables error and status output.<br>- **5** - Enables verbose and status output.<br>- **8** - Enables error output to a debugger.<br>- **9** - Enables verbose output to a debugger.<br>- **12** - Enables error and status output to a debugger.<br>- **13** - Enables verbose, status, and debugger output. |
| **/decrypt**\*&lt;AlgID&gt;***/key**:*&lt;KeyString&gt; *or **/decrypt***&lt;AlgID&gt;***/**:*&lt;"Key String"&gt; *or **/decrypt:***&lt;AlgID&gt;***/keyfile**:*&lt;FileName&gt;\* | Specifies that the `/encrypt` option was used to create the migration store with the **ScanState** tool. To decrypt the migration store, the `/key` or `/keyfile` option must also be specified as follows:<br>- *&lt;AlgID&gt;* specifies the cryptographic algorithm that was used to create the migration store on the `ScanState.exe` command line. If no algorithm is specified, **ScanState** and **UsmtUtils** use the 3DES algorithm as a default. *&lt;AlgID&gt;* valid values include: `AES_128`, `AES_192`, `AES_256`, `3DES`, or `3DES_112`.<br>- `/key`: *&lt;KeyString&gt;* specifies the encryption key. If there's a space in *&lt;KeyString&gt;*, the argument must be surrounded with quotation marks.<br>- `/keyfile`:*&lt;FileName&gt;* specifies a text (.txt) file that contains the encryption key<br><br>For more information about supported encryption algorithms, see [Migration store encryption](usmt-migration-store-encryption). |
| **/o** | Overwrites existing output files. |

Some examples of `/extract` commands:

- `UsmtUtils.exe /extract D:\MyMigrationStore\USMT\store.mig C:\ExtractedStore`
- `UsmtUtils.exe /extract D:\MyMigrationStore\USMT\store.mig /i:"*.txt, *.pdf" C:\ExtractedStore /decrypt /keyfile:D:\encryptionKey.txt`
- `UsmtUtils.exe /extract D:\MyMigrationStore\USMT\store.mig /e:*.exe C:\ExtractedStore /decrypt:AES_128 /key:password /l:C:\usmtlog.txt`
- `UsmtUtils.exe /extract D:\MyMigrationStore\USMT\store.mig /i:myProject.* /e:*.exe C:\ExtractedStore /o`
