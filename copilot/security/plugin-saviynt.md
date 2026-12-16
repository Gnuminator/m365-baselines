---
source: https://learn.microsoft.com/copilot/security/plugin-saviynt
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "z1kxpbRrtc5wPMgEdYK3ZIxaVLc="
last_modified: Fri, 04 Dec 2026 08:24:35 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-saviynt
sha256: e5e391f9540fdb043b27f0cdacd0f453e5619fde4927cd7b93c7cf123ee0ea91
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Saviynt and  Microsoft Security Copilot

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Saviynt offers comprehensive insights into identity-related risks. You can use the Saviynt plugin with Microsoft Security Copilot to effectively enrich incidents and identify risky user access.

Some of the capabilities it provides include:

- Obtaining user profile details.
- Retrieving vendor or third-party organization details.
- Accessing comprehensive user access details across applications.
- Identifying dependencies of the access they possess.
- Checking if the identity holds privileged roles.

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Prerequisites

Saviynt Identity Cloud API Access: Refer to [Saviynt API Reference](https://saviynt.com/api-reference) for details.

## Know before you begin

Integration with Security Copilot requires a bearer token for API access authorization. You'll need to take the following steps before using the plugin.

1. Follow the steps below to obtain the authorization token:

    1. Login to the Saviynt Tenant using your service account credentials.
    2. Navigate to **Admin &gt; Settings &gt; Webservice Auth Configuration**.
    3. Select **Generate Token**.
    4. Copy the value for the access\_token field in a safe place.

    Note

    Alternatively, you can use Postman to generate the authorization token using the {{url}}/ECM/api/login API. Refer to Saviynt's API documentation for more details.
2. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
3. Access **Manage Plugins** by selecting the **Sources** button from the prompt bar.
4. Next to **Saviynt**, select **Set up**.
5. In the Saviynt settings pane:

    - In the **InstanceURL** field, enter the Saviynt tenant URL (for example, "https://saviynttenant.saviyntcloud.com")
    - In the **Value** field, paste your access\_token, and then select **Save**.

## Sample Saviynt prompts

After the Saviynt plugin is configured, you can use the following capabilities with Security Copilot.

| Capability | Example prompts |
| --- | --- |
| Users | `Get user details for <First Name> <Last Name> using the search criteria FirstName and LastName` `Get user details for <username>` `Get risk associated with user <username>` |
| Organizations | `Get the organization details for <organization name>` `Get a list of organizations that have not been certified for the last six months` |
| Dependent Entitlements | `Get dependent entitlements for "<entitlement name>" for <application>` |
| Access Details | `Get the access details for user <username>` |
| Saviynt Role details | `List the users who have access to Sav Role <Sav Role Name>` |

## Provide feedback

To provide feedback, contact [Saviynt](https://www.saviynt.com/).
