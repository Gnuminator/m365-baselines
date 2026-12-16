---
source: https://learn.microsoft.com/defender-for-identity/sail-point-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "G1lBIMSWONm1MUrwvqExdBdrQ+8="
last_modified: Sat, 05 Dec 2026 09:22:46 GMT
learn_updated_at: 2026-03-26T12:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/sail-point-overview
sha256: 3c6305e3326cdc9797a10fd58a74f1851f706fb492c4439f462ead82da01f4e0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How Microsoft Defender for Identity protects your SailPoint Identity Security Cloud accounts - Microsoft Defender for Identity

Microsoft Defender for Identity helps protect your on-premises Active Directory and Microsoft Entra ID environments from advanced threats. Connecting SailPoint Identity Security Cloud with Microsoft Defender for Identity (MDI) gives you the ability to detect, investigate, and respond to identity-based threats across both cloud and on-premises infrastructures.

## What you can do after connecting SailPoint Identity Security Cloud to Microsoft Defender for Identity

After you connect SailPoint Identity Security Cloud, Microsoft Defender for Identity provides the following capabilities:

| Capability | Description |
| --- | --- |
| View SailPoint accounts in the identity inventory | - Adds SailPoint Identity Security Cloud accounts into the identity inventory and correlates them with identities from on-premises, Active Directory and Microsoft Entra ID. |
| Improve SailPoint security posture | Evaluates SailPoint Identity Security Cloud accounts for security risks such as stale privileged accounts and excessive privileged role assignments, and generates posture recommendations. Example recommendations include:  - Change password for SailPoint Identity Security Cloud privileged user accounts - Remove stale SailPoint Identity Security Cloud privileged accounts - Limit the number of SailPoint Identity Security Cloud accounts with system admin role - High number of SailPoint Identity Security Cloud accounts with a privileged role assigned  - Assign multifactor authentication for SailPoint privileged user accounts |
| Use advanced hunting to investigate SailPoint identities and their related activities | The [IdentityInfo](/en-us/defender-xdr/advanced-hunting-identityinfo-table) and the [IdentityEvents](/en-us/defender-xdr/advanced-hunting-identityevents-table) advanced hunting tables include inventory and event data from SailPoint Identity Security Cloud for investigation. |
| Take remediation actions | If an identity is determined to be at risk, the following remediation actions can be taken from within the Microsoft Defender portal: - Disable user in SailPoint Identity Security Cloud  - Enable user in SailPoint Identity Security Cloud |
