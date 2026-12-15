---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "DBxiQDv868zT6Jjk6UzuqIKQlPI="
last_modified: Sat, 05 Dec 2026 08:51:14 GMT
learn_updated_at: 2026-02-19T12:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow
sha256: 116baacafe4d0aa0c272b401b1e0fa794225f401269a39d52db01b6d6270559e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the admin consent workflow - Microsoft Entra ID

In this article, you learn how to configure the admin consent workflow to enable users to request access to applications that require admin consent. You enable the ability to make requests by using an admin consent workflow. For more information on consenting to applications, see [User and admin consent](user-admin-consent-overview).

The admin consent workflow gives admins a secure way to grant access to applications that require admin approval. When a user tries to access an application but is unable to provide consent, they can send a request for admin approval. The request is sent via email to admins who are designated as reviewers. A reviewer takes action on the request, and the user is notified of the action.

To approve requests, a reviewer must have the [permissions required](grant-admin-consent#prerequisites) to grant admin consent for the application requested. Simply designating them as a reviewer doesn't elevate their privileges.

## Prerequisites

To configure the admin consent workflow, you need:

- An Azure account. [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- You must be a Global Administrator to turn on the admin consent workflow.

Important

Microsoft recommends that you use roles with the fewest permissions. This practice helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios or when you can't use an existing role.

## Enable the admin consent workflow

To enable the admin consent workflow and choose reviewers:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Administrator](../role-based-access-control/permissions-reference#global-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Consent and permissions** &gt; **Admin consent settings**.
3. Under **Admin consent requests**, select **Yes** for **Users can request admin consent to apps they are unable to consent to** .

    ![Screenshot of configure admin consent workflow settings.](media/configure-admin-consent-workflow/enable-admin-consent-workflow.png)
4. Configure the following settings:

    - **Who can review admin consent requests** - Select users, groups, or roles that are designated as reviewers for admin consent requests. Reviewers can view, block, or deny admin consent requests, but only Global Administrators can approve admin consent requests for apps requesting for Microsoft Graph app roles (application permissions). People designated as reviewers can view incoming requests in the **My Pending** tab after they're set as reviewers. Any new reviewers aren't able to act on existing or expired admin consent requests.
    - **Selected users will receive email notifications for requests** - Enable or disable email notifications to the reviewers when a request is made. If this option is disabled, email notifications to the requesters when a request is made and reviewed are also disabled.
    - **Selected users will receive request expiration reminders** - Enable or disable reminder email notifications to the reviewers when a request is about to expire. The first about-to-expire reminder email is likely sent out in the middle of the configured "Consent request expires after (days)." For example, if you configure the consent request to expire in three days, the first reminder email is sent out on the second day, and the last expiration email is sent out almost immediately the consent request expires.
    - **Consent request expires after (days)** - Specify how long requests stay valid.
5. Select **Save**. It can take up to an hour for the workflow to become enabled.

Note

You can add or remove reviewers for this workflow by modifying the **Who can review admin consent requests** list. A current limitation of this feature is that a reviewer retains the ability to review requests that were made while they were designated as a reviewer and will receive expiration reminder emails for those requests after they're removed from the reviewers list. Additionally, new reviewers won't be assigned to requests that were created before they were set as a reviewer.

## Configure the admin consent workflow using Microsoft Graph

To configure the admin consent workflow programmatically, use the [Update adminConsentRequestPolicy](/en-us/graph/api/adminconsentrequestpolicy-update) API in Microsoft Graph.
