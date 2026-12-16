---
source: https://learn.microsoft.com/purview/mip-dbcs-relnotes
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "fNg9LLG3KInM5QkLQYO0NuED7bg="
last_modified: Wed, 09 Dec 2026 06:50:14 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/mip-dbcs-relnotes
sha256: 01104c6ff32b95954d110380209a02cb181583a8bf7ba64fec9cda52944f6c7b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Purview support for double byte character set release notes

Microsoft Purview Information Protection now supports double byte character set languages for:

- Chinese (simplified)
- Chinese (traditional)
- Korean
- Japanese

This support is available for sensitive information types and keyword dictionaries and will be reflected in Microsoft Purview Data Loss Prevention (for Exchange Online, SharePoint Online, OneDrive for Business, and Teams), Communications Compliance, Auto Labelling in office apps and Microsoft Defender for Cloud Apps.

## Known issues

- When a text file attached to an email is in UTF-8 format without byte order mark (BOM), the email isn't detected by the Communication Compliance policy.
- Communication Compliance policies can't detect values if a sentence is entered for the policy condition: “Message contains any of these words”. If the text specified in the policy is written as a word, it can be detected; however, if it's written in the middle of a sentence, it will not be detected.
- Communication Compliance policies that specify dictionaries as type information don't detect Teams private chats and channel chats.
- The following conditions aren't supported for Communication Compliance at this stage (we plan to fix these issues in the future):

    - “Message contains any of these words”
    - “Message contains none of these words”
    - “Attachment contains any of these words”
    - “Attachment contains any of these words”
- Data loss prevention policies are enforceable on macOS devices (preview) running three latest released versions, except for the below mentioned conditions for East Asian languages including Japanese.

    - Full-width numbers aren’t detected such as using built-in template such as Japan bank account number
    - Numbers without delimiters aren’t detected
    - Keywords separated by a half-width space aren’t detected for a sensitive information type. For example: Japanese word is set at sensitive information type and dictionary isn't detected if it is in a sentence
    - Words containing both English and Japanese (東京2020) aren’t detected

Instead we recommend creating a custom Sensitive Information Type (SIT) with keyword dictionary which will detect patterns across messages and attachments, and using this custom SIT as a Communication Compliance policy condition.
