---
source: https://learn.microsoft.com/windows/security/application-security/application-isolation/windows-subsystem-for-linux
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vujwHO22vKOGdWBTq5JuXa+tj1I="
last_modified: Fri, 04 Dec 2026 15:07:16 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-subsystem-for-linux
sha256: bc81612881234044b99b3d9838b25b5c03bcf70e03dc8d0f514eb0c48325a8bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Subsystem for Linux (WSL)

## Windows Subsystem for Linux (WSL) at a glance

With Windows Subsystem for Linux (WSL), you can run a Linux environment on a Windows device without the need for a separate virtual machine or dual booting. WSL is designed to provide a seamless and productive experience for developers who want to use both Windows and Linux at the same time.

- **Hyper-V Firewall** is a network firewall solution that enables filtering of inbound and outbound traffic to and from WSL containers hosted by Windows.
- **DNS Tunneling** is a networking setting that improves compatibility in different networking environments. It uses virtualization features to obtain DNS information rather than a networking packet.
- **Auto proxy** is a networking setting that enforces WSL to use Windows' HTTP proxy information. Turn on this setting when using a proxy on Windows, as it makes that proxy automatically apply to WSL distributions.

Set up these features by using a device management solution such as Microsoft Intune^[\[12\]](../../overview#references)^. Microsoft Defender for Endpoint (MDE) integrates with WSL, allowing it to monitor activities within a WSL distro and report them to the MDE dashboards.

- [Hyper-V Firewall](/en-us/windows/security/operating-system-security/network-security/windows-firewall/hyper-v-firewall)
- [DNS Tunneling](/en-us/windows/wsl/networking#dns-tunneling)
- [Auto proxy](/en-us/windows/wsl/networking#auto-proxy)
- [Intune setting for WSL](/en-us/windows/wsl/intune)
- [Microsoft Defender for Endpoint plug-in for WSL](/en-us/defender-endpoint/mde-plugin-wsl)

### Learn more

- [WSL concepts and architecture](/en-us/windows/wsl/about)
- [Hyper-V firewall](../../operating-system-security/network-security/windows-firewall/hyper-v-firewall)
- [WSL DNS tunneling and automatic proxy configuration](/en-us/windows/wsl/networking)
- [Manage WSL with Intune](/en-us/windows/wsl/intune)
- [Microsoft Defender for Endpoint plug-in for WSL](/en-us/defender-endpoint/mde-plugin-wsl)
