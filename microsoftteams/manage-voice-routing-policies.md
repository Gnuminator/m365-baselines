---
source: https://learn.microsoft.com/microsoftteams/manage-voice-routing-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oczBlywKQ5JnKK1D3NVKrPCm3I8="
last_modified: Fri, 04 Dec 2026 08:59:11 GMT
learn_updated_at: 2026-09-28T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-voice-routing-policies
sha256: df734d7d93f71a242baec0863f1944ba1c4bb740e21366d9e4b90a747ec6ab5f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage call routing policies for Direct Routing - Microsoft Teams

If you've deployed [Direct Routing](direct-routing-landing-page) in your organization, you use call routing policies to allow Teams users to receive and make phone calls to the Public Switched Telephone Network (PSTN) using your on-premises telephony infrastructure.

A call routing policy (also called a voice routing policy) is a container for PSTN usage records. You create and manage voice routing policies by going to **Voice** &gt; **Voice routing policies** in the Microsoft Teams admin center or by using Windows PowerShell.

You can use the global (Org-wide default) policy or create and assign custom policies. Users will automatically get the global policy unless you create and assign a custom policy. Keep in mind that you can edit the settings in the global policy but you can't rename or delete it.

It's important to know that assigning a voice routing policy to a user doesn't enable them to make PSTN calls in Teams. You'll also need to enable the user for Direct Routing and complete other configuration steps. To learn more, see [Configure Direct Routing](direct-routing-configure).

## Create a custom call routing policy

### Use the Microsoft Teams admin center

1. In the left navigation of the Microsoft Teams admin center, go to **Voice** &gt; **Voice routing policies**, and then select **Add**.
2. Enter a name and description for the policy.
3. Under **PSTN usage records**, select **Add PSTN usage**, and then select the records that you want to add. If you need to create a new PSTN usage record, select **Add**.
4. If you added multiple PSTN usage records, arrange them in the order that you want.
5. When you're done, select **Apply**.
6. Select **Save**.

### Use PowerShell

See [New-CsOnlineVoiceRoutingPolicy](/en-us/powershell/module/teams/new-csonlinevoiceroutingpolicy).

## Edit a call routing policy

### Use the Microsoft Teams admin center

You can edit the global policy or any custom policies that you create.

1. In the left navigation of the Microsoft Teams admin center, go to **Voice** &gt; **Voice routing policies**.
2. Select the policy by clicking to the left of the policy name, and then select **Edit**.
3. Select **Add/remove PSTN usage records**, make the changes that you want, and then select **Save**.

### Use PowerShell

See [Set-CsOnlineVoiceRoutingPolicy](/en-us/powershell/module/teams/set-csonlinevoiceroutingpolicy).

## Assign a custom call routing policy to users

You can assign a policy directly to users, either individually or at scale through a batch assignment (if supported for the policy type), or to a group that the users are members of (if supported for the policy type).

To learn about the different ways that you can assign policies to users, see [Assign policies to your users in Teams](policy-assignment-overview).

See also [Grant-CsOnlineVoiceRoutingPolicy](/en-us/powershell/module/teams/grant-csonlinevoiceroutingpolicy).
