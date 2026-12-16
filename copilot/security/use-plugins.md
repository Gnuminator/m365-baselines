---
source: https://learn.microsoft.com/copilot/security/use-plugins
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "v/X1tx2VSovgEfmm44kGLEBJDvY="
last_modified: Fri, 04 Dec 2026 08:24:39 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/use-plugins
sha256: 27904f5beecdc0c19c957e9bdb0e51450d56328bffdd79c152b50da3a9a3245e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use plugins in Microsoft Security Copilot

Security Copilot includes many preinstalled plugins for Microsoft security services and other commonly used services and websites. Additionally, depending on how your administrator has configured plugins, you might be able to to add, delete, update, and manage both preinstalled and custom plugins.

Note

Microsoft processes and stores data from these plugins according to our [Privacy and Data](privacy-data-security) policies.

Watch the following video to learn more about plugins:

## Control plugins

To personalize the way Security Copilot interacts with you, there are two ways to configure the plugins on your list:

- Turn any plugin on or off
- Apply filters
- Personalize plugin settings

### Enable or disable plugins

Copilot uses on-behalf-of authentication to access security-related data through active Microsoft plugins. If a plugin requires its own authentication setup though, the plugin determines the authentication instead of on-behalf-of. For more information, see [Understand authentication](authentication#access-the-capabilities-of-microsoft-plugins).

Plugin sources are separated into these plugin categories:

- **Microsoft**
- **Non-Microsoft**
- **Websites**
- **Custom**

Select which plugins Security Copilot uses as a data source by turning service toggles on or off.

1. Select the **Security Copilot sources** icon.
2. Select the plugin you'd like to use by turning the toggle on or off. Custom plugins you don't have access to won't appear. Preinstalled plugins you don't have access to will indicate they're *Restricted*.

    [![Screenshot that shows Turn on or off toggles for plugins.](media/manage-plugin-toggles-update-small.png)](media/manage-plugin-toggles-update.png#lightbox)

### Apply filters

You can apply filters to improve discoverability and quickly find the plugin that suits your needs. By applying filters, you can narrow down plugins based on **state**, such as active or inactive, and by **category**. You can also apply multiple filters to better refine your search, helping you see the most relevant plugins for your workflow. For example, you can select all active custom plugins.

[![Screenshot plugin filters.](media/plugin-filters.png)](media/plugin-filters.png#lightbox)

### Personalize plugin settings

Personalize Security Copilot plugin experiences by configuring the plugin setting. For example, a user who wants the Microsoft Sentinel plugin to use a particular workspace that they designate as the default, personalizes the settings to specify the workspace.

Currently personalization settings are available for the following Microsoft plugins:

- Microsoft Sentinel
- Microsoft Defender External Attack Surface Management

1. Select the **Security Copilot sources** icon.
2. Select the gear icon.

    [![Screenshot that shows Personalize plugin settings.](media/personalize-gear-update-small.png)](media/personalize-gear-update.png#lightbox)
3. Provide setting details, then select **Save**.
