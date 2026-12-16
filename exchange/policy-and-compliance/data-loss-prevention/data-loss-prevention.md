---
source: https://learn.microsoft.com/exchange/policy-and-compliance/data-loss-prevention/data-loss-prevention
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "dm7nMWxH1DSJyyqFHc8YeaEbfg8="
last_modified: Wed, 09 Dec 2026 22:29:39 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/data-loss-prevention/data-loss-prevention
sha256: 283bfce68a73efe800f4493511a97f94c494ffaca07a631f7b54686bade551c6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data loss prevention in Exchange Server

**APPLIES TO:**![yes-img-16](../../exchangeserver/media/yes.png)2016 ![yes-img-19](../../exchangeserver/media/yes.png)2019 ![yes-img-se](../../exchangeserver/media/yes.png)Subscription Edition

Data loss prevention (DLP) is important in Exchange Server because business critical email communication often includes sensitive data. DLP features make managing sensitive data in email messages easier than ever before by balancing compliance requirements without unnecessarily hindering the productivity of workers. For a conceptual overview of DLP, watch the following video.

DLP policies are simple packages that are collections of mail flow rules (also known as transport rules) that contain specific conditions, actions, and exceptions that filter messages and attachments based on their content. You can create a DLP policy, yet choose to not activate it. This allows you to test your policies without affecting mail flow. For more information, see [Test a mail flow rule](../../test-transport-rules-exchange-2013-help).

DLP policies can use the full power of mail flow rules to detect and then act on messages in transit. For example, a mail flow rule can perform deep content analysis through keyword matches, dictionary matches, text pattern matches through regular expressions, and other content examination techniques to detect content that violates your organization's DLP policies. Document fingerprinting is also available to help you detect sensitive information in standard forms. For more information, see the following topics:

- [Document fingerprinting](../../overview-of-document-fingerprinting-in-exchange)
- [Mail flow rules in Exchange Server](../mail-flow-rules/mail-flow-rules)
- [Integrating classification rules with mail flow rules](../../integrate-sensitive-information-rules-exchange-2013-help)

In addition to the customizable DLP policies themselves, you can also inform email senders when they're about to violate one of your policies, even before they send a message that contains sensitive information. You do this by configuring Policy Tips. Policy Tips present a brief note about the possible policy violations in Outlook 2013 or later, Outlook on the web (formerly known as Outlook Web App), and Outlook on the web for devices. For more information, see [Policy Tips](../../policy-tips-exchange-2013-help).

**Notes:**

