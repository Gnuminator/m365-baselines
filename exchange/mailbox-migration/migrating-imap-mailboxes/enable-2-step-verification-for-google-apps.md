---
source: https://learn.microsoft.com/exchange/mailbox-migration/migrating-imap-mailboxes/enable-2-step-verification-for-google-apps
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "HM+yhDB7I0VOkklAfRjfC+B04TA="
last_modified: Thu, 10 Dec 2026 01:10:20 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/migrating-imap-mailboxes/enable-2-step-verification-for-google-apps
sha256: fabd36c190eb3e3bacfc8ae621bc8b9dfb927deed95c5c005d806b456f1e061c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable 2-step verification for your Google apps users in Exchange Online

If you want to migrate email for your Google app users to Microsoft 365 or Office 365, the users need to create an app password that you use together with their Google apps password to connect to their Gmail. Before they can create an app password, you have to allow them to turn on two-step verification in the Google Admin console.

## Enable two-step verification

In order for your users to create an app password, they have to first enable two-step verification.

**To enable two-step verification for your Google apps domain**

1. Sign in to the Google Admin console.
2. On the console, choose **Security**.

    ![In the Google Admin console choose Security.](../../exchangeonline/mailbox-migration/media/f0c0536d-527c-419d-b0c8-02e452fb4b4d.png)
3. On the **Security** page, choose **Basic settings**.

    ![On the Security page choose Basic settings.](../../exchangeonline/mailbox-migration/media/ff1dd30f-6e45-43ca-9fd0-ed7de9e12131.png)

    And then check the check-box next to **Allow users to turn on 2-step verification**.

    ![Check Allow users to turn on 2-step verification.](../../exchangeonline/mailbox-migration/media/e7870fee-90c5-47c8-8428-4130bf4c951c.png)
4. Your users can now turn on two-step verification and create an app password as described here: [Prepare your Gmail account for connecting to Outlook and Microsoft 365 or Office 365](prepare-gmail-or-g-suite-accounts).
