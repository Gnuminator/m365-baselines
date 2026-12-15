---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/settings-details-security-customer-conversation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WrjiOszfPTgpDWlJKnZDlyXpEKY="
last_modified: Fri, 04 Dec 2026 11:27:22 GMT
learn_updated_at: 2026-11-17T15:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/settings-details-security-customer-conversation
sha256: b397890291ede7c189b1537a37219bfa56585c6e72957c2ff4b3362b56e22c39
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure agent details and security (Customer Conversation) - Microsoft Copilot Studio

The **Details** and **Security** tabs in the [Shared Settings panel](settings-overview-customer-conversation) apply across every agent in the orchestration.

## Configure agent details

1. Open your agent in Copilot Studio, and select the **Build** tab.
2. Open **Shared Settings**, and select the **Details** tab.
3. Under **Agent name and icon**, select **Change icon** to generate, browse, or upload an icon, and update the **Agent name**.
4. Under **Knowledge**, configure:

    - **Allow ungrounded responses**: Let the agent answer from the model's general knowledge when no connected knowledge source has the answer.
    - **Use information from the web**: Let the agent search the web to answer questions. This setting uses Grounding with Bing Search, which might send data outside your organization's compliance boundary.
5. Under **File processing capabilities**, turn on **File uploads** to let people attach files (PDF, TXT, CSV, XLSX, and images up to 15 MB) for the agent to analyze in a conversation. Uploaded files are processed per conversation and aren't stored.

## Configure security

1. In **Shared Settings**, select the **Security** tab.
2. Under **Agent authentication**, select an **Authentication mode** from the dropdown to control how users sign in to all agents in the orchestration (for example, **No authentication**).
3. Under **Voice authentication**, turn on **Voice authentication** to require caller verification on voice channels. This setting uses biometric authentication, authentication policies, and OTP challenge rules for voice verification.

    Note

    Voice authentication needs an environment with Dynamics 365 apps enabled. If your current environment doesn't support this, switch to an environment that has Dynamics 365 apps enabled, or move your agent. For steps, see [Export and import an agent (Customer Conversation)](authoring-solutions-import-export-customer-conversation).

    When enabled, configure **Biometric Authentication** or add the **Voice Authentication** node to a topic:

    1. Choose what pieces of information are needed to identify users, such as phone number and/or a custom identifier like account number.
    2. Pick the lookup table that uniquely identifies the user. Default tables from Dataverse are provided: **Contact** and **Account**.
    3. Select the authentication policy to match the level of authentication needed.

    For more customization, use **Advanced editing** in **Biometric Authentication**, or build your own topic with the **Voice Authentication** node. You can also manage biometric authentication and fraud detection policies in the [Microsoft Contact Center Intelligence portal](https://ccai.preview.microsoft.com/).

## Related information

- [Settings overview (Customer Conversation)](settings-overview-customer-conversation)
- [Configure voice settings (Customer Conversation)](speech-chat-configure-customer-conversation)
- [Speech and chat settings overview (Customer Conversation)](speech-chat-overview-customer-conversation)
