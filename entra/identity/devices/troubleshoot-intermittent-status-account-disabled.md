---
source: https://learn.microsoft.com/entra/identity/devices/troubleshoot-intermittent-status-account-disabled
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wnCr+zjPGYVLoVFwxA0WQ68FWm8="
last_modified: Sat, 05 Dec 2026 09:53:26 GMT
learn_updated_at: 2026-09-02T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-intermittent-status-account-disabled
sha256: 7d6f3c97ac95524711b14750463a14f9eb5201996932584ab1e69c6e10feecf3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot STATUS_ACCOUNT_DISABLED in Microsoft Entra - Microsoft Entra ID

This article provides troubleshooting guidance to help you resolve potential issues with Windows devices that are Microsoft Entra hybrid joined and receive intermittent STATUS\_ACCOUNT\_DISABLED errors when users attempt to sign in or unlock the device.

## Symptoms

In a Microsoft Entra hybrid joined environment, you might occasionally receive the error message STATUS\_ACCOUNT\_DISABLED ('The user is disabled') when attempting to sign in or unlock the device.

However, the user account in question is not disabled.

The issue typically self-resolves after waiting a few minutes and trying to unlock again, or rebooting, or signing out completely and signing back in instead of trying to unlock.

In addition, you see the following events in the event log:

```text
Log:  Microsoft-Windows-AAD/Operational
Event ID 1081
Level: Error

OAuth response error: invalid_grant
Error description: AADSTS50034: The user account {user} does not exist in the
{guid} directory. To sign into this application, the account
must be added to the directory.
```

```text
Log:  Microsoft-Windows-Hello-for-Business/Operational
Event ID 7001

A user failed to sign into the device with the following information:
Username: SYSTEM  User SID: S-1-5-18
Credential Type: Software Key  Deployment Type: Cloud Trust
Software Lockout Counter: 0
Authentication Error Status: 0xC000006D  Authentication Error Substatus: 0xC0000072

 0xC000006D / 0xC0000072  = STATUS_LOGON_FAILURE / STATUS_ACCOUNT_DISABLED.
```

The issue does not occur in Entra-native deployments.

## Cause

Microsoft Entra hybrid join caches some user data locally on the Windows client. Events such as primary refresh token (PRT) expiration and VSM session key rollover can make this cache stale. Rebuilding the cache requires communication with the on-premises Active Directory domain controller. That communication can fail when:

- The computer recently resumed from hibernation.
- The computer recently resumed from a deep sleep state.
- Virtual private network (VPN) or network adapter connectivity isn't ready when the client tries to communicate with the on-premises domain controller.
- The VPN requires a user to sign in before it connects, such as when using a user VPN instead of a device VPN.

When this communication fails, the Windows client sends Microsoft Entra ID the user's Security Account Manager (SAM) account name instead of the full user principal name (UPN). Microsoft Entra ID doesn't recognize a SAM account name without the domain, so the sign-in attempt fails. The Windows client then maps Microsoft Entra error AADSTS50034 (user not found) to STATUS\_ACCOUNT\_DISABLED, which can cause confusion.

Although Microsoft may improve this behavior in future updates, it is currently viewed as by design. Microsoft recommends all future deployments be Entra-native, where this problem doesn't exist.
