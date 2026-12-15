---
source: https://learn.microsoft.com/microsoftteams/events-external-presenter-join-verification
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Q/cvAAGYgsuRqaJQPpzZiF6I3R8="
last_modified: Fri, 04 Dec 2026 08:58:50 GMT
learn_updated_at: 2026-06-27T03:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/events-external-presenter-join-verification
sha256: 3b7d41d811b55431ba75397ea41779268886594818643b83e374ad9d6e7e117d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage join verification for external presenters in Teams events - Microsoft Teams

**APPLIES TO:**![Image of an X for no](/en-us/office/media/icons/cancel-teams.png)Meetings ![Image of a checkmark for yes](/en-us/office/media/icons/success-teams.png)Events

## Overview

In Teams events hosted by your organization, external presenters whose identities aren't verified are treated as anonymous users in the event. This includes external presenters who aren’t signed in with a personal Microsoft account or a work or school account.

As an admin, you can control whether anonymous and unverified external presenters must verify their identity before joining events.

### Verification required for external presenters

When verification is required:

- External presenters who have a personal Microsoft account or a work or school account are asked to sign in before they join an event.
- If they don't have an account, external presenters receive a one-time passcode in email and must enter it to join. After joining, a **Verified** label is displayed next to their name.

Organizers can control access by using the following Meeting options settings:

- **Yes verify accounts, only allowing invited presenters to join**
- **Yes verify accounts, letting uninvited users with the link join the lobby** (Default)

Note

External presenters who join by signing in with a personal Microsoft account are always placed in the lobby when verification is required.

### Verification not required for external presenters

When verification isn't required, organizers can choose whether to require verification for external presenters by using the following Meeting options settings:

- **Yes verify accounts, only allowing invited presenters to join**
- **Yes verify accounts, letting uninvited users with the link join the lobby**
- **No verification needed** (Default)

## Manage join verification for external presenters

You can use the Teams admin center or PowerShell to manage verification for external presenters.

| Teams admin center policy value | PowerShell setting value | Behavior |
| --- | --- | --- |
| Yes, verify accounts | EOTP | When organizers with this policy create events, external presenters must verify their identity before joining by signing in to their personal Microsoft account or their work or school account, or by entering a one-time email passcode. |
| No verification needed | None | **This is the default value**. When organizers with this policy create events, they can decide whether external presenters must verify their identity before joining. |

### Using the Teams admin center

1. In the left navigation of the Teams admin center, go to **Meetings** &gt; **Events policies**.
2. Select an existing policy or create a new one.
3. In the **Verify external presenters before joining an event** dropdown list, select **Yes verify accounts** or **No verification needed**.
4. Select **Save**.

### Using PowerShell

To manage verification for external presenters in events that organizers with this policy create, use the `-ExternalPresenterJoinVerification` parameter in the [CsTeamsEventsPolicy](/en-us/powershell/module/microsoftteams/set-csteamseventspolicy) PowerShell cmdlet.

To require external presenters to verify their identity before joining events created by organizers with this policy, run the following command:

```powershell
Set-CsTeamsEventsPolicy -Identity <policy name> -ExternalPresenterJoinVerification EOTP
```

To allow organizers with this policy to decide whether verification is required for external presenters in events they create, run the following command:

```powershell
Set-CsTeamsEventsPolicy -Identity <policy name> -ExternalPresenterJoinVerification None
```
