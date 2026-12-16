---
source: https://learn.microsoft.com/copilot/manage/faq-opal
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "UaOHu/WAhFr0PSZ1t5kDmbhdlBI="
last_modified: Fri, 04 Dec 2026 04:21:15 GMT
learn_updated_at: 2026-11-04T18:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/faq-opal
sha256: f8ff2fc48e85c4d101752ffd813e51e9f99bbda4ce22dfb037fad1e6382e6ae0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Frequently asked questions about Opal (Frontier) in Microsoft Copilot

Opal is an enterprise AI-powered capability under the Frontier program in Microsoft Copilot.

## Why does my user see the message 'You don't have access'?

Verify if the user is part of the correct security group included in the Microsoft 365 admin center setting. The owner of the security group must also be in the security group.

## Why does my user see the message 'Opal is under construction'?

Verify that you have gone through setup on the Opal admin portal. This message most frequently appears when the organization admin has not set up a Cloud PC pool.

## Why is Opal saying a website is blocked in the Cloud PC?

- Verify if the website is included in this section **Opal Admin Portal** -&gt; **Cloud PC Setup** -&gt; **Manage Access**. - Format the URL pattern using [this reference](https://go.microsoft.com/fwlink/?linkid=2095322). - Verify that the URL is correct; some authentication URLs follow different patterns than expected.

## Why can't users connect to the Cloud PC?

Make sure your users turn on pop-ups using the browser settings. Sometimes, an authentication window pops up and is required before the Cloud PC can connect.

## Why do my users see a black screen when they open a Cloud PC?

Your organization might have Windows Autopilot, or Enrollment Status Page, turned on for all devices. There's a known issue where this feature blocks Opal devices. Follow the steps described here to create a filter for Opal Cloud PCs and disable Windows Autopilot for those devices. [Create a filter for your Cloud PCs](/en-us/windows-365/enterprise/create-filter)
