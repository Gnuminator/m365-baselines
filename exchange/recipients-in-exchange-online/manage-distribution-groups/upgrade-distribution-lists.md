---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-distribution-groups/upgrade-distribution-lists
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "SCEFgJSYC74V9Af19SuKGkwlEHE="
last_modified: Thu, 10 Dec 2026 01:11:36 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-distribution-groups/upgrade-distribution-lists
sha256: b171ab39eddfe8023e0024e833823364dcfdb120725ccb9b2cb665b4fa40aac0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Upgrade Distribution Lists to Microsoft 365 Groups

Tenant admins can upgrade Distribution Groups (also referred to as Distribution Lists or DL) to Microsoft 365 Groups, provided the DL matches certain conditions. In the new workflow, tenant admin can select the desired DL in Exchange admin center (EAC) and send upgrade request to DL owners. DL owner can then decide whether or not to upgrade the DL to Microsoft 365 Group. After successful conversion, the Microsoft 365 Group will have all the members of DL along with email addresses stamped on the DL.

Note

DL owners cannot directly upgrade DL to Microsoft 365 Group; the process can be initiated only by admins.

## Prerequisites

The admin must have:

1. Exchange Administrator roles assigned.
2. A mailbox.

The Distribution Group being upgraded must be eligible for upgrade. You can run the following PowerShell command to view Distribution Groups eligible for upgrade: `Get-EligibleDistributionGroupForMigration`.

## Convert an existing Distribution List to a Microsoft 365 Group

Admins can select the Distribution List and trigger an email to the owner(s) of the eligible Distribution List from the Exchange admin center. Owners of the eligible Distribution List can upgrade it to a Microsoft 365 Group by selecting it in the email. It takes a maximum of 5 to 10 minutes for the upgrade to complete. Both owners and admins can see the upgraded Distribution List in the Microsoft 365 Groups section once the upgrade is done.

To convert an existing Distribution List to a Microsoft 365 Group, do the following:

1. In the **Exchange Admin Center**, go to **Recipients** &gt; **Group** &gt; **Distribution List** and select the specific Distribution List. Admins can now see the new option "**Send upgrade request**". The email isn't sent at this stage.

    [![screenshot-of-how-to-select-the-distribution-list.](../../exchangeonline/media/select-recipients.png)](../../exchangeonline/media/select-recipients.png#lightbox)
2. If the Distribution List is eligible for an upgrade, select the owners to send this email. You can either choose all the owners or specific owners to send this email.

    [![screenshot-of-how-to-send-request-to-owner.](../../exchangeonline/media/send-request.png)](../../exchangeonline/media/send-request.png#lightbox)
3. Select **Send Request**.

    [![screenshot-of-how-to-upgrade-the-sent-request.](../../exchangeonline/media/request-sent-successfully.png)](../../exchangeonline/media/request-sent-successfully.png#lightbox)

Note

You can upgrade only cloud-managed, simple, non-nested Distribution Lists to Microsoft 365 groups. For more information, check this article: [You can't upgrade distribution lists to Microsoft 365 groups.](/en-us/exchange/troubleshoot/groups-and-distribution-lists/cannot-upgrade-distribution-lists-to-office-365-groups)

If the Distribution List isn't eligible for an upgrade. You get the following error message for such Distribution Lists.

[![screenshot-of-error-message-for-ineligible-distribution-list.](../../exchangeonline/media/error-message-dl.png)](../../exchangeonline/media/error-message-dl.png#lightbox)

The end user gets the email. And once the user selects the **Upgrade** in the email, the Distribution List gets converted to a Microsoft 365 Group.

[![screenshot-of-how-to-upgrade-request-in-email.](../../exchangeonline/media/upgrade-email.png)](../../exchangeonline/media/upgrade-email.png#lightbox)

[![screenshot-of-how-to-upgrade-the-initiated-process.](../../exchangeonline/media/upgraded-successfully.png)](../../exchangeonline/media/upgraded-successfully.png#lightbox)

Note

The email address of the Distribution List will not change when users upgrade.
