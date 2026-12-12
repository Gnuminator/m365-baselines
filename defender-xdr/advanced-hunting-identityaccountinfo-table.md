---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-identityaccountinfo-table
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "TGMiADupaVsRwENrPPzm/damguM="
last_modified: Sat, 05 Dec 2026 09:23:31 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-identityaccountinfo-table
sha256: 4704297d049fe155d0d46edc95ccb1aa614ade2c7424ed1eb779ff44e24b8e0e
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# IdentityAccountInfo table in the advanced hunting schema - Microsoft Defender XDR

The `IdentityAccountInfo` table in the [advanced hunting](advanced-hunting-overview) schema contains information about account information from various sources, including Microsoft Entra ID. This table also includes information and link to the identity that owns the account. Use this reference to construct queries that return information from this table.

For information on other tables in the advanced hunting schema, [see the advanced hunting reference](advanced-hunting-schema-tables).

| Column name | Data type | Description |
| --- | --- | --- |
| `Timestamp` | `datetime` | Date and time when the record was generated |
| `ReportId` | `string` | Unique identifier for the event |
| `SourceProviderAccountId` | `string` | Identifier for the account in the source provider (for example, object ID for a Microsoft Entra ID account) |
| `AccountId` | `string` | Internal identifier for the account |
| `IdentityId` | `string` | Identifier for the identity that the account is linked to |
| `IsPrimary` | `bool` | Indicates if this account is considered as primary account for the linked identity |
| `IdentityLinkType` | `string` | Type of linkage between the account and identity; possible values: Manual, Strong identifiers |
| `IdentityLinkReason` | `string` | Reason for linking the account and identity. If the linkage type is manual, the value will be the justification comment added by the user. |
| `IdentityLinkTime` | `datetime` | Date and time the account was linked to the identity |
| `IdentityLinkBy` | `string` | The entity that linked the account to the identity. If the linkage type is based on strong identifiers, the value will be System |
| `DisplayName` | `string` | Name of the account user displayed in the address book. Typically a combination of a given or first name, a middle initial, and a last name or surname. |
| `AccountUpn` | `string` | User principal name (UPN) of the account |
| `EmailAddress` | `string` | SMTP address of the account |
| `CriticalityLevel` | `int` | The criticality score of the account |
| `Type` | `string` | Type of identity; possible values: User, ServiceAccount |
| `GivenName` | `string` | Given name or first name of the account user |
| `Surname` | `string` | Surname, family name, or last name of the account user |
| `EmployeeId` | `string` | Employee identifier assigned to the user by the organization |
| `Department` | `string` | Name of the department that the account user belongs to |
| `JobTitle` | `string` | Job title of the account user |
| `Address` | `string` | Address of the account user |
| `City` | `string` | City where the account user is located |
| `Country` | `string` | Country/Region where the account user is located |
| `Phone` | `string` | The listed phone number of the account user |
| `Manager` | `string` | The listed manager of the account user |
| `Sid` | `string` | Security identifier (SID) of the account |
| `AccountStatus` | `string` | The status of the account; possible values: Disabled, Enabled, Deleted |
| `SourceProvider` | `string` | Source application or service of the account (for example, Microsoft Entra ID) |
| `SourceProviderInstanceId` | `string` | The identifier of the source application or service of the account. For example, in Microsoft Entra ID, this is the organization Globally Unique Identifier (GUID). |
| `SourceProviderInstanceDisplayName` | `string` | The display name of the source application or service of the account |
| `AuthenticationMethod` | `string` | Authentication method used to allow the account user to sign into the account; possible values: Credentials, Federated, Hybrid |
| `AuthenticationSourceAccountId` | `string` | The identifier of the federating account, if the authentication method is Federated |
| `EnrolledMfas` | `dynamic` | Types of multifactor authentication methods configured for the account user and their status |
| `LastPasswordChangeTime` | `datetime` | Date and time the account password was last changed |
| `GroupMembership` | `dynamic` | Group identifiers assigned to the account |
| `AssignedRoles` | `dynamic` | Role identifiers assigned to the account |
| `EligibleRoles` | `dynamic` | Identifiers for roles the account are eligible to use (for example, Microsoft Entra Privileged Identity Management roles) |
| `TenantMembershipType` | `string` | User type; possible values: Guest, Member |
| `CreatedDateTime` | `datetime` | Date and time when the user account was created |
| `DeletedDateTime` | `datetime` | Date and time when the user account was deleted |
| `Tags` | `dynamic` | Tags assigned to the account by Defender for Identity |
| `SourceProviderRiskLevel` | `string` | Risk level of the account as it appears in the source provider; possible values: Low, Medium, High |
| `SourceProviderRiskLevelDetails` | `string` | Details regarding the risk level in the source provider |
| `AdditionalFields` | `dynamic` | Additional information about the entity or event |
| `TenantId` | `string` | Universally unique identifier (UUID) for the tenant |
| `SourceSystem` | `string` | The source system for the record |
| `TimeGenerated` | `datetime` | Time when the event was generated (UTC) |
