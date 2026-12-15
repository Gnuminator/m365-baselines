---
source: https://learn.microsoft.com/entra/global-secure-access/quickstart-install-client
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/yIcvibOPxMBXLm5qZVRVggs4T4="
last_modified: Sat, 05 Dec 2026 09:50:50 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/quickstart-install-client
sha256: df654f96a08923fe50ef34ecfb39cf4272adfe69cc6a0504dfdb99d88000810d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quickstart: Install the Windows client to acquire Microsoft traffic - Global Secure Access

## Overview

Microsoft Entra Internet Access isolates the traffic for Microsoft applications and resources, such as Exchange Online and SharePoint Online. Users can access these resources by connecting to the Global Secure Access client or through a remote network, such as in a branch office location.

This quickstart shows you the steps needed to install the client and start acquiring Microsoft traffic. For more information about Global Secure Access, see [What is Global Secure Access?](overview-what-is-global-secure-access)

## Prerequisites

Administrators who interact with **Global Secure Access** features must have the [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference). Some features might also require other roles.

To follow the [Zero Trust principle of least privilege](/en-us/security/zero-trust/), consider using [Privileged Identity Management (PIM)](/en-us/azure/active-directory/privileged-identity-management/pim-configure) to activate just-in-time privileged role assignments.

The product requires licensing. For details, see the licensing section of [What is Global Secure Access?](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

## Install the client to acquire Microsoft traffic

[![Diagram of the basic Microsoft Entra Internet Access traffic flow.](media/quickstart-install-client/internet-access-basic-option.png)](media/quickstart-install-client/internet-access-basic-option.png#lightbox)

1. [Enable the Microsoft traffic forwarding profile](how-to-manage-microsoft-profile).
2. [Install and configure the Global Secure Access Client on end-user devices](how-to-install-windows-client).
3. [Enable universal tenant restrictions](how-to-universal-tenant-restrictions).
4. [Enable enhanced Global Secure Access signaling and Conditional Access](how-to-compliant-network).

After you complete these four steps, users with the Global Secure Access client installed on their Windows device can securely access Microsoft resources from anywhere. Conditional Access policy requires users to use the Global Secure Access client or a configured remote network, when they access Exchange Online and SharePoint Online.
