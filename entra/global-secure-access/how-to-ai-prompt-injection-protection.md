---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-ai-prompt-injection-protection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YiHLVEkbUFiBtfdUIWRpKpqBwS0="
last_modified: Sat, 05 Dec 2026 09:13:11 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-ai-prompt-injection-protection
sha256: 5898bcf148f27809cca18701dc02fe77e6b62863d54fb9421de4d82018266ce8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect enterprise generative AI apps with prompt injection protection - Global Secure Access

Prompt injection attacks pose a significant risk for generative AI apps. Bad actors craft malicious input to make a large language model (LLM) ignore instructions, expose sensitive data, perform unintended actions, or generate harmful content.

AI Gateway, part of Microsoft's Security Service Edge (SSE) solution, safeguards generative AI applications, agents, and language models. The Prompt Injection Protection capability provides real-time protection against malicious prompt injection attacks, a top risk for LLMs. By enforcing guardrails at the network level, Prompt Injection Protection ensures consistent security across all generative AI applications without the need for code changes.

Prompt Injection Protection:

- Blocks adversarial prompts and jailbreak attempts before they reach AI models.
- Prevents unauthorized actions and sensitive data exfiltration.
- Works across any device, browser, or application for uniform enforcement.

## High-level architecture

[![Diagram showing the architecture of network content filtering with Global Secure Access and Microsoft Purview.](media/how-to-ai-prompt-injection-protection/prompt-shield-architecture.png)](media/how-to-ai-prompt-injection-protection/prompt-shield-architecture.png#lightbox)

## Prerequisites

To complete the steps in this process, you must have the following prerequisites in place:

- A valid [Microsoft Entra Internet Access license](overview-what-is-global-secure-access#licensing-overview). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).
- One or more devices or virtual machines running Windows that are either Microsoft Entra joined or hybrid joined to your organization's Microsoft Entra ID.
- To configure Global Secure Access settings, you need the [Global Secure Access Administrator role](reference-role-based-permissions#global-secure-access-administrator).
- To configure Conditional Access policies, you need the [Conditional Access Administrator role](reference-role-based-permissions#conditional-access-administrator).

## Initial configuration

To configure Prompt Injection Protection for your organization, complete the following steps:

1. [Enable the Internet Access traffic forwarding profile](how-to-manage-internet-access-profile#enable-the-internet-access-traffic-forwarding-profile) and configure the appropriate user assignments.
2. Configure TLS inspection with either a [Microsoft-managed certificate](how-to-transport-layer-security-settings-managed-certificate) or [your own certificate](how-to-transport-layer-security-settings), and then configure [TLS inspection policies](how-to-transport-layer-security).
3. Install and configure the Global Secure Access client on user devices. Follow the steps in [Install the Global Secure Access client for Microsoft Windows](how-to-install-windows-client).
    Important

    Before you continue, test and ensure your client’s internet traffic is routed through the Global Secure Access service.

## Create a new prompt policy to scan prompts

To create new prompt policies for Prompt Injection Protection:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a [Global Secure Access Administrator](../identity/role-based-access-control/permissions-reference#global-secure-access-administrator).
2. Browse to **Global Secure Access** &gt; **Secure** &gt; **Prompt policies**.
3. Select **Create policy**.
4. On the **Basics** tab, enter a **Name** and **Description** for the policy.
5. Select **Next**.
6. On the **Rules** tab, select **Add rule**.
7. On the **Prompt rule** page:
    1. Enter or select a **Rule Name**, **Description**, **Priority**, and **Status**.
    2. Set **Action** to **Block** to block malicious prompts. [![Screen shot of the Prompt Rule screen with example values in the form fields.](media/how-to-ai-prompt-injection-protection/prompt-rule.png)](media/how-to-ai-prompt-injection-protection/prompt-rule.png#lightbox)
8. Select **+ Conversation scheme** to choose the target LLMs for your enterprise generative AI.
9. From the **Type** menu, select the language model that matches your app.
10. If the language model isn't on the list:
    1. Select **Custom**.
    2. Enter the **URL** of the service endpoint where the prompts are sent.
    3. Enter the **JSON path** for the prompt location in the request body.
11. Select **Add** to add the Conversation scheme. You can add multiple schemes.
12. Select **Next**.
13. To create the prompt policy, select **Create**.

## Link the prompt policy to your security profile

After you create the Prompt Injection Protection prompt policy, link it to a new or existing security profile.

1. Browse to **Global Secure Access** &gt; **Secure** &gt; **Security profiles**.
2. Select or create the security profile you want to link the prompt policy to.
3. Select the **Link policies** tab.
4. Select **+ Link a policy** &gt; **Existing prompt policy**.
5. Select the Prompt Injection Protection prompt policy you created earlier.
6. To link the Prompt Injection Protection prompt policy, select **Add**.

## Create a Conditional Access policy

To create a Conditional Access policy:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Conditional Access Administrator](../identity/role-based-access-control/permissions-reference#conditional-access-administrator).
2. Browse to **Entra ID** &gt; **Conditional Access**.
3. Select **Create new policy**.
4. Enter a name for your policy.
5. Select **Users** to specify the users or groups that the policy applies to.
6. Set the **Target resources** to **All internet resources with Global Secure Access**.
7. Configure the **Network**, **Conditions**, and **Grant** settings as needed.
8. For **Session**, select **Use Global Secure Access Security Profile** and choose the security profile you created earlier.
9. Select **Create** to create the Conditional Access policy.

For more information, see [Create a Conditional Access policy targeting Global Secure Access internet traffic](how-to-target-resource-microsoft-profile#create-a-conditional-access-policy-targeting-global-secure-access-internet-traffic).

## Generative AI models

The following sections list more details about the AI models that work with Prompt Injection Protection.

### Top supported generative AI models

Prompt Injection Protection is preconfigured with custom extractors for the following models: ChatGPT, Claude, Cohere, Deepseek, Gemini, Grok, Meta AI, Mistral, Perplexity, Pi, and Qwen.

### Custom model support

You can protect any custom JSON-based LLM or GenAI app by configuring a custom type model with a URL and JSON path.

### Rate limits

- The system applies rate limits when scanning requests for specified conversation schemes.
- When the system reaches the rate limit, it blocks subsequent requests.
- To optimize the performance for custom LLMs, specify the exact URL and JSON path for each scheme.

## Known limitations

- Prompt Injection Protection currently supports only text prompts. It doesn't support files.
- Prompt Injection Protection supports only JSON-based generative AI apps.
- Prompt Injection Protection supports prompts up to 64,000 characters. Anything longer is truncated.
