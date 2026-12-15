---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/understanding-the-file-hash-rule-condition-in-applocker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "u3QHYAYSqvx42eFCLhMN9jeuJcU="
last_modified: Fri, 04 Dec 2026 03:29:13 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/understanding-the-file-hash-rule-condition-in-applocker
sha256: d13616d2d54d829176668c50dbc301a4fb3ac7e7d3245c5bc0da6758ae367ea2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understanding the file hash rule condition in AppLocker

This article explains how to use the AppLocker file hash rule condition and its advantages and disadvantages.

File hash rules use a system-computed Authenticode cryptographic hash of the identified file. For files that aren't digitally signed, file hash rules are more secure than path rules. The following table describes the advantages and disadvantages of the file hash condition.

| File hash condition advantages | File hash condition disadvantages |
| --- | --- |
| Because each file has a unique hash, a file hash condition applies to only one file. | Each time that the file is updated (such as a security update or upgrade), the file's Authenticode hash changes. As a result, you must manually update file hash rules. |

For an overview of the three types of AppLocker rule conditions and their advantages and disadvantages of each, see [Understanding AppLocker rule condition types](understanding-applocker-rule-condition-types).
