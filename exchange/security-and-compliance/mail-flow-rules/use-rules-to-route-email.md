---
source: https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/use-rules-to-route-email
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7tbXwyOnCJqeHZ+2rnUJ92yHzuY="
last_modified: Thu, 10 Dec 2026 01:11:58 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/use-rules-to-route-email
sha256: 9da742b9f102e8cac37250efe22ac5813316aa6265b935fa46f66019d7d46ce1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use mail flow rules to route email based on a list of words, phrases, or patterns in Exchange Online

In cloud-based organizations, you can use mail flow rules (also known as transport rules) to find and act on messages that contains specific words. This action can help your users comply with your organization's email policies.

For a short list of words or phrases, you can use the Exchange admin center (EAC). For a longer list, you can use [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell) to import the words from a text file.

If your Exchange Online organization uses Data loss prevention (DLP), see [Data loss prevention](../data-loss-prevention/data-loss-prevention) for additional options for identifying and routing email that contains sensitive information (DLP isn't available in the Built-in security add-on for on-premises mailboxes).

## Example 1: Use a short list of unacceptable words

If your list of words or phrases is short, you can create a rule using the Exchange admin center. For example, if you want to make sure no one sends email with bad words or with misspellings of your company name, internal acronyms or product names, you could create a rule to block the message and tell the sender. Note that words, phrases, and patterns are not case sensitive.

This example blocks messages with common typos.

![Rule showing blocking a message based on text patterns.](../../exchangeonline/media/a8489cbb-be59-4890-ae30-1431703eeb88.png)

## Example 2: Use a long list of unacceptable words

If your list of words, phrases, or patterns is long, you can put them in a text file with each word, phrase, or pattern on its own line. Use Exchange Online PowerShell to read in the list of keywords into a variable, create a mail flow rule, and assign the variable with the keywords to the mail flow rule condition. For example, the following script takes a list of misspellings from a file called C:\My Documents\misspelled\_companyname.txt.

```PowerShell
$Keywords=Get-Content "C:\My Documents\misspelled_companyname.txt"
New-TransportRule -Name "Block messages with unacceptable words" -SubjectOrBodyContainsWords $Keywords -SentToScope "NotInOrganization" -RejectMessageReasonText "Do not use internal acronyms, product names, or misspellings in external communications."
```

### Using phrases and patterns in the text file

The text file can contain regular expressions for patterns. These expressions are not case-sensitive. Common regular expressions include:

| Expression | Matches |
| --- | --- |
| **.** | Any single character |
| **\*** | Any additional characters |
| **\d** | Any decimal digit |
| [*character\_group*] | Any single character in *character\_group*. |

For example, this text file contains common misspellings of Microsoft.

```text
[mn]sft
[mn]icrosft
[mn]icro soft
[mn].crosoft
```

To learn how to specify patterns using regular expressions, see [Regular Expression Reference](/en-us/dotnet/standard/base-types/regular-expression-language-quick-reference).
