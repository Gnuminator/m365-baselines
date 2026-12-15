---
source: https://learn.microsoft.com/azure/sentinel/sap/deploy-sap-security-content
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZI0rUplTuB5/r3uM90tGnbnFlcY="
last_modified: Mon, 14 Dec 2026 13:37:22 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/sap/deploy-sap-security-content
sha256: 10ec1ffda80272f25f7a0fdb855d51f0c7a630fa2aeefd5b996a4d191d7fed7d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Install a Microsoft Sentinel solution for SAP applications

This article shows you how to install the Microsoft Sentinel solution for SAP applications from the content hub. The solution includes an SAP data connector, which collects logs from your SAP systems and sends them to your Microsoft Sentinel workspace, and out-of-the-box security content—including workbooks and analytics rules—that helps you gain insight into your organization's SAP environment and detect and respond to security threats. Installing your solution is a required step before you can configure your data connector. Before you start, make sure you meet the [prerequisites for deploying the Microsoft Sentinel solution for SAP applications](prerequisites-for-deploying-sap-continuous-threat-monitoring).

![Diagram of the SAP solution deployment flow, highlighting the Install solution content step.](media/deployment-steps/install-solution-agentless.png)

Content in this article is relevant for your **security** team.

## Prerequisites

To deploy a Microsoft Sentinel solution for SAP applications from the content hub, you need:

- A Log Analytics workspace enabled for Microsoft Sentinel.
- Read and write permissions to the workspace. For more information, see [Roles and permissions in Microsoft Sentinel](../roles).

Make sure that you also review the [prerequisites for deploying Microsoft Sentinel solution for SAP applications](prerequisites-for-deploying-sap-continuous-threat-monitoring), especially [Azure prerequisites](prerequisites-for-deploying-sap-continuous-threat-monitoring#azure-prerequisites).

## Install the solution

Installing the **Microsoft Sentinel Solution for SAP** makes the agentless data connector available to you from the Microsoft Sentinel **Configuration &gt; Data connectors** page. The solution also deploys security content, such as the **SAP -Audit Controls** workbook and SAP-related analytics rules.

1. In the Microsoft Sentinel **Content hub**, search for **SAP** to install the **SAP applications** solution.
2. On the **Microsoft Sentinel solution for SAP applications** page, select **Create** to define deployment settings. For example:

    [![Screenshot that shows the Microsoft Sentinel solution for SAP applications solution pane.](media/deploy-sap-security-content/sap-solution.png)](media/deploy-sap-security-content/sap-solution.png#lightbox)
3. On the default **Basics** tab, scroll down to select where to install the solution.
4. Select **Review + create** or **Next** to browse through the solution components. When you're ready, select **Create**

    The deployment process can take a few minutes. After the deployment is finished, you can view the deployed content in Microsoft Sentinel.

For more information, see [Discover and manage Microsoft Sentinel out-of-the-box content](../sentinel-solutions-deploy).

## View deployed content

When the SAP applications solution deployment is finished, display your new content by browsing again to the Microsoft Sentinel for SAP applications solution from the **Content hub**. Alternatively, to view the deployed content without returning to the Content hub:

- For the [built-in SAP workbooks](sap-solution-security-content#built-in-workbooks), in Microsoft Sentinel, go to **Threat Management** &gt; **Workbooks** &gt; **Templates**.
- For a series of [SAP-related analytics rules](sap-solution-security-content#built-in-analytics-rules), go to **Configuration** &gt; **Analytics** **Rule templates**.

Your data connector doesn't appear as connected until you [configure your data connector](deploy-data-connector-agentless) and complete the connection.
