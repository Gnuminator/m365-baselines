---
source: https://learn.microsoft.com/purview/sit-defn-sql-server-connection-string
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "mXm3GVaTLGa976NrTV1IP6CSYq4="
last_modified: Wed, 09 Dec 2026 12:19:56 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-sql-server-connection-string
sha256: 386d86bb4c7c7d495261824baab57e6de2b7e5f673b069692d77a24818895138
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SQL Server connection string entity definition

## Format

The string `User Id`, `User ID`, `uid`, or `UserId` followed by the characters and strings outlined in the pattern below.

## Pattern

- the string `User Id`, `User ID`, `uid`, or `UserId`
- any combination of between 1-200 lower- or uppercase letters, digits, symbols, special characters, or spaces
- the string `Password` or `pwd` where `pwd` isn't preceded by a lowercase letter
- an equal sign (=)
- any character that isn't a dollar sign ($), percent symbol (%), greater than symbol (&gt;), at symbol (@), quotation mark ("), semicolon (;), left brace([), or left bracket ({)
- any combination of 7-128 characters that aren't a semicolon (;), forward slash (/), or quotation mark (")
- a semicolon (;) or quotation mark (")

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A DLP policy has high confidence that it's detected this type of sensitive information if, within a proximity of 300 characters:

- The regular expression `CEP_Regex_SQLServerConnectionString` finds content that matches the pattern.
- A keyword from `CEP_GlobalFilter` isn't found.
- The regular expression `CEP_PasswordPlaceHolder` doesn't find content that matches the pattern.
- The regular expression `CEP_CommonExampleKeywords` doesn't find content that matches the pattern.

```sql
<!---SQL Server Connection String>
<Entity id="e76b6205-d3cb-46f2-bd63-c90153f2f97d" patternsProximity="300" recommendedConfidence="85">
  <Pattern confidenceLevel="85">
        <IdMatch idRef="CEP_Regex_SQLServerConnectionString" />
        <Any minMatches="0" maxMatches="0">
            <Match idRef="CEP_GlobalFilter" />
            <Match idRef="CEP_PasswordPlaceHolder" />
            <Match idRef="CEP_CommonExampleKeywords" />
        </Any>
    </Pattern>
</Entity>
```

## Keywords

### CEP\_GlobalFilter

- some-password
- somepassword
- secretPassword
- sample

### CEP\_PasswordPlaceHolder

This sensitive information type identifies these keywords by using a regular expression, not a keyword list.

- `Password` or `pwd` followed by 0-2 spaces, an equal sign (=), 0-2 spaces, and an asterisk (\*) -OR-
- `Password` or `pwd` followed by:
    - Equal sign (=)
    - Less than symbol (&lt;)
    - Any combination of 1-200 characters that are upper- or lowercase letters, digits, an asterisk (\*), hyphen (-), underline (\_), or whitespace character
    - Greater than symbol (&gt;)

### CEP\_CommonExampleKeywords

This sensitive information type identifies these keywords by using a regular expression, not a keyword list.

- contoso
- fabrikam
- northwind
- sandbox
- onebox
- localhost
- 127.0.0.1
- testacs.com
- s-int.net
