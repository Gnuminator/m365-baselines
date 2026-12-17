---
source: https://learn.microsoft.com/defender-endpoint/partner-integration
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "zw2H4ndaAta0ppPafC8SAqrZwSQ="
last_modified: Mon, 14 Dec 2026 11:50:28 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/partner-integration
sha256: 4f4fd58973eec3212575eb6002667d771266bc9aaf0eacca1055bc9258f83000
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender for Endpoint partner opportunities and scenarios - Microsoft Defender for Endpoint

Partners can easily extend their existing security offerings on top of the open framework and a rich and complete set of APIs to build extensions and integrations with Defender for Endpoint.

The APIs span functional areas including detection, management, response, vulnerabilities, and intelligence-wide range of use cases. Based on the use case and need, partners can either stream or query data from Defender for Endpoint.

The following scenarios serve as examples of the extensibility of the platform. You aren't limited to the examples and we certainly encourage you to use the open framework to discover and explore other scenarios.

For information about how to become a Microsoft Defender for Endpoint partner to integrate your solution in Defender for Endpoint, see the [Microsoft Partner Center](https://partner.microsoft.com).

To find professional services supported by Microsoft Defender XDR, see the [Microsoft Marketplace](https://marketplace.microsoft.com).

## Scenario 1: External alert correlation and Automated investigation and remediation

Defender for Endpoint offers unique automated investigation and remediation capabilities to drive incident response at scale.

Integrating the automated investigation and response capability with other solutions such as network security products or other endpoint security products help to address alerts. The integration also minimizes the complexities surrounding network and device signal correlation, effectively streamlining the investigation and threat remediation actions on devices.

Defender for Endpoint adds support for this scenario in the following forms:

- External alerts can be pushed into Defender for Endpoint and presented side by side with additional device-based alerts from Defender for Endpoint. This view provides the full context of the alert - with the real process and the full story of attack.
- Once an alert is generated, the signal is shared across all Defender for Endpoint protected endpoints in the enterprise. Defender for Endpoint takes immediate automated or operator-assisted response to address the alert.

## Scenario 2: Security orchestration and automation response (SOAR) integration

Orchestration solutions can help build playbooks and integrate the rich data model and actions that Defender for Endpoint APIs expose to orchestrate responses, such as query for device data, trigger device isolation, block/allow, resolve alert, and others.

## Scenario 3: Indicators matching

Indicator of compromise (IoCs) matching is an essential feature in every endpoint protection solution. This capability is available in Defender for Endpoint and gives the ability to set a list of indicators for prevention, detection, and exclusion of entities. One can define the action to be taken as well as the duration for when to apply the action.

## Related article

- [Overview of management and APIs](api/management-apis)
