---
source: https://learn.microsoft.com/windows-365/enterprise/rdp-option-configuration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "j1wxUn88Zh/Gzrw4blq15Zf6cSQ="
last_modified: Fri, 04 Dec 2026 08:05:50 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/rdp-option-configuration
sha256: b156619be25d02503ba5f012833d7ab5375b73a03ca5c1f3d78c2b1369a26997
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure DS Shortpath for public networks using Microsoft Intune and Group Policy

Important

The streaming stack powering Windows 365 and Azure Virtual Desktop is now branded as Direct Stream. This article retains RDP terminology where it still appears in the Microsoft Intune admin center and Azure portal during the transition. For more information, see [Windows 365 at Ignite 2026: Introducing new Cloud PC capabilities for people, agents and IT](https://aka.ms/W365Ignite26Blog).

The Direct Stream (DS) Shortpath feature uses UDP to improve reliability and performance for Windows 365 connections. Windows 365 uses Interactive Connectivity Establishment (ICE) to find a network path. It can connect directly over UDP using STUN. If a direct path isn’t available, it relays traffic through Microsoft TURN servers on known IP addresses and ports. DS Shortpath is enabled by default and should remain enabled wherever possible to ensure consistent connectivity and an optimal user experience.

Important

Keep TURN enabled unless disabling for troubleshooting. TURN provides a predictable, reliable path when direct UDP (STUN) can’t be established, for example, behind symmetric NAT or restrictive firewalls. Disabling TURN reduces successful connection rates and can force fallback to TCP, degrading performance, and reliability.

The settings described in this article update registry‑backed policies that enable or disable DS Shortpath models. Network prerequisites must still be in place (UDP allowed; STUN/TURN endpoints reachable) for connections to succeed. After policies apply, restart the Cloud PCs (session hosts) for changes to take effect. See [Optimization of DS](/en-us/windows-365/enterprise/optimization-of-rdp) documentation for more detail.

## Configuring DS Shortpath methods using Intune

To enable the DS Shortpath listener on your Cloud PCs using Microsoft Intune, use the following steps:

1. Sign in to the [Microsoft Intune admin center](https://endpoint.microsoft.com/).
2. [Create or edit a configuration profile](/en-us/intune/intune-service/configuration/administrative-templates-windows) for **Windows 10 and later** devices, with the **Settings catalog** profile type.
3. In the settings picker, browse to **Administrative templates** &gt; **Windows Components** &gt; **Remote Desktop Services** &gt; **Remote Desktop Session Host** &gt; **Azure Virtual Desktop** &gt; **RDP Shortpath**.
4. Expand the **Administrative Templates** category.
5. For each DS Shortpath type, toggle the setting to **Enabled** or **Disabled**.

    a. **Enabled** or **Not Configured**: The connection attempts to use the specified network path.

    b. **Disabled**: The connection doesn't use this network path.

    **Available DS Shortpath Types**:

    - **RDP Shortpath for managed networks using NAT traversal**
    - **RDP Shortpath for public networks using NAT traversal (STUN)**
    - **RDP Shortpath for public networks using Relay (TURN)**

    See [DS Documentation](/en-us/windows-365/enterprise/understanding-remote-desktop-protocol-traffic) for more detail on these three methods.
6. Select **Next**.
7. *Optional*: On the **Scope tags** tab, select a scope tag to filter the profile. For more information about scope tags, see [Use role-based access control (RBAC) and scope tags for distributed IT](/en-us/intune/intune-service/fundamentals/scope-tags).
8. On the **Assignments** tab, select the group containing the computers providing a remote session you want to configure, then select **Next**.
9. On the **Review + create** tab, review the settings, then select **Create**.
10. Once the policy applies to the computers providing a remote session, restart them for the settings to take effect.

*![Screenshot that shows RDP configuration in Intune.](media/rdp-option-configuration/rdp-configuration-in-intune.png)* *Diagram 1: DS method configuration in Intune*

Important

TURN is essential for performance and reliability on public networks. Enable and optimize TURN in all environments, especially on networks you don’t manage.

## Configuring DS Shortpath methods using Group Policy

To configure the DS Shortpath using Group Policy in an Active Directory domain:

1. Make the administrative template for Azure Virtual Desktop available in your domain by following the steps in [Use the administrative template for Azure Virtual Desktop](/en-us/azure/virtual-desktop/administrative-template?tabs=group-policy-domain).
2. Open the **Group Policy Management** console on a device you use to manage the Active Directory domain.
3. Create or edit a policy that targets the computers providing a remote session you want to configure.
4. Navigate to **Computer Configuration** &gt; **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Remote Desktop Services** &gt; **Remote Desktop Session Host** &gt; **Azure Virtual Desktop** &gt; **RDP Shortpath**.
5. Review the available DS Shortpath types:

    - **RDP Shortpath for managed networks using NAT traversal**
    - **RDP Shortpath for public networks using NAT traversal**
    - **RDP Shortpath for public networks using Relay (TURN)**
6. Double-click the policy setting **Enable RDP Shortpath for managed networks** to open it.
7. Set the policy to Enabled or Disabled:

    - Enabled or Not Configured: The connection attempts to use the specified network path.
    - Disabled: The connection doesn't use this network path.
8. Ensure the policy is applied to the Cloud PCs, then restart them for the settings to take effect.

Note

After you configure the Group Policy, restart the Cloud PC to ensure the changes take effect.

*![Screenshot that shows RDP configuration options in group policy.](media/rdp-option-configuration/rdp-configuration-in-group-policy.png)* *Diagram 2: DS method configuration in Group Policy Editor*
