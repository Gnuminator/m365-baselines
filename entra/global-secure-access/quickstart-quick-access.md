---
source: https://learn.microsoft.com/entra/global-secure-access/quickstart-quick-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8cFrS90G5hafjQY1SsKU/fzgzXk="
last_modified: Sat, 05 Dec 2026 09:50:50 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/quickstart-quick-access
sha256: 022810885cdfac1b6431ca677e52665a4887092fc758e37d048e8c40676b2c36
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quickstart: Configure Quick Access to private resources - Global Secure Access

## Overview

Microsoft Entra Private Access provides a secure, zero-trust access solution for accessing internal resources without requiring a VPN. Configure Quick Access and enable the Private Access traffic forwarding profile to specify the sites and apps you want routed through Microsoft Entra Private Access. At this time, the Global Secure Access client must be installed on end-user devices to use Microsoft Entra Private Access, so that step is included in this section.

This quickstart shows you the steps needed to configure Quick Access to private resources. For more information about Global Secure Access, see [What is Global Secure Access?](overview-what-is-global-secure-access)

Note

Use Quick Access as a transition phase in your Zero Trust journey. After Quick Access has enabled you to replace your VPN, [configure per-app access](quickstart-per-app-access) to achieve application segmentation and per-app granular controls.

## Prerequisites

Administrators who interact with **Global Secure Access** features must have the [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference). Some features might also require other roles.

To follow the [Zero Trust principle of least privilege](/en-us/security/zero-trust/), consider using [Privileged Identity Management (PIM)](/en-us/azure/active-directory/privileged-identity-management/pim-configure) to activate just-in-time privileged role assignments.

The product requires licensing. For details, see the licensing section of [What is Global Secure Access?](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

## Configure Quick Access to private resources

Set up Quick Access for broader access to your network using Microsoft Entra Private Access.

[![Diagram of the Quick Access traffic flow for private resources.](media/quickstart-quick-access/private-access-diagram-quick-access.png)](media/quickstart-quick-access/private-access-diagram-quick-access.png#lightbox)

1. [Configure a Microsoft Entra private network connector and connector group](how-to-configure-connectors).
2. [Configure Quick Access to your private resources](how-to-configure-quick-access).
3. [Enable the Private Access traffic forwarding profile](how-to-manage-private-access-profile).
4. [Install and configure the Global Secure Access Client on end-user devices](how-to-install-windows-client).

After you complete these four steps, users with the Global Secure Access client installed on a Windows device can connect to private resources, through a Quick Access app and private network connector.
