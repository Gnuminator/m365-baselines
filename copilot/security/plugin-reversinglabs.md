---
source: https://learn.microsoft.com/copilot/security/plugin-reversinglabs
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bONJNH3iMjAyQyMh4NHT5ToHoQw="
last_modified: Fri, 04 Dec 2026 08:24:35 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/plugin-reversinglabs
sha256: 1f0e85d68570c9904684bae46a12bf4c95d0e57c1831005bf1ede90359fb1a12
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ReversingLabs and Microsoft Security Copilot

ReversingLabs provides empowers SOC teams to understand the file-based threats in an environment. Analysts can use Security Copilot to summarize complex file reputation information and file analysis reports for quicker triage and response time.

Note

This article contains information about third-party plugins. This is provided to help complete integration scenarios. However, Microsoft does not provide troubleshooting support for third-party plugins. Contact the third-party vendor for support.

## Know before you begin

Integration with Security Copilot requires a Spectra Intelligence user account. You'll need to take the following steps before using the plugin.

1. Get your ReversingLabs user account and password.
2. Sign in to [Microsoft Security Copilot](https://securitycopilot.microsoft.com/).
3. Access **Manage Plugins** by selecting the **Plugin** button from the prompt bar.

    - If you use, **ReversingLabs Spectra Analyze**, select "Set Up" to configure and enable it.
    - If you use, **ReversingLabs Spectra Intelligence**, select "Set Up" to configure and enable it.
4. In the ReversingLabs settings pane, provide your ReversingLabs user account and password.
5. Save your changes.

## Sample ReversingLabs Spectra Intelligence prompts

After the ReversingLabs Spectra Intelligence plugin is configured, you can use it by typing `ReversingLabs` in your Security Copilot prompt bar, followed by an action. The following table provides several examples you can try:

| Capability Prompt Suggestion | Description | Example natural language prompt |
| --- | --- | --- |
| `GetFileHashReputation` | This capability is used to retrieve file hash reputation information. | `What is the reputation of hash a6e728c3331f46763f643f7192959716034767e5?` |
| `GetDetailedFileAnalysisResults` | Retrieve additional analysis details for the supplied file hash. | `Get the MITRE ATT&CK techniques from the detailed file analysis of a6e728c3331f46763f643f7192959716034767e5.` |
| `GetDynamicAnalysisReport` | Retrieve the full sandbox dynamic analysis report for the supplied file hash. | `Get the dynamic analysis report for a6e728c3331f46763f643f7192959716034767e5 and summarize any new network connections created.` |

## Sample ReversingLabs Spectra Analyze prompts

After the ReversingLabs Spectra Analyze plugin is configured, you can use it by typing `ReversingLabs` in your Security Copilot prompt bar, followed by an action. The following table provides several examples you can try:

| Capability Prompt Suggestion | Description | Example natural language prompt |
| --- | --- | --- |
| `GetFileClassification` | This capability is used to retrieve file hash classification information from a Spectra Analyze appliance. | `What is the classification of hash a6e728c3331f46763f643f7192959716034767e5?` |
| `GetTiCoreReport` | Retrieve the TitanumCore analysis report for the provided file hash from a Spectra Analyze appliance. | `Get the TiCore report for hash a6e728c3331f46763f643f7192959716034767e5` |

## Frequently Asked Questions (FAQ)

### Why are prompts failing to invoke ReversingLabs?

If prompts fail to invoke, make sure you're using a supported prompt (see the preceding examples). Otherwise, invoke ReversingLabs directing by using `/`.

### Why are prompts failing to return data?

If prompts fail to return data, check your Spectra Intelligence usage limits.

## Provide feedback

To provide feedback, contact [ReversingLabs](https://www.reversinglabs.com/).
