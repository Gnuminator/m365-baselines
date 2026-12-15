---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/design/use-signed-metadata-for-non-pe-files
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qEtImEhqWurxTzphBs9A38sP/eQ="
last_modified: Fri, 04 Dec 2026 03:26:05 GMT
learn_updated_at: 2026-11-02T06:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/design/use-signed-metadata-for-non-pe-files
sha256: 49cad7abb9deabdcb6f3460b5777aed38b4944a5baa186c5d9a558cea5548902
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use signed metadata for scripts and non-PE files

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](../feature-availability).

Scripts and other non-Portable Executable (non-PE) files don't usually have the version resources that App Control uses to create specific file name, version, and file publisher rules. Windows SignTool can add equivalent identity and version values to an embedded signature as authenticated metadata.

This article shows how to define the metadata, sign a script, verify its signature, and generate candidate App Control rules. Test the resulting rules in audit mode before enforcement.

## Prerequisites

- SignTool from the Windows 11, version 24H2 SDK (build 10.0.26100.0) or later.
- An RSA code-signing certificate and access to its private key.
- An RFC 3161 timestamp service.
- A file type with a registered Subject Interface Package (SIP) that supports embedded signing.
- A test device with an App Control policy in audit mode.

## Understand how App Control uses signed metadata

SignTool supports the following friendly switches and WinTrust object identifiers (OIDs):

| SignTool switch | WinTrust identifier | OID | App Control use |
| --- | --- | --- | --- |
| `/InternalName` | `szOID_SIGNED_ATTRIBUTE_INTERNAL_NAME` | `1.3.6.1.4.1.311.2.7.1` | Can identify the file when `InternalName` is selected. |
| `/FileVersion` | `szOID_SIGNED_ATTRIBUTE_FILE_VERSION` | `1.3.6.1.4.1.311.2.7.2` | Provides the file version used by version-aware rules. |
| `/FileDescription` | `szOID_SIGNED_ATTRIBUTE_FILE_DESCRIPTION` | `1.3.6.1.4.1.311.2.7.3` | Can identify the file when `FileDescription` is selected. |
| `/Product` | `szOID_SIGNED_ATTRIBUTE_PRODUCT` | `1.3.6.1.4.1.311.2.7.4` | Provides the value exposed as `ProductName`. |
| `/ProductVersion` | `szOID_SIGNED_ATTRIBUTE_PRODUCT_VERSION` | `1.3.6.1.4.1.311.2.7.5` | Provides product-version context for inventory and consumers that support it. |
| `/OriginalFilename` | `szOID_SIGNED_ATTRIBUTE_ORIGINAL_FILENAME` | `1.3.6.1.4.1.311.2.7.6` | Default file identity for file name and file publisher rules. |
| `/Language` | `szOID_SIGNED_ATTRIBUTE_LANGUAGE` | `1.3.6.1.4.1.311.2.7.7` | Provides signed language context. |
| `/Author` | `szOID_SIGNED_ATTRIBUTE_AUTHOR` | `1.3.6.1.4.1.311.2.7.8` | Provides signed author or organization context. |
| `/PublishTime` | `szOID_SIGNED_ATTRIBUTE_PUBLISH_TIME` | `1.3.6.1.4.1.311.2.7.9` | Provides a publisher-defined publication time. |
| `/SourceURL` | `szOID_SIGNED_ATTRIBUTE_SOURCE_URL` | `1.3.6.1.4.1.311.2.7.10` | Provides a signed source location. |

App Control rule-generation tools directly expose `OriginalFileName`, `InternalName`, `FileDescription`, and `ProductName` as file-name choices. Don't assume that every signed attribute is available as an independent App Control rule condition.

## Define a metadata convention

1. Assign an original file name and internal name that remain stable across releases.
2. Use numeric file versions that increase with each security or functional update.
3. Use one product name consistently across related components.
4. Use a file description that distinguishes the script from other files in the product.
5. Document which values are allowed for each application so reviewers can detect unexpected metadata.

Avoid generic values such as `script.ps1`, `utility`, or a shared product name used by unrelated applications. Broad values weaken `FileName` and `FilePublisher` rules.

## Sign a script with authenticated metadata

1. Open a command prompt where `signtool.exe` is available.
2. Sign and timestamp the script:

    ```console
    signtool sign /a /fd SHA256 /tr http://timestamp.digicert.com /td SHA256 /InternalName "Contoso.Deploy" /FileVersion "2.1.0" /FileDescription "Contoso deployment script" /Product "Contoso Tools" /ProductVersion "2.1" /OriginalFilename "Deploy.ps1" /Language "en-US" /Author "Contoso Software" Deploy.ps1
    ```
3. Verify the embedded signature:

    ```console
    signtool verify /pa /v Deploy.ps1
    ```

SignTool verification confirms the cryptographic signature and certificate policy. It doesn't prove that a particular App Control rule uses every metadata value.

For the complete SignTool option reference, see [SignTool](/en-us/windows/win32/seccrypto/signtool).

## Use raw OIDs in signing automation

Use `/sa <OID> <value>` when your signing system stores attributes as OID-value pairs. SignTool encodes each value as an ASN.1 UTF-8 string. Repeat `/sa` for each attribute.

```console
signtool sign /a /fd SHA256 /tr http://timestamp.digicert.com /td SHA256 /sa 1.3.6.1.4.1.311.2.7.1 "Contoso.Deploy" /sa 1.3.6.1.4.1.311.2.7.2 "2.1.0" /sa 1.3.6.1.4.1.311.2.7.4 "Contoso Tools" /sa 1.3.6.1.4.1.311.2.7.6 "Deploy.ps1" Deploy.ps1
```

## Generate and review App Control rules

1. Generate candidate rules from the signed script:

    ```powershell
    $Rules = New-CIPolicyRule -DriverFilePath .\Deploy.ps1 -Level FilePublisher -Fallback Hash -ScriptFileNames
    ```
2. Review the returned rule objects and confirm that the signer, file identity, and minimum version match the intended trust decision.
3. Merge the reviewed rules into a test policy:

    ```powershell
    Merge-CIPolicy -OutputFilePath .\Contoso-Test.xml -PolicyPaths .\Contoso-Base.xml -Rules $Rules
    ```
4. Deploy the policy in audit mode.
5. Run the script and its dependent modules, manifests, helper scripts, and update workflow.
6. Review the **AppLocker - MSI and Script** event log for events 8028, 8029, 8037, and 8038.

If rule generation falls back to hash, confirm that the signature is valid, the certificate chain is trusted, and the expected metadata attributes are present. Don't enforce the policy until the generated rule scope is understood.

## Handle files without embedded-signature support

If a file type doesn't support an embedded signature, include the file in a signed catalog. Catalog creation records the covered file's hash and might record file attributes used for policy creation. Metadata applied to the `.cat` file's own signature doesn't automatically provide distinct metadata for every covered file.

For the catalog workflow, see [Deploy catalog files to support App Control for Business](../deployment/deploy-catalog-files-to-support-appcontrol).
