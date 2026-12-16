---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/profiles-and-accounts/add-shared-mailbox-as-additional-account
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "UO+BefDCasOwIdWvaPrZ2kNR7J8="
last_modified: Fri, 04 Dec 2026 03:21:43 GMT
learn_updated_at: 2026-09-11T14:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/profiles-and-accounts/add-shared-mailbox-as-additional-account
sha256: 6987916a0c7059dec1944ff594aed57372b8422660508c8ef705ffb31f418eb4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add a shared mailbox as an additional account in Outlook Desktop

You can include a shared mailbox in your Microsoft Outlook profile as an automapped mailbox, an additional mailbox, or an additional account. This article discusses how to add a shared mailbox to your profile as an additional account.

Note

The following procedure applies to either a shared or regular mailbox.

1. If the shared mailbox is already included in your profile as an automapped or additional mailbox, remove it by using the applicable procedure:

    - For an automapped mailbox, [disable automapping](/en-us/outlook/troubleshoot/profiles-and-accounts/remove-automapping-for-shared-mailbox). After automapping is disabled, you might have to wait up to one hour for Microsoft Exchange to remove the automapped mailbox from your Outlook profile.

        Note

        Only an Exchange admin can disable automapping.
    - For an additional mailbox, [remove the mailbox from the list of additional mailboxes in your Outlook profile](https://support.microsoft.com/office/remove-another-person-s-mailbox-from-your-profile-7263428e-c187-47c8-9af1-75de4df5cfcd).

    This step makes sure that you don't add a second instance of the same mailbox to your Outlook profile in step 2.
2. Add the Exchange account for the shared mailbox to your Outlook profile as an additional account:

    1. Open Outlook, and then select **File** &gt; **Add Account**.
    2. Enter the email address of the mailbox, and then select **Connect**.
    3. When you're prompted to sign in, enter your email address instead of the email address of the shared mailbox, and then select **Next**.

        Note

        If the sign-in prompt doesn't let you change the email address, select **Sign in with another account** to open a new sign-in prompt, and then enter your email address instead of the email address of the shared mailbox.
    4. After you successfully authenticate, restart Outlook.

## Display event reminders for a shared mailbox

One reason that you might want to add a mailbox as an additional account is that Outlook doesn't show event reminders for a mailbox that is automapped or added as an additional mailbox. Outlook supports event reminders for a shared or regular mailbox only if you add the mailbox to your Outlook profile as an additional account.
