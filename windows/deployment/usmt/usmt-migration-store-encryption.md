---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-migration-store-encryption
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NJ8/wBj2tJ4iqkz58dN6mET96Ck="
last_modified: Sat, 05 Dec 2026 09:00:24 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-migration-store-encryption
sha256: 72561b474525607575200385890a08af88ba4e6c3e2e73aebd104610dda8a0c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Migration Store Encryption

This article discusses User State Migration Tool (USMT) options for migration store encryption to protect the integrity of user data during a migration.

## USMT encryption options

USMT enables support for stronger encryption algorithms, called Advanced Encryption Standard (AES), in several bit-level options. AES is a National Institute of Standards and Technology (NIST) specification for the encryption of electronic data.

The chosen encryption algorithm must be specified for both the `ScanState.exe` and the `LoadState.exe` commands, so that these commands can create or read the store during encryption and decryption. The new encryption algorithms can be specified on the `ScanState.exe` and the `LoadState.exe` command lines by using the `/encrypt`:*encryption\_strength* and the `/decrypt`:*encryption\_strength* command-line options. All of the encryption application programming interfaces (APIs) used by USMT are available in currently supported versions of Windows. However, export restrictions might limit the set of algorithms that are available to computers in certain locales. The `UsmtUtils.exe` file can be used to determine which encryption algorithms are available to the computers' locales before the migration begins.

The following table describes the command-line encryption options in USMT.

| Component | Option | Description |
| --- | --- | --- |
| *ScanState* | **/encrypt**&lt;*AES, AES\_128, AES\_192, AES\_256, 3DES, 3DES\_112*&gt; | This option and argument specify that the migration store is encrypted and which algorithm to use. When the algorithm argument isn't provided, the **ScanState** tool employs the **3DES** algorithm. |
| *LoadState* | **/decrypt**&lt;*AES, AES\_128, AES\_192, AES\_256, 3DES, 3DES\_112*&gt; | This option and argument specify that the store must be decrypted and which algorithm to use. When the algorithm argument isn't provided, the **LoadState** tool employs the **3DES** algorithm. |

Important

Some encryption algorithms might not be available on some systems. Which algorithms are available can be verified by running the `UsmtUtils.exe` command with the `/ec` option. For more information, see [UsmtUtils syntax](usmt-utilities).
