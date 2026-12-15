---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-use-private-link-with-private-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "B922hT/oIFBu2grMU6lngV3r7Ls="
last_modified: Sat, 05 Dec 2026 09:50:48 GMT
learn_updated_at: 2026-03-25T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-use-private-link-with-private-access
sha256: 4e1da627112cf7509d7a00995c76be2e0acc7bee04f91d82d56b16051cfd1b0e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to access an Azure Storage account behind Azure Private Link using Microsoft Entra Private Access - Global Secure Access

## Overview

Microsoft Entra Private Access lets you extend the security features of Azure Private Link to remote and on-premises users. Extending the security features brings modern authentication features, such as Conditional Access, to the front of Azure Platform as a Service (PaaS) resources.

Azure Private Link lets you access Azure PaaS Services such as Azure Storage and Azure SQL Database. Azure Private Link also lets you access your Azure hosted services and partner services over a private endpoint in your virtual network. The result is that resources like virtual machines (VMs) can privately and securely communicate with Private Link resources.

For more information about Azure Private Link, see [What is Azure Private Link?](/en-us/azure/private-link/private-link-overview).

This article shows you how to use Microsoft Entra Private Access to access an Azure Storage account behind Azure Private Link.

[![Diagram showing the architecture of Azure Private Link using Microsoft Entra Private Access.](media/how-to-use-private-link-with-private-access/architecture-diagram.png)](media/how-to-use-private-link-with-private-access/architecture-diagram.png#lightbox)

## Prerequisites

- Administrators who interact with **Global Secure Access** features must have one or more of the following role assignments depending on the tasks they're performing.
    - The [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference) role to manage the Global Secure Access features.
    - The [Conditional Access Administrator](/en-us/azure/active-directory/roles/permissions-reference#conditional-access-administrator) to create and interact with Conditional Access policies.
- Set up a storage account behind Azure Private Link. To learn how to set up a storage account in Azure Private Link, see [Tutorial: Connect to a storage account using an Azure Private Endpoint](/en-us/azure/private-link/tutorial-private-endpoint-storage-portal). To learn more about private endpoints in Azure Private Link, see [What is a private endpoint?](/en-us/azure/private-link/private-endpoint-overview).
- Deploy a Microsoft Entra private network connector in a private virtual network. To learn how to deploy a connector, see [How to configure private network connectors for Microsoft Entra Private Access and Microsoft Entra application proxy](how-to-configure-connectors). To learn more about connectors, see [Understand the Microsoft Entra private network connector](concept-connectors). To learn more about connector groups, see [Understand Microsoft Entra private network connector groups](concept-connector-groups). To learn more about Azure Virtual Network, see [What is Azure Virtual Network?](/en-us/azure/virtual-network/virtual-networks-overview).

## Create a Global Secure Access application for the Azure storage account

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Secure Access Administrator](/en-us/azure/active-directory/roles/permissions-reference#global-secure-access-administrator).
2. Browse to **Global Secure Access** &gt; **Applications** &gt; **Enterprise applications**.
3. Select **New application**.
4. Choose the right connector group with the connector deployed in the private virtual network.
5. Select **Add application segment**:
    - Destination type: `FQDN`
    - Fully Qualified Domain Name (FQDN): `<fqdn of the storage account>`. For example, `storage1.blob.core.windows.net`.
    - Ports: `443`
    - Protocol: `TCP`
6. Select **Apply** to add the application segment.
7. Select **Save** to save the application.
8. Assign users to the application.

[![Screenshot showing network access properties.](media/how-to-use-private-link-with-private-access/network-access-properties.png)](media/how-to-use-private-link-with-private-access/network-access-properties.png#lightbox)

## Validate the configuration

Ensure connectivity to the storage account works from the connector machine. The connector is deployed on the same private virtual network.

Check connections to the storage account from outside the private virtual network. Computers that don't have the Global Secure Access client installed should fail. Computers that have the Global Secure Access client installed should succeed.
