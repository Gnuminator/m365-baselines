---
source: https://learn.microsoft.com/azure/sentinel/automation/logic-apps-playbooks
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "IElSM/txhz7NrJ1yV60OoCo+vno="
last_modified: Sat, 05 Dec 2026 09:19:50 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/automation/logic-apps-playbooks
sha256: 5e01440c717c12836643456b0396cd34a7da8ecfdde03dcd68fd172463e419c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Logic Apps for Microsoft Sentinel playbooks

Microsoft Sentinel playbooks are based on workflows built in [Azure Logic Apps](/en-us/azure/logic-apps/logic-apps-overview), a cloud service that helps you schedule, automate, and orchestrate tasks and workflows across systems throughout the enterprise. Microsoft Sentinel playbooks can take advantage of all the power and capabilities of the built-in templates in Azure Logic Apps.

Azure Logic Apps communicates with other systems and services using various types of [connectors](/en-us/connectors/). Use the [Microsoft Sentinel connector](/en-us/connectors/azuresentinel/) to create playbooks that interact with Microsoft Sentinel.

Note

Azure Logic Apps creates separate resources, so additional charges might apply. For more information, visit the [Azure Logic Apps pricing page](https://azure.microsoft.com/pricing/details/logic-apps/).

## Microsoft Sentinel connector components

Within the Microsoft Sentinel connector, use triggers, actions, and dynamic fields to define your playbook's workflow:

| Component | Description |
| --- | --- |
| **Trigger** | A trigger is the connector component that starts a workflow, in this case, a playbook. A Microsoft Sentinel trigger defines the schema that the playbook expects to receive when triggered. The Microsoft Sentinel connector supports the following types of triggers: - [Alert trigger](/en-us/connectors/azuresentinel/#triggers): The playbook receives an alert as input. - [Entity trigger](/en-us/connectors/azuresentinel/#triggers): The playbook receives an entity as input. - [Incident trigger](/en-us/connectors/azuresentinel/#triggers): The playbook receives an incident as input, along with all the included alerts and entities. |
| **Actions** | Actions are all the steps that happen after the trigger. Actions can be arranged sequentially, in parallel, or in a matrix of complex conditions. |
| **Dynamic fields** | Dynamic fields are temporary fields that can be used in the actions that follow your trigger. Dynamic fields are determined by the output schema of triggers and actions, and are populated by their actual output. |

Azure Logic Apps also supports other types of connectors, such as managed connectors, which wrap around API calls, or custom connectors. For more information, see [Azure Logic Apps connectors and their documentation](/en-us/connectors/connector-reference/connector-reference-logicapps-connectors) and [Create your own custom Azure Logic Apps connectors](/en-us/connectors/custom-connectors/create-logic-apps-connector).

## Supported logic app types

Microsoft Sentinel supports both Consumption and Standard logic apps:

- **Consumption**: Runs in multitenant Azure Logic Apps, and uses the classic, original Azure Logic Apps engine.
- **Standard**: Runs in single-tenant Azure Logic Apps, and uses a more recently designed Azure Logic Apps engine.

    Standard resources offer higher performance, fixed pricing, multiple workflow capability, easier API connections management, built-in network capabilities and CI/CD features, and more. However, the following playbook functionality differs for Standard logic apps in Microsoft Sentinel:

    | Feature | Description |
    | --- | --- |
    | **Creating playbooks** | Playbook templates aren't currently supported for Standard workflows, which means that you can't use a template to create your playbook directly in Microsoft Sentinel. Instead, create your workflow manually in Azure Logic Apps to use it as a playbook in Microsoft Sentinel. |
    | **Private endpoints** | If you're using Standard workflows with private endpoints, Microsoft Sentinel requires you to [define an access restriction policy in Logic apps](../define-playbook-access-restrictions) to support those private endpoints in any playbooks based on Standard workflows. Without an access restriction policy, workflows with private endpoints might still be visible and selectable in Microsoft Sentinel, but running them will fail. |
    | **Stateless workflows** | While Standard workflows support both *stateful* and *stateless* in Azure Logic Apps, Microsoft Sentinel doesn't support stateless workflows. For more information, see [Stateful and stateless workflows](/en-us/azure/logic-apps/single-tenant-overview-compare#stateful-and-stateless-workflows). |

## Playbook authentications to Microsoft Sentinel

Azure Logic Apps must connect separately and authenticate independently to each resource, of each type, that it interacts with, including to Microsoft Sentinel itself. Azure Logic Apps uses [specialized connectors](/en-us/connectors/connector-reference/) for this purpose, with each resource type having its own connector.

For more information, see [Authenticate playbooks to Microsoft Sentinel](../authenticate-playbooks-to-sentinel).
