---
source: https://learn.microsoft.com/microsoftteams/configure-call-spam-filtering
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DgGaPeiYoN1KtMLbrCIpOQRKMBQ="
last_modified: Fri, 04 Dec 2026 08:58:18 GMT
learn_updated_at: 2026-05-06T18:22:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/configure-call-spam-filtering
sha256: e06b85712bdc38cf3922120206343fd2f189075a17c1c523b10ee8e3b6a7f2a0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure spam filtering for calls in Microsoft Teams - Microsoft Teams

In Microsoft Teams, admins can configure spam filtering for inbound calls from the Public Switched Telephone Network (PSTN). Teams can detect potential spam calls and notify users with a "Spam Likely" notification.

Spam filtering for calls isn't the same as blocking inbound calls. For more information, see [Block inbound calls](block-inbound-calls).

## Using the Teams admin center

1. Sign in to the [Microsoft Teams Admin Center](https://admin.microsoft.com/).
2. Go to **Calling Policies**.
3. Select the policy you want to edit (e.g., *Global* or a custom policy).
4. Find the **Spam Filtering** setting. This setting allows you to control the type of spam filtering available on incoming calls. This setting is on by default. This setting has three options:

    1. **On** Spam filtering is enabled. In case the call is considered as spam, the user gets a "Spam Likely" notification in Teams, filtering may include basic and captcha interactive voice response (IVR) checks.
    2. **Off** Spam filtering is disabled. No checks are performed. A "Spam Likely" notification doesn't appear.
5. Set it to the option of your choice.
6. Save changes.

## Using PowerShell

To configure spam filtering for calls in Teams, use the `-SpamFilteringEnabledType` parameter with the following cmdlets:

- [Get-CsTeamsCallingPolicy](/en-us/powershell/module/teams/get-csteamscallingpolicy)
- [New-CsTeamsCallingPolicy](/en-us/powershell/module/teams/new-csteamscallingpolicy)
- [Set-CsTeamsCallingPolicy](/en-us/powershell/module/teams/set-csteamscallingpolicy)
- [Remove-CsTeamsCallingPolicy](/en-us/powershell/module/teams/remove-csteamscallingpolicy)
- [Grant-CsTeamsCallingPolicy](/en-us/powershell/module/teams/grant-csteamscallingpolicy)

For example, this script enables spam detection for the global policy:

```powershell
Set-CsTeamsCallingPolicy -Identity Global -SpamFilteringEnabledType Enabled
```
