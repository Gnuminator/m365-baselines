---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/salesforce-custom-connector-sample
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "gWhXMI3khoUJqhLJrhT0G95gYEM="
last_modified: Sat, 05 Dec 2026 08:29:41 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/salesforce-custom-connector-sample
sha256: 2543f7573080f9899c2305c7703be44e2d20dd0412f9465216eb1ceff793932d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build a custom Salesforce CRM connector - Microsoft 365 Copilot connectors

The Microsoft 365 Copilot Salesforce CRM custom synced connector sample is a Python reference implementation that shows how to use the [Copilot connectors API](/en-us/graph/connecting-external-content-connectors-api-overview) to ingest Salesforce CRM data into Microsoft Graph. Use the sample as a starting point when the [out-of-the-box Salesforce CRM connector](salesforce-crm-overview) doesn't cover your scenario. For example, you might need to index custom objects or standard objects beyond the out-of-the-box connector's default set.

The sample is published as open source at [microsoft/Salesforce-Custom-Copilot-Connector](https://github.com/microsoft/Salesforce-Custom-Copilot-Connector). Fork the repository and customize it for your organization's Salesforce schema. The repository's `README.md` covers prerequisites, architecture, deployment commands, and configuration in detail.

## When to use the sample

Consider the sample when your scenario requires:

- **Custom objects** - Salesforce objects ending in `__c` that the out-of-the-box connector doesn't index.
- **Standard objects beyond the out-of-the-box set** - For example, Campaign, FeedItem, Order, Quote, or OpportunityLineItem. The sample supports these objects in addition to Account, Contact, Lead, Opportunity, and Case.
- **Broader custom-field coverage** - Surfacing more custom fields than the out-of-the-box connector exposes through its **Add Properties** experience.

## Customize the sample for your Salesforce org

Edit the following files:

- **`config/schema.json`** - defines which Salesforce objects and fields are fetched per object type. Add entries for your custom objects (`__c`) and custom fields.
- **`config/graph-schema.json`** - defines the Microsoft Graph property schema your items use: property names, types, flags (`isSearchable`, `isQueryable`, `isRetrievable`, `isRefinable`), and semantic labels.
- **`config/template.json`** - the Adaptive Card template used to render the sample's items as Microsoft Search results.
- **`env/.env.local`** - connector ID, connection name, connection description, Salesforce instance URL, and tuning parameters. Put secrets in `env/.env.local.user`.

For step-by-step configuration and deployment instructions, see the repository's `README.md`.
