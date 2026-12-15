---
source: https://learn.microsoft.com/windows/security/operating-system-security/system-security/security-policy-settings-and-auditing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vw8Gkps3ztxqSNsI/Qnos764gQo="
last_modified: Fri, 04 Dec 2026 15:13:40 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/security-policy-settings-and-auditing
sha256: 82e67408a1722cac5d35cab6060b6a5fde98e316c741942fd532f9f21ac23ee9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows security policy settings and auditing

## Windows security policy settings and auditing at a glance

Security policy settings play a crucial role in your overall security strategy. Windows offers a comprehensive set of security setting policies that IT administrators can use to help protect Windows devices and other resources in your organization. You can configure security policy settings on one or more devices to control:

- User authentication to a network or device
- Resources that users can access
- Whether to record a user or group's actions in the event log
- Membership in a group

Security auditing is one of the most powerful tools you can use to maintain the integrity of your network and assets. Auditing can help identify attacks, network vulnerabilities, and threats against high-value targets. You can specify categories of security-related events to create an audit policy tailored to the needs of your organization by using configuration service providers (CSP) or group policies.

All auditing categories are disabled when you first install Windows. Before enabling them, follow these steps to create an effective security auditing policy:

1. Identify your most critical resources and activities.
2. Identify the audit settings you need to track them.
3. Assess the advantages and potential costs associated with each resource or setting.
4. Test these settings to validate your choices.
5. Develop plans for deploying and managing your audit policy.

### Learn more

- [Security policy settings](/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/security-policy-settings)
- [Security auditing](/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/security-auditing-overview)
- [Windows Security](windows-defender-security-center/windows-defender-security-center)
- [Audit Policy CSP](/en-us/windows/client-management/mdm/policy-csp-audit)
- [Windows Event Forwarding](../device-management/use-windows-event-forwarding-to-assist-in-intrusion-detection)
