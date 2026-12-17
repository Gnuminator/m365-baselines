---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-group-membership
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "NPiBx+fdaJSXbavJxGRzea+zRns="
last_modified: Fri, 04 Dec 2026 05:57:41 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-group-membership
sha256: dd853742f865db1a28acfdce233220b81be4fae62923c66fb51af7ca7f73a0cc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Group Membership - Windows 10

By using Audit Group Membership, you can audit group memberships when they're enumerated on the client computer.

This policy allows you to audit the group membership information in the user's logon token. Events in this subcategory are generated on the computer on which a logon session is created.

For an interactive logon, the security audit event is generated on the computer that the user logged on to. For a network logon, such as accessing a shared folder on the network, the security audit event is generated on the computer hosting the resource.

You must also enable the [Audit Logon](audit-logon) subcategory.

Multiple events are generated if the group membership information cannot fit in a single security audit event

**Event volume**:

- Low on a client computer.
- Medium on a domain controller or network servers.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | No | Yes | No | Group membership information for a logged-in user can help to detect that member of specific domain or local group logged in to the machine (for example, member of database administrators, built-in local administrators, domain administrators, service accounts group, or other high value groups). For recommendations for using and analyzing the collected information, see the ***Security Monitoring Recommendations*** sections. This subcategory doesn’t have Failure events, so this subcategory doesn't have a recommendation to enable Failure auditing. |
| Member Server | Yes | No | Yes | No | Group membership information for logged in user can help to detect that member of specific domain or local group logged in to the machine (for example, member of database administrators, built-in local administrators, domain administrators, service accounts group, or other high value groups). For recommendations for using and analyzing the collected information, see the ***Security Monitoring Recommendations*** sections. This subcategory doesn’t have Failure events, so this subcategory doesn't have a recommendation to enable Failure auditing. |
| Workstation | Yes | No | Yes | No | Group membership information for a logged-in user can help to detect that member of specific domain or local group logged in to the machine (for example, member of database administrators, built-in local administrators, domain administrators, service accounts group, or other high value groups). For recommendations for using and analyzing the collected information, see the ***Security Monitoring Recommendations*** sections. This subcategory doesn’t have Failure events, so this subcategory doesn't have a recommendation to enable Failure auditing. |

**Events List:**

- [4627](event-4627)(S): Group membership information.
