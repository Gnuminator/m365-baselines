---
source: https://learn.microsoft.com/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rA8hpqUVd5+pjt89sM/2QJO6l2Q="
last_modified: Thu, 10 Dec 2026 19:50:52 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-auto-attendant-template-shared-history
sha256: 46609d70698aae2d313bbd70bf7137666d31ab9231accd70d52b2339aed78e77
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Setup - Shared Call History template for Auto Attendant - Microsoft Teams

This article is for IT pros and Teams administrators who want to set up Shared Call History for auto attendants.

## Planning and licensing review

### Planning

- [Shared Call History](aa-cq-plan-shared-call-history)

### Licensing

- [Auto Attendant and Call Queue](aa-cq-reference-prerequisites-licensing#base-licensing)
- [Queues App](aa-cq-reference-prerequisites-licensing#queues-app)

## Known issues

None.

## What's new in Auto Attendant (last six months)

- December 10, 2026
    - Selecting a [male or female voice](aa-cq-setup-auto-attendant#voice) is now available through Teams admin center.
- November 16, 2026
    - Dial by name enhanced search context for [multiple users with the same name](aa-cq-setup-auto-attendant#multiple-users-with-the-same-name)
- September 29, 2026
    - [Historical reporting](aa-cq-report-historical) updated.

## Shared Call History template

The Shared Call History template is used for both call queues and auto attendants.

This Shared Call History for auto attendants article describes the auto attendant options highlighted in the following image:

[![Screenshot showing the Shared Call History template with the auto attendant portion highlighted.](media/aa-cq/aa-cq-setup-auto-attendant-shared-history.png)](media/aa-cq/aa-cq-setup-auto-attendant-shared-history.png#lightbox)

See [Shared Call History for call queues](aa-cq-setup-call-queue-template-shared-history) for details on configuring Shared Call History for call queues.

## Auto attendants - shared voicemail

Authorized users and voicemail group members can see an evolving history of shared voicemails.

Note

Authorized users and voicemail group members require Queues App to see the Shared Call History for auto attendant information.

## Shared Call History templates

A Shared Call History template defines who can see the auto attendant shared voicemail history.

The same Shared Call History template can be used across multiple auto attendants.

When a Shared Call History template is changed, all the auto attendants that reference the template are also changed.

### Create the Shared Call History template

1. In the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851), go to **Voice** &gt; **Templates and resources**.
2. Select **Templates**.
3. Select **Shared Call History** as the template type.
4. Select **Add** to create a new Shared Call History template.
5. Enter a name for the template.
6. Enter a description for the template.
7. Select the appropriate **Auto attendant and shared voicemails permissions** level.
8. Select **Save**.

### Assign the template to the auto attendant

1. In the [Teams admin center](https://go.microsoft.com/fwlink/p/?linkid=2066851), go to **Voice** &gt; **Auto attendants**.
2. Select the auto attendant you want to configure Shared Call History for.
3. At any location where calls are redirected to **Voicemail**, the **Shared Call History template** is shown.
4. Select the appropriate Shared Call History template from the dropdown.
5. Select **Submit**.

Note

It's not possible to have a different Shared Call History template on the Business hours, After hours, or Holiday call flows if the same shared voicemail destination is used.
