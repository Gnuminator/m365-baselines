---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-use-with-azure-sql-service-endpoint
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "t4c9dX6r4dg8VwGrJQECCRHE64o="
last_modified: Sat, 05 Dec 2026 09:50:48 GMT
learn_updated_at: 2026-03-25T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-use-with-azure-sql-service-endpoint
sha256: c8e950062c1ffef1fc094a3931defe81f6027bc8b1d3197de19cd0e69e64e294
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to access Azure SQL with a service endpoint using Microsoft Entra Private Access - Global Secure Access

## Overview

Access Azure services using Microsoft Entra Private Access with a virtual network service endpoint. The combination provides direct connectivity using an optimal network route. A virtual network service endpoint lets you limit network access to Azure service resources and remove access from the internet. Service endpoints provide a direct connection between your virtual network and supported Azure services. You use your virtual networks private address space to access the Azure services.

To learn more about virtual networks, see [What is Azure Virtual Network?](/en-us/azure/virtual-network/virtual-networks-overview).

This article shows you how to access Azure SQL with a service endpoint using Microsoft Entra Private Access.

## Prerequisites

- Administrators who interact with **Global Secure Access** features must have one or more of the following role assignments depending on the tasks they're performing.
    - The [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference) role to manage the Global Secure Access features.
    - The [Conditional Access Administrator](/en-us/azure/active-directory/roles/permissions-reference#conditional-access-administrator) to create and interact with Conditional Access policies.
- Azure SQL Server configured with service endpoint
- Microsoft Entra private network connector deployed in the service endpoint subnet. To learn how to deploy a connector, see [How to configure private network connectors for Microsoft Entra Private Access and Microsoft Entra application proxy](how-to-configure-connectors). To learn more about connectors, see [Understand the Microsoft Entra private network connector](concept-connectors). To learn more about connector groups, see [Understand Microsoft Entra private network connector groups](concept-connector-groups).

## Change Azure SQL Server connection policy to proxy

Since users are connecting from outside Azure, your Azure SQL server should have a connection policy of `proxy`. The `proxy` policy establishes the Transmission Control Protocol (TCP) session via the Azure SQL Database gateway and all subsequent packets flow via the gateway.

To set the policy to `proxy`:

1. Sign in to the Azure portal and navigate to your SQL server.
2. In the left hand navigation under **Security**, select **Networking**.
3. On the **Connectivity** tab, set **Connection Policy** to `Proxy`.
4. Select **Save**.

[![Screenshot showing the connectivity tab on the networking page within Security section.](media/how-to-use-with-azure-sql-service-endpoint/networking-connectivity.png)](media/how-to-use-with-azure-sql-service-endpoint/networking-connectivity.png#lightbox)

## Create a Global Secure Access application for the Azure SQL server

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Secure Access Administrator](/en-us/azure/active-directory/roles/permissions-reference#global-secure-access-administrator).
2. Browse to **Global Secure Access** &gt; **Applications** &gt; **Enterprise applications**.
3. Select **New application**.
4. Choose the right connector group with the connector deployed in the service endpoint subnet.
5. Select **Add application segment**:
    - Destination type: `FQDN`
    - Fully Qualified Domain Name (FQDN): `<fqdn of the SQL server>`. For example, `contosodbserver1.database.windows.net`.
    - Ports: `1433`
    - Protocol: `TCP`
6. Select **Apply** to add the application segment.
7. Select **Save** to save the application.
8. Assign users to the application.

## Validate the configuration

Ensure connectivity to the SQL server works from the connector machine. The connector is deployed on the service endpoint subnet.

Check connectivity to the SQL server from outside the service endpoint subnet. Computers that don't have the Global Secure Access client installed should fail. Computers that have the Global Secure Access client installed should succeed.
