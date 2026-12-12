---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-fileprofile-function
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "t0EkccQc9ZYmUq8TxejuyI5PF60="
last_modified: Sat, 05 Dec 2026 09:23:30 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-fileprofile-function
sha256: 1f12127b2406f7be16e7cc0a55ffa14bcc90e7962aa2c3b9ade13263c3eaa358
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# FileProfile() function in advanced hunting for Microsoft Defender XDR - Microsoft Defender XDR

The `FileProfile()` function is an enrichment function in [advanced hunting](advanced-hunting-overview) that adds the following data to files found by the query.

| Column | Data type | Description |
| --- | --- | --- |
| `SHA1` | `string` | SHA-1 of the file that the recorded action was applied to |
| `SHA256` | `string` | SHA-256 of the file that the recorded action was applied to |
| `MD5` | `string` | MD5 hash of the file that the recorded action was applied to |
| `FileSize` | `int` | Size of the file in bytes |
| `GlobalPrevalence` | `int` | Number of instances of the entity observed by Microsoft globally |
| `GlobalFirstSeen` | `datetime` | Date and time when the entity was first observed by Microsoft globally |
| `GlobalLastSeen` | `datetime` | Date and time when the entity was last observed by Microsoft globally |
| `Signer` | `string` | Information about the signer of the file |
| `Issuer` | `string` | Information about the issuing certificate authority (CA) |
| `SignerHash` | `string` | Unique hash value identifying the signer |
| `IsCertificateValid` | `boolean` | Whether the certificate used to sign the file is valid |
| `IsRootSignerMicrosoft` | `boolean` | Indicates whether the signer of the root certificate is Microsoft and the file is built in to Windows OS |
| `SignatureState` | `string` | State of the file signature: SignedValid - the file is signed with a valid signature, SignedInvalid - the file is signed but the certificate is invalid, Unsigned - the file isn't signed, Unknown - information about the file can't be retrieved |
| `IsExecutable` | `boolean` | Whether the file is a Portable Executable (PE) file |
| `ThreatName` | `string` | Detection name for any malware or other threats found |
| `Publisher` | `string` | Name of the organization that published the file |
| `SoftwareName` | `string` | Name of the software product |
| `ProfileAvailability` | `string` | Indicates the availability status of the profile data for the file: Available - profile was successfully queried and file data returned, Missing - profile was successfully queried but no file info was found, Error - error in querying the file info or maximum allotted time was exceeded before query could be completed, or an empty value - if file ID is invalid or the maximum number of files was reachedIf this column's value is Missing or is empty, the value of the `GlobalPrevalance` column would be null. |

## Syntax

```kusto
invoke FileProfile(x,y)
```

## Arguments

- **x**—file ID column to use: `SHA1`, `SHA256`, `InitiatingProcessSHA1`, or `InitiatingProcessSHA256`; function uses `SHA1` if unspecified
- **y**—limit to the number of records to enrich, 1-1000; function uses 100 if unspecified

Tip

Enrichment functions will show supplemental information only when they're available. Availability of information is varied and depends on numerous factors. Make sure to consider this when using FileProfile() in your queries or in creating custom detections. For best results, we recommend using the FileProfile() function with SHA1.

## Examples

### Project only the SHA1 column and enrich it

```kusto
DeviceFileEvents
| where isnotempty(SHA1) and Timestamp > ago(1d)
| take 10
| project SHA1
| invoke FileProfile()
```

### Enrich the first 500 records and list low-prevalence files

```kusto
DeviceFileEvents
| where ActionType == "FileCreated" and Timestamp > ago(1d)
| project CreatedOn = Timestamp, FileName, FolderPath, SHA1
| invoke FileProfile("SHA1", 500)
| where GlobalPrevalence < 15
```
