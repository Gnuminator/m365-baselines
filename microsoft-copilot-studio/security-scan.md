---
source: https://learn.microsoft.com/microsoft-copilot-studio/security-scan
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZKO5miQ+81Ug3BCduyxgwS9Feak="
last_modified: Fri, 04 Dec 2026 02:42:38 GMT
learn_updated_at: 2026-10-17T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-scan
sha256: 3705d1081a40020f83d294763d4153aa94c38a00635efe7fbf01889d5cc62d5d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Automatic security scan in Copilot Studio - Microsoft Copilot Studio

By default, agents are secure. However, you can modify the default security settings for valid scenarios without knowing the risk. Copilot Studio automatically runs a security scan and warns makers before publishing.

Makers see risks when the following secure default settings are updated:

- Set the authentication mode for an agent to **No authentication** to allow anyone who has the link to interact with the agent. The default agent authentication mode is **Authenticate with Microsoft** but makers can select **No authentication** instead. For more information, see [Choose an authentication option](configuration-end-user-authentication#choose-an-authentication-option).
- The maker selects **Maker-provided credentials** option under **Credentials to use** for connectors and flows. The default option for connectors and flows is **End user credentials**, and the security scan provides a warning if the maker changes it to **Maker-provided credentials**. For more information, see [Use connectors with maker-provided credentials](advanced-connectors#use-connectors-with-maker-provided-credentials).
- The maker shares an agent with everyone in the organization. The default agent is shared with no one and makers can then share it with everyone in the organization. For more information, see [Share an agent with everyone in the organization](admin-share-bots#share-an-agent-with-everyone-in-the-organization).

## Related information

- [Configure user authentication](configuration-end-user-authentication#choose-an-authentication-option)
- [Use connectors with agent author's credentials](advanced-connectors#use-connectors-with-maker-provided-credentials)
- [Share a cloud flow with run-only permissions](/en-us/power-automate/create-team-flows#share-a-cloud-flow-with-run-only-permissions)
- [Share an agent with everyone in the organization](admin-share-bots#share-an-agent-with-everyone-in-the-organization)
