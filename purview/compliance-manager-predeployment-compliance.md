---
source: https://learn.microsoft.com/purview/compliance-manager-predeployment-compliance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "t4jq1iveGk6SG6d7YdztJnIh0wo="
last_modified: Wed, 09 Dec 2026 05:44:00 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/compliance-manager-predeployment-compliance
sha256: 8b8af1de0ed5f5048df781c9867ced7a1027446cd4e6a13f0ce16ae3ccefbae0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Predeployment compliance with Microsoft Purview Compliance Manager (preview)

Compliance Manager provides a way for organizations to understand Microsoft's compliance posture with Microsoft services before deployment. By reviewing the data provided in the **Sub-service compliance readiness** group of [regulations](compliance-manager-regulations), you can analyze in detail how using Azure services can contribute to your organization's overall compliance posture in regard to these four regulations:

- ISO/IEC 27001:2013
- NIST 800-53 rev.4
- PCI DSS v4.0
- System and Organization Controls (SOC) 2

## Get started on the Regulations page

In Compliance Manager, go to the **Regulations** page. The first grouping of regulations you see is **Sub-service compliance readiness**. You can filter your view to only these regulations by selecting **Pre-deployment** on the **Availability** filter. A deeper subservice filter is available once you select a regulation to start viewing its actions and controls.

The subservice compliance readiness regulations aren't for creating assessments, and interacting with these regulations doesn't activate them or require a license. When you open them, they display detailed information on the controls and improvement actions managed by you and Microsoft that can contribute to an improved compliance posture using Microsoft services.

To view an individual regulation, select its name from the list to open its details page.

## Explore predeployment regulation details

When you select a regulation from the **Regulations** page, a details page opens. Each details page has expandable sections for **All actions** and **All controls.** When you open the regulation's page, the **All actions** section is automatically expanded. Minimize the **All actions** section to more easily get to the **All controls** section underneath.

### All actions section

The **All actions** section of the regulation details page provides detailed information about the features supported by the service, and the relevant actions to be taken by your organization and actions managed by Microsoft (learn more about the [shared responsibility model](compliance-manager-improvement-actions#overview)).

##### Your actions tab

The **Your actions** tab has a table with the features supported by the service. Select a name from the **Feature | Action** column to display a details panel along the right side, which you can maximize to full screen. The details screen includes a control description, feature description, and the related Cloud Security Benchmark ID. It also provides prescriptive guidance and the automated technical policies, with deep links to reference content, that you can enable for monitoring compliance. The **Related controls** tab displays related controls from various regulations to help you examine all potentially affected controls simultaneously.

An array of filters allows you to customize your view based on service, subservice, control family, and control ID.

Use the **Sub-service** filter to delve deeper into your service review. This detailed view provides specific information tailored to your selected subservice to enable a more customized compliance review process.

##### Microsoft actions tab

The **Microsoft actions** tab displays the actions that Microsoft takes care of as the service provider for meeting regulatory requirements. Select a name from the **Feature | Action** column to display a details panel along the right side. You can maximize the panel to full screen, which displays a control description, the Azure control framework ID, and, on the **Implementation** tab, details on the steps taken by Microsoft to fulfill the action. The **Related controls** tab displays related controls from various regulations to help you examine all potentially affected controls simultaneously.

### All controls section

The **All controls** section displays a table listing all the controls for the regulation. Under the **Control title** column, select a control to display a details panel along the right side. You can maximize the panel to full screen, which displays details of the regulatory requirements, and tabs that list your actions and Microsoft actions.

## Export action and control data

In both the **All actions** and **All controls** sections, there are commands at the top of each table that enable you to export all or selected actions and controls into a CSV or JSON file format.

Select **Export all** to export all items, and select your desired format from the dropdown. To export only selected items, check the box next to the action or control names, then select **Export selected**, then select the desired format.
