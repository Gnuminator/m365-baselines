---
source: https://learn.microsoft.com/defender-for-identity/defender-for-identity-cyber-ark-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OrlUqpVxJhdmW2QDxvDPydbRcww="
last_modified: Sat, 05 Dec 2026 09:22:39 GMT
learn_updated_at: 2026-03-20T12:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/defender-for-identity-cyber-ark-overview
sha256: 779d3c7506ddc6deb2efd3e805fdf316ec243fb1696b9c3b78dff55a686bb9a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How Microsoft Defender for Identity protects your CyberArk identity accounts - Microsoft Defender for Identity

CyberArk Identity is a SaaS-based privileged access management (PAM) solution that manages privileged accounts across cloud and enterprise environments.

When you connect CyberArk Identity with Microsoft Defender for Identity, identity data from CyberArk Identity is added to the identity inventory and correlated with identities from on-premises Active Directory and Microsoft Entra ID. Accounts that are managed by CyberArk Identity as PAM accounts are tagged in the inventory.

## What you can do after connecting CyberArk Identity to Microsoft Defender for Identity

After you connect CyberArk Identity, Microsoft Defender for Identity provides the following capabilities:

| Capability | Description |
| --- | --- |
| View CyberArk accounts in the identity inventory | CyberArk users are added to the identity inventory in the Microsoft Defender portal. These accounts correlate with matching identities from Active Directory or Microsoft Entra ID, to allow unified tracking across platforms.  Additionally, Active Directory accounts that are managed by CyberArk Identity as PAM accounts are tagged in the inventory.  This applies only to AD accounts where the platform type in CyberArk Identity is a Windows Domain Account. |
| Improve CyberArk security posture | Evaluates CyberArk Identity accounts for security risks such as stale privileged accounts and excessive privileged role assignments, and generates posture recommendations. Example recommendations include:  - Change password for CyberArk Identity privileged user accounts - Remove stale CyberArk Identity privileged accounts - Limit the number of CyberArk Identity accounts with system admin role - High number of CyberArk Identity accounts with a privileged role assigned |
| Use advanced hunting to investigate CyberArk identities and their related activities | Captures CyberArk Identity inventory The [IdentityInfo](/en-us/defender-xdr/advanced-hunting-identityinfo-table) table includes account metadata such as privilege level, group membership, and identity source. |
| Take remediation actions | If an identity is determined to be at risk, the following remediation actions can be taken from within the MicrosoftDefender portal: - Disable user in CyberArk Identity  - Enable user in CyberArk Identity  - Reset password for PAM account in CyberArk Identity |
