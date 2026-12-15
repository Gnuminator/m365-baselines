---
source: https://learn.microsoft.com/microsoftteams/teams-scoped-directory-search
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LI7ygslzh6+NrXh1bKHo/TXOGhU="
last_modified: Wed, 09 Dec 2026 13:19:00 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-scoped-directory-search
sha256: 31dd7b686fb7794dd019dbbecf3b5e02590925e20c6f3f609608bbd2950fa8e4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Limit who users can see when searching the directory in Teams - Microsoft Teams

Microsoft Teams lets organizations provide custom views of the directory to their users. These views can be useful if:

- Your organization has multiple companies within its tenant that you want to keep separate.
- Your business policies require that you prevent certain groups within your organization from communicating with each other.
- Your school wants to limit chats between faculty and students.

There are two options for limiting who users can see when they search the directory in Teams:

- [Information barriers in Microsoft Teams](/en-us/MicrosoftTeams/information-barriers-in-teams)
- [Address book policies in Exchange Online](/en-us/exchange/address-books/address-book-policies/address-book-policies)

If using either option, you must turn on search by name in the Teams admin center.

We recommend using information barriers if your organization meets the [required licenses and permissions](/en-us/microsoft-365/compliance/information-barriers#required-licenses-and-permissions).

Note

Information barriers V1 and address book policies are automatically respected for people search in all people search entry points in the Teams client when configured. There's no need to enable this setting to hide users in search.

To turn on search by name:

1. In the Microsoft Teams admin center, select **Teams** &gt; **Teams settings**.
2. Under **Search by name**, next to **Scope directory search using an Exchange address book policy**, turn the toggle **On**.

Note

It may take a few hours for this change to take effect.

Turning on search by name hides the **Search teams** box and public teams listing in **Join or create a team** in Teams. It will also disable joining a team by typing `/join` in the command box at the top of Teams.

When **Scope directory search using an Exchange address book** policy is turned on, most accounts that are marked as hidden in Exchange don't show up in Teams searches. Personal contacts show up regardless of the Search by Name setting.
