---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-oauthappinfo-table
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "4NGJIUKogOMUXU+5pIS1P+MGZYU="
last_modified: Sat, 05 Dec 2026 09:23:33 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-oauthappinfo-table
sha256: 5d0bd3407551bd8cdefdaef1bba1542d86e6914f55308bd2abbeed0bb6eae3b8
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# OAuthAppInfo table in the advanced hunting schema - Microsoft Defender XDR

Important

Some information relates to prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

The `OAuthAppInfo` table in the advanced hunting schema contains information about Microsoft 365-connected OAuth applications in the organization that are registered with Microsoft Entra ID and available in the Microsoft Defender for Cloud Apps app governance capability.

The `OAuthAppInfo` table might not include all the app or service principal-related properties that are available on Entra ID. It also doesn't include data related to Microsoft first-party apps or Entra managed identities. The coverage of the table is based on the existing scope of Microsoft 365-connected apps covered by app governance.

## Prerequisites

This advanced hunting table is populated by app governance records from Microsoft Defender for Cloud Apps.

You need to turn on app governance to view the `OAuthAppInfo` table in advanced hunting. To turn on app governance, follow the steps in [Turn on app governance](/en-us/defender-cloud-apps/app-governance-get-started).

## Schema

For information on other tables in the advanced hunting schema, see [the advanced hunting reference](advanced-hunting-schema-tables).

| Column name | Data type | Description |
| --- | --- | --- |
| `ReportId` | `string` | Unique identifier for the record |
| `Timestamp` | `datetime` | Date and time when the record was created |
| `OAuthAppId` | `string` | The unique identifier for the app as assigned by Microsoft Entra ID |
| `ServicePrincipalId` | `string` | The unique identifier for the service principal instance of the application in the tenant |
| `AppName` | `string` | The application's display name as exposed by the associated service principal |
| `AddedOnTime` | `datetime` | Date and time when the application was registered |
| `LastModifiedTime` | `datetime` | Timestamp when the app was last modified |
| `AppStatus` | `string` | Status of the app; can be: Enabled, DisabledByMicrosoft, DisabledByAppGovernancePolicy, DisabledByUser, Deleted (information for apps with Deleted status is only available for 30 days since the app was deleted) |
| `VerifiedPublisher` | `dynamic` | Specifies details about the verified publisher of the application which this service principal represents. It includes information such as: DisplayName, VerifiedPublisherId, AddedDateTime |
| `PrivilegeLevel` | `string` | The privilege level of the app based on the highest classified permission granted to the app |
| `Permissions` | `dynamic` | Contains an array of permission objects; each permission object includes PermissionName, TargetAppId, TargetAppDisplayName, PermissionType, PrivilegeLevel, UsageStatus |
| `ConsentedUsersCount` | `integer` | Count of users who have consented to the app; this information is only available when the app isn't admin consented |
| `IsAdminConsented` | `boolean` | Value is True if a user has provided admin consent to the app on behalf of all the users in the org, otherwise the value is False |
| `AppOrigin` | `string` | Specifies whether the app is internal to the organization or registered in an external tenant |
| `LastUsedTime` | `datetime` | Date and time when the app last signed in. Tracking of this data goes back to June, 2022 |
| `AppOwnerTenantId` | `string` | Specifies the ID of the tenant where the app was registered |
| `RiskScore` | `integer` | The risk score of the app as calculated by Microsoft Defender |
| `AssignedRoles` | `dynamic` | Active roles assigned to the service principal. This currently covers only Entra roles. |

The `OAuthAppInfo` table updates information on an hourly basis to record any changes in metadata or insights for OAuth apps based on data from Defender for Cloud Apps app governance.

Additionally, to ensure that `OAuthAppInfo` table retains data for the covered apps, a complete snapshot of all OAuth apps is sent twice a month.
