---
source: https://learn.microsoft.com/entra/global-secure-access/quickstart-per-app-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Ao/RwVVJDqKwsweq98KShqGIuPA="
last_modified: Sat, 05 Dec 2026 09:50:50 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/quickstart-per-app-access
sha256: 310ced2fc26e39076e09c92475bca2e250f973a4d65a22a6f684622ff6a5b9bf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quickstart: Configure per-app access to private resources - Global Secure Access

## Overview

This quickstart shows you the steps needed to configure per-app access to private resources. For more information about Global Secure Access, see [What is Global Secure Access?](overview-what-is-global-secure-access)

## Prerequisites

Administrators who interact with **Global Secure Access** features must have the [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference). Some features might also require other roles.

To follow the [Zero Trust principle of least privilege](/en-us/security/zero-trust/), consider using [Privileged Identity Management (PIM)](/en-us/azure/active-directory/privileged-identity-management/pim-configure) to activate just-in-time privileged role assignments.

The product requires licensing. For details, see the licensing section of [What is Global Secure Access?](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

## Configure per-app access to private resources

Create specific private apps for granular segmented access to private access resources using Microsoft Entra Private Access.

[![Diagram of the Global Secure Access app traffic flow for private resources.](media/quickstart-per-app-access/private-access-diagram-global-secure-access.png)](media/quickstart-per-app-access/private-access-diagram-global-secure-access.png#lightbox)

1. [Configure a private network connector and connector group](how-to-configure-connectors).
2. [Create a private Global Secure Access application](how-to-configure-per-app-access).
3. [Enable the Private Access traffic forwarding profile](how-to-manage-private-access-profile).
4. [Install and configure the Global Secure Access Client on end-user devices](how-to-install-windows-client).

After you complete these steps, users with the Global Secure Access client installed on a Windows device can connect to your private resources through a Global Secure Access app and private network connector.

Optionally:

- [Secure Quick Access applications with Conditional Access policies](how-to-target-resource-private-access-apps).
- [Review the Global Secure Access logs](concept-global-secure-access-logs-monitoring).
