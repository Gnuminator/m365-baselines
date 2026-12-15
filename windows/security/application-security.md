---
source: https://learn.microsoft.com/windows/security/application-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "040WmM4Jl3VvQLVNHrsyPryORh4="
last_modified: Tue, 15 Dec 2026 19:01:59 GMT
learn_updated_at: 2026-12-15T18:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/
sha256: 5a18ecd78e7cd2b8c09f47d83b410147bac33fd1e99b4811fb83a12c9b701623
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Application and agent security

## Application and agent security at a glance

Apps and AI agents act on a person's behalf, with access to their files, settings, and data. A malicious or compromised app or agent can steal data, change settings, or spread across a device. Windows 11 helps by controlling what can run, isolating what does run, and setting limits on what agents can do.

These protections cover three areas: app control, containment, and agent governance.

## App control

Lets only trusted apps and code run, and limits when they can use administrator rights.

- [Smart App Control](application-control/smart-app-control)
- [App Control for Business](application-control/app-control-for-business/appcontrol)
- [Administrator protection](application-control/administrator-protection/)
- [User Account Control (UAC)](application-control/user-account-control/)
- [Artifact Signing service](application-control/artifact-signing)

## Containment

Isolates apps and agents to limit what they can access and the damage they can do.

- [Microsoft Execution Containers (MXC)](application-isolation/microsoft-execution-containers)
- [Windows Subsystem for Linux (WSL)](application-isolation/windows-subsystem-for-linux)
- [Virtualization-based security enclaves](application-isolation/vbs-enclaves)
- [Windows Sandbox](application-isolation/windows-sandbox/)

## Agent governance

Gives each agent its own identity and sets limits on what it can do.

- [Agent identity](agent-identity)
- [Agent governance](agent-governance)
