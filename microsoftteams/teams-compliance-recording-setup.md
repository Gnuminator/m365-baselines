---
source: https://learn.microsoft.com/microsoftteams/teams-compliance-recording-setup
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9BdJK+bt+z05xrhF5O8oNgYmVVg="
last_modified: Fri, 04 Dec 2026 05:34:19 GMT
learn_updated_at: 2026-07-20T22:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-compliance-recording-setup
sha256: c8da698747a9ac384248cbf306885a8173393f84c2235f46a337dc0df382ec4d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up compliance recording in Microsoft Teams - Microsoft Teams

To use a compliance recording solution with Microsoft Teams, admins must create a compliance recording application instance and configure compliance recording policies. These policies determine which users are recorded and which recorder is used for their communications in Teams calls, meetings, and events.

This article describes how to create an application instance, create a compliance recording policy, and assign the policy to users.

## Create a compliance recording application instance

Create an application instance in your tenant.

```powershell
New-CsOnlineApplicationInstance -UserPrincipalName cr.instance@contoso.onmicrosoft.com -DisplayName ComplianceRecordingBotInstance -ApplicationId fcc88ff5-a42d-49cf-b3d8-f2e1f609d511
```

Example results

- RunspaceId : 4c13efa6-77bc-42db-b5bf-bdd62cdfc5df
- ObjectId : 5069aae5-c451-4983-9e57-9455ced220b7
- TenantId : 5b943d7c-5e14-474b-8237-5022eb8e0dc9
- UserPrincipalName : cr.instance@contoso.onmicrosoft.com
- ApplicationId : fcc88ff5-a42d-49cf-b3d8-f2e1f609d511
- DisplayName : ComplianceRecordingBotInstance
- PhoneNumber :

```powershell
Sync-CsOnlineApplicationInstance -ObjectId 5069aae5-c451-4983-9e57-9455ced220b7
```

Contact your compliance recording provider to get their application Id.

## Create and manage your compliance recording policy

Once a compliance recording solution is in place, you can create and assign recording policies to control which users are recorded and which recorder is used for each user. Recorders are automatically invited to participate in conversations based on the configuration of these policies when a communication interaction takes place.

Use [Microsoft Teams PowerShell](teams-powershell-overview) to manage compliance recording policies. You can apply policies at the tenant, per-user, and security group level for your organization. For more information, see the Microsoft Learn articles on [meeting policies](meeting-policies-overview), [calling policies](teams-calling-policy), and [policy assignment to groups](assign-policies-users-and-groups#assign-a-policy-to-a-group).

1. Create a compliance recording policy.

    ```powershell
    New-CsTeamsComplianceRecordingPolicy -Identity TestComplianceRecordingPolicy -Enabled $true -Description "Test policy created by tenant admin"
    ```

    Example results

    - Identity : Global
    - ComplianceRecordingApplications : {}
    - Enabled : True
    - WarnUserOnRemoval : True
    - Description : Test policy created by tenant admin

    ```powershell
    Set-CsTeamsComplianceRecordingPolicy -Identity TestComplianceRecordingPolicy `
    -ComplianceRecordingApplications @(New-CsTeamsComplianceRecordingApplication -Id 5069aae5-c451-4983-9e57-9455ced220b7 -Parent TestComplianceRecordingPolicy)
    ```

    See [Set-CsTeamsComplianceRecordingPolicy](/en-us/powershell/module/teams/set-csteamscompliancerecordingpolicy).
2. Assign the compliance recording policy to a user.

    ```powershell
    Grant-CsTeamsComplianceRecordingPolicy -Identity testuser@contoso.onmicrosoft.com -PolicyName TestComplianceRecordingPolicy
    ```

    See [Grant-CsTeamsComplianceRecordingPolicy](/en-us/powershell/module/teams/grant-csteamscompliancerecordingpolicy).

    ```powershell
    Get-CsOnlineUser testuser@contoso.onmicrosoft.com | select SipAddress, TenantId, TeamsComplianceRecordingPolicy | fl
    ```

    Example

    - UserPrincipalName : testuser@contoso.onmicrosoft.com
    - TenantId : 5b943d7c-5e14-474b-8237-5022eb8e0dc9
    - TeamsComplianceRecordingPolicy : TestComplianceRecordingPolicy
