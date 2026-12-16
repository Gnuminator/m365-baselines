---
source: https://learn.microsoft.com/copilot/security/plugin-jamf
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "HRU6waORLD2YUt8Vi9WDznVOoJ4="
last_modified: Fri, 04 Dec 2026 08:24:34 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-jamf
sha256: 58f49ff6358892714f0a10e160823a02d50fcc6d6609ce80de9c3389d8c5f0a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Jamf and Microsoft Security Copilot

Jamf Pro provides comprehensive MDM data. You can use the Jamf plugin with Microsoft Security Copilot to streamline how your security analysts access data, simplify the process of gathering crucial information, and facilitate seamless collaboration between IT and Security teams.

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Know before you begin

Integration with Security Copilot requires an API Key. You must have the *Analyst Viewer* or *Admin* role assigned in Jamf to get your API key. You'll need to take the following steps before using the plugin.

1. Sign into your Jamf Pro instance.
2. Create your API client. See [Jamf Pro Documentation 11.4.0: API Roles and Clients](https://learn.jamf.com/en-US/bundle/jamf-pro-documentation-current/page/API_Roles_and_Clients.html).
3. Assign an API role to the client that has the *Read Computers* privilege.

    ![Screenshot showing how to assign an API role to a client with Read Computers permissions.](media/jamf-api-role.png)
4. Securely copy the client ID, client secret, and required scopes (scope number).
5. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
6. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.
7. Next to **"Inventory Insights by Jamf**, select the toggle to enable it.
8. Provide the following information:

    - Jamf Pro Instance URL: `https://your-instance.jamfcloud.com`
    - ClientId: (Paste the copied client ID)
    - ClientSecret: (Paste the copied client secret)
    - TokenEndpoint: `https://your-instance.jamfcloud.com/api/oauth/token`
    - Scopes: `api-role:2` (whatever API scope number is associated with the role you created)
    - AuthorizationContentType: `application/x-www-form-urlencoded`

    ![Sceenshot sowing Jamf settings to fill in for the Security Copilot plugin.](media/jamf-settings.png)
9. Save your changes.

## Sample Jamf prompts

After the Jamf plugin is configured, you can use it by typing `Jamf` in your Security Copilot prompt bar, followed by an action.

Here are some examples to try:

`Does the mac H2WFP7BPF6NV have any suspicious applications installed?`

`What are all the user accounts on mac H2WFP7BPF6NV and what are their privilege levels?`

`Get complete inventory details for mac serial number H2WFP7BPF6NV.`

`Show hardware and security configuration for the mac with serial number H2WFP7BPF6NV.`

`List all installed applications on mac H2WFP7BPR6NV.`

`Check Filevault status for mac H2WFP7BPF6NV.`

`What are the firewall settings on mac H2WFP7BPQ6FV?`

## Provide feedback

To provide feedback, contact [Jamf](https://www.jamf.com/).
