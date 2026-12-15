---
source: https://learn.microsoft.com/entra/identity/app-provisioning/object-connection-identifiers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nKOhz0AIb9e5vxuhqFp/yE94oao="
last_modified: Tue, 08 Dec 2026 19:51:15 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/object-connection-identifiers
sha256: 9db4fceacf191d37a0ba5faae37b31ee9563e4a0085ebba5f72d34367b3efddf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Object Connection IDs - Microsoft Entra ID

This reference helps application administrators find the source and target identifiers used in Microsoft Entra provisioning object connections. Use a known identifier to inspect or delete a connection for a synchronization job.

## Source and target identifiers

Use the exact source or target identifier as `{objectId}` in an object connection request. The API first searches for a source identifier. If it doesn't find a connection, it searches for a target identifier.

The API must be available for the provisioning job, and a stored connection must exist for the requested object.

Application target identifiers differ between System for Cross-domain Identity Management (SCIM) connectors and other connectors.

| Provisioning scenario | Source identifier | Target identifier |
| --- | --- | --- |
| Workday to Microsoft Entra ID | Workday `WID` attribute | Microsoft Entra user object ID (`objectId`), in GUID format |
| Workday to Active Directory | Workday `WID` attribute | Base64-encoded Active Directory `objectGUID` |
| SAP SuccessFactors to Microsoft Entra ID | SAP SuccessFactors `personIdExternal` attribute | Microsoft Entra user object ID (`objectId`), in GUID format |
| SAP SuccessFactors to Active Directory | SAP SuccessFactors `personIdExternal` attribute | Base64-encoded Active Directory `objectGUID` |
| Microsoft Entra ID to a SCIM application | Microsoft Entra object ID (`objectId`), in GUID format | The target application's SCIM resource `id` |
| Microsoft Entra ID to a non-SCIM application | Microsoft Entra object ID (`objectId`), in GUID format | The target identifier returned by the application's provisioning connector; the attribute and format vary by connector |
| Microsoft Entra ID to Salesforce | Microsoft Entra object ID (`objectId`), in GUID format | Salesforce record ID |
| Cross-tenant synchronization | Source tenant's Microsoft Entra object ID (`objectId`), in GUID format | Target tenant's Microsoft Entra object ID (`objectId`), in GUID format |
| Microsoft Entra Cloud Sync: Active Directory users to Microsoft Entra ID | Base64-encoded Active Directory `objectGUID` | Microsoft Entra user object ID (`objectId`), in GUID format |
| API-driven inbound provisioning to Microsoft Entra ID | The `externalId` supplied in the bulk-upload request | Microsoft Entra object ID (`objectId`), in GUID format |
| API-driven inbound provisioning to Active Directory | The `externalId` supplied in the bulk-upload request | Base64-encoded Active Directory `objectGUID` |

Identifier formats can vary by target application. For application provisioning, use the Microsoft Entra object ID when possible. The target identifier is assigned by the target application, such as the Salesforce record ID. It might differ from a username, email address, or user principal name (UPN).

In the GET response, `sourceAnchor` contains the stored source identifier and `targetAnchor` contains the stored target identifier. Verify both values before deleting a connection.

The service principal object ID and job ID identify the provisioning job, not the source or target object. To find them, see [Find the required identifiers](manage-object-connections#find-the-required-identifiers).

## Preserve the identifier format

Use the identifier exactly as stored, including its casing and encoding. The API doesn't convert other values into the stored identifier.

- For Workday, use `WID`, not `Worker_ID` or an employee ID.
- For SAP SuccessFactors, use `personIdExternal`, not `personId` or a username.
- For Active Directory, use the base64 representation of the `objectGUID` bytes. A conventional dashed GUID isn't converted automatically.
- For a SCIM target, use the resource `id` returned by the target application, not `externalId` or a UPN. Treat the value as an opaque identifier.
- For a non-SCIM target, confirm the identifier used by that connector. Don't assume that all application connectors use the same target attribute.