- DLP is a premium feature that requires an Exchange Enterprise Client Access License (CAL). For more information about CALs and server licensing, see [Exchange licensing FAQs](https://www.microsoft.com/microsoft-365/exchange/microsoft-exchange-server-licensing-licensing-overview).
- In hybrid environments where some mailboxes are in on-premises Exchange and some are in Exchange Online, DLP policies are only applied in Exchange Online. Messages that are sent between on-premises users don't have DLP policies applied, because the messages don't leave the on-premises environment.

Looking for management tasks related to Data Loss Prevention? See [DLP Procedures](../../dlp-procedures-exchange-2013-help).

## Establish policies to protect sensitive data

The data loss prevention features can help you identify and monitor many categories of sensitive information that you have defined within the conditions of your policies, such as private identification numbers or credit card numbers. You have the option of defining your own custom policies and mail flow rules, or you can use the DLP policy templates that are included in Exchange to get started quickly. A *policy template* is a model that includes a range of conditions, rules, and actions that you can choose from to create and save an actual DLP policy that will help you inspect messages. For more information about the included policy templates, see [DLP Policy Templates Supplied in Exchange](../../built-in-dlp-policy-templates-exchange-2013-help).

There are three different methods that you can use to implement DLP:

- **Apply an out-of-the-box template supplied in Exchange**: The quickest way to start using DLP policies is to create and implement a new policy by using a template. This saves you the effort of building a new set of rules from nothing. You need to know what type of data you want to check for or which compliance regulation you're attempting to address. You also need to know your organization's expectations for processing this data. For more information, see [DLP Policy Templates Supplied in Exchange](../../built-in-dlp-policy-templates-exchange-2013-help) and [Create a DLP Policy From a Template](../../create-dlp-policy-from-template-exchange-2013-help).
- **Import a pre-built policy file from outside your organization**: You can import policies that were created by independent software vendors. In this way, you can extend the DLP solution to meet your business requirements. For more information, see [Define Your Own DLP Templates and Information Types](../../define-your-own-dlp-templates-and-information-types-exchange-2013-help) and [Import a DLP Policy From a File](../../import-a-custom-dlp-policy-template-from-a-file-exchange-2013-help).
- **Create a custom policy without any pre-existing conditions**: Your enterprise may have its own requirements for monitoring certain types of data that's known to exist within a messaging system. You can create a custom policy entirely on your own to find and act on your own unique message data. You need to know the requirements and constraints of the environment where the DLP policy will be enforced to create effective custom policies. For more information, see [Create a Custom DLP Policy](../../create-custom-dlp-policy-exchange-2013-help).

After you add a policy, you can review and change its rules, deactivate the policy, or remove it completely. For more information, see [Manage DLP Policies](../../manage-dlp-policies-exchange-2013-help).

## Sensitive information types in DLP policies

When you create or change DLP policies, you can include rules that look for sensitive information. The sensitive information types that are listed in the topic [Sensitive information types in Exchange Server](sensitive-information-types) are available for you to use in your policies. You can customize the conditions within a policy, such as how many times something has to be found before an action is taken, or the action to take. For more information about creating DLP policies see, [Create a Custom DLP Policy](../../create-custom-dlp-policy-exchange-2013-help). For more information about mail flow rules, see [Mail flow rules in Exchange Server](../mail-flow-rules/mail-flow-rules).

To make it easy for you to use rules that look for sensitive information, Exchange comes with policy templates that already include some of the sensitive information types. You can't add conditions for all of the sensitive information types, because the templates are designed to help you focus on the most common types of compliance-related data within your organization. For more information about the pre-built templates, see [DLP Policy Templates Supplied in Exchange](../../built-in-dlp-policy-templates-exchange-2013-help).

You can create many DLP policies for your organization, and enable them all so that many different types of information are looked for. You can also create a DLP policy that isn't based on an existing template. To create such a policy, see [Create a Custom DLP Policy](../../create-custom-dlp-policy-exchange-2013-help). For more information about the available sensitive information types, see [Sensitive information types in Exchange Server](sensitive-information-types).

## Detecting sensitive form data with Document Fingerprinting

Exchange lets you use [Document Fingerprinting](../../overview-of-document-fingerprinting-in-exchange) to easily create a sensitive information type that's based on a standard form.

## Policy Tips notify users about sensitive content expectations

You can use Policy Tip notification messages to inform email senders about possible compliance issues while they are composing an email message. When you configure a Policy Tip in a DLP policy, the notification message will only show up if something in the sender's email message matches the conditions described in your policy. Policy Tips are similar to MailTips that were introduced in Exchange 2010. For more information, see [Policy Tips](../../policy-tips-exchange-2013-help).

## Detecting sensitive information along with traditional message classification

A key factor in the strength of a DLP solution is the ability to correctly identify confidential or sensitive content that may be unique to your organization, regulatory needs, geography, or other business needs. The Exchange DLP architecture uses deep content analysis coupled with detection criteria that you establish through rules in your DLP policies. Helping to prevent data loss in Exchange requires you to configure the appropriate set of sensitive information rules that provide a high degree of protection while minimizing disruptions to mail flow that are caused by false positives and negatives. These types of rules (referred to throughout the DLP information as *sensitive information detection*) function within the framework of mail flow rules to enable DLP capabilities. To learn more about these features, see [Integrating sensitive information rules with mail flow rules](../../integrate-sensitive-information-rules-exchange-2013-help).

You can still apply traditional message classifications to messages, and you can combine these classifications with sensitive information detection. You can use these features together within a single DLP policy, or operate them independently (concurrently). To learn more about the traditional Exchange 2010 message classifications, see [Understanding Message Classifications](/en-us/previous-versions/office/exchange-server-2010/bb123498%28v=exchg.141%29).

## Information about DLP-processed messages

To see information about messages that contain DLP policy detections in your environment, see [View DLP policy detection reports](../../view-dlp-policy-detection-reports-exchange-2013-help) and [Create incident reports for DLP policy detections](../../create-incident-reports-for-dlp-policy-detections-exchange-2013-help). Data related to DLP detections is highly integrated in the delivery reports.

## For more information

- [Messaging policy and compliance in Exchange Server](../policy-and-compliance)
- [DLP Procedures](../../dlp-procedures-exchange-2013-help)
- [View DLP policy detection reports](../../view-dlp-policy-detection-reports-exchange-2013-help)
- [Document Fingerprinting](../../overview-of-document-fingerprinting-in-exchange)
