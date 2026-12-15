---
source: https://learn.microsoft.com/windows/security/identity-protection/account-lockout-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bWweYFDIJ6SDfpQ/8DUqC7ssxcY="
last_modified: Fri, 04 Dec 2026 02:38:44 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/account-lockout-policy
sha256: 921ce77bca168785ff6e2bcea26b93a2493a1c21238b8a928f529478ffb367b6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Account lockout policy

## Account lockout policies at a glance

New devices with Windows 11 installed will have account lockout policies that are secure by default. These policies mitigate brute-force attacks such as hackers attempting to access Windows devices via the Remote Desktop Protocol (RDP).

The account lockout threshold policy is now set to 10 failed sign-in attempts by default, with the account lockout duration set to 10 minutes. The *Allow Administrator account lockout* is now enabled by default. The Reset account lockout counter after is now set to 10 minutes by default as well.

## Learn more

- [Account lockout policy](/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/account-lockout-policy)
- [Account lockout policy in the DeviceLock CSP](/en-us/windows/client-management/mdm/policy-csp-devicelock#accountlockoutpolicy)
- [Microsoft Entra smart lockout](/en-us/entra/identity/authentication/howto-password-smart-lockout)
