---
source: https://learn.microsoft.com/defender-xdr/defender-experts/defender-experts-hunting-graph-api
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "2K28smgxq/+M7inwFz0KVU7dxUc="
last_modified: Sat, 05 Dec 2026 09:23:22 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-hunting-graph-api
sha256: 6a2df1fd32550aa27210e68864e54cad529c01b86adbb15c46beeb6af2250aca
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Accessing incident notifications and DENs using Graph security API - Microsoft Defender XDR

[Defender Experts Notifications](defender-experts-hunting-onboarding#receive-defender-experts-notifications) are incidents that have been generated from hunting conducted by Defender Experts in your environment. They contain information regarding the hunting investigation and recommended actions provided by Defender Experts. You can now access DENs using the [Microsoft Graph security API](/en-us/graph/api/resources/security-api-overview).

Note

Any incident in the Microsoft Defender portal is a collection of correlated alerts. [Microsoft Graph security incident resource type](/en-us/graph/api/resources/security-incident)

The following Defender Experts Notification details are available in the Microsoft Defender portal:

- **Incident title** - starts with *Defender Experts* to distinguish Defender Experts Notifications from other incidents
- **Executive summary** - provides an overview of the investigation summary
- **Recommendation summary** - lists the recommended actions from Defender Experts
- **Advanced hunting queries** - lists the converted KQL hunting queries used for the investigation

In Microsoft Graph security API, the following fields are also available:

- **Graph endpoint** - https://graph.microsoft.com/beta/security/incidents
- The following **field names**that correspond to the Defender Experts Notification details listed above:
    - displayName
    - description
    - recommendedActions
    - recommendedHuntingQueries

Note

The displayName, description, recommendedActions, and recommendedHuntingQueries fields will soon be available in the Graph v1.0 endpoint. For more information, see [Microsoft Graph REST API v1.0](/en-us/graph/api/resources/security-incident)

Your approach to consuming Defender Experts Notifications from the API will vary depending on the downstream system you intend to use and your specific requirements. However, the following steps are a basic implementation to help you get started:

**Starting from incidents in the Graph API**

1. Get incidents from Graph security API.
2. Check for new incidents where **displayName** starts with *Defender Experts*.
3. Continue reading the remaining fields for such incidents.
4. Synchronize the Defender Experts Notification (DEN) information into your downstream tool (for example, ServiceNow).

**Starting from alerts in the Graph API**

1. Get alerts from Graph security API.
2. Check for new alerts where **detectionSource** starts with *microsoftThreatExperts*.
3. Look up corresponding incident by checking **incidentId** listed on the alert.
4. Continue reading the remaining fields for such incidents.
5. Synchronize the Defender Experts Notification (DEN) information into your downstream tool (for example, ServiceNow).
