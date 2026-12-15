---
source: https://learn.microsoft.com/microsoftteams/direct-routing-configure-media-bypass
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RpepVXsMLf92/BP7/c3UqIbdEqk="
last_modified: Fri, 04 Dec 2026 08:58:45 GMT
learn_updated_at: 2026-09-11T02:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/direct-routing-configure-media-bypass
sha256: ccc31f47bbd01a731b43866a324d424f974952e32aa9c6dc22d45903298407eb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure media bypass with Direct Routing - Microsoft Teams

Before configuring media bypass with Direct Routing, be sure you read [Plan for media bypass with Direct Routing](direct-routing-plan-media-bypass).

To turn on media bypass, the following conditions must be met:

1. Make sure that your Session Border Controller (SBC) vendor of choice supports media bypass and provides instructions on how to configure bypass on the SBC. To learn about SBCs, which ones support media bypass, and for instructions, see the certification page.
2. You need to turn on media bypass on the trunk using the following command: **Set-CSOnlinePSTNGateway -Identity &lt;sbc\_FQDN&gt; -MediaBypass $true**.
3. Make sure that the required ports are opened.

## Migrate from non-bypassed trunks to bypass-enabled trunks

You can switch all users at once or you can implement a phased approached (recommended).

- **Switch all users at once.** If all conditions are met, you can turn on bypass mode. However, all your production users are switched at the same time. Because you might experience some issues initially when you configure trunks and ports, your production user experience might be affected.
- **Phased approach. (Recommended)**. Create a new trunk for the same SBC (with a different port), test it, and change the online voice routing policy for the users to point to the new trunk.

    This approach is recommended because it allows for a smoother transition and uninterrupted user experience. This approach requires configuration of the SBC, a new FQDN name, and configuration of the firewall. Note you'll need to make sure that your certificate supports both trunks. In SAN, you need to have two names (**sbc1.contoso.com** and **sbc2.contoso.com**) or have a wildcard certificate.

![Migrate from non-bypassed trunks to bypass-enabled trunks).](media/direct-routing-media-bypass-8.png)

For instructions on how to configure the trunks and perform migration, see the documentation from your SBC vendor:

- [AudioCodes deployment documentation](https://www.audiocodes.com/solutions-products/products/products-for-microsoft-365/direct-routing-for-microsoft-teams)
- [Oracle deployment documentation](https://www.oracle.com/communications/partner-microsoft/)
- [Ribbon Communications deployment documentation](https://ribboncommunications.com/solutions/enterprise-solutions/microsoft-solutions/direct-routing-microsoft-teams-calling)
- [TE-Systems (anynode) deployment documentation](https://www.anynode.de/anynode-and-microsoft-teams/)

For a list of Session Border Controllers (SBCs) certified for Direct Routing, see [List of Session Border Controllers certified for Direct Routing](direct-routing-border-controllers).
