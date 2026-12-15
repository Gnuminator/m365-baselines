---
source: https://learn.microsoft.com/microsoftteams/create-manager-directs-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "EfYx/8Sn+wjfwWwQ+TmzXn8aLfk="
last_modified: Fri, 04 Dec 2026 08:58:36 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/create-manager-directs-teams
sha256: 5ec39da918f98c5d8392c1d95790c7cb31d746a43a2e00126b57a300058b6af2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create people manager teams in Microsoft Teams - Microsoft Teams

When you roll out Microsoft Teams, rather than launching with a "blank slate" (no teams or channels), we strongly recommend that you set up a base framework of teams and channels. This helps to prevent "team sprawl," where users create numerous teams when they should be creating channels in existing teams.

To help you get started with a well-designed teams and channels structure, we've created a PowerShell script that creates a team for each of your first and second line people managers, with each manager's direct reports as team members. This is a "point-in-time" script (it doesn't update your teams or channels automatically when people are added or removed from an organization). But it's a valuable tool you can use to impose some order on your Teams structure from the start.

This script reads your Microsoft Entra ID and gets a list of managers and their direct reports. It uses this list to create one team per people manager.

## How to use the PowerShell script

Start by running the [Export managers and their directs script](scripts/powershell-script-create-teams-from-managers-export-managers) (which assumes you've already run the [Connect-MgGraph](/en-us/powershell/microsoftgraph/authentication-commands) and [Connect-MicrosoftTeams](/en-us/powershell/module/teams/connect-microsoftteams) PowerShell modules). The *Export managers and their directs* script creates a tab-delimited file (ExportedManagerDirects.txt) that lists all managers with their direct reports.

Then, run the [Create new people manager teams script](scripts/powershell-script-create-teams-from-managers-new-teams). This script reads in the `ExportedManagerDirects.txt` file and creates a team for each manager, with that manager's direct reports as members. If any manager or direct isn't enabled for Teams, the script skips them and doesn't create a team.

Review the report, then rerun the script after you've turned on Teams for anybody who needs it. The script won't create a second team for any manager it's already created a team for.

For each team, the script creates a **General** and **Just for fun** channel.

## Best practices

- Ask each people manager to add your organization's crisis communications website as a tab to the **General** channel for each team.
- Check out the new Crisis Communications app by reading [Coordinate crisis communications using Microsoft Teams + Power Platform](https://techcommunity.microsoft.com/t5/microsoft-teams-blog/coordinate-crisis-communications-using-microsoft-teams-power/ba-p/1216715).
