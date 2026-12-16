---
source: https://learn.microsoft.com/defender-for-identity/unsafe-permissions-dns-admins-group
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "asRuIWm3kX7Mov6ktFq+mSc+1MY="
last_modified: Mon, 14 Dec 2026 13:39:44 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/unsafe-permissions-dns-admins-group
sha256: 4b14718517cd99f193116c25d14b1cc982d6e320f62db6e1534a37d45e33c0fe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security assessment: Unsafe permissions on the DnsAdmins group - Microsoft Defender for Identity

This recommendation lists any member of the DNS Admins group that is not a privileged user. Privileged accounts are accounts that are being members of a privileged group such as Domain admins, Schema admins, Read only domain controllers and so on.

### Why is it important to review the members of the DnsAdmins group?

In AD, the DnsAdmins group is a privileged group that has administrative control over the DNS Server service within a domain. Members of this group have the ability to manage DNS servers, which includes tasks like configuring DNS zones, managing records, and modifying DNS settings. The DnsAdmins group can be delegated to non-AD administrators, like those managing networking functions such as DNS or DHCP, making these accounts attractive targets for compromise.

### How do I use this security assessment to improve my organizational security posture?

1. Review the list of exposed entities to identify non-privileged accounts with risky permissions.
2. Take appropriate action on those accounts by removing the accounts from the DnsAdmins group. If some accounts require these permissions, grant them only the specific access needed.

For example:![Screenshot of Unprivileged account.](media/unsafe-permissions-dns-admins-group/image.png)

### Next steps

[Learn more about Microsoft Secure Score](/en-us/microsoft-365/security/defender/microsoft-secure-score)
