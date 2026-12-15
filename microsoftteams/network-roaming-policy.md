---
source: https://learn.microsoft.com/microsoftteams/network-roaming-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "s81ABcoivOtJ//6v5TaJqkBRUZ0="
last_modified: Fri, 04 Dec 2026 08:59:15 GMT
learn_updated_at: 2026-03-30T22:42:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/network-roaming-policy
sha256: 4e963c18775160c9732f535fca5e97f0e70cda10aed18e91a2b1b4078c9495ce
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Network roaming policy - Microsoft Teams

In addition to managing video and media settings with meeting policies, you can dynamically control the use of the following attributes used by the Microsoft Teams client:

- IP video
- Media bit rate

The **TeamsNetworkRoamingPolicy** policy enables you to assign settings to network sites. The Teams client dynamically picks up the settings based on which network site it connects to. When the Teams client signs in from a network site with a roaming policy assigned, that policy is used. If there's no policy assigned, the values set in the meeting policy are used.

For more information about meeting policy audio and video settings, see [Meeting policy settings for audio and video](meeting-policies-audio-and-video).

## Configure TeamsNetworkRoamingPolicy

To configure **TeamsNetworkRoamingPolicy**, use the following PowerShell cmdlets:

- [Get-CsTeamsNetworkRoamingPolicy](/en-us/powershell/module/teams/get-csteamsnetworkroamingpolicy)
- [New-CsTeamsNetworkRoamingPolicy](/en-us/powershell/module/teams/new-csteamsnetworkroamingpolicy)
- [Set-CsTeamsNetworkRoamingPolicy](/en-us/powershell/module/teams/set-csteamsnetworkroamingpolicy)
- [Remove-CsTeamsNetworkRoamingPolicy](/en-us/powershell/module/teams/remove-csteamsnetworkroamingpolicy)

**TeamsNetworkRoamingPolicy** contains the following parameters:

- `AllowIPVideo` - This setting controls whether video can be turned on in meetings hosted by a user and in 1:1 and group calls started by a user.
- `MediaBitRateKb` - This setting determines the total average media bit rate for audio, video, and video-based app sharing transmissions in calls and meetings for the user.

After you configure the policy, assign it to one or more network sites by using the [Set-CsTenantNetworkSite](/en-us/powershell/module/teams/set-cstenantnetworksite) cmdlet as follows:

```PowerShell
 Set-CsTenantNetworkSite -Identity Burlington -NetworkRoamingPolicy LowBandwidthSite
```

To remove a policy from a network site, use the following cmdlet:

```PowerShell
 Set-CsTenantNetworkSite -Identity Burlington -NetworkRoamingPolicy $null
```

To enable the network roaming policy for users who aren't enterprise voice enabled, you must also enable the AllowNetworkConfigurationSettingsLookup setting in [Teams Meeting Policy](/en-us/powershell/module/teams/Set-csteamsmeetingpolicy). This setting is off by default.

For more information about creating network sites, see [Network settings for cloud voice features](cloud-voice-network-settings).

## Examples

```PowerShell
New-CsTeamsNetworkRoamingPolicy -Identity LowBandwidthSite -AllowIPVideo $false -MediaBitRateKb 1000
```

```PowerShell
Set-CsTenantNetworkSite -Identity Burlington -NetworkRoamingPolicy LowBandwidthSite
```

## Supported clients

- Windows
- macOS desktop
