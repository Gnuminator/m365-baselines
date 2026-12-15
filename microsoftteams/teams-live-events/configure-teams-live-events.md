---
source: https://learn.microsoft.com/microsoftteams/teams-live-events/configure-teams-live-events
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gua1bz3s6nBYINw8mFyGg0Ct0ms="
last_modified: Fri, 04 Dec 2026 08:59:56 GMT
learn_updated_at: 2026-07-16T17:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-live-events/configure-teams-live-events
sha256: 7f2dcf22d2c470e50e415f965902884d1d891f3245c2ef120f9fb5e9549b97be
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure live event settings in Microsoft Teams - Microsoft Teams

Important

Teams live events retired on June 30, 2026. Events scheduled before June 30, 2026 are supported through February 28, 2027. [Learn more about Teams live events retirement](https://go.microsoft.com/fwlink/?linkid=2347480).

We recommend transitioning to the unified Teams events experience, which provides a centralized way to set up and manage digital and hybrid events at scale. Organizers can use templates to schedule town halls and create events from scratch to tailor the experience. To learn more, see [Plan for Teams events](/en-us/microsoftteams/plan-events).

Teams live events settings allow you, as an admin, to manage settings for live events in your organization. You can set up a support URL and configure a third-party video distribution provider. These settings apply to all live events that are created in your organization.

![Screen shot of Teams live events settings.](../media/teams-live-events-settings-new.png)

## Add event support URL

The support URL for the event is shown to live event attendees. Add your organization's support URL so attendees can contact support during live events.

### Use the Microsoft Teams admin center to add an event support URL

1. Open the Teams admin center.
2. Go to **Meetings** &gt; **Live event settings**.
3. Under **Support URL**, enter your organization's support URL.
4. Select **Save**.

### Use PowerShell to add an event support URL

In PowerShell, the **`-SupportURL`** parameter in the **CsTeamsMeetingBroadcastConfiguration** cmdlet allows you to add a support URL for live events.

To add a support URL, use the following script:

```PowerShell
Set-CsTeamsMeetingBroadcastConfiguration -SupportURL “{your URL}”
```

## Configure a third-party video distribution provider

For information about setting up a software defined network (SDN) solution or enterprise content delivery network (eCDN) solution, see [Enterprise content delivery networks for streaming Microsoft Teams events](/en-us/microsoftteams/streaming-ecdn-enterprise-content-delivery-network).
