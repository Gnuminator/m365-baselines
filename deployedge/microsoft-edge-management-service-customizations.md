---
source: https://learn.microsoft.com/deployedge/microsoft-edge-management-service-customizations
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ItfNCAtvft3ZjU9Dp1nKm9qqmlM="
last_modified: Sat, 05 Dec 2026 21:08:04 GMT
learn_updated_at: 2026-10-06T16:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-management-service-customizations
sha256: 5751a4e09dd4f0054a6974bbc97012ab1c2e6451fb5bb6a07853f2d29fdabf16
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customization settings

This article gives the steps for configuring Microsoft Edge management service customizations.

## Add customization settings

To configure groups of settings that create specific customizations for a profile, select the profile you want to work with and navigate to the **Customization settings** tab. Then, select the page that contains settings for the experiences you would like to create.

### Manage enterprise secure AI settings

To manage AI settings for a profile, navigate to the **enterprise secure AI** tab. You can configure AI related settings on this page. Once any setting is edited on this page, all of the configurations appear in the **Policies** tab in that profile. If you edit a setting on this page that already has an existing configuration, the new edit overrides the existing value.

**Blocking Access to other LLM Chatbots** add a dynamic set of URLs to the URLBlocklist policy for blocking access to well-known AI chatbots. This dynamic URL-set is managed by Microsoft and may be updated over time. As of the time of writing, the list includes:

| App | URL |
| --- | --- |
| Adobe Firefly | https://adobe.com/firefly, https://firefly.adobe.com |
| Arc AI | https://arc.ai |
| Canva | https://canva.com |
| CapCut | https://capcut.com |
| Character.ai | https://character.ai |
| ChatGPT | https://chat.openai.comhttps://chatgpt.com |
| Claude | https://claude.ai |
| Cohere | https://cohere.com/coral, https://cohere.com |
| DeepAI | https://deepai.org |
| DeepL | https://deepl.com |
| Deepseek | https://deepseek.me, https://deepseek.com |
| DiaAI | https://diaai.org |
| ElevenLabs | https://elevenlabs.io |
| Google Gemini | https://bard.google.com, https://gemini.google.com |
| Grammarly | https://grammarly.com |
| Grok (xAI) | https://grok.com, https://x.com, https://x.ai |
| Markcopy.AI | https://markcopy.ai |
| Meta AI | https://meta.com, https://meta.ai |
| Murf.ai | https://murf.ai |
| Ninja Tech AI | https://myninja.ai |
| Notion | https://notion.so |
| n8n | https://n8n.io |
| Otter.ai | https://otter.ai |
| Perplexity AI | https://perplexity.ai |
| Poe | https://poe.com |
| Presentations AI | https://presentations.ai |
| Prisma AI | https://prisma.ai |
| QuillBot | https://quillbot.com |
| Qwen | https://qwen.ai |
| Remove.bg | https://remove.bg |
| Runway | https://runwayml.com |
| Suno AI | https://suno.ai |
| Synthesia | https://synthesia.io |
| Textcortex Zenochat | https://textcortex.com |
| Writer.com | https://writer.com |
| You | https://you.com |
| Zapier | https://zapier.com |

Disabling this feature removes these URLs from the policy, even if they were manually added beforehand. Values not included in this dynamic URL set remains unaffected.

#### Manage settings for Copilot

The page detects whether your organization has access to Copilot and the Microsoft Edge sidebar. Based on this information, one of the following states exists:

- If Copilot and the Microsoft Edge sidebar are enabled, all settings in this section are available to configure.
- If Copilot is enabled and the Microsoft Edge sidebar is disabled, the unapplicable settings are disabled. However, the option to enable the sidebar appears, and if enabled, unlocks the ability to configure the now applicable setting.
- If Copilot is disabled, all settings in this section aren't configurable.
- If it can't be identified that Copilot is enabled for your organization, the default settings for this section apply and are available to configure.

#### Manage settings for other AI features

The settings in this section let you configure Microsoft Edge settings that involve the use of AI. To configure a setting:

1. Check/uncheck the box corresponding to the setting that you want to enable/disable respectively.
2. Select **Save changes.** The settings in this section allow you to configure Microsoft Edge settings that involve the use of AI.

### Customize organization branding

To customize the browser with your organization's branding assets, go to the **Organization branding** tab. You can use the default Edge for Business branding elements, or use custom branding assets. A preview of how the browser elements look on a user's account is shown on the page.

