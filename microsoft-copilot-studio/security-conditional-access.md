---
source: https://learn.microsoft.com/microsoft-copilot-studio/security-conditional-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qfyBFpeMVYBZpsm1dQ/cNBePotk="
last_modified: Fri, 04 Dec 2026 05:27:20 GMT
learn_updated_at: 2026-10-07T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-conditional-access
sha256: 72bcd5dc965b015f701ee830fd06df58043df75a5e58a1ccc07c0cda9e38ca5f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Conditional access policy in Copilot Studio - Microsoft Copilot Studio

Copilot Studio supports [end-user authentication and authorization through Microsoft Entra ID](configuration-authentication-azure-ad), so that users of your agents can use their Microsoft Entra ID credentials to authenticate. Your organization manages these credentials.

However, users might encounter problems related to [Conditional Access policies](/en-us/entra/identity/conditional-access/) that affect their ability to use Copilot Studio agents effectively.

## Symptoms

Agents might be unresponsive to end users on specific channels, such as Teams, due to Conditional Access policies implemented through Microsoft Entra ID.

Users of your agents might see a blank page in the chat window or receive an error message indicating that the agent isn't available, and the test chat doesn't respond to queries.

## Reason

**Policy enforcement:** Due to recent security updates that provide stronger authentication controls, Copilot Studio agent acquires the authentication token specific to a given customer tenant.

With these policy enforcements in place, agents don't initiate a conversation or respond to end users if Conditional Access policies block the acquisition of the authentication token.

The enforcement applies to existing agents created in tenants with Conditional Access policies that, previously, didn't prevent the agent from responding to end users.

## Mitigation

You can see which Conditional Access policy is blocking the request so that you can investigate and act accordingly. For guidance on how to resolve issues or modify Conditional Access policies, see the other resources at the end of this article.

You might also need to [allow specific IP addresses and IP ranges](admin-network-isolation-firewall) that are used by Copilot Studio, Power Platform, or other Microsoft services.

You can access the Conditional Access logs for a specific Copilot Studio agent from the agent's app registration in Microsoft Entra. You can also see logs for all agents by manually filtering within the Identity section in Entra.

Tip

Depending on who made the request, the associated log could be in one of multiple sign-in categories in Entra.

Check each tab on the Conditional Access sign-in logs page.

### Get Conditional Access logs for all Copilot Studio agents

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com/) as at least a [Reports Reader](/en-us/entra/identity/role-based-access-control/permissions-reference#reports-reader).
2. Open the **Identity** section on the side menu. Select **Monitoring & health**, and then **Audit logs**.
3. Select the **Date** range you want to query.
4. Select **Add filters** above the list of sign-ins, and then select **Application**. Set the filter to **Application contains: Copilot Studio**.
5. Add the **Conditional Access** filter in the same way, and set it to **Failure**. Select **Apply**.

    ![Screenshot of the Sign-in events page in Microsoft Entra, with the Conditional Access filter added and highlighted above the list of sign-ins.](media/security-conditional-access/entra-set-ca-failure.png)

### Get Conditional Access logs for a specific Copilot Studio agent

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com/).
2. Open **App registrations** from the side menu, home page, or by searching for it in the search bar at the top of the screen.
3. Open the registration for the agent you want to review.
4. On the **Overview** page, under the **Essentials** section, select the link for the **Managed application in local directory**. A prefiltered list of Conditional Access logs for that agent appears.

### Identify and remediate policy failures

By default, the audit logs display all activities. Open the **Activity** filter to narrow down the activities, if necessary. For a list of audit log activities for Conditional Access, see the [Microsoft Entra audit log activities](/en-us/entra/identity/monitoring-health/reference-audit-activities#conditional-access) article in the [Entra Conditional Access documentation](/en-us/entra/identity/conditional-access/).

1. Review the activities under each tab to locate any that triggered a Conditional Access policy failure for Copilot Studio.
2. Select an entry to open the **Activity Details** panel, then go to the **Conditional Access** tab. The associated policies that triggered the issue are listed, along with the action taken as a result of the policy, such as **Block**.

After you identify the associated policy, troubleshoot to determine what you need to do. For example, you can continue allowing the policy to block agent interactions, change the policy's scope, or modify or disable the policy.

The following articles in the Microsoft Entra Conditional Access documentation detail the next steps you can take in Entra to resolve the issue:

- [Troubleshoot policy changes](/en-us/entra/identity/conditional-access/troubleshoot-policy-changes-audit-log)
- [Troubleshoot sign-in problems](/en-us/entra/identity/conditional-access/troubleshoot-conditional-access)
- [Troubleshoot using the What If tool](/en-us/entra/identity/conditional-access/troubleshoot-conditional-access-what-if)
