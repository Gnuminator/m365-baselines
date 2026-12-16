---
source: https://learn.microsoft.com/purview/sit-defn-all-creds
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "V6Z+KGwChUjugBxE4Ln3gOoBQE0="
last_modified: Wed, 09 Dec 2026 03:00:11 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-all-creds
sha256: 36bb51001801dda635c8852512c70dbe315b366bc3986f0778e834fdbbe198de
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# All Credential Types entity definition - Microsoft Purview

"All credentials" is a bundled-entity sensitive information type (SIT). It detects credentials from all supported services and environments, which include Amazon, Azure, GitHub, Google, Microsoft general, Slack and more.

Important

Because the **All Credetials** SIT is a bundled SIT, it ***does not*** contain any keywords. The keywords that it detects are based on the individual SITs it contains. Refer to the individual SITs for keyword information.

For information about implementing bundled SITs, see [Learn about named entities](sit-named-entities-learn).

Important

You must enable [Advanced classification scanning and protection](dlp-configure-endpoint-settings#advanced-classification-scanning-and-protection) if you want to use a bundled SIT in an endpoint DLP policy. This requirement is specific to the combination of bundled SITS and endpoint DLP policies. The advanced classification article gives you information about enabling advanced classification, and about configuring endpoints and the supported file types.

Important

You must enable [Advanced classification scanning and protection](dlp-configure-endpoint-settings#advanced-classification-scanning-and-protection) if you want to use a credential scanning SIT in an endpoint DLP policy. This requirement is specific to the combination of credential scanning SITS and endpoint DLP policies. The advanced classification article gives you information about enabling advanced classification, and about configuring endpoints and the supported file types.

## Format

Various

## Pattern

Various

## Checksum

No

## Keyword Highlighting

Not supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Description

The All credentials SIT is a bundled SIT that scans for individual credential types. This includes checksum evaluated values and keyword/pattern combinations. The All credential entity scans for any of the underlying credential information type checksums and/or patterns are detected in a document.

## Contains

This bundled entity SIT contains these individual SITs:

- [Amazon S3 Client Secret Access Key](sit-defn-amazon-s3-client-secret-access-key)
- [ASP.NET Machine Key](sit-defn-asp-net-machine-key)
- [Microsoft Entra Client Access Token](sit-defn-azure-ad-client-access-token)
- [Microsoft Entra Client Secret](sit-defn-azure-ad-client-secret)
- [Microsoft Entra user Credentials](sit-defn-azure-ad-user-credentials)
- [Azure App Service Deployment Password](sit-defn-azure-app-service-deployment-password)
- [Azure Batch Shared Access Key](sit-defn-azure-batch-shared-access-key)
- [Azure Bot Framework Secret Key](sit-defn-azure-bot-framework-secret-key)
- [Azure Bot Service App Secret](sit-defn-azure-bot-service-app-secret)
- [Azure Cognitive Search API Key](sit-defn-azure-cognitive-search-api-key)
- [Azure Cognitive Service Key](sit-defn-azure-cognitive-service-key)
- [Azure Container Registry Access Key](sit-defn-azure-container-registry-access-key)
- [Azure COSMOS DB Account Access Key](sit-defn-azure-cosmos-db-account-access-key)
- [Azure Databricks Personal Access Token](sit-defn-azure-databricks-personal-access-token)
- [Azure DevOps App Secret](sit-defn-azure-devops-app-secret)
- [Azure DevOps Personal Access Token](sit-defn-azure-devops-personal-access-token)
- [Azure EventGrid Access Key](sit-defn-azure-eventgrid-access-key)
- [Azure Function Master / API Key](sit-defn-azure-function-master-api-key)
- [Azure IoT Shared Access Key](sit-defn-azure-iot-shared-access-key)
- [Azure Logic App Shared Access Signature](sit-defn-azure-logic-app-shared-access-signature)
- [Azure Machine Learning Web Service API Key](sit-defn-azure-machine-learning-web-service-api-key)
- [Azure Maps Subscription Key](sit-defn-azure-maps-subscription-key)
- [Azure Redis Cache Connection String Password](sit-defn-azure-redis-cache-connection-string-password)
- [Azure Service Bus Shared Access Signature](sit-defn-azure-service-bus-shared-access-signature)
- [Azure Shared Access Key / Web Hook Token](sit-defn-azure-shared-access-key-web-hook-token)
- [Azure SignalR Access Key](sit-defn-azure-signalr-access-key)
- [Azure SQL Connection String](sit-defn-azure-sql-connection-string)
- [Azure Storage Account Access Key](sit-defn-azure-storage-account-access-key)
- [Azure Storage Account Shared Access Signature](sit-defn-azure-storage-account-shared-access-signature)
- [Azure Storage Account Shared Access Signature for High Risk Resources](sit-defn-azure-storage-account-shared-access-signature-high-risk-resources)
- [Azure Subscription Management Certificate](sit-defn-azure-subscription-management-certificate)
- [Client Secret / API Key](sit-defn-client-secret-api-key)
- [General Password](sit-defn-general-password)

Tip

General Password detects password related keywords in English only.

- [General Symmetric Key](sit-defn-general-symmetric-key)
- [GitHub Personal Access Token](sit-defn-github-personal-access-token)
- [Google API key](sit-defn-google-api-key)
- [Http Authorization Header](sit-defn-http-authorization-header)
- [Microsoft Bing Maps Key](sit-defn-google-api-key)
- [Slack Access Token](sit-defn-slack-access-token)
- [User Login Credentials](sit-defn-user-login-credentials)
- [X.509 Certificate Private Key](sit-defn-x-509-certificate-private-key)

## Azure IoT credential coverage

The All credentials bundled SIT covers Azure IoT shared access keys, including keys in Azure IoT connection strings, through the Azure IoT shared access key SIT.

The shared access key SIT is newer than the [Azure IoT connection string](sit-defn-azure-iot-connection-string) SIT and supports additional credential variants. For a complete credential example and the key-format requirements, see [Azure IoT shared access key](sit-defn-azure-iot-shared-access-key).

## Supported languages

- English
- Bulgarian
- Chinese
- Croatian
- Czech
- Danish
- Estonian
- Finnish
- French
- German
- Hungarian
- Icelandic
- Irish
- Italian
- Japanese
- Latvian
- Lithuanian
- Maltese
- Dutch
- Norwegian
- Polish
- Portuguese
- Romanian
- Slovak
- Slovenian
- Spanish
- Swedish
- Turkish
