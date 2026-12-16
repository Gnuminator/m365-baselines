---
source: https://learn.microsoft.com/defender-for-identity/connect-sail-point
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5h4RV+FKFeHsmhFzd82hNykVN2g="
last_modified: Sat, 05 Dec 2026 09:22:39 GMT
learn_updated_at: 2026-08-08T07:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/connect-sail-point
sha256: b674d16914842ca38dbaef5e268d2bdd44b912ebcf412cc446a3b6cd4af5b476
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connect SailPoint Identity Security Cloud to Microsoft Defender for Identity (Preview) - Microsoft Defender for Identity

This article describes how to connect SailPoint Identity Security Cloud to Microsoft Defender for Identity by using the API connector in the Microsoft Defender portal. After you set up this integration, security administrators can gain visibility into SailPoint-managed identities, investigate identity-related threats, and monitor account activity directly from Defender for Identity. Before you start, make sure you have the required SailPoint IdentityNow Admin role and the necessary Microsoft Entra or Defender XDR permissions. For full details, review the prerequisites for connecting SailPoint.

## Prerequisites

Make sure you meet these requirements before you start:

**SailPoint Identity Security Cloud roles**

- The IdentityNow Admin role is required only to create an application.

**Microsoft Entra and Defender role-based access options**

Your account needs one of these access options to set up the connector:

- **Microsoft Entra roles:**

    - Security Operator
    - Security Admin
- **Defender Unified RBAC permission:**

    - Core security settings (manage)

## Connect SailPoint Identity Security Cloud to Microsoft Defender for Identity

To set up the connection, create a personal access token in SailPoint and then configure the connector in the Defender portal.

### Create a SailPoint Identity Security Cloud Personal Access Token

Before you begin, create a dedicated SailPoint Identity Security Cloud user for this integration. Then create a personal access token for that user:

1. Sign in to SailPoint Identity Security Cloud as the dedicated user.
2. Go to **User's Preferences &gt; Personal Access Tokens**.
3. Select **New Token**.
4. Add the following scopes to the token:
    1. idn:accounts:read
    2. idn:entitlement:read
    3. sp:search:read
    4. idn:accounts-state:manage
5. Copy the **Client ID** and **Secret**. You need these values later to finish the setup.

### Connect SailPoint Identity Security Cloud to Defender for Identity

Use the Defender portal to configure the SailPoint connector:

1. Sign in to the [Microsoft Defender Portal](https://security.microsoft.com).
2. Go to **System &gt; Data Management &gt; Data Connectors**.
3. Select **Catalog &gt; SailPoint Identity Security Cloud**.
4. Select **Connect a connector**

    1. Enter a name for your connector.
    2. Enter your SailPoint Identity Security Cloud API Endpoint URL. Use the value after `https://` and make sure 'api' is included in the URL. For example, `contoso.api.identitynow.com`.
    3. Enter your **Client ID** and **Client Secret**.

    [![Screenshot that shows where to enter the client ID and Client Secret in the Defender portal.](media/connect-sail-point/name-and-connection-details.png)](media/connect-sail-point/name-and-connection-details.png#lightbox)
5. Select **Next**.
6. Select **Protection Types &gt; Identity**, and then select **Next**.

    [![Screenshot that shows the selection of protection types in the Defender portal.](media/connect-sail-point/select-product-microsoft-defender-for-identity.png)](media/connect-sail-point/select-product-microsoft-defender-for-identity.png#lightbox)
7. Review the information and select **Connect**.
8. Verify that the SailPoint Identity connector appears in the **My Connector** table as **Connection Status: Ok**.
