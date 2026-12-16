---
source: https://learn.microsoft.com/exchange/collaboration-exo/collaboration-exo
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "10Kj88ttdAXm6DNl0No3yl/mr4U="
last_modified: Thu, 10 Dec 2026 01:08:29 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/collaboration-exo/collaboration-exo
sha256: 572933d233431963c99a11bdf92aaa6a9e196ae87b1a7dca2b307ed22161a150
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Collaboration in Exchange Online

Microsoft 365 or Office 365 and Exchange Online provide several features that can help your end users easily collaborate in email.

Each of these features, described in the following sections, has a different user experience and feature set and should be used based on what your users need to accomplish and what your organization can provide.

This topic compares these collaboration features to help you decide which features to offer your users.

## Public folders

Public folders are designed for shared access and provide an easy and effective way to collect, organize, and share information with other people in your workgroup or organization.

Public folders organize content in a deep hierarchy that's easy to browse. Users discover interesting and relevant content by browsing through branches of the hierarchy that are relevant to them. Users always see the full hierarchy in their Outlook folder view. Public folders are a great technology for distribution group archiving. A public folder can be mail-enabled and added as a member of the distribution group. Email sent to the distribution group is automatically added to the public folder for later reference. Public folders also provide simple document sharing and don't require SharePoint to be installed in your organization. Finally, end users can use public folders with the following supported Outlook clients: Outlook for Windows, Outlook for Mac, and Outlook on the web (formerly known as Outlook Web App), but with some limitations.

To learn more, see [Public folders in Microsoft 365 or Office 365 and Exchange Online](public-folders/public-folders).

## Shared mailboxes

A shared mailbox is a mailbox that multiple designated users can access to read and send email messages and to share a common calendar. Shared mailboxes can provide a generic email address (such as info@contoso.com or sales@contoso.com) that customers can use to inquire about your company. If the shared mailbox has the Send As permission assigned when a delegated user responds to the email message, it can appear as though the mailbox (for example, sales@contoso.com) is responding, not the actual user.

To learn more, see [Shared mailboxes in Exchange Online](shared-mailboxes).

## Groups

Groups (also called distribution groups) are a collection of two or more recipients that appears in the shared address book. When an email message is sent to a group, it's received by all members of the group. Distribution groups can be organized by a particular discussion subject (such as "Dog Lovers") or by users who share a common work structure that requires them to communicate frequently.

To learn more, see [Recipients in Exchange Online](../recipients-in-exchange-online/recipients-in-exchange-online).

## Which one to use?

The following table gives you a quick glance at each of the collaboration features to help you decide which one to use.

| - | Public folders | Shared mailboxes | Groups |
| --- | --- | --- | --- |
| **Type of group** | With the proper permissions, everyone in your organization can access and search public folders. Public folders are ideal for maintaining history or distribution group conversations. | Delegates working on behalf of a virtual identity, and they can respond to email as that shared mailbox identity. Example: support@tailspintoys.com | Users who need to send email to a group of recipients with a common interest or characteristic. |
| **Ideal group size** | Large | Small^1^ | Large |
| **Access** | Accessible by anyone in your organization. | Users can be granted Full Access and/or Send As permissions. If granted Full Access permissions, users must also add the shared mailbox to their Outlook profile to access the shared mailbox. | For distribution groups, members must be manually added. For dynamic distribution groups, members are added based on filtering criteria. |
| **Shared calendar?** | Yes | Yes | No |
| **Email arrives in user's personal Inbox?** | No. Email arrives in the public folder. | No. Email arrives in the Inbox of the shared mailbox. | Yes. Email arrives in the Inbox of a distribution group member. |
| **Supported clients** | Outlook 2010 or later  Outlook on the web | Outlook 2010 or later  Outlook on the web | Outlook 2010 or later  Outlook on the web |

Note

^1^ Depending on workload, the ideal group size may be very small (not more than 25). If more than a few users need to access a Shared mailbox at the same time, consider one of the other options.
