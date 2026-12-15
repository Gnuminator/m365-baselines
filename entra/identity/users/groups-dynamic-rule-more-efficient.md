---
source: https://learn.microsoft.com/entra/identity/users/groups-dynamic-rule-more-efficient
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "tYVWXTZ6EAsJhn54mqtI9NkEs+I="
last_modified: Sat, 05 Dec 2026 09:59:06 GMT
learn_updated_at: 2026-06-02T23:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-rule-more-efficient
sha256: 0c79a90f4d615341f875b4db210dc5ecc3c546a1daf43f361dc8c771e4dbfe65
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create simpler and faster rules for dynamic membership groups - Microsoft Entra ID

## Overview

This article discusses the most common methods that you can use to simplify your rules for dynamic membership groups. Rules that are simpler and more efficient result in better processing times for dynamic groups.

When you're writing membership rules for dynamic membership groups, follow the tips in this article to ensure that you create these rules as efficiently as possible.

## Minimize use of the -match operator

Minimize your use of the `-match` operator in rules as much as possible. Instead, explore if it's possible to use the `-startsWith`, `-endsWith` or `-eq` operator. `-eq` is preferred when the full attribute value is known; `-startsWith` and `-endsWith` are next most efficient when only a prefix or suffix is known. Consider using other properties that allow you to write rules to select the users for a group without using the `-match` operator.

For example, if you want a rule for the group that contains all users whose city is Lagos, don't use a rule like these:

- `user.city -match "ago"`
- `user.city -match ".*?ago.*"`

It's better to use a rule like this example:

- `user.city -startsWith "Lag"`

Or, best of all:

- `user.city -eq "Lagos"`

Similarly, for email-domain rules, don't use:

- user.mail -match ".\*@Contoso.com$"
- user.mail -notMatch ".\*@Contoso.com$"

It's better to use:

- user.userPrincipalName -endsWith "@Contoso.com"
- user.mail -notEndsWith "@Contoso.com"

## Minimize use of the -contains operator

As with `-match`, minimize your use of the `-contains` operator in rules as much as possible. Instead, explore if it's possible to use the `-startsWith`, `-endsWith` or `-eq` operator. Using `-contains` can increase processing times, especially for tenants that have many dynamic membership groups.

## Use fewer -or operators

Identify when your rule uses various values for the same property, linked together with `-or` operators. Instead, use the `-in` operator to group them into a single criterion. A single criterion makes the rule easier to evaluate.

For example, don't use a rule like this one:

```
(user.department -eq "Accounts" -and user.city -eq "Lagos") -or
(user.department -eq "Accounts" -and user.city -eq "Ibadan") -or
(user.department -eq "Accounts" -and user.city -eq "Kaduna") -or
(user.department -eq "Accounts" -and user.city -eq "Abuja") -or
(user.department -eq "Accounts" -and user.city -eq "Port Harcourt")
```

It's better to use a rule like this example:

- `user.department -eq "Accounts" -and user.city -in ["Lagos", "Ibadan", "Kaduna", "Abuja", "Port Harcourt"]`

Conversely, identify similar subcriteria with the same property not equal to various values that are linked with `-and` operators. Then use the `-notin` operator to group them into a single criterion to make the rule easier to understand and evaluate.

For example, don't use a rule like this one:

- `(user.city -ne "Lagos") -and (user.city -ne "Ibadan") -and (user.city -ne "Kaduna") -and (user.city -ne "Abuja") -and (user.city -ne "Port Harcourt")`

It's better to use a rule like this example:

- `user.city -notin ["Lagos", "Ibadan", "Kaduna", "Abuja", "Port Harcourt"]`

## Avoid redundant criteria

Ensure that you aren't using redundant criteria in your rule. For example, don't use a rule like this one:

- `user.city -eq "Lagos" or user.city -startswith "Lag"`

It's better to use a rule like this example:

- `user.city -startswith "Lag"`
