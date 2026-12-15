---
source: https://learn.microsoft.com/entra/global-secure-access/quickstart-remote-network
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4eeELPvUDyUPq7dP7VxgL3EEWdw="
last_modified: Sat, 05 Dec 2026 09:50:50 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/quickstart-remote-network
sha256: e156ba9aa47268d4c178ddc3fe8efa1e508c593d9a3b7159f25fac517ef1da10
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quickstart: Create a remote network, apply Conditional Access, and review the logs - Global Secure Access

## Overview

Microsoft Entra Internet Access isolates the traffic for Microsoft applications and resources, such as Exchange Online and SharePoint Online. Users can access these resources by connecting to the Global Secure Access client or through a remote network, such as in a branch office location.

This quickstart shows you the steps needed to create a remote network and start acquiring Microsoft traffic. For more information about Global Secure Access, see [What is Global Secure Access?](overview-what-is-global-secure-access)

## Prerequisites

Administrators who interact with **Global Secure Access** features must have the [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference). Some features might also require other roles.

To follow the [Zero Trust principle of least privilege](/en-us/security/zero-trust/), consider using [Privileged Identity Management (PIM)](/en-us/azure/active-directory/privileged-identity-management/pim-configure) to activate just-in-time privileged role assignments.

The product requires licensing. For details, see the licensing section of [What is Global Secure Access?](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

## Create a remote network, apply Conditional Access, and review the logs

[![Diagram of the Microsoft Entra Internet Access traffic flow with remote networks and Conditional Access.](media/quickstart-remote-network/internet-access-remote-networks-option.png)](media/quickstart-remote-network/internet-access-remote-networks-option.png#lightbox)

1. [Create a remote network](how-to-manage-remote-networks).
2. [Target the Microsoft traffic profile with Conditional Access policy](how-to-target-resource-microsoft-profile).
3. [Review the Global Secure Access logs](concept-global-secure-access-logs-monitoring).

After you complete these optional steps, users can connect to Microsoft services without the Global Secure Access client if they're connecting through the remote network you created *and* if they meet the conditions you added to the Conditional Access policy.
