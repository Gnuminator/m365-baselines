---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-devicemanagement
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/0LxKiOdZimAjSSuAwfp7ZY7wwo="
last_modified: Fri, 04 Dec 2026 10:13:27 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-devicemanagement
sha256: aa2c7d323870b55eb450c16ff8910599081237b43d80196427f62ae6a076e7a2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# DeviceManagement

Use to configure device management settings.

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| Accounts | ✅ | ✅ |  |  |
| PGList | ✅ | ✅ |  |  |
| Policies | ✅ | ✅ |  |  |
| TrustedProvisioningSource | ✅ | ✅ |  |  |

## Accounts

1. In **Available customizations**, select **Accounts**, enter a friendly name for the account, and then click **Add**.
2. In **Available customizations**, select the account that you created. The following table describes the settings you can configure. Settings in **bold** are required.

| Setting | Description |
| --- | --- |
| **Address** | Enter the OMA DM server address |
| **AddressType** | Choose between **IPv4** and **URI** for the type of OMA DM server address. The default value of **URI** specifies that the OMA DM account address is a URI address. A value of **IPv4** specifies that the OMA DM account address is an IP address. |
| **AppID** | Select **w7** |
| Authentication &gt; Credentials | 1. Select a credentials level (CLCRED or SRVCRED). A value of **CLCRED** indicates that the credentials client will authenticate itself to the OMA DM server at the OMA DM protocol level. A value of **SRVCRED** indicates that the credentials server will authenticate itself to the OMA DM Client at the OMA DM protocol level. 1. In **Available customizations**, select the level. 1. For **Data**, enter the authentication nonce as a Base64 encoded string. 1. For **Level**, select **CLCRED** or **SRVCRED**.1. For **Name**, enter the authentication name. 1. For **Secret**, enter the password or secret used for authentication. 1. For **Type**, select between **Basic**, **Digest**, and **HMAC**. For **CLCRED**, the supported values are **BASIC** and **DIGEST**. For **SRVCRED**, the supported value is **DIGEST**. |
| AuthenticationPreference | Select between **Basic**, **Digest**, and **HMAC** |
| BackCompatRetryDisabled | Specify whether to retry resending a package with an older protocol version (for example, 1.1) in the SyncHdr on subsequent attempts (not including the first time). The default value of "FALSE" indicates that backward-compatible retries are enabled. A value of "TRUE" indicates that backward-compatible retries are disabled. |
| ConnectionRetries | Enter a number to specify how many retries the DM client performs when there are Connection Manager-level or wininet-level errors. The default value is `3`. |
| CRLCheck | Specify whether a CRL Check should be performed. Allows connection to the DM server to check the Certificate Revocation List (CRL). Set to **True** to enable SSL revocation. |
| DefaultEncoding | Select whether the OMA DM client will use **WBXML** or **XML** for the DM package when communicating with the server |
| DisableOnRoaming | Specify whether the client will connect while cellular roaming |
| InitialBackOffTime | Specify the initial amount of time (in milliseconds) that the DM client waits before attempting a connection retry |
| InitiateSession | Specify whether a session should be started with the MDM server when the account is provisioned |
| MaxBackOffTime | Specify the maximum number of milliseconds to wait before attempting a connection retry |
| Name | Enter a display name for the management server |
| Port | Enter the OMA DM server port |
| PrefConRef | Enter a URI to NAP management object or a connection GUID used by the device Connection Manager |
| ProtocolVersion | Select between **1.1** and **1.2** for the OMA DM protocol version that the server supports |
| **Role** | Select between **Enterprise** and **Mobile Operator** for the role mask that the DM session runs with when it communicates with the server |
| **ServerID** | Enter the OMA DM server's unique identifier for the current OMA DM account |
| SSLClientCertSearchCriteria | Specify the client certificate search criteria, by subject attribute and certificate stores. For details, see [DMAcc configuration service provider (CSP)](/en-us/windows/client-management/mdm/dmacc-csp). |
| UseHardwareDeviceID | Specify whether to use the hardware ID for the ./DevInfo/DevID parameter in the DM account to identify the device |
| UseNonceResync | Specify whether the OMA DM client should use the nonce resynchronization procedure if the server trigger notification fails authentication |

## PGList

1. In **Available customizations**, select **PGList**, enter a LogicalProxyName, and then click **Add**.
2. In **Available customizations**, select the LogicalProxyName that you created, and then select **PhysicalProxies**.
3. Enter a PhysicalProxyName, and then click **Add**. The following table describes the settings you can configure for the physical proxy and for **Trust**.

