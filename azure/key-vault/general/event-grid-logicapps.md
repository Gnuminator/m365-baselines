---
source: https://learn.microsoft.com/azure/key-vault/general/event-grid-logicapps
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "/YV1gjFi3cecRh2uH/I5zJIhpGw="
last_modified: Fri, 04 Dec 2026 03:12:14 GMT
learn_updated_at: 2026-06-12T22:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/key-vault/general/event-grid-logicapps
sha256: 472cb92803f29e65e6806a9d93ace11b34fd7b67ae9c738487b74ff2fe9759b1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Email when Key Vault status of the secret changes

In this guide, you will learn how to respond to Azure Key Vault events that are received via [Azure Event Grid](/en-us/azure/event-grid/) by using [Azure Logic Apps](/en-us/azure/logic-apps/). By the end, you will have an Azure logic app set up to send a notification email every time a secret is created in Azure Key Vault.

For an overview of Azure Key Vault / Azure Event Grid integration, see [Monitoring Key Vault with Azure Event Grid](event-grid-overview).

## Prerequisites

- An email account from any email provider that is supported by Azure Logic Apps (such as Microsoft 365 Outlook). This email account is used to send the event notifications. For a complete list of supported Logic App connectors, see the [Connectors overview](/en-us/connectors)
- An Azure subscription. If you don't have an Azure subscription, create a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn) before you begin.
- A key vault in your Azure Subscription. You can quickly create a new key vault by following the steps in [Set and retrieve a secret from Azure Key Vault using Azure CLI](../secrets/quick-create-cli).
- Registered Event Grid as a resource provider, see the [Resource providers registrations](/en-us/azure/azure-resource-manager/management/resource-providers-and-types)

## Create a Logic App via Event Grid

First, create Logic App with Event Grid handler and subscribe to Azure Key Vault "SecretNewVersionCreated" events.

To create an Azure Event Grid subscription, follow these steps:

1. In the Azure portal, go to your key vault, select **Events &gt; Get Started** and select **Logic Apps**

    ![Key Vault - events page](../media/eventgrid-logicapps-kvsubs.png)
2. On **Logic Apps Designer** validate the connection and select **Continue**

    ![Logic App Designer - connection](../media/eventgrid-logicappdesigner1.png)
3. On the **When a resource event occurs** screen, do the following:

    - Leave **Subscription** and **Resource Name** as default.
    - Select **Microsoft.KeyVault.vaults** for the **Resource Type**.
    - Select **Microsoft.KeyVault.SecretNewVersionCreated** for **Event Type Item - 1**.

    ![Logic App Designer - event handler](../media/eventgrid-logicappdesigner2.png)
4. Select **+ New Step** This will open a window to Choose an action.
5. Search for **Email**. Based on your email provider, find and select the matching connector. This tutorial uses **Microsoft 365 Outlook**. The steps for other email providers are similar.
6. Select the **Send an email (V2)** action.

    ![Logic App Designer - send email](../media/eventgrid-logicappdesigner3.png)
7. Build your email template:

    - **To:** Enter the email address to receive the notification emails. For this tutorial, use an email account that you can access for testing.
    - **Subject** and **Body**: Write the text for your email. Select JSON properties from the selector tool to include dynamic content based on event data. You can retrieve the data of the event using `@{triggerBody()?['Data']}`.

    Your email template may look like this example.

    ![Logic App Designer - email body](../media/eventgrid-logicappdesigner4.png)
8. Select **Save as**.
9. Enter a **name** for new logic app and select **Create**.

    ![Logic App Designer - create](../media/eventgrid-logicappdesigner5.png)

## Test and verify

1. Go to your key vault on the Azure portal and select **Events &gt; Event Subscriptions**. Verify that a new subscription created

    ![Logic App Designer - test and verify](../media/eventgrid-logicapps-kvnewsubs.png)
2. Go to your key vault, select **Secrets**, and select **+ Generate/Import**. Create a new secret for testing purposes name the key and keep the remaining parameters in their default settings.

    ![Key Vault - Create Secret](../media/eventgrid-logicapps-kv-create-secret.png)
3. On the **Create a secret** screen provide any name, any value, and select **Create**.

When the secret is created, an email will be received at the configured addresses.
