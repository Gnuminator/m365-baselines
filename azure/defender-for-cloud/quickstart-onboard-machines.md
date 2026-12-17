---
source: https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-machines
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ztg68nkAjiOVszIeCHSmrpIIELE="
last_modified: Mon, 14 Dec 2026 23:48:10 GMT
learn_updated_at: 2026-12-14T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/quickstart-onboard-machines
sha256: d88fcbabc1623c8ef2bdd291b3875e0a89405af3bf0a00288ba7eead52f30879
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connect on-premises machines - Microsoft Defender for Cloud

Microsoft Defender for Cloud monitors the security posture of non-Azure machines, but first you need to connect them to Azure.

Connect non-Azure computers in any of the following ways:

- Onboarding with Azure Arc:
    - By using Azure Arc-enabled servers (recommended)
    - By using the Azure portal
- [Onboarding directly with Microsoft Defender for Endpoint](onboard-machines-with-defender-for-endpoint)

This article describes the methods for onboarding with Azure Arc.

If you're connecting machines from other cloud providers, see [Connect your AWS account](quickstart-onboard-aws) or [Connect your GCP project](quickstart-onboard-gcp). The multicloud connectors for Amazon Web Services (AWS) and Google Cloud Platform (GCP) in Defender for Cloud handle the Azure Arc deployment for you.

Note

The instructions on this page focus on connecting on-premises machines to Microsoft Defender for Cloud. The same guidance applies to machines in Azure VMware Solution (AVS). Learn more about [integrating Azure VMware Solution machines with Microsoft Defender for Cloud](/en-us/azure/azure-vmware/azure-security-integration).

## Prerequisites

To complete the procedures in this article, you need:

- A Microsoft Azure subscription. If you don't have an Azure subscription, you can [sign up for a free one](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- [Microsoft Defender for Cloud](get-started#enable-defender-for-cloud-on-your-azure-subscription) set up on your Azure subscription.
- Access to an on-premises machine.

## Connect on-premises machines by using Azure Arc

A machine with [Azure Arc-enabled servers](/en-us/azure/azure-arc/servers/overview) becomes an Azure resource. Once connected to an Azure subscription with Defender for Servers enabled, it appears in Defender for Cloud, like your other Azure resources.

Azure Arc-enabled servers provide enhanced capabilities, such as enabling guest configuration policies on the machine and simplifying deployment with other Azure services. For an overview of the benefits of Azure Arc-enabled servers, see [Supported cloud operations](/en-us/azure/azure-arc/servers/overview#supported-cloud-operations).

Note

As part of the transition to individual recommendations, for AWS EC2 instances connected to Defender for Cloud through Azure Arc, CVE information is populated only on the corresponding Azure Arc-enabled server resource, and not on the AWS EC2 resource.

To deploy Azure Arc on one machine, follow the instructions in [Quickstart: Connect hybrid machines with Azure Arc-enabled servers](/en-us/azure/azure-arc/servers/learn/quick-enable-hybrid-vm).

To deploy Azure Arc on multiple machines at scale, follow the instructions in [Connect hybrid machines to Azure at scale](/en-us/azure/azure-arc/servers/onboard-service-principal).

## Defender for Endpoint protection

Defender for Servers P1 and P2 include Microsoft Defender for Endpoint protection for [servers running supported operating systems](support-matrix-defender-for-servers#operating-system-eligibility-for-mde-provisioning). In Defender, the endpoint-protection setting controls MDE sensor provisioning. Verify that the setting is enabled and the prerequisites are met to provision the sensor. For details, see [Defender for Endpoint protection in Defender for Servers](integration-defender-for-endpoint).

## Verify that your machines are connected

Your Azure and on-premises machines are available to view in one location.

To verify that your machines are connected:

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Search for and select **Microsoft Defender for Cloud**.
3. On the Defender for Cloud menu, select **Inventory** to show the [asset inventory](asset-inventory).
4. Filter the page to view the relevant resource types. These icons distinguish the types:

    ![Defender for Cloud icon for an on-premises machine.](media/quickstart-onboard-machines/security-center-monitoring-icon1.png) Non-Azure machine

    ![Defender for Cloud icon for an Azure machine.](media/quickstart-onboard-machines/security-center-monitoring-icon2.png) Azure VM

    ![Defender for Cloud icon for an Azure Arc-enabled server.](media/quickstart-onboard-machines/arc-enabled-machine-icon.png) Azure Arc-enabled server

## Integrate with Microsoft Defender XDR

When you enable Defender for Cloud, Defender for Cloud's alerts are automatically integrated into the Microsoft Defender Portal.

The integration between Microsoft Defender for Cloud and Microsoft Defender XDR brings cloud environments into Microsoft Defender XDR. With Defender for Cloud's alerts and cloud correlations integrated into Microsoft Defender XDR, SOC teams can now access all security information from a single interface.

Learn more about Defender for Cloud's [alerts in Microsoft Defender XDR](concept-integration-365).

## Clean up resources

There's no need to clean up any resources for this article.
