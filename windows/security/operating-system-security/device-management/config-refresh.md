---
source: https://learn.microsoft.com/windows/security/operating-system-security/device-management/config-refresh
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zf5q2vNGH+n+HniLn6AUG5ZEfvw="
last_modified: Sat, 05 Dec 2026 03:26:42 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/config-refresh
sha256: bfc023598a71ae4eecd118b4e2a717c7bd51c5acc29b8cfd34dfa27155950f72
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Config Refresh

## Config Refresh at a glance

With traditional group policy, a PC refreshes policy settings when a user signs in and every 90 minutes by default. Administrators can adjust that timing to be shorter to ensure that the policy settings comply with the management settings set by IT.

By contrast, with a device management solution like Microsoft Intune^[\[3\]](../../overview#references)^, policies refresh when a user signs in and then at eight hour intervals by default. As policy settings migrate from GPO to a device management solution, one remaining gap is the longer period between the reapplication of a changed policy.

Config Refresh resets settings in the Policy configuration service provider (CSP) that drift due to misconfiguration, registry edits, or malicious software on a PC to the value the administrator intended every 90 minutes by default. You can configure it to refresh every 30 minutes if desired. The Policy CSP covers hundreds of settings that you traditionally set with group policy and now set through Mobile Device Management (MDM) protocols.

You can pause Config Refresh for a configurable period of time, after which it re-enables. This feature supports scenarios where a helpdesk technician might need to reconfigure a device for troubleshooting purposes. An administrator can also resume it at any time.

### Learn more

- [ConfigRefresh nodes in the DMClient CSP](/en-us/windows/client-management/mdm/dmclient-csp#deviceproviderprovideridconfigrefresh)
- [Config Refresh](https://techcommunity.microsoft.com/blog/windows-itpro-blog/intro-to-config-refresh-%e2%80%93-a-refreshingly-new-mdm-feature/4176921)
