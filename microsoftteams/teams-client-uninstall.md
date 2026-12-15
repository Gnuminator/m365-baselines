---
source: https://learn.microsoft.com/microsoftteams/teams-client-uninstall
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AAOf1oinX198jrBa4c2h5QhfMIY="
last_modified: Wed, 09 Dec 2026 13:21:06 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-client-uninstall
sha256: fc1c22e1b5d07077f6b0ad7691b4a54a5588ece9f35563e45890e7fb5fa47557
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Uninstall the Teams client - Microsoft Teams

## Remove new Teams for all users

To remove Teams from all users' computers, use the following PowerShell command:

```powershell

Remove-AppxPackage
```

PowerShell cmdlet to remove new Teams from all users on all computers:

```powershell
Get-AppxPackage *MSTeams* -AllUsers |Remove-AppxPackage -AllUsers
```

PowerShell cmdlet for an individual user without administrator privilege:

```powershell
Get-AppxPackage *MSTeams*|Remove-AppxPackage
```

Command to uninstall teams machine-wide: teamsbootstrapper.exe -x -m
