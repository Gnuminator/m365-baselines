---
source: https://learn.microsoft.com/exchange/mailbox-migration/choose-large-migration-approach
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GeLTcmtHb84xNzqLjQPBdGhMmNM="
last_modified: Sat, 05 Dec 2026 03:53:07 GMT
learn_updated_at: 2026-09-03T03:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/choose-large-migration-approach
sha256: 19018cd9666e98b4ad27afb0c23ff95a2512bc79c99211fdb2fff31bf0a1ac0f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Choose a large mailbox migration approach to Microsoft 365

Large mailbox migrations require additional planning because mailbox data might exceed the storage capacity of a single Exchange Online mailbox or require specialized migration procedures. This article helps you choose the appropriate migration approach based on the source system, mailbox characteristics, and migration requirements.

## What is a large mailbox?

For the purposes of migration to Microsoft 365, a large mailbox is a mailbox whose content can't be accommodated within a single Exchange Online mailbox and therefore requires archive storage, mailbox-content redistribution, or specialized migration procedures.

## Choose a migration approach by source system

The below source systems are supported.

- Google Workspace.
- Mail server that supports Internet Message Access Protocol (IMAP), that is, IMAP server.
- Exchange Server.

Use the following guidance to determine the appropriate migration approach.

![A diagram reflecting the decision tree to choose a large mailbox migration approach.](../exchangeonline/mailbox-migration/media/choose-migration-approach-decision-tree.png)

| Source system | Migration method | Description |
| --- | --- | --- |
| Google Workspace or IMAP server | [XML mapping](automated-large-mailbox-migration-from-imap-sources) | Migrate mailbox directly to Exchange Online and control how mailbox content is distributed across the primary mailbox, archive mailbox, and auxiliary archive mailboxes. |
| Exchange Server | [Retention policy](large-mailbox-migration-from-onpremises) | Use retention policies and auto-expanding archiving feature to reduce primary mailbox size before migration. |
| Exchange Server | [XML mapping](large-mailbox-migration-from-onpremises-xml-mapping) | Migrate mailbox directly to Exchange Online and control how mailbox content is distributed across the primary mailbox, archive mailbox, and auxiliary archive mailboxes. |

## Choose a migration approach for Exchange Server

### Retention policy

This method uses Exchange retention policies and auto-expanding archiving to move content into Exchange Online archive mailboxes before a standard mailbox migration.

Use this migration method when:

- Existing retention policies meet your business and compliance requirements.
- Mailbox content can be reorganized before migration.
- You don't need to control the destination mailbox location for specific content.

For more information, see [Migrate large mailboxes from Exchange on-premises with retention policies](large-mailbox-migration-from-onpremises).

### XML Mapping

This method uses Large Mailbox Onboarding (LMO) to migrate mailbox content directly to Exchange Online primary, archive, and auxiliary archive mailboxes during migration. Administrators define mailbox-content mappings by using an XML mapping file. For more information about automated XML file generation, see [Analyze source mailboxes before migrating from Google Workspace or IMAP](source-mailbox-analysis-google-imap) or [Analyze source mailboxes before migrating from Exchange On-Premises](source-mailbox-analysis-onpremises).

Use this migration method when:

- Mailbox data can't be easily reduced by using retention policies.
- You need explicit control over mailbox-content placement during migration.
- Mailboxes contain large amounts of data that must be distributed across multiple Exchange Online storage locations.

For more information, see [Migrate large mailboxes from Exchange on-premises with XML mappings](large-mailbox-migration-from-onpremises-xml-mapping).
