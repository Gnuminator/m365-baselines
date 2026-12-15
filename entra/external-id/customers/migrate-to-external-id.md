---
source: https://learn.microsoft.com/entra/external-id/customers/migrate-to-external-id
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OONIb9IH3bAD7Yxkqm/WPA0pmrw="
last_modified: Sat, 05 Dec 2026 08:55:12 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/migrate-to-external-id
sha256: 3fc8dcf13c9889420eae7be042a020be720bcc470eb190dcf8abf149d2e9a5bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Transition to Microsoft Entra External ID for CIAM - Microsoft Entra External ID

Developers building applications often control authentication and authorization for customers accessing their applications. They use customer identity access management (CIAM) solutions to avoid building and maintaining a full identity and access management (IAM) solution. Microsoft Entra External ID lets developers connect their applications to a customer-focused version of Microsoft Entra ID, a standard IAM solution. This guide gives a migration path and resources for developers and identity teams.

## What is Microsoft Entra External ID?

For organizations and businesses that want to make their apps available to consumers and business customers, [Microsoft Entra External ID](overview-customers-ciam) lets you add CIAM features such as self-service registration, personalized sign-in experiences, and customer account management. Because these CIAM capabilities are built into Microsoft Entra ID, you benefit from platform features like enhanced security, compliance, and scalability.

## Why migrate from other CIAM solutions?

Organizations might migrate to Microsoft Entra External ID from another tool based on strategic goals such as:

- Consolidate cloud identity providers
- Align with an existing enterprise identity solution
- Enhance security and compliance
- Access to [strong developer guidance and an active community](https://developer.microsoft.com/identity/external-id)
- [Feature availability](concept-supported-features-customers#general-feature-comparison)
- [Reduce costs](https://azure.microsoft.com/pricing/details/microsoft-entra-external-id)

## Plan your migration

The [Microsoft Entra External ID deployment guide](/en-us/entra/architecture/deployment-external-intro) helps organizations get started with their deployment if they're new to the concept of a CIAM solution. Following that along with the steps outlined in this article help organizations with existing CIAM deployments complete their migration to Microsoft Entra External ID. Organizations start by [evaluating the availability of critical features in Microsoft Entra External ID](concept-supported-features-customers#general-feature-comparison) to confirm readiness for migration.

If you plan to migrate a workload from AWS to Azure, we suggest you have a methodical approach to that initiative. Component selection and Azure fundamentals are important parts of that larger process. To fine tune your migration plan using Microsoft's guidance, see [Migrate security services from Amazon Web Services](/en-us/azure/migration/migrate-security-from-aws).

### Migration steps

This guide helps you migrate legacy customer identity access management (CIAM) solutions to Microsoft Entra External ID. Follow this series of articles to navigate the steps in the migration process.

| Stage | Steps |
| --- | --- |
| Premigration planning | • Map legacy CIAM features to [Microsoft Entra External ID capabilities](overview-customers-ciam). • Complete an inventory of the existing CIAM solution. |
| Microsoft Entra External ID setup | • [Create an external tenant](how-to-create-external-tenant-portal). • [Add and manage admin accounts](how-to-manage-admin-accounts). • [Enable other identity providers](concept-authentication-methods-customers). • [Register all customer-facing applications](/en-us/entra/identity-platform/quickstart-register-app). • [Add an application to the user flow](how-to-user-flow-add-application). • [Test the user flow](how-to-test-user-flows). |
| Identity flows and branding | • [Add a sign-up and sign-in user flow](how-to-user-flow-sign-up-sign-in-customers)• [Add an application to the user flow](how-to-user-flow-add-application)• [Manage access](how-to-use-app-roles-customers) • [Test the user flow](how-to-test-user-flows)• [Customize branding](how-to-customize-branding-customers) |
| Security and monitoring | • [Configure MFA](how-to-multifactor-authentication-customers)• [Create dashboards](how-to-user-insights) (retiring August 31, 2026; see [migration guidance](how-to-user-insights#migrate-from-user-insights)) • [Set up Azure Monitor](how-to-azure-monitor) |
| Test and rollout | • Define your rollout strategy. • Import the final batch of users if needed using the [Microsoft Graph API](/en-us/graph/api/user-post-users). • Cut over live traffic to Microsoft Entra External ID. • Monitor live authentication logs and error rates. • Collect feedback. • Decommission legacy solution. |

### Inventory

Take inventory of the existing configuration and architecture, including:

- Users
- Access and security groups
- Connected applications
- Sign-up and sign-in user flows
- Multifactor authentication mechanisms
- Social identity providers
- Any specific compliance or regulatory requirements

At this phase, determine if user data transformation is required, then complete [transformation and mapping](concept-user-attributes).