| Setting | Description |
| --- | --- |
| Address | Enter the address of the physical proxy |
| AddressType | Select between **E164**, **IPV4**, and **IPV^** for the format and protocol of the PXADDR element for a physical proxy |
| MatchedNapID | Enter a string that defines the SMS bearer. This string must match the NAPID exactly. The value must contain MVID macro if it's an IPv4 PXADDRTYPE. |
| PushEnabled | Select whether push operations are enabled |
| Trust | Specify whether or not the physical proxies in this logical proxy are privileged |

## Policies

The following table describes the settings you can configure for **Policies**.

| Setting | Description |
| --- | --- |
| MMS &gt; MMSMessageRoles | Select between **SECROLE\_KNOWN\_PPG**, **SECROLE\_ANY\_PUSH\_SOURCE**, and **SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**. If a message contains at least one of the roles in the selected role mask, then the message is processed. |
| OMACP &gt; NetwpinRoles | (Window 10, version 1709 and earlier only) Select a policy role to specify whether OMA network PIN-signed messages will be accepted. OMA Client Provisioning Network PIN policy determines whether the OMA network PIN signed message will be accepted. The message's role mask and the policy's role mask are combined using the AND operator. If the result is non-zero, then the message is accepted. Available roles are: **SECROLE\_OPERATOR\_TIPS**, **SECROLE\_KNOWN\_PPG**, **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_KNOWN\_PPG**, **SECROLE\_ANY\_PUSH\_SOURCE**, **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**, **SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**, and **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**.**Note** IMSI-based NETWPIN and USERNETWPIN may not work for dual SIM phones. The OMA-CP authentication provider only uses the IMSI from executor 0 (the current, active data SIM) when hashing these messages. OMA-CP payloads targeting executor 1 are rejected by the phone. For more information about executors, see Dual SIM. |
| OMACP &gt; UsernetwpinRoles | (Window 10, version 1709 and earlier only) Select a policy role to specify whether the OMA user network PIN-signed message will be accepted. The message's role mask and the policy's role mask are combined using the AND operator. If the result is non-zero, then the message is accepted. Available roles are: **SECROLE\_OPERATOR\_TIPS**, **SECROLE\_KNOWN\_PPG**, **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_KNOWN\_PPG**, **SECROLE\_ANY\_PUSH\_SOURCE**, **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**, **SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**, and **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**.**Note** IMSI-based NETWPIN and USERNETWPIN may not work for dual SIM phones. The OMA-CP authentication provider only uses the IMSI from executor 0 (the current, active data SIM) when hashing these messages. OMA-CP payloads targeting executor 1 are rejected by the phone. For more information about executors, see Dual SIM. |
| OMACP &gt; UserpinRoles | (Window 10, version 1709 and earlier only) Select a policy role to specify whether the OMA user PIN or user MAC signed message will be accepted. OMA Client Provisioning User PIN policy determines whether the OMA user PIN or user MAC signed message will be accepted. The message's role mask and the policy's role mask are combined using the AND operator. If the result is non-zero, then the message is accepted. Available roles are: **SECROLE\_OPERATOR\_TIPS**, **SECROLE\_KNOWN\_PPG**, **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_KNOWN\_PPG**, **SECROLE\_ANY\_PUSH\_SOURCE**, **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**, **SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**, and **SECROLE\_OPERATOR\_TPS\_OR\_SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**. |
| SISL &gt; ServiceIndicationRoles | Specify the security roles that can accept SI messages. Service Indication (SI) Message policy indicates whether SI messages are accepted by specifying the security roles that can accept SI messages. An SI message is sent to the phone to notify users of new services, service updates, and provisioning services. Available roles are: **SECROLE\_KNOWN\_PPG**, **SECROLE\_ANY\_PUSH\_SOURCE**, and **SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**. |
| SISL &gt; ServiceLoadingRoles | Specify the security roles that can accept SL messages. Service Loading (SL) Message policy indicates whether SL messages are accepted by specifying the security roles that can accept SL messages. An SL message downloads new services or provisioning XML to the phone. Available roles are: **SECROLE\_KNOWN\_PPG**, **SECROLE\_ANY\_PUSH\_SOURCE**, and **SECROLE\_KNOWN\_PPG\_OR\_SECROLE\_ANY\_PUSH\_SOURCE**. |
| WSP &gt; WSPPushAllowed | Indicates whether Wireless Session Protocol (WSP) notifications from the WAP stack are routed. |

## TrustedProvisioningSource

In **PROVURL**, enter the URL for a Trusted Provisioning Server (TPS).
