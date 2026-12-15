---
source: https://learn.microsoft.com/microsoftteams/manage-teams-in-modern-portal
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iZALWC9BoYcbglcTtFdxW4xXQaQ="
last_modified: Wed, 09 Dec 2026 12:55:22 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-teams-in-modern-portal
sha256: fb3520d95b1ccfb4238eb2e6fa3755ff76c2c7b522fa5566a7ab3a072e8eae63
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage teams in the Microsoft Teams admin center - Microsoft Teams

This article provides an overview of the management tools for Teams in the Microsoft Teams admin center.

As an admin, you may need to view or update the teams in your organization, or you might need to perform remediation actions such as assigning owners for ownerless teams. You can manage teams through both the Teams PowerShell module and the Teams admin center. You can access the admin center at https://admin.teams.microsoft.com. For full administration capabilities using these two toolsets, you should make sure that you're assigned one of the following roles:

- Global administrator
- Teams administrator
- Teams Reader (Read-Only View, Note: Currently this role will need a Teams license to be assigned to access the Manage Teams & Channel Section)

You can learn more about admin roles in Teams in [Use Microsoft Teams admin roles to manage Teams](using-admin-roles), and you can read more about how to use the PowerShell cmdlets for managing teams in the [Microsoft Teams cmdlet reference](/en-us/powershell/teams/).

## Teams overview grid

Management tools for teams are under the **Teams** node in the Microsoft Teams admin center. (In the admin center, select **Teams** &gt; **Manage teams**.) This page provides a view of all the teams in your organization.

![Screenshot of the Teams overview grid.](media/manage-teams-in-modern-portal-grid.png)

The grid displays the following properties:

- **Team name**
- **Standard channels** - a count of the standard channels in the team.
- **Private channels** - a count of the private channels in the team.
- **Shared channels** - a count of the shared channels in the team.
- **Team members** - a count of total users, including owners, members, and guests for the team.
- **Owners** - a count of owners for this team.
- **Guests** - a count of Microsoft Entra B2B guests who are members of this team.
- **Privacy** - whether the team is public or private.
- **Status** - the [Archived](https://support.office.com/article/dc161cfd-b328-440f-974b-5da5bd98b5a7) or Active status or Expiring status for this team.
- **Description** - the description of the team.
- **Sensitivity** - the sensitivity label associated with the team. (This column may be called *classification* if you haven't set up sensitivity labels.)
- **GroupID** - the unique ID for the Microsoft 365 group associated with the team.
- **Expiration date** - the date the team is scheduled to expire if the team has an [expiration policy](/en-us/microsoft-365/solutions/microsoft-365-groups-expiration-policy).

If you don't see all these properties in the grid, select the **Edit columns** icon. In the **Edit columns** pane, you can use the toggles to turn on or turn off columns in the grid. When you're finished, select **Apply**.

### Add a team

To add a new team, click **Add**. In the **Add a new team** pane, give the team a name and description, set whether you want to make it a private or public team, and set the sensitivity if needed.

This video shows the steps to create a new team and a channel for them.

### Edit a team

To edit team-specific settings, select the team by clicking to the left of the team name, and then select **Edit**. To edit the membership (or) channel setup, clicking on the team will navigate you to the Team's Profile (details) page.

This video shows the steps to view and edit the details of an existing team.

### Archive a team

[Archiving a team](archive-or-delete-a-team) puts the team into read-only mode within Teams. To archive a team, select the team by clicking to the left of the team name, and then select **Archive**.

### Restore deleted teams

![Screenshot of the Manage teams page in the Teams admin center, showing the View deleted teams option.](media/manage-teams-in-modern-portal/image.png)

To restore a deleted team in the Teams admin center, do the following:

1. Go to the **[Teams Admin center](https://admin.teams.microsoft.com/)** &gt; **Teams** &gt; **Manage teams** and click on the View deleted team option on the top right corner.
2. Select the team that you want to restore from the list, and then click **Restore**. You can also select multiple teams and restore them.

Note

It might take some time for the team to appear in the **Manage Teams** list. Select **Refresh** to refresh the list.

### Renew an expiring team

To renew an expiring team in the Teams admin center, do the following:

1. Go to the **[Teams Admin center](https://admin.teams.microsoft.com/)** &gt; **Teams** &gt; **Manage teams**.
2. Select **Filter**, and in the **Filter** section, do the following:

    1. Select **Match all these conditions**.
    2. Choose the **Expiration Date** and select one of values from the list (for example: in the next 7 days, in the next 14 days, or in the next 30 days).
    3. Click **Apply**.
3. Select the expiring team that you want to renew, select **Renew**, and then select **Confirm**.

Note

If you do not find the team's detail updated immediately, select **Refresh**. Note that it might take some time for the team's details and expiration date to get updated.

## Team profiles

You can navigate to the team profile page (Team details page) of any team from the main teams overview grid by clicking on the team name. The team profile page shows the Membership details (members, owners, and guests) that belong to the team, as well as the team's channels (Each channel has it's own profile page to view the list of all members & shared team) and settings. From the team profile page, you can:

- Add or remove members and owners to the team (or) each individual channel.
- Add or remove channels (note that you can't remove the General channel or update the membership for standard channels).
- Change team settings.

On the team's profile page, you can select **Edit** and change the following elements of a team:

- **Team name**
- **Description**
- **Privacy** - set whether the team is public or private.
- **Sensitivity** - set the sensitivity label for the team.
- **Member permissions** - set how members interact with messages, channels, and apps.
- **Guest permissions** - set whether guests can add or remove channels.
- **Fun settings** - set whether team members can use giphys, stickers, and memes.

The changes that you make to a team are logged. If you're modifying Microsoft 365 group settings (changing the name, description, photo, privacy, sensitivity, or team members), the changes are attributed to you through the audit pipeline. If you're performing actions against Teams-specific settings, your changes are tracked and attributed to you in the General channel of the team.
