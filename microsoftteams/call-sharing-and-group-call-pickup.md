---
source: https://learn.microsoft.com/microsoftteams/call-sharing-and-group-call-pickup
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Fnnxpfr7ADARljho99BXWh3A6I8="
last_modified: Fri, 04 Dec 2026 03:45:40 GMT
learn_updated_at: 2026-03-25T20:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/call-sharing-and-group-call-pickup
sha256: 90f853ddcbe7d4de83020b51a1e5e9d9e9d5dc5a3f0806e7165786ddee3fe67e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Call sharing and group call pickup - Microsoft Teams

The call sharing and group call pickup features of Microsoft Teams let users share their incoming calls with colleagues so that the colleagues can answer calls that occur while the user is unavailable.

Group call pickup is less disruptive to recipients than other forms of call sharing because users can configure how they want to be notified of an incoming shared call, and they can decide whether to answer it. The order in which members of the call group are notified about the incoming call can be specified as simultaneous or in order (with 5 or less members).

Important

Users, the call group owner, and members of the call group must be in Teams Only deployment mode. For more details on Teams deployment modes, see [Understand Microsoft Teams and Skype for Business coexistence and interoperability](teams-and-skypeforbusiness-coexistence-and-interoperability).

## License required

Users must be assigned a Microsoft Teams Phone license to set up and use call sharing and group call pickup. For additional details on the licensing model, see [Here's what you get with Teams Phone](/en-us/MicrosoftTeams/here-s-what-you-get-with-phone-system).

## Limitations

- A user can only own one call group.
- Each call group can have up to 25 users.
- A user can be a member of up to 25 call groups.
- If you add more than five members to a call group, the ring order automatically switches to "Everyone at once."

Mobile devices are only notified if they're set for "banner" and "ring."

SIP Devices only support the "ring" and "mute" notification modes for group call pickup. For "banner" the notification is suppressed because SIP Gateway doesn't support alerting without ringing.

## Enable the use of group call pickup

You enable call groups by configuring the **TeamsCallingPolicy AllowCallGroups** setting for a user. You can use Teams admin center or PowerShell. When enabled, the user can configure their call groups in the Teams client.

Important

When you turn off call groups for users, you must clean up the call group relationships for users in the Teams admin center to avoid incorrect call routing.

## Use Teams admin center

You can use the Teams admin center to configure group call pickup for your users.

To configure immediate call forward settings:

1. In the Teams admin center, go to **Users** &gt; **Manage users** and select a user.
2. On the user details page, go to the **Voice** tab.
3. Under **Call answering rules**, you can select either:

    - **Ring user's devices** and select **Group call pickup** from the **Also allow** dropdown. You can also select **Group call pickup** from the **If unanswered** dropdown.
    - **Be immediately forwarded** and select **Group call pickup** from the **Call forward type** dropdown
4. Select **Manage call group** and select **Add people** to add the appropriate users to the call group.
5. For each user in the call group, select the type of notification that you want the user to see when they get an incoming call. **Ring** is the default notification type.
6. From the dropdown, select the appropriate call group order.
7. Select **Save**.

## Use PowerShell

To configure call groups for users, use the following Teams PowerShell Module cmdlets:

- [Set-CsUserCallingSettings](/en-us/powershell/module/teams/set-csusercallingsettings)
- [Get-CsUserCallingSettings](/en-us/powershell/module/teams/get-csusercallingsettings)

### PowerShell examples

The following example creates a call group for user1@contoso.com with the members user2@contoso.com and user3@contoso.com, and sets immediate call forwarding to the call group for user1@contoso.com:

```powershell
$cgm = @("sip:user2@contoso.com","sip:user3@contoso.com")
Set-CsUserCallingSettings -Identity user1@contoso.com -CallGroupOrder InOrder -CallGroupTargets $cgm
Set-CsUserCallingSettings -Identity user1@contoso.com -IsForwardingEnabled $true -ForwardingType Immediate -ForwardingTargetType Group
```

The next example shows how to update the call group of user1@contoso.com to add user5@contoso.com, and remove user6@contoso.com:

```powershell
$ucs = Get-CsUserCallingSettings -Identity user1@contoso.com
$cgt = {$ucs.CallGroupTargets}.Invoke()
$cgt.Add("sip:user5@contoso.com")
$cgt.Remove("sip:user6@contoso.com")
Set-CsUserCallingSettings -Identity user1@contoso.com -CallGroupOrder $ucs.CallGroupOrder -CallGroupTargets $cgt
```
