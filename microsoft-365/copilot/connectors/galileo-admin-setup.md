---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/galileo-admin-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "jGn/wsNniGbjnvjPKuIigMZMqRk="
last_modified: Sat, 05 Dec 2026 08:29:23 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/galileo-admin-setup
sha256: 73973491ff1587efbe02fb8a6dd0840dbb2c9b38bb5f87be55916c4948384f7b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Galileo by The Josh Bersin Company for connector ingestion - Microsoft 365 Copilot connectors

This article describes the administrative and onboarding tasks to complete before you deploy the Galileo by The Josh Bersin Company Microsoft 365 Copilot connector.

For information about deploying the connector after setup is complete, see [Deploy the Galileo by The Josh Bersin Company connector](galileo-deployment).

## Prerequisites

Before you begin, ensure that you meet the following prerequisites:

- **Josh Bersin account**: You need a valid Josh Bersin license to access content. Contact The Josh Bersin Company to request the credentials required for access.
- **Microsoft 365 administrator**: You must be an admin for your organization's Microsoft 365 tenant.
- Each user who accesses Galileo content through Copilot needs a Microsoft 365 Copilot license.

## Identify the Galileo instance URL

The Galileo data API endpoint is prefilled when you configure the connector in the Microsoft 365 admin center. Confirm the endpoint with your Josh Bersin Company contact. Don't change the prefilled value unless your contact directs you to do so.

## Enable API access

Ensure that the connector account has API access and that no API restrictions or app allow lists prevent access.

## Create OAuth application and rollout audience

1. Under **Authentication**, select **OAuth 2.0 Client Credentials**.
2. Enter the client ID and client secret from your onboarding package. A green check appears next to each value when the credentials are accepted.
3. Turn on **Rollout to limited audience**.
4. Select your Galileo access group.

Important

The **Rollout to limited audience** setting is the primary audience control for Galileo in your tenant. The audience you select is the maximum audience for every downstream experience, including agents.

1. Review Microsoft's data notice.
2. Select the acknowledgment.
3. Create the connection.
