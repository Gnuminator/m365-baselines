---
source: https://learn.microsoft.com/purview/compliance-manager-connectors-salesforce
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rqPq76nveCzsyF2/cIXoA+j4OuA="
last_modified: Wed, 09 Dec 2026 06:48:47 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/compliance-manager-connectors-salesforce
sha256: 23dccb7b98bfaee1d6e5baddf69b66a1f1b7441104b00d127efc715069ab9f12
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Salesforce connector setup for Microsoft Purview Compliance Manager

Follow the instructions on this page to enable the connection between your Salesforce account and the Compliance Manager connector for Salesforce.

This process involves obtaining a token for a given Salesforce account. Therefore, if you activate multiple connectors for multiple Salesforce accounts, you'll need to repeat this process for each account in order to get the token.

## Setup steps

1. Sign in to your Salesforce account with your credentials.
2. Go to your account **Settings** and select **Reset My Security Token**. This can be done by any user.
3. Select **Reset Security** to get a new security token sent to your email.

    Important

    If the security token for your account is used anywhere else, resetting the token may cause issues in those locations.
4. Activate connector in Compliance Manager. When you activate a Salesforce connector in Compliance Manager, you'll provide your **Username**, **Password**, and **Security token**. Once you validate the connection during the connector activation process, you're all set up and ready to begin using the connector. Get details at [Working with connectors in Compliance Manager](compliance-manager-connectors).
