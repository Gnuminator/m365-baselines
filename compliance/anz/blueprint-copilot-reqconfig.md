---
source: https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Xg5s0t8z5z43hVfoJb5JlSXHFKo="
last_modified: Sat, 05 Dec 2026 08:22:51 GMT
learn_updated_at: 2026-09-11T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/blueprint-copilot-reqconfig
sha256: c0b3c859fbb7fd4b0100423f5e25503a2373261a3c66111937efdeade46223a5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Required configuration for Copilot aligning to Blueprint - ASD Blueprint

The Microsoft Copilot configuration and planning guide is intended for sensitive and regulated customers in Australia and New Zealand sensitive. This guide aligns with the [Australian Signals Directorate (ASD) Blueprint for Secure Cloud](https://blueprint.asd.gov.au/) configuration guidance for Microsoft 365.

This section refers to a required configuration. *Required* elements have clear, specific configuration requirements that are mandatory for Copilot to function.

## Network connectivity

A [network configuration](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges) that complies with the supported Microsoft 365 networking practices detailed in the Microsoft online documentation helps Microsoft Copilot work effectively. Configure networks to ensure secure, direct connectivity to Microsoft 365 services.

The primary objective of Microsoft 365 networking is to enhance the user experience by providing the least restrictive access to the nearest Microsoft 365 endpoints. The user experience quality is closely linked to the application’s performance and responsiveness. The key aim in network design should be to minimize latency by reducing the round-trip time from client devices to the Microsoft Global Network.

To optimize Microsoft 365 network performance, consider these principles:

- **Identify Microsoft network traffic**: Recognize and categorize network traffic associated with Microsoft 365 to manage it effectively.
- **Local branch egress**: Allow Microsoft 365 network traffic to directly access the internet from user locations, bypassing central routing.
- **Bypass proxies and packet inspection**: Enable Microsoft 365 traffic to avoid proxies and packet inspection as these can introduce latency and potentially interfere with data integrity and security.

A common failure mode for Microsoft Copilot occurs when a network blocks web sockets connectivity to the service. For more information about the latest Copilot-specific required network configurations, see [network requirements](/en-us/copilot/microsoft-365/microsoft-365-copilot-requirements). Also review the [additional Microsoft 365 endpoint requirements](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges), which enable proper function of Microsoft 365 components.

## Connected experiences

**Microsoft Copilot requires the Analyze Content connected experience category in Office to be enabled for Copilot to work in Microsoft 365 Apps, including Microsoft Teams.** For more information, review the [connected experiences guidance](/en-us/microsoft-365-apps/privacy/connected-experiences) for Microsoft Office.

While you can configure this setting with Group Policy in Active Directory Domain connected environments, you must configure it in the [Cloud Policy](https://config.office.com/officeSettings/officePolicies) of Microsoft 365 at a minimum. The web experiences and modern apps are controlled exclusively by the Cloud Policy. Rich client Office applications (Win32 apps) are controlled by both Group Policy and Cloud Policy, with Group Policy taking precedence where both are in use. For organizations that use a combination of Group Policy and Cloud Policy, keep these policies aligned to avoid confusion.

1. Disable **Allow the use of additional optional connected experiences in Office** in sensitive environments. These services are covered by consumer product terms and don't offer the same contractual commitments or security and compliance features as enterprise Microsoft 365 services.
2. Enable both the general **Allow the use of connected experiences in Office** and the specific **Allow the use of connected experiences in Office that analyze content** settings.

For information on Connected experiences, including configuration documentation, see [Copilot connected experiences](/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy).

Important

Both Group Policy and Cloud Policy mechanisms control the feedback policy.

## Third party cookies

Note

The term *third party* in this article doesn't refer to a separate organization or entity providing this functionality. It's a term to describe browser cookies that don't originate from the same service domain. This functionality is presently required to facilitate authentication flow for Copilot.

To ensure full functionality of Microsoft Copilot within the web versions of Office apps, such as Word Online, Excel Online, and PowerPoint Online, the browser must have third-party cookies enabled. This setting allows the authentication tokens to be properly exchanged with the Microsoft services that power the Copilot experience.

Therefore, when using these applications, the browser settings on end-users’ devices must permit third-party cookies on sharepoint.com to [facilitate this process](/en-us/deployedge/configure-edge-with-intune).

You should periodically check the requirements for Microsoft Copilot [online documentation](/en-us/copilot/microsoft-365/microsoft-365-copilot-requirements) and actively monitor the Microsoft 365 [Message Center](/en-us/microsoft-365/admin/manage/message-center) for changes to this and other requirements over time.

## License assignment

The Microsoft Copilot user subscription license [(License ID: 639dec6b-bb19-468b-871c-c5c441c4b0cb)](/en-us/entra/identity/users/licensing-service-plan-reference) contains eight separate components, which you can enable or disable for [individual users](/en-us/copilot/microsoft-365/microsoft-365-copilot-enable-users). Copilot is only available to users with a license assigned. If you remove the license from a user, the user loses access to Copilot.

### Copilot Studio in Microsoft Copilot

*License ID: fe6c28b3-d468-44ea-bbd0-a10a5167435c*

[Copilot Studio](https://www.microsoft.com/microsoft-copilot/microsoft-copilot-studio) is an extensibility feature that lets users configure tailored Copilot experiences and create Agents within Microsoft.

This license item is *Optional*. Enable it if you use Copilot Studio. To take advantage of the Agents functionality within your organization, Microsoft recommends enabling this item.

### Graph connectors in Microsoft Copilot

*License ID: 82d30987-df9b-4486-b146-198b21d164c7*

If your organization enables [Graph connectors](/en-us/graph/connecting-external-content-connectors-overview), you need to enable this feature for users who access data from those connectors. For more information, see [guidance on connectors and service architecture.](/en-us/compliance/anz/blueprint-copilot-servicecom)

This license item is *Optional*. Enable it if you enable Graph Connectors.

### Intelligent search

*License ID: 931e4a88-a67f-48b5-814f-16a5f1e6028d*

These search enhancements are a core value inclusion in Microsoft Copilot.

Enable this license item.

### Microsoft Copilot in SharePoint

*License ID: 0aedf20c-091d-420b-aadf-30c042609612*

Integration with SharePoint in Microsoft 365 and OneDrive is a core feature in Microsoft Copilot.

Enable this license item unless you disable SharePoint in Microsoft 365 and OneDrive.

### Microsoft Copilot in Microsoft Teams

*License ID: b95945de-b3bd-46db-8437-f2beb6ea2347*

Integration with Microsoft Teams is a core feature in Microsoft Copilot.

Enable this license item unless you disable Microsoft Teams.

### Microsoft Copilot in productivity apps

*License ID: a62f8878-de10-42f3-b68f-6149a25ceb97*

Integration into the Office apps is a core feature of Microsoft Copilot.

Enable this license item unless you don't use Microsoft 365 Apps (Office).

### Microsoft Copilot with Graph-grounded chat

*License ID: 3f30311c-6b1e-48a4-ab79-725b469da960* Graph-grounded chat connects Copilot Chat experiences with Microsoft 365 content through the Microsoft Graph. For more information, see [Microsoft Graph service architecture](blueprint-copilot-servicecom#microsoft-graph).

Enable this license item.

### Power Platform connectors in Microsoft Copilot

*License ID: 89f1c4c8-0878-40f7-804d-869c9128ab5d* Power Platform Connectors enable integration of data from Power Platform into Microsoft Copilot [Connectors and Plugins services](/en-us/microsoft-copilot-studio/copilot-connectors-in-copilot-studio). This integration affects the availability of Power Platform Connector Plugins, Power Automate Flow Plugins, and Dynamics 365 Plugins.

This license item is *Optional*. Enable it if you use Power Platform Connectors.
