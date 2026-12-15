---
source: https://learn.microsoft.com/microsoftteams/teams-on-rds
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CtdXuJd21ac+gc4L/fuIKj9h0D4="
last_modified: Wed, 09 Dec 2026 13:21:06 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-on-rds
sha256: 70f309b97cd3ef7230c1c1248a0a8369c83e0afb17771f736e5299c5165026a0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Using Teams client with remote desktop services - Microsoft Teams

This article describes the requirements and limitations for using Microsoft Teams in a remote desktop services (RDS) environment. Only Windows Server 2022 and 2025 are supported.

## What is RDS?

Remote Desktop Services (RDS) is the platform of choice for building virtualization solutions for every end customer need. RDS lets you deliver individual virtualized applications, provide secure mobile and remote desktop access, and provide end users the ability to run their applications and desktops from the cloud.

RDS offers deployment flexibility, cost efficiency, and extensibility. RDS is delivered through a variety of deployment options, including Windows Server for on-premises deployments, Microsoft Azure for cloud deployments, and a robust array of partner solutions. Depending on your environment and preferences, you can set up the RDS solution for session-based virtualization, as a virtual desktop infrastructure (VDI), or as a combination of the two.

Important

Teams in a remote desktop services environment is only supported for collaboration and chat functionality. Multimedia workloads aren't supported, since they're not optimized or offloaded to the endpoint. Non-optimized calling and meeting capabilities default to server-side rendering, providing a degraded experience. We recommend customers on RDS turn off calling and meeting functionality, as explained in this article.

## Teams on RDS with chat and collaboration

If your organization wants to only use chat and collaboration features in Teams, you can set user-level policies to turn off calling and meeting functionality in Teams.

### Set policies to turn off calling and meeting functionality

Use the Microsoft Teams admin center or PowerShell to set policies. It might take some time (a few hours) for the policy changes to propagate. If you don't see changes for a given account immediately, try again in a few hours.

[**Calling polices**](teams-calling-policy): Teams includes the built-in DisallowCalling calling policy, in which all calling features are turned off. Assign the DisallowCalling policy to all users in your organization who use Teams in a virtualized environment.

[**Meeting policies**](meeting-policies-overview): Teams includes the built-in AllOff meeting policy, in which all meeting features are turned off. Assign the AllOff policy to all users in your organization who use Teams in a virtualized environment.

#### Assign policies using the Microsoft Teams admin center

To assign the DisallowCalling calling policy and the AllOff meeting policy to a user:

1. In the left navigation of the Microsoft Teams admin center, go to **Users**.
2. To choose a user, select to the left of the user name, and then select **Edit settings**.
3. Take the following steps:

    a. Under **Calling policy**, select **DisallowCalling**.

    b. Under **Meeting policy**, select **AllOff**.
4. Select **Apply**.

To assign a policy to multiple users at a time:

1. In the left navigation of the Microsoft Teams admin center, go to **Users**, and then search for the users or filter the view to show the users you want.
2. In the **✓** (check mark) column, select the users. To select all users, select the ✓ (check mark) at the top of the table.
3. Select **Edit settings**, make the changes you want, and then select **Apply**.

Or, you can also do the following steps:

1. In the left navigation of the Microsoft Teams admin center, go to the policy you want to assign. For example:

    - Go to **Voice** &gt; **Calling policies**, and then select **DisallowCalling**.
    - Go to **Meetings** &gt; **Meeting policies**, and then select **AllOff**.
2. Select **Manage users**.
3. In the **Manage users** pane, search for the user by display name or by user name, select the name, and then select **Add**. Repeat this step for each user you want to add.
4. When you're finished adding users, select **Save**.

#### Assign policies using PowerShell

The following example shows how to use the [Grant-CsTeamsCallingPolicy](/en-us/powershell/module/teams/grant-csteamscallingpolicy) to assign the DisallowCalling calling policy to a user.

```PowerShell
Grant-CsTeamsCallingPolicy -PolicyName DisallowCalling -Identity "user email id"
```

To learn more about using PowerShell to manage calling policies, see [Set-CsTeamsCallingPolicy](/en-us/powershell/module/teams/set-csteamscallingpolicy).

The following example shows how to use the [Grant-CsTeamsMeetingPolicy](/en-us/powershell/module/teams/grant-csteamsmeetingpolicy) to assign the AllOff meeting policy to a user.

```PowerShell
Grant-CsTeamsMeetingPolicy -PolicyName AllOff -Identity "user email id"
```

To learn more about using PowerShell to manage meeting policies, see [Set-CsTeamsMeetingPolicy](/en-us/powershell/module/teams/set-csteamsmeetingpolicy).
