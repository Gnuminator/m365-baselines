---
source: https://learn.microsoft.com/exchange/policy-and-compliance/journaling/journaling-procedures
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/Kr1LQbZjNuJUAPpr2yuIP5lwTs="
last_modified: Wed, 09 Dec 2026 22:29:42 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/journaling/journaling-procedures
sha256: 0ba27a9aeaf325b0b2ee4f4d577cf48f10d198cc647c958759cba03a962b3383
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Journaling procedures in Exchange Server

**APPLIES TO:**![yes-img-16](../../exchangeserver/media/yes.png)2016 ![yes-img-19](../../exchangeserver/media/yes.png)2019 ![yes-img-se](../../exchangeserver/media/yes.png)Subscription Edition

Journaling in Exchange Server records inbound and outbound email messages. For more information, see [Journaling in Exchange Server](journaling).

This topic shows you how to configure standard journaling (journal messages for all mailboxes on a mailbox database) and premium journaling (use journal rules to specify the recipients that are journaled). Some configuration settings are available in the Exchange admin center (EAC), while others are only available in the Exchange Management Shell.

## What do you need to know before you begin?

- Estimated time to complete each procedure: 5 minutes.
- You need to be assigned permissions before you can perform this procedure(s). For more information on permissions that you need, see the "Journaling" entry in [Messaging policy and compliance permissions in Exchange Server](../../permissions/feature-permissions/policy-and-compliance-permissions).
- To learn how to open the Exchange Management Shell in your on-premises Exchange organization, see [Open the Exchange Management Shell](/en-us/powershell/exchange/open-the-exchange-management-shell).
- If you're having trouble with the **JournalingReportDNRTo** mailbox, see [Transport and Mailbox Rules in Exchange Online don't work as expected](https://support.microsoft.com/help/2829319).
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts in the Exchange admin center](../../about-documentation/exchange-admin-center-keyboard-shortcuts).

Tip

Having problems? Ask for help in the Exchange Server forum at [Exchange | Exchange Server | Management](/en-us/answers/tags/342/office-exchange-office-exchange-server-management).

## Procedures for standard journaling

