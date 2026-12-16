---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example4-security-restrictions-mail-sent-from-partner-organization
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "3lYu/65WBgshVy8TMScfsBlq9to="
last_modified: Sat, 05 Dec 2026 03:52:55 GMT
learn_updated_at: 2026-08-03T22:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example4-security-restrictions-mail-sent-from-partner-organization
sha256: 81901fb4cd2c06647855f2ef6a58607b2718aa34f2082729ddb66f89dfc9997d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Example 4 - Require that all email sent to your organization from the internet is sent from a specific IP address (third-party email service scenario)

Mail flow from a third-party email service to Microsoft 365 or Office 365 works without a connector. However, in this scenario, you can optionally use a connector to restrict all mail delivery to your organization. If you use the settings described in this example, they'll apply to *all email sent to your organization*. When all emails sent to your organization come from a single third-party email service, you can optionally use a connector to restrict all mail delivery; only mails sent from a single IP address or address range will be delivered.

Note

Ensure you identify the full range of IP addresses that your third-party email service sends mails from. If you miss an IP address, or if one gets added without your knowledge, some mails won't be delivered to your organization.

You can apply this restriction in the New EAC and Classic EAC.

## New EAC

In the New EAC, to restrict all mails sent to your organization from a specific IP address or address range, use the options during setup as shown in the following screenshots:

![Screenshot that shows the screen on which there's a configuration to apply the settings globally.](../../exchangeonline/media/specific-internet-ip-address.png)

![Screenshot that shows the screen on which the your partner organization's IP address range is defined](../../exchangeonline/media/configuring-receipt-from-specific-ip-address.png)

## Classic EAC

In the Classic EAC, to restrict all mails sent to your organization from a specific IP address or address range, use the options during setup as shown in the following screenshots:

![Screenshot that shows to choose to use the sender's domain name.](../../exchangeonline/media/3b3b0cc6-3928-4cab-a022-436821f9d559.png)

![Screenshot that shows to enter &quot;*&quot; to apply settings to all sender domains.](../../exchangeonline/media/1be173e2-1c57-4d5d-9bb7-f353c1c29e1f.png)

![Screenshot that shows to enter your partner organization's IP address range.](../../exchangeonline/media/3a6896f0-3a60-4ef7-91e1-7cf7f24a8bc4.png)

When you set these restrictions, all mails sent to your organization will be from a specific IP address range. Any internet email that doesn't originate from this IP address range will be rejected.
