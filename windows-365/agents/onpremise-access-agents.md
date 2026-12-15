---
source: https://learn.microsoft.com/windows-365/agents/onpremise-access-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iaUiY5SVVTDJuKxmRHhul9dvVJc="
last_modified: Fri, 04 Dec 2026 09:32:17 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/onpremise-access-agents
sha256: 0e99eeae3f390ae9e5f74829463cb5f4bf413e518b97a8f9790cd2bf3d5a8fa5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Onpremise access for agents with MHN and GSA

Many organizations rely on applications and data hosted on their private networks. Some applications don’t offer APIs that agents can use and instead require interaction through a browser. Agents running on Windows 365 for Agents Cloud PCs can use [Global Secure Access](/en-us/entra/global-secure-access/overview-what-is-global-secure-access) to reach supported private applications and complete workflows involving on-premises resources. For example, an agent can retrieve information from an internal application or enter data into a line-of-business application.

## How on-premises access works?

An agent needs both a network path to the resource and permission to use it.

- **Network access**: [Microsoft Entra Private Access](https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-private-access) provides a path from the Cloud PC to a configured private application. The Global Secure Access client on the Cloud PC routes the application’s traffic through that path.
- **Authentication and authorization:** For resources or applications that use Kerberos based authentication, [Microsoft Entra Kerberos](/en-us/entra/identity/authentication/kerberos) lets the agent user authenticate with its Microsoft Entra identity. The resource then uses its existing access controls and the agent user’s authorized group membership to determine what the agent can access. **How on-premises access works?**

    An agent needs both a network path to the resource and permission to use it.

    - **Network access**: [Microsoft Entra Private Access](https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-private-access) provides a path from the Cloud PC to a configured private application. The Global Secure Access client on the Cloud PC routes the application’s traffic through that path.
    - **Authentication and authorization:** For resources or applications that use Kerberos based authentication, [Microsoft Entra Kerberos](/en-us/entra/identity/authentication/kerberos) lets the agent user authenticate with its Microsoft Entra identity. The resource then uses its existing access controls and the agent user’s authorized group membership to determine what the agent can access.

[![Screenshot that shows OnpremAccess.](media/onpremise-access-agents/onpremaccess.png)](media/onpremise-access-agents/onpremaccess.png#lightbox)

## Security considerations

**Limit network access.** Configure access only to the applications, servers, and ports the agent needs. For sensitive resources, consider a dedicated Private Access application instead of broad Quick Access coverage.

**Grant only the permissions needed.** Assigning access to a private application creates a network path; the on-premises resource still enforces its own permissions. Review agent users’ group memberships as their responsibilities change.

**Apply access policies where supported.** For applications configured for per-application access, use Microsoft Entra Conditional Access to govern access to the network path. These policies complement the resource’s authentication and authorization checks.

**Review activity across systems.** When investigating access, review Microsoft Entra sign-in activity, Private Access activity, and the resource’s audit logs. Check what each application logs before relying on those records for action-level attribution.

## Before you begin

### Prerequisites to review for your environment:

- W365 for agents licensing - [Pricing for Windows 365 for Agents | Microsoft Learn](/en-us/windows-365/agents/pricing-paygo-always-available)
- Entra and Global Secure Access licensing - [Microsoft Entra Pricing | Microsoft Security](https://www.microsoft.com/en-us/security/microsoft-entra-pricing)
- More [pre-requisites](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos)

## Set up agent access to an on-premises application

**[Set up Windows 365 for Agents](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos):** Create the Cloud PC pool and provisioning policy that the agents use - [Create a provisioning policy for Windows 365 for Agents | Microsoft Learn](/en-us/windows-365/agents/create-provisioning-policy-agents).

1. **Set up the network path:** Ensures that the agent can securely reach your on-prem network.
2. 1. **Deploy & Install the Global Secure Access client:** [Install](/en-us/entra/global-secure-access/how-to-install-windows-client?branch=pr-en-us-14559) and configure the client on the Cloud PC. You can use an [Autopilot device preparation policy for a Cloud PC agent pool](/en-us/windows-365/enterprise/cloud-pc-agent-pool-device-grouping-and-preparation) to install it during provisioning. Keep **Prevent connection to Cloud PC upon installation failure or time-out** selected so an agent can check out a Cloud PC only after the required installation succeeds.

        Autopilot device preparation policy with GSA Client included:

        [![Screenshot that shows DPP.](media/onpremise-access-agents/dpp.png)](media/onpremise-access-agents/dpp.png#lightbox)

        Provisioning policy for W365 for agents with Autopilot device preparation policy selected:

        [![Screenshot that shows DPP_Prov](media/onpremise-access-agents/dpp-prov.png)](media/onpremise-access-agents/dpp-prov.png#lightbox)
    2. **[Configure Microsoft Entra Private Access](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos)**

        - Enable the Private Access traffic forwarding profile. For more information, see [Manage the Private Access traffic forwarding profile](/en-us/entra/global-secure-access/how-to-manage-private-access-profile).
        - Create a connector group, install a Private Network connector, and confirm that the connector is active.
        - Configure a Quick Access application with an application segment for the resource's FQDN and required ports. For an SMB file share, include the file server and TCP port 445. For more information, see [Configure Quick Access](/en-us/entra/global-secure-access/how-to-configure-quick-access).
        - Assign the required users or groups to the Quick Access application. This assignment controls network access and is separate from assigning the authorization group to the Kerberos resource application in step 3.

**[Configure the Windows Client](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos):** Configure the Windows client to use Microsoft Entra Kerberos when connecting to your on-premises application.

**[Prepare your on-premises environment](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos):** Start with the application or resource you want the agent to use. Check how your organization currently grants access, then make sure the appropriate security group has permission to use it. This lets the application continue to use its existing access controls.

**[Configure Microsoft Entra Kerberos configuration for an on-premises resource](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos):** Set up Microsoft Entra Kerberos to recognize your on-premises application and the groups that control access to it. This allows cloud-only users and agent users to sign in with their Microsoft Entra identities, while the application continues to decide what they can access using its existing permissions. You’ll complete the connection

**[Prepare the resource and its access group](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos):** Check how the on-premises resource grants access and make sure the appropriate security group has permission to use it. Make the group available and manageable in Microsoft Entra ID, then add the agent for users who need access.

**[Synchronize the resource Kerberos key](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos):** Synchronize the resource sign-in key to Microsoft Entra ID. This allows Microsoft Entra Kerberos to provide sign-in information that the on-premises resource can recognize.

**[Verify application access:](/en-us/entra/identity/authentication/configure-cloud-only-identities-on-premises-access-kerberos)** From the W365A Cloud PC, verify that the agent user can reach, authenticate to, and authorize the Kerberos based on-premises application.

## Troubleshooting Steps

- **For Cloud PC troubleshooting -** [Troubleshooting Windows 365 | Microsoft Learn](/en-us/windows-365/enterprise/troubleshooting)
- **For Entra Kerberos troubleshooting -** [Troubleshoot Microsoft Entra Kerberos](/en-us/entra/identity/authentication/troubleshoot-microsoft-entra-kerberos)
- **For Global Secure Access troubleshooting -**[Troubleshoot application access - Global Secure Access | Microsoft Learn](/en-us/entra/global-secure-access/troubleshoot-app-access), [Troubleshoot problems installing the Microsoft Entra private network connector - Global Secure Access | Microsoft Learn](/en-us/entra/global-secure-access/troubleshoot-connectors)
