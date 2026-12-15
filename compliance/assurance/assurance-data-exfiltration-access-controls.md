---
source: https://learn.microsoft.com/compliance/assurance/assurance-data-exfiltration-access-controls
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nvqBOfZpBDFl+DTBkOoBXEJVk2c="
last_modified: Sat, 05 Dec 2026 08:23:02 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-data-exfiltration-access-controls
sha256: 2ae4511e457493b31b9ab5807dca74e85e259eea33bc4a0b6362a190c44eb884
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data exfiltration protection access controls - Microsoft Service Assurance

Data exfiltration is an attack where an internal or external actor transfers sensitive corporate resources without authorization. This unauthorized transfer often happens because of missing or weak authentication and authorization controls. To protect against malicious access and data exfiltration to locations outside the intended organizational scope, Microsoft uses a suite of mitigating controls that address multiple risk scenarios. By using these controls, Microsoft supports the defense-in-depth posture of its customers and reduces the threat of data exfiltration.

This article provides an in-depth look at the holistic approach Microsoft takes for data exfiltration protection on behalf of its customers. It shows how Microsoft's suite of mitigating controls detect and prevent malicious behavior, manage access between tenants, and protect against replay attacks.

## Microsoft Defender for Cloud Apps

You must detect and prevent actions that compromise the security of customer data. For example, employees might use an unapproved cloud application for storing sensitive corporate data or download a large number of sensitive files for exfiltration. Microsoft Defender for Cloud Apps can prevent these actions.

Microsoft Defender for Cloud Apps is a Cloud Access Security Broker (CASB). CASBs control access in real time between enterprise users and the cloud resources they use, wherever users are located and regardless of the device they're using. Microsoft Defender for Cloud Apps prevents malicious activity across all Microsoft and third-party cloud services by discovering and providing visibility into shadow IT and app use, monitoring user activities for anomalous behavior, controlling access to resources, providing the ability to classify and prevent sensitive information leaks, and assessing the compliance of cloud services. Microsoft Defender for Cloud Apps supports various deployment modes including log collection, API connectors, and reverse proxy. This CASB offering allows organizations to sanction and block the use of specified cloud applications and to block malicious file downloads by using Conditional Access App Control.

Microsoft Defender for Cloud Apps Conditional Access App Control (CAAC) uses reverse proxy architecture to provide the tools needed for real-time visibility and control over access to and activities performed within a cloud environment. CAAC can be used to:

- Avoid data leaks by blocking downloads
- Set rules that force data stored in the cloud to be protected with encryption
- Highlight unprotected endpoints so that organizations can monitor what's being done on unmanaged devices
- Control access from non-corporate networks or risky IP addresses
- Reevaluate conditional access policies when a sensitive action occurs in the session, such as requiring multifactor authentication to download a highly confidential file

## Continuous Access Evaluation

Continuous Access Evaluation (CAE) detects and prevents risky user behavior that precedes data exfiltration. CAE enforces access policies in near-real time based on signals from users, sessions, and devices, and revokes sessions when risk is present. For example, CAE revokes access when:

- A user is terminated and their access to corporate resources must be immediately revoked.
- A user authenticates within the corporate boundary, then connects to a riskier network while still being authenticated into cloud resources containing sensitive data.
- A user account is deleted or disabled.
- The password for a user is changed or reset.
- The administrator explicitly revokes all refresh tokens for the user.
- High user risk is detected by Microsoft Entra ID Protection (device non-compliance, impossible travel, etc.)

CAE also prevents token export, a common data exfiltration risk. When a session starts, an authorized user receives tokens such as access tokens. Using developer tools, these tokens can be exported outside of the internal network to external users who then supply the token to a Microsoft 365 service, circumventing Microsoft Entra ID, and gaining access to that resource and the data within. CAE prevents token export by restricting access to corporate resources to trusted IP addresses and always-on VPN. In a token export scenario, CAE detects the access request coming from an unauthorized location and revokes access to the resource, preventing data exfiltration.

## Mitigating the risk of unauthorized tenant access

Microsoft understands that a key part of business involves collaboration and communication with other enterprises. Collaboration and guest access carry their own inherent risks. Employees can be invited to use their home identities to become guests in another tenant or invite guests from another tenant into their own. Employees might also attempt to use the enterprise accounts of another tenant to access said tenant from within their network, creating an exfiltration channel. Malicious or negligent users might also use their personal Microsoft resources for storage of sensitive corporate data (for example, Outlook, personal OneDrive). This is why Microsoft employs Tenant Restrictions v2 (TRv2). TRv2 is a cloud-policy based authorization control plane that allows control over employee access to external tenants. With TRv2, you can block users on organizationally managed devices or devices inside the corporate network from accessing unsanctioned foreign tenants. Cross-Tenant access policies (XTAP) further enable control over how you collaborate within other organization's tenants (outbound) and how other organizations collaborate within your own organization (inbound). Using XTAP, users can become guests in only explicitly approved tenants.

TRv2 also prevents token import. Token import takes place when a user logs into an unapproved external tenant from outside the corporate network, then sends their token to an associate inside the corporate network. The user inside the corporate network then attempts to use the access token to authenticate to an unapproved tenant for the purpose of data exfiltration. TRv2 prevents token import by blocking the internal user from accessing non-allowlisted foreign tenants. In this scenario, the user can't authenticate to the external tenant with the token because of TRv2.