Standard journaling records all messages that are sent to and received by all mailboxes on the specified mailbox database. You enable journaling by specifying the journaling mailbox for the database (the mailbox that stores the journaled messages). To disable journaling for the database, clear the value for the journaling mailbox on the mailbox database. For more information about the journaling mailbox, see [Journaling mailbox](journaling#journaling-mailbox).

Caution

Disabling journaling on a mailbox database may result in your organization being out of compliance with any applicable messaging retention policies.

### Use the EAC to enable or disable journaling on mailbox databases

1. In the EAC, go to **Servers** &gt; **Databases**.
2. Select the mailbox database, and then select **Edit** (![Edit icon.](../../exchangeserver/media/itpro_eac_editicon.png)).
3. In the mailbox database properties window that opens, select the **Maintenance** tab, and then perform one of the following procedures:

    - **Enable journaling**: Select **Browse** next to the **Journal recipient** field. In the resulting dialog box, select the mailbox where you want to store the journaled messages, and then select **OK**.
    - **Disable journaling**: Select **Remove X** next to the value in the **Journal recipient** field.

        ![Screenshot that shows the page on which you remove journal rule.](../../exchangeserver/media/e0f3cce1-60c2-4dba-9911-b5c9c6aa2d9c.png)
4. When you're finished, select **Save**.

### Use the Exchange Management Shell to enable or disable journaling on mailbox databases

To enable journaling on a mailbox database, use the following syntax:

```
Set-MailboxDatabase -Identity <MailboxDatabaseIdentity> -JournalRecipient <JournalMailboxIdentity>
```

The following example enables journaling on the mailbox database named Sales Database, and configures the mailbox named Sales Database Journal Mailbox as the journaling mailbox that stores the journaled messages.

```
Set-MailboxDatabase -Identity "Sales Database" -JournalRecipient "Sales Database Journal Mailbox"
```

To disable journaling on a mailbox database, use the following syntax:

```
Set-MailboxDatabase -Identity <MailboxDatabaseIdentity> -JournalRecipient $null
```

The following example disables journaling on the mailbox database named Sales Database.

```
Set-MailboxDatabase -Identity "Sales Database" -JournalRecipient $null
```

The following example disables journaling on all mailbox databases in the Exchange organization.

```
Get-MailboxDatabase | Set-MailboxDatabase -JournalRecipient $null
```

### How do you know this worked?

To verify that you've successfully enabled or disabled journaling on a mailbox database, use any of the following procedures:

- In the EAC, go to **Servers** &gt; **Databases** &gt; select the database &gt; **Edit** (![Edit icon.](../../exchangeserver/media/itpro_eac_editicon.png)) &gt; **Maintenance**, and verify whether the **Journal recipient** field is populated (journaling is enabled), or empty (journaling is disabled).
- In the Exchange Management Shell, run the following command to verify the value of the **JournalRecipient** property on all mailbox databases in your organization:

    ```
    Get-MailboxDatabase | Format-Table -Auto Name,JournalRecipient
    ```
- Send a message to a mailbox on the database, open the journaling mailbox in Outlook or Outlook Web App (formerly known as Outlook on the web), and verify whether the journaled message (journal report) has or hasn't been delivered to the journaling mailbox.

## Procedures for premium journaling

Premium journaling uses *journal rules* to record messages based on recipients (all recipients or specified recipients) and scope (internal messages, external messages, or all messages). Premium journaling requires Exchange Enterprise client access licenses (CALs). For more information about CALs, see [Exchange licensing FAQs](https://www.microsoft.com/microsoft-365/exchange/microsoft-exchange-server-licensing-licensing-overview).

### Create journal rules

The basic components of a journal rule are:

- **Journal recipient**: Who you want to journal. You can specify all messages, or messages received by or sent by specific recipients (including members of distribution groups).
- **Journal rule scope**: What you want to journal - internal messages only, external messages only, or internal and external messages.
- **Journaling mailbox**: Where you want to store the journaled messages.

#### Use the EAC to create journal rules

1. In the EAC, go to **Compliance management** &gt; **Journal rules**, and then select **Add** (![Add icon.](../../exchangeserver/media/itpro_eac_addicon.png)).
2. In **New journal rule** window that opens, configure the following settings:

    - **Send journal reports to**: Type the alias or email address of the journaling mailbox where the journaled messages (journal reports) will be delivered.
    - **Name**: Type a unique, descriptive name for the journal rule.
    - **If the message is sent to or received from**: Specify the journal recipient (whom you want to journal). Click the drop-down arrow and select either of the following values:

        - **A specific user or group**: In the dialog box that opens, select one recipient, and then select **OK** when you're finished.
        - **[Apply to all messages]**
    - **Journal the following messages**: Specify the scope of the journal rule. Click the drop-down arrow and select one of the available values:

        - **All messages**
        - **Internal messages only**
        - **External messages only**
3. When you're finished, select **Save**.

![Screenshot that shows the new journal rule page.](../../exchangeserver/media/fb96ba0e-473a-46d3-ab98-ffb4e34424ba.png)

#### Use the Exchange Management Shell to create journal rules

To create journal rules in the Exchange Management Shell, use the following syntax:

```
New-JournalRule -Name <RuleName> -JournalEmailAddress <JournalMailboxIdentity> [-Recipient <JournalRecipientEmailAddress>] [-Scope <Global | Internal | External>] [-Enabled <$true | $false>]
```

You can use the following settings to create a journal rule named Regulation 123:

- **Journal recipient**: The user Connie Mayr, whose email address is cmayr@contoso.com.
- **Journal rule scope**: Internal and external messages (We didn't use the *Scope* parameter, and the default value is `Global`).
- **Journaling mailbox**: The mailbox named Journal Mailbox.

Use these settings in the following example:

```
New-JournalRule -Name "Regulation 123" -JournalEmailAddress "Journal Mailbox" -Recipient cmayr@contoso.com
```

The journal rule is enabled (We didn't use the *Enabled* parameter, and the default value is `$true`).

**Note**: To create a journal rule that applies to all recipients, don't use the *Recipient* parameter.

For detailed syntax and parameter information, see [New-JournalRule](/en-us/powershell/module/exchangepowershell/new-journalrule).

#### How do you know this worked?

To verify that you've successfully created a journal rule, use any of the following procedures:

- In the EAC, go to **Compliance management** &gt; **Journal rules** and verify that the new journal rule you created is listed.
- In the Exchange Management Shell, run the following command to verify that the new journal rule is listed:

    ```
    Get-JournalRule | Format-Table -Auto Name,Recipient,JournalEmailAddress,Scope,Enabled
    ```
- Send a message to a recipient that's in the scope of the journal rule, open the journaling mailbox in Outlook or Outlook Web App, and verify that the journaled message (journal report) is delivered to the journaling mailbox.

### Enable or disable journal rules

By default, when you create a journal rule in the EAC or the Exchange Management Shell, the rule is enabled. You can only use the Exchange Management Shell to create a journal rule that's disabled (The *Enabled* parameter value is `$false` in the **New-JournalRule** command).

After you create a journal rule, you can use the EAC or the Exchange Management Shell to disable or enable the rule.

Important

When a journal rule is disabled, any messages that would have normally been journaled by the rule aren't journaled. Verify that you don't compromise the regulatory or compliance requirements of your organization by disabling a journaling rule.

#### Use the EAC to enable or disable journal rules

1. In the EAC, go to **Compliance management** &gt; **Journal rules**.
2. In the list view, select the journal rule and in the **On** column, clear the checkbox to disable the rule, and select the checkbox to enable the rule.

#### Use the Exchange Management Shell to enable or disable journal rules

To enable or disable journal rules in the Exchange Management Shell, use the following syntax:

```
<Disable-JournalRule | Enable-JournalRule> -Identity <JournalRuleIdentity>
```

The following example disables the journal rule named Contoso Legal.

```
Disable-JournalRule -Identity "Contoso Legal"
```

The following example enables the journal rule named Contoso Legal.

```
Enable-JournalRule -Identity "Contoso Legal"
```

#### How do you know this worked?

To verify that you've successfully enabled or disabled a journal rule, use any of the following procedures:

- In the EAC, go to **Compliance management** &gt; **Journal rules**, and verify the status of the checkbox in the **On** column for the rule.
- In the Exchange Management Shell, run the following command to verify the value of the **Enabled** property on all journal rules:

    ```
    Get-JournalRule | Format-Table -Auto Name,Enabled
    ```
- Send a message to a recipient that's in the scope of the journal rule, open the journaling mailbox in Outlook or Outlook Web App, and verify whether the journaled message (journal report) has or hasn't been delivered to the journaling mailbox.

### Modify journal rules

No additional settings are available when you modify a journal rule. The available settings are the same that were available when you created the rule:

- **EAC**: Go to **Compliance management** &gt; **Journal rules**, and then select **Edit** (![Edit icon.](../../exchangeserver/media/itpro_eac_editicon.png)). The available settings are the same as when you created the rule. For more information, see the Use the EAC to create journal rules section.
- **Exchange Management Shell**: The syntax to modify a journal rule is:

    ```
    Set-JournalRule -Identity <JournalRuleIdentity> [-Name <RuleName>] [-JournalEmailAddress <JournalMailboxIdentity>] [-Recipient <JournalRecipientEmailAddress | $null>] [-Scope <Global | Internal | External>]
    ```

    You can't use the **Set-Journal** cmdlet to enable or disable the rule (there's no *Enabled* parameter). To enable or disable the rule, you use the **Enable-JournalRule** and **Disable-JournalRule** cmdlets as described in the Enable or disable journal rules section.

    For detailed syntax and parameter information, see [Set-JournalRule](/en-us/powershell/module/exchangepowershell/set-journalrule).

### Remove journal rules

#### Use the EAC to remove journal rules

1. In the EAC, go to **Compliance management** &gt; **Journal rules**.
2. In the list view, select the rule or rules that you want to remove, and then select **Delete** (![Delete icon.](../../exchangeserver/media/itpro_eac_deleteicon.png)).

#### Use the Exchange Management Shell to remove journal rules

To remove journal rules in the Exchange Management Shell, use the following syntax:

```
Remove-JournalRule -Identity <JournalRuleIdentity>
```

The following example removes the journal rule named Brokerage Journal Rule.

```
Remove-JournalRule "Brokerage Journal Rule"
```

For detailed syntax and parameter information, see [Remove-JournalRule](/en-us/powershell/module/exchangepowershell/remove-journalrule).

#### How do you know this worked?

To verify that you've successfully removed a journal rule, use any of the following procedures:

- In the EAC, go to **Compliance management** &gt; **Journal rules** and verify that the rule you removed is no longer listed.
- In the Exchange Management Shell, run the following command to verify that the rule you removed is no longer listed:

    ```
    Get-JournalRule | Format-Table -Auto Name
    ```
- Send a message to a recipient that was in the scope of the deleted journal rule, open the journaling mailbox in Outlook or Outlook Web App, and verify that the journaled message (journal report) isn't delivered to the journaling mailbox.

### Enable or disable journaling for voicemail and missed call notifications

By default, premium journaling will journal voicemail notification and missed call notification messages that are generated by Unified Messaging (UM) in Exchange 2016. However, you can disable journaling for these types of messages. Even if you disable journaling for UM notification messages, messages containing faxes that were generated by the UM service are always journaled.

Note

Unified Messaging isn't available in Exchange 2019.

You can only change this setting in the Exchange Management Shell.

To disable journaling for voicemail and missed call notifications, run the following command:

```
Set-TransportConfig -VoicemailJournalingEnabled $false
```

To enable journaling for voicemail and missed call notifications, run the following command:

```
Set-TransportConfig -VoicemailJournalingEnabled $true
```

#### How do you know this worked?

To verify that you've successfully enabled or disabled journaling for voicemail and missed call notifications, run the following command to verify the value of the **VoicemailJournalingEnabled** property:

```
Get-TransportConfig | Format-List VoicemailJournalingEnabled
```

### Specify the alternate journaling mailbox

For premium journaling, you can specify an *alternate journaling mailbox* that accepts non-delivery reports (also known as NDRs or bounce messages) for *all* undeliverable journal reports when *any* journaling mailbox is unavailable (one alternate journaling mailbox for all journaling mailboxes in your organization). For more information, see [Alternate journaling mailbox](journaling#alternate-journaling-mailbox).

Caution

If the alternate journaling mailbox also becomes unavailable and rejects the NDRs for undeliverable journal reports, the original journal reports are lost and can't be retrieved.

#### Use the EAC to specify the alternate journaling mailbox

1. In the EAC, go to **Compliance management** &gt; **Journal rules**.
2. Select **Select address** next to **Send undeliverable journal reports to**.
3. In the **NDRs for undeliverable journal reports** window that opens, select **Browse**, select the mailbox in the dialog box that appears, select **OK**, and then select **Save**.

Note

To remove the functionality of the alternate journaling mailbox, select the email address next to **Send undeliverable journal reports to**. In the **NDRs for undeliverable journal reports** window that opens, select **Remove X** next to the email address, and then select **Save**.

#### Use the Exchange Management Shell to specify an alternate journaling mailbox

To specify the alternate journaling mailbox in the Exchange Management Shell, use the following syntax:

```powershell
Set-TransportConfig -JournalingReportNdrTo <MailboxEmailAddress>
```

The following example specifies the mailbox that has the email address altjournalingmbx@contoso.com as the alternate journaling mailbox.

```powershell
Set-TransportConfig -JournalingReportNdrTo altjournalingmbx@contoso.com
```

Important

The default value for the **JournalingReportNdrTo** property is **$null**. Once it has been set to a mailbox email address, it can be set to an alternate address, that is, to another email address, but can never be reverted to **$null**.

#### How do you know this worked?

To verify that you've successfully specified an alternate journaling mailbox, use any of the following procedures:

- In the EAC, go to **Compliance management** &gt; **Journal rules** and verify the value of **Send undeliverable journal reports to**.
- In the Exchange Management Shell, run the following command to verify the value of the **JournalingReportNdrTo** property:

    ```
    Get-TransportConfig | Format-List JournalingReportNdrTo
    ```

### Enable journal report decryption

Journal report decryption allows **premium journaling** to save a clear-text copy of IRM-protected messages in journal reports (along with the original IRM-protected message). If the message contains any attachments that were protected by the Active Directory Rights Management Services (AD RMS) cluster in your organization, the attachments are also decrypted.

To enable journal report decryption, perform the following steps:

1. Configure the AD RMS super users group. For instructions, see [Add the Federation Mailbox to the AD RMS Super Users Group](../../add-the-federation-mailbox-to-the-ad-rms-super-users-group-exchange-2013-help).
2. Run the following command in the Exchange Management Shell:

    ```
    Set-IRMConfiguration -JournalReportDecryptionEnabled $true
    ```

For more information, see [Enable or Disable Journal Report Decryption](../../enable-or-disable-journal-report-decryption-exchange-2013-help).
