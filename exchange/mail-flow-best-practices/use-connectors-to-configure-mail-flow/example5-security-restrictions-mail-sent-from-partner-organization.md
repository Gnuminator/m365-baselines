---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example5-security-restrictions-mail-sent-from-partner-organization
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4R+6sOuQDMWdOLUXuId0W+T98r8="
last_modified: Sat, 05 Dec 2026 03:52:55 GMT
learn_updated_at: 2026-08-03T22:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/example5-security-restrictions-mail-sent-from-partner-organization
sha256: 5fd0e3dfa26baa7de90b33445e68b99f06385c7fa0873944945c1d86a1e43f82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Example 5 - Require that all mail sent from your partner organization IP address or address range is encrypted using TLS

To identify your partner organization by IP address in the New EAC, use the options during setup as shown in the following screenshot:

![Screenshot that shows the screen on which the mails by partner organization are identified by IP address of the sender.](../../exchangeonline/media/identify-partner-by-ip-address.png)

Add the requirement for TLS encryption by using the following setting:

![Screenshot that shows the screen on which IP addresses by which Partner organization will be identified is set.](../../exchangeonline/media/configuring-receipt-from-specific-ip-address.png)

To identify your partner organization by IP address in the Classic EAC, use the options during setup as shown in the following screenshots:

![Screenshot that shows to choose the IP address to identify your partner organization.](../../exchangeonline/media/d5d54819-2e69-4f76-be37-ba701876beb6.png)

![Screenshot that shows to enter your partner organization's IP address.](../../exchangeonline/media/4ad3f410-e49b-4c92-82f5-8a8a6ab9535c.png)

Add the requirement for TLS encryption by using the following setting:

![Screenshot that shows to choose TLS to encrypt email from partner organization.](../../exchangeonline/media/0de0e09c-8420-419f-87fc-cf66f10098ec.png)

When you set these restrictions, all mails from your partner organization sent from the IP address or address range you specify must be sent using TLS. Any mail that doesn't meet this restriction will be rejected.
