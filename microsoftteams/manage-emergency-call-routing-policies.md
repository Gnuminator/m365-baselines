---
source: https://learn.microsoft.com/microsoftteams/manage-emergency-call-routing-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BnunAU/cKsyD6geTGNGx2LKbOuk="
last_modified: Fri, 04 Dec 2026 08:59:01 GMT
learn_updated_at: 2026-09-25T02:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-emergency-call-routing-policies
sha256: 10f693370f35cb78b829c9162dc747fa2c4e1a4fb6cae78fa29930067df507c5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage emergency call routing policies for Direct Routing - Microsoft Teams

If you deployed [Direct Routing](direct-routing-landing-page) in your organization, you can use emergency call routing policies in Microsoft Teams to set up emergency numbers and specify how emergency calls are routed. An emergency call routing policy determines whether enhanced emergency services are enabled for users who are assigned the policy, the numbers used to call emergency services (for example, 911 in the United States), and how calls to emergency services are routed.

Note

These call routing policies are used to identify emergency numbers and PSTN routes for Direct Routing. When Shared Calling is in use with Calling Plans and Operator Connect, these policies are only used to identify emergency numbers. For more information, see [Configure Shared Calling](shared-calling-setup).

You manage emergency call routing policies by going to **Voice** &gt; **Emergency policies** in the Microsoft Teams admin center or by using Windows PowerShell. The policies can be assigned to users and [network sites](cloud-voice-network-settings).

For users, you can use the global (Org-wide default) policy or create and assign custom policies. Users automatically get the global policy unless you create and assign a custom policy. Keep in mind that you can edit the settings in the global policy but you can't rename or delete it. For network sites, you create and assign custom policies.

If you assigned an emergency call routing policy to a network site and to a user assigned a Direct Routing number and if that user is at that network site, the policy assigned to the network site overrides the policy assigned to the user.

Note

If Shared Calling for Calling Plans or Operator Connect is configured in the same tenant with Direct Routing, site assigned emergency call routing policies can't be used.

## Create a custom emergency call routing policy

### Using the Teams admin center

1. In the left navigation of the Teams admin center, go to **Voice** &gt; **Emergency policies**, and then select the **Call routing policies** tab.
2. Select **Add**.
3. Enter a name and description for the policy.
4. To enable dynamic emergency calling, turn on **Dynamic emergency calling**. When dynamic emergency calling is enabled, Teams retrieves policy and location information from the service and includes that information as part of the emergency call.
5. Define one or more emergency numbers. Under **Emergency numbers**, select **Add**, and then do the following:

    1. **Emergency dial string**: Enter the emergency dial string. This dial string indicates that a call is an emergency call and the route pattern must match this dial string exactly.
        Note

        For Direct Routing, Teams clients no longer send emergency calls with a "+" in front of the emergency dial string. Be sure the voice route pattern to match an emergency dial string reflects this change.
    2. **Emergency dial mask**: For each emergency number, you can specify zero or more emergency dial masks. A dial mask is the number that you want to translate into the value of the emergency dial string. A dial mask allows for alternate emergency numbers to be dialed and still have the call reach emergency services. For example, you add 112 as the emergency dial mask, which is the emergency service number for most of Europe, and 911 as the emergency dial string. A Teams user from Europe who is visiting might not know that 911 is the emergency number in the United States, and when they dial 112, the call is made to 911. To define multiple dial masks, separate each value by a semicolon. For example, 112;212.
    3. **PSTN usage record**: Select the Public Switched Telephone Network (PSTN) usage record. The PSTN usage record is used to determine which route is used to route emergency calls from users who are authorized to use them. The route associated with this usage should point to a Session Initiation Protocol (SIP) trunk dedicated to emergency calls or to an Emergency Location Identification Number (ELIN) gateway that routes emergency calls to the nearest Public Safety Answering Point (PSAP).

    Note

    Dial strings and dial masks must be unique within a policy. This means that for a policy, you can define multiple emergency numbers and you can set multiple dial masks for a dial string, but each dial string and dial mask must only be used one time. PSTN usages should not be added for policies assigned to Shared Calling users for Calling Plans or Operator Connect.
6. Select **Save**.

### Using PowerShell

See [New-CsTeamsEmergencyCallRoutingPolicy](/en-us/powershell/module/teams/new-csteamsemergencycallroutingpolicy).

## Edit an emergency call routing policy

### Using the Teams admin center

You can edit the global policy or any custom policies that you create.

1. In the left navigation of the Teams admin center, go to **Voice** &gt; **Emergency policies**, and then select the **Call routing policies** tab.
2. Select the policy by clicking to the left of the policy name, and then select **Edit**.
3. Make the changes that you want, and then select **Save**.

### Using PowerShell

See [Set-CsTeamsEmergencyCallRoutingPolicy](/en-us/powershell/module/teams/set-csteamsemergencycallroutingpolicy).

## Assign a custom emergency call routing policy to users

You can assign a policy directly to users, either individually or at scale through a batch assignment (if supported for the policy type), or to a group that the users are members of (if supported for the policy type).

To learn about the different ways that you can assign policies to users, see [Assign policies to your users in Teams](policy-assignment-overview).

See also [Grant-CsTeamsEmergencyCallRoutingPolicy](/en-us/powershell/module/teams/grant-csteamsemergencycallroutingpolicy).

## Assign a custom emergency call routing policy to a network site

### Using the Teams admin center

You can assign the global policy or any custom policies that you create.

1. In the left navigation of the Teams admin center, go to **Locations** &gt; **Network topology**, and select the **Network sites** tab.
2. Select the site by clicking to the left of the name, and then select **Edit**.
3. Under **Emergency call routing policy**, select the policy, and then select **Save**.

### Using PowerShell

Use the [Set-CsTenantNetworkSite](/en-us/powershell/module/teams/set-cstenantnetworksite) cmdlet to assign an emergency call routing policy to a network site.

This example shows how to assign a policy called Emergency Call Routing Policy 1 to the Site1 site.

```PowerShell
Set-CsTenantNetworkSite -identity "site1" -EmergencyCallRoutingPolicy "Emergency Call Routing Policy 1"
```
