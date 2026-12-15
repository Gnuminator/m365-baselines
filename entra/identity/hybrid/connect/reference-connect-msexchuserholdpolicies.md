---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/reference-connect-msexchuserholdpolicies
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "rAB8IoMFW1OA1uH5WYsMLDpeiwU="
last_modified: Tue, 08 Dec 2026 19:52:57 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-msexchuserholdpolicies
sha256: cbbc5d98963258f5b6fa9d679920149da85c8e0f0a7927c20e2d22e0277e96d0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect: msExchUserHoldPolicies and cloudMsExchUserHoldPolicies - Microsoft Entra ID

The following reference document describes these attributes used by Exchange and the proper way to edit the default sync rules.

## What are msExchUserHoldPolicies and cloudMsExchUserHoldPolicies?

There are two types of [holds](/en-us/exchange/policy-and-compliance/holds/holds) available for an Exchange Server: Litigation Hold and In-Place Hold. When Litigation Hold is enabled, all mailbox all items are placed on hold. An In-Place Hold is used to preserve only those items that meet the criteria of a search query that you defined by using the In-Place eDiscovery tool.

The MsExchUserHoldPolicies and cloudMsExchUserHoldPolicies attributes allow on-premises AD and Microsoft Entra ID to determine which users are under a hold depending on whether they're using on-premises Exchange or Exchange on-line.

## msExchUserHoldPolicies synchronization flow

By default MsExchUserHoldPolicies are synchronized by Microsoft Entra Connect directly to the msExchUserHoldPolicies attribute in the metaverse and then to the msExchUserHoldPolicies attribute in Microsoft Entra ID

The following tables describe the flow:

Inbound from on-premises Active Directory:

| Active Directory attribute | Attribute name | Flow type | Metaverse attribute | Sync Rule |
| --- | --- | --- | --- | --- |
| On-premises Active Directory | msExchUserHoldPolicies | Direct | msExchUserHoldPolicies | In from AD - User Exchange |

Outbound to Microsoft Entra ID:

| Metaverse attribute | Attribute name | Flow type | Microsoft Entra attribute | Sync Rule |
| --- | --- | --- | --- | --- |
| Microsoft Entra ID | msExchUserHoldPolicies | Direct | msExchUserHoldPolicies | Out to Microsoft Entra ID – UserExchangeOnline |

## cloudMsExchUserHoldPolicies synchronization flow

By default cloudMsExchUserHoldPolicies are synchronized by Microsoft Entra Connect directly to the cloudMsExchUserHoldPolicies attribute in the metaverse. Then, if msExchUserHoldPolicies isn't null in the metaverse, the attribute in flowed out to Active Directory.

The following tables describe the flow:

Inbound from Microsoft Entra ID:

| Active Directory attribute | Attribute name | Flow type | Metaverse attribute | Sync Rule |
| --- | --- | --- | --- | --- |
| On-premises Active Directory | cloudMsExchUserHoldPolicies | Direct | cloudMsExchUserHoldPolicies | In from Microsoft Entra ID - User Exchange |

Outbound to on-premises Active Directory:

| Metaverse attribute | Attribute name | Flow type | Microsoft Entra attribute | Sync Rule |
| --- | --- | --- | --- | --- |
| Microsoft Entra ID | cloudMsExchUserHoldPolicies | IF(NOT NULL) | msExchUserHoldPolicies | Out to AD – UserExchangeOnline |

## Information on the attribute behavior

The msExchangeUserHoldPolicies are a single authority attribute. A single authority attribute can be set on an object (in this case, user object) in the on-premises directory or in the cloud directory. The Start of Authority rules dictate, that if the attribute is synchronized from on-premises, then Microsoft Entra ID won't be allowed to update this attribute.

To allow users to set a hold policy on a user object in the cloud, the cloudMSExchangeUserHoldPolicies attribute is used. This attribute is used because Microsoft Entra ID can't set msExchangeUserHoldPolicies directly based on the rules explained above. This attribute will then synchronize back to the on-premises directory if, the msExchangeUserHoldPolicies isn't null and replace the current value of msExchangeUserHoldPolicies.

Under certain circumstances, for instance, if both were changed on-premises and in Azure at the same time, this could cause some issues.
