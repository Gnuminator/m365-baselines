---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/set-up-connectors-to-secure-mail-sent-from-partner-organization
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "d6+JgEB7+ILcI/ga8iY1OqLgRBI="
last_modified: Fri, 04 Dec 2026 16:45:41 GMT
learn_updated_at: 2026-08-03T22:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/set-up-connectors-to-secure-mail-sent-from-partner-organization
sha256: c9ad49066eeafdc2ee2b4ddb305c01f7c795a9415da95c99e0349ce07facfdd6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up a connector to apply security restrictions to mail sent from your partner organization to Microsoft 365 or Office 365

You can set up a connector to apply security restrictions to emails that your partner organization sends to you. The procedure to set up a connector is described as follows:

## For New EAC

1. Navigate to **Mail flow &gt; Connectors**. The **Connectors** screen appears.
2. Select **+Add a connector**. The **New connector** screen appears.

![Screenshot that shows the screen on which the process to create a connector begins.](../../exchangeonline/media/home-screen-to-add-a-new-connector.png)

1. Under **Connection from**, choose **Partner organization**.

Note

Once you select the **Partner organization** radio button under **Connection from**, the option under **Connection to** is greyed out, implying that **Office 365** is chosen by default.

![Screenshot that shows the screen on which a connector is set up to apply security restrictions.](../../exchangeonline/media/partner-to-365-new-eac.png)

1. Select **Next**. The **Connector name** screen appears.
2. Provide a name for the connector and select **Next**. The **Authenticating sent email** screen appears.
3. Choose one of the two options between **By verifying that the sender domain matches one of the following domains** and **By verifying that the IP address of the sending server matches one of the following IP addresses, which belong to your partner organization**.

Note

If you choose **By verifying that the sender domain matches one of the following domains**, you can provide the name of any one domain from the list of domains for your organization. If you have only one domain for your organization, enter its name. If you choose **By verifying that the IP address of the sending server matches one of the following IP addresses, which belong to your partner organization**, provide an IP address of any of the recipients who are part of your organization's mailbox.

1. Select **Next**. The **Security restrictions** screen appears.
2. Check the **Reject email messages if they aren't sent over TLS** checkbox.

Note

It's optional to choose the option of **And require that the subject name of the certificate that the partner uses to authenticate with Office 365 matches this domain name**. If you choose this option, enter the domain name of the partner organization.

1. Check the **Reject email messages if they aren't sent from within this IP address range** checkbox, and provide the IP address range.

Important

You can choose this option in addition to the option specified in Step 5; Else, you can choose either this option or the one in Step 5. Choosing at least one of these options is mandatory.

1. Select **Next**. The **Review connector** screen appears.
2. Review the settings you've configured, and select **Create connector**.

The connector is created.

Note

For more information, select the **Help** or **Learn More** links. In particular, see [Identifying email from your email server](/en-us/previous-versions/exchange-server/exchange-150/dn910993%28v=exchg.150%29) for help in configuring certificate or IP address settings for this connector. The wizard will guide you through the setup.

## For Classic EAC

To start the wizard, click **+**. On the first screen, choose the options as shown in the following screenshot:

![Screenshot that shows connector from partner organization to Microsoft 365 or Office 365.](../../exchangeonline/media/e6d15001-989b-48b3-a848-427b800c2a70.png)

Select **Next**, and follow the instructions in the wizard. For more information, select the **Help** or **Learn More** links. The wizard will guide you through the setup. At the end, save your connector.

Ask your partner organization to send a test email. Ensure that the email your partner organization sends will cause the connector to be applied. For example, if you specified security restrictions for mails sent from a specific partner domain, ensure they send test mail from that domain. Check that the test email is delivered to confirm that the connector works correctly.