If you don't have any organization branding policies enabled, the default Edge for Business branding is displayed. When you choose **Use custom branding**, any existing branding assets associated with your Microsoft Entra ID are imported and displayed in the preview. These changes won't take effect until you choose **Save changes**.

From **Use custom branding**, you can customize each of the following browser elements with the brand assets you choose:

- Organization name: This name is displayed in the profile pill.
- Accent color: This color appears in the profile flyout header.
- Organization logo: This logo appears in the profile flyout header. To ensure that your logo displays properly:
    - You must upload an SVG (Scalable Vector Graphics) file with a maximum size of 150 KB.
    - The uploaded file should have dimensions with width &gt;= height. We recommend choosing a rectangular logo.
    - For nonsquare logos, file dimensions must be included at the SVG level ("&lt;svg width="500 pixels" height="200 pixels"...)
- Taskbar icon: This logo overlays the Edge for Business icon on the taskbar. To ensure that your logo displays properly:
    - You must upload an SVG file with a maximum size of 150 KB.
    - The uploaded file should be a square logo that has dimensions with a 1:1 ratio. The file resolution should be no greater than 480 pixels x 480 pixels.

After you finish customizing the browser elements with your organization branding assets, confirm that the preview displays the correct visual appearance and then select **Save changes**.

### Manage automatic profile switching settings

To manage profile switching behaviors for a profile, navigate to the **automatic profile switching** tab. You can choose which profile you want specific hostnames to open in for your users.

#### Manage default switching settings

The toggles on this page control a category of hostnames. When the toggle is turned on, the hostnames that apply to that category will opens automatically in a user's work profile. When the toggle is turned off, no profile switching occurs, independent of the profile it's open in. To override an individual site that falls into one of the hostname categories, add it to the **Switch list**.

#### Manage custom switch list

You can specify individual hostnames and the profile you would like them to open in on the **Switch list** tab of this page. To add a hostname to this list:

1. Select **add entry**.
2. Enter the hostname.
3. Choose the profile you would like the hostname to open in. If you would like the profile to not switch on the hostname, select **Allow user preference**.
4. (Optional) If the profile selected is work, you can optionally choose to specify the domain that the hostname opens in. This may be necessary for users with multiple work profiles. The domain entered should match the format *\*username@company.com* (note: the \* is required).
5. Select **Add**.

### Configure security settings

To add settings that help protect against security threats, navigate to the security settings tab. Here you can choose to configure settings that help protect your users against security vulnerabilities.

#### Enable enhanced security mode

[Enhanced security mode](/en-us/deployedge/microsoft-edge-security-browse-safer) helps reduce the risk of an attack caused by memory-related vulnerabilities by automatically applying stricter security settings on unfamiliar sites. To enable this mode:

1. Turn on the **Enhanced security mode toggle**.
2. Specify the **Balanced** or **Strict** mode depending on the level of security you would like.
3. Select **Save changes**.

#### Block other browsers

Note

This setting is only available for customers with a Microsoft Intune license.

Users with configured security settings may still be at risk on other browsers. To mitigate this risk, you can choose to block other browsers. When this setting is enabled, a new configuration policy is created in Intune. Any modifications you make to this new policy in Intune or in a configuration policy with identical groups in the Microsoft Edge management service may lead to unexpected behaviors.

### Secure Password Deployment

Note

This feature is available for Microsoft 365 Business Premium, E3, and E5 subscriptions. Additionally, it is only available to configure in Cloud policies.

To deploy a secure set of credentials for your users to access certain sites, navigate to the **Secure Password Deployment** tab. Here you can specify a site URL and the username and password you would like your users to have for access to that site. This allows your users to log into websites seamlessly without ever needing to see the actual password, which also reduces the risk of unauthorized access and enhances your organization's overall security posture.

To deploy a set of credentials for a site:

1. Select **Add credentials.**
2. Enter in the site URL, username, and password for the site. a.Note: The site URL should be the full URL of the login page that is, 'https://website.com/login'.
3. Select **Add** at the bottom of the panel.

Once successfully added and deployed, users should be able to see the shared username and password when attempting to log into the specified site. These credentials appear in the autofill dropdown and password manager and be marked with an indicator that the credentials are shared by their organization.

[Learn more about secure password deployment](https://blogs.windows.com/msedgedev/2025/06/11/introducing-secure-password-deployment-in-microsoft-edge-for-business/).
