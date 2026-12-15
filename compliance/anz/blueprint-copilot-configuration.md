---
source: https://learn.microsoft.com/compliance/anz/blueprint-copilot-configuration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "izwEc0ayaqHC7Yij91UR0D5QpPM="
last_modified: Sat, 05 Dec 2026 07:01:55 GMT
learn_updated_at: 2026-09-11T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/blueprint-copilot-configuration
sha256: 1499dc4d79eb4479497578edfd40162d1b1fea7e0781616e6f91d1bbfb40eb1e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configuration guidance for Copilot guidance for Sensitive and Regulated customers

This Microsoft Copilot configuration and planning guide is intended for Sensitive and Regulated customers in Australia and New Zealand sensitive. This guide aligns with the [Australian Signals Directorate (ASD) Blueprint for Secure Cloud](https://blueprint.asd.gov.au/) configuration guidance for Microsoft 365.

When your organization deploys Microsoft Copilot in a sensitive Microsoft 365 environment, consider the following configuration elements to achieve your desired security risk posture.

## Required

*Required* elements have clear, specific configuration requirements that are mandatory for Copilot to function.

- [Network connectivity](blueprint-copilot-reqconfig#network-connectivity)
- [Connected experiences](blueprint-copilot-reqconfig#connected-experiences)
- [Third party cookies](blueprint-copilot-reqconfig#third-party-cookies)
- [License assignment](blueprint-copilot-reqconfig#license-assignment)

## Recommended

*Recommended* elements address configuration that is appropriate and fit for purpose for a sensitive environment. Deviating from these recommendations doesn't prevent Copilot from functioning but might reduce overall functionality and could increase your risk exposure.

- [Office release channel](blueprint-copilot-recconfig#office-release-channel)
- [Feedback samples](blueprint-copilot-recconfig#feedback-samples)
- [Microsoft Teams](blueprint-copilot-recconfig#microsoft-teams)
- [Access to web content (Bing integration) in Microsoft Copilot and Copilot Chat](blueprint-copilot-recconfig#recommended-configuration-for-copilot-guidance-for-sensitive-and-regulated-customers)
- [Auditing](blueprint-copilot-recconfig#auditing-discovery-and-retention)
- [eDiscovery](blueprint-copilot-recconfig#ediscovery)
- [Monitoring data security](blueprint-copilot-recconfig#monitoring-data-security)

## Optional

*Optional* elements draw attention to extra features or configuration choices that aren't specific to Copilot. These elements help improve the user experience or increase the overall security and compliance posture of the environment.

- [Microsoft Edge browser](blueprint-copilot-optconfig#microsoft-edge-browser)
- [Windows desktop](blueprint-copilot-optconfig#windows-desktop)
- [Copilot mobile application](blueprint-copilot-optconfig#copilot-mobile-apps)
- [Web-based Copilot experiences](blueprint-copilot-optconfig#web-based-copilot-experiences)
