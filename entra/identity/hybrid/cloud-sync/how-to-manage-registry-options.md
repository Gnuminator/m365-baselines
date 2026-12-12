---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-manage-registry-options
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "QT1z5z680RN2eZ0KeOBt9rkJgK8="
last_modified: Tue, 08 Dec 2026 14:56:12 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-manage-registry-options
sha256: 7087c3f449018504ac80beb64a9fa6064a8c3052a30e803b8a20e0b5a92576b2
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect cloud provisioning agent: Manage registry options - Microsoft Entra ID

This section describes registry options that you can set to control the runtime processing behavior of the Microsoft Entra provisioning agent.

## Configure LDAP connection timeout

When performing LDAP operations on configured Active Directory domain controllers, by default, the provisioning agent uses the default connection timeout value of 30 seconds. If your domain controller takes more time to respond, then you might see the following error message in the agent log file:

`System.DirectoryServices.Protocols.LdapException: The operation was aborted because the client side timeout limit was exceeded.`

LDAP search operations can take longer if the search attribute isn't indexed. As a first step, if you get the aforementioned error, first check if the search/lookup attribute is [indexed](/en-us/windows/win32/ad/indexed-attributes). If the search attributes are indexed and the error persists, you can increase the LDAP connection timeout using the following steps:

1. Sign-in as Administrator on the Windows server running the Microsoft Entra provisioning agent.
2. Use the *Run* menu item to open the registry editor (regedit.exe)
3. Locate the key folder **HKEY\_LOCAL\_MACHINE\SOFTWARE\Microsoft\Azure AD Connect Agents\Azure AD Connect Provisioning Agent**
4. Right-select and select "New -&gt; String Value"
5. Provide the name: `LdapConnectionTimeoutInMilliseconds`
6. Double-select on the **Value Name** and enter the value data as `60000` milliseconds.
![LDAP Connection Timeout](media/how-to-manage-registry-options/ldap-connection-timeout.png)
7. Restart the Microsoft Entra Connect Provisioning Service from the *Services* console.
8. If you've deployed multiple provisioning agents, apply this registry change to all agents for consistency.

## Configure referral chasing

By default, the Microsoft Entra provisioning agent doesn't chase [referrals](/en-us/windows/win32/ad/referrals). You might want to enable referral chasing, to support certain HR inbound provisioning scenarios such as:

- Checking uniqueness of UPN across multiple domains
- Resolving cross-domain manager references

Use the following steps to turn on referral chasing:

1. Sign-in as Administrator on the Windows server running the Microsoft Entra provisioning agent.
2. Use the *Run* menu item to open the registry editor (regedit.exe)
3. Locate the key folder **HKEY\_LOCAL\_MACHINE\SOFTWARE\Microsoft\Azure AD Connect Agents\Azure AD Connect Provisioning Agent**
4. Right-select and select "New -&gt; String Value"
5. Provide the name: `ReferralChasingOptions`
6. Double-select on the **Value Name** and enter the value data as `96`. This value corresponds to the constant value for `ReferralChasingOptions.All` and specifies that both subtree and base-level referrals are followed by the agent.
![Referral Chasing](media/how-to-manage-registry-options/referral-chasing.png)
7. Restart the Microsoft Entra Connect Provisioning Service from the *Services* console.
8. If you've deployed multiple provisioning agents, apply this registry change to all agents for consistency.

Note

You can confirm the registry options have been set by enabling [verbose logging](how-to-troubleshoot#log-files). The logs emitted during agent startup display the config values picked from the registry.
