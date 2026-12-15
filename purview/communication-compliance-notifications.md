---
source: https://learn.microsoft.com/purview/communication-compliance-notifications
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gQGbKQoTCVl64h1/e4R6OCuC4vk="
last_modified: Wed, 09 Dec 2026 06:48:46 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/communication-compliance-notifications
sha256: 28d81f9821d444dd07c7e7ad0005cb1038a7553581f1b97cd56b0d3f9f171282
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use notification templates in Communication Compliance

Create notification templates when you want to send users an email reminder for policy matches as part of the issue resolution process. You can only send notifications to the user email address associated with the policy match that generates the specific alert for remediation. When selecting a notification template to apply to a policy violation as part of the remediation workflow, you can choose to accept the field values defined in the template or overwrite the fields as needed.

Notice templates are custom email templates where you define the following message fields in the **Communication Compliance settings** area:

| Field | Required | Details |
| --- | --- | --- |
| **Template name** | Yes | Friendly name for the notice template that you select in the notify workflow during remediation, supports text characters. |
| **Sender address** | Yes | Address of one or more users or groups that send the message to the user with a policy match, selected from the Active Directory for your subscription. |
| **CC and BCC addresses** | No | Optional users or groups to be notified of the policy match, selected from the Active Directory for your subscription. |
| **Subject** | Yes | Information that appears in the subject line of the message, supports text characters. |
| **Message body** | Yes | Information that appears in the message body, supports text or HTML values. |

#### HTML for notices

If you want to create more than a simple text-based email message for notifications, you can create a more detailed message by using HTML in the message body field of a notice template. The following example provides the message body format for a basic HTML-based email notification template:

```HTML
<!DOCTYPE html>
<html>
    <body>
        <h2>Action Required: Contoso Employee Code of Conduct Policy Training</h2>
        <p>A recent message you've sent has generated a policy alert for the Contoso Employee <a href='https://www.contoso.com'>Code of Conduct Policy</a>.</p>
        <p>You are required to attend the Contoso Employee Code of Conduct <a href='https://www.contoso.com'>training</a> within the next 14 days. Please contact <a href='mailto:hr@contoso.com'>Human Resources</a> with any questions about this training request.</p>
        <p>Thank you,</p>
        <p><em>Human Resources</em></p>
    </body>
</html>
```

Note

In Communication Compliance notification templates, the HTML href attribute implementation currently supports only single quotation marks instead of double quotation marks for URL references.
