---
source: https://learn.microsoft.com/purview/communication-compliance-conditions-scenarios
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iy0wAao7T8xN3sJAJMuVDcEqyDM="
last_modified: Wed, 09 Dec 2026 04:25:34 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/communication-compliance-conditions-scenarios
sha256: 25d0e6cd9dfc7c1511c0d2febd1ab695814f97df30e70a7ef231e135806916b6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure conditions for key Communication Compliance scenarios

Important

[Microsoft Purview Communication Compliance](communication-compliance) provides the tools to help organizations detect regulatory compliance (for example, SEC or FINRA) and business conduct violations such as sensitive or confidential information, harassing or threatening language, and sharing of adult content. Communication Compliance is built with privacy by design. Usernames are pseudonymized by default, role-based access controls are built in, investigators are opted in by an admin, and audit logs are in place to help ensure user-level privacy.

This article provides multiple examples of creating conditions with the condition builder in [Microsoft Purview Communication Compliance](communication-compliance). Use the examples for your own scenarios and modify them as needed for your organization.

For general information on creating conditions for Communication Compliance policies, see [Choose conditions for your Communication Compliance policies](communication-compliance-policies#choose-conditions-for-your-policies).

## Data security examples

### Example 1:

Detect all communications sent outside of Contoso.com that contain patterns detected by the *Insiders* sensitive info type OR that include any of these keywords:

- "confidential"
- "top secret"
- "Project Sparta"
- "GenAI"

![Communication Compliance condition builder example 1.](media/communication-compliance-condition-builder-example-1.png)

### Example 2:

Detect all communications coming from outside or sent outside contoso.com that contain patterns detected by the *Insiders* sensitive info type.

![Communication Compliance condition builder example 2.](media/communication-compliance-condition-builder-example-2.png)

### Example 3:

Proactively detect sharing of secret keys and passwords outside of contoso.com.

![Communication Compliance condition builder example 3.](media/communication-compliance-condition-builder-example-3.png)

### Example 4:

Detect Teams phishing requests sent as multifactor authentication requests by using the *Phishing Patterns* sensitive info type.

![Communication Compliance condition builder example 4.](media/communication-compliance-condition-builder-example-4.png)

### Example 5:

Analyze all messages coming from the stateactor1.com, stateactor2.com, and stateactor3.com domains OR messages containing these keywords:

- recruit
- payment for your services
- good offer
- hiring, recruitment

![Communication Compliance condition builder example 5.](media/communication-compliance-condition-builder-example-5.png)

### Example 6:

Analyze specific emails sent to external domains by detecting patterns by using the *Personal* sensitive info type, but ignore specific keywords.

![Communication Compliance condition builder example 6.](media/communication-compliance-condition-builder-example-6.png)

### Example 7:

Analyze and view all emails sent to personal email accounts.

![Communication Compliance condition builder example 7.](media/communication-compliance-condition-builder-example-7.png)

## Business conduct examples

### Example 1:

Detect inappropriate content sent in messages by using the *Sexual*, *Violence*, *Hate*, and *Self-harm* Microsoft provided trainable classifiers OR by using a curated keyword dictionary.

![Communication Compliance condition builder example 8.](media/communication-compliance-condition-builder-example-8.png)

### Example 2:

Detect threats and harassment addressed to Contoso's key executives by using the *Targeted Harassment*, *Threat*, and *Hate* Microsoft provided trainable classifiers.

![Communication Compliance condition builder example 9.](media/communication-compliance-condition-builder-example-9.png)

### Example 3:

Detect all messages that contain patterns detected by the *ABA Routing Number*, *Credit Card Number*, *U.S. Bank Account Number*, *U.S. Individual Taxpayer Identification Number (ITIN)*, and *U.S. Social Security Number (SSN)* sensitive information types sent by any user, but not sent to or sent by the Finance Team.

![Communication Compliance condition builder example 10.](media/communication-compliance-condition-builder-example-10.png)
