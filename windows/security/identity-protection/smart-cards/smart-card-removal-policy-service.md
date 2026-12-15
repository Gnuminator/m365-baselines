---
source: https://learn.microsoft.com/windows/security/identity-protection/smart-cards/smart-card-removal-policy-service
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5tHLOuhMQGDPeTsGBPrhWgiJnl8="
last_modified: Fri, 04 Dec 2026 18:09:22 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/smart-cards/smart-card-removal-policy-service
sha256: 997ceb6f579827e461ab89cf34cec72c9e992240910638f49306be0b9c784840
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Smart Card Removal Policy Service

This article describes the role of the removal policy service (`ScPolicySvc`) in smart card implementations.

The smart card removal policy service is applicable when a user signs in with a smart card and then removes that smart card from the reader. The action that is performed when the smart card is removed is controlled by group policy settings. For more information, see [Smart Card Group Policy and Registry Settings](smart-card-group-policy-and-registry-settings).

![Diagram showing the smart card removal policy service.](images/sc-image501.gif)

The numbers in the diagram represent the following actions:

1. `Winlogon` isn't directly involved in monitoring for smart card removal events. The sequence of steps that are involved when a smart card is removed begins with the smart card credential provider in the sign-in UI process. When a user successfully signs in with a smart card, the smart card credential provider captures the reader name. This information is then stored in the registry with the session identifier where the sign-in was initiated
2. The smart card resource manager service notifies the smart card removal policy service that a sign-in occurred
3. `ScPolicySvc` retrieves the smart card information that the smart card credential provider stored in the registry. This call is redirected if the user is in a remote session. If the smart card is removed, `ScPolicySvc` is notified
4. `ScPolicySvc` calls Remote Desktop Services to take the appropriate action if the request is to sign out the user or to disconnect the user's session, which might result in data loss. If the setting is configured to lock the computer when the smart card is removed, `ScPolicySvc` sends a message to Winlogon to lock the computer.
