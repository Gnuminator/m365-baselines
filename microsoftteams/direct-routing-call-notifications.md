---
source: https://learn.microsoft.com/microsoftteams/direct-routing-call-notifications
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vRqowuinWbmi2usahowMGaUwAS0="
last_modified: Fri, 04 Dec 2026 08:58:45 GMT
learn_updated_at: 2026-09-28T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/direct-routing-call-notifications
sha256: bfab2531e40336f61e65cd26faee89bf0c72302a48d23ad204d9f8d68533f0bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage call notifications for Direct Routing - Microsoft Teams

This article describes how to manage call notifications for your Direct Routing users. You can configure call endpoints to both Teams and to a third-party Private Branch Exchange (PBX) or Session Border Controller (SBC). This setup is useful, for example, if you want to send a call to a user's mobile and desk phones at the same time.

In the following diagram, user Irena has two endpoints:

- A Teams endpoint
- A SIP phone connected to a third-party SBC

When a call arrives, the SBC forks the call between Direct Routing and the third-party SBC.

![Diagram showing forked Teams endpoints.](media/direct-routing-call-notification-1.png)

If the call is accepted on Fork 2 (by the third-party SBC), Teams generates a “Missed Call” notification.

You can prevent the “Missed Call” notification by configuring the SBC to send a Cancel on Fork 1 as follows:

```console
Reason: SIP;cause=200;text="Call completed elsewhere"
```

The call isn't registered in the call detail records of Microsoft Teams Phone System as a successful call. The call is registered as an “Attempt” with Final SIP Code “487,” Final Microsoft subcode “540200,” and Final SIP Code Phrase “Call completed elsewhere.” (To view the call detail records, go to the Teams Admin center -&gt; **Analytics and Reports** -&gt; **Usage Reports**, and select **PSTN Usage.**)

The diagram below illustrates the SIP ladder for Fork 1, explains the call flow, and the expected REASON in the Cancel message.

![Diagram shows forked Teams endpoints.](media/direct-routing-call-notification-2.png)
