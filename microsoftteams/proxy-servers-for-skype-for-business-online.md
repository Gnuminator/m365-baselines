---
source: https://learn.microsoft.com/microsoftteams/proxy-servers-for-skype-for-business-online
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CpsSC9kQpCHTev0wuMSGskV9t7Y="
last_modified: Wed, 09 Dec 2026 13:19:13 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/proxy-servers-for-skype-for-business-online
sha256: 95860638307a29abfb6af359c882f5460e42414b3d7321cd0c44e49f344d6631
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Proxy servers for Teams - Microsoft Teams

This article provides guidance about using a proxy server with Microsoft Teams.

## Microsoft 365 connectivity

High quality, low latency connectivity is key to achieving call quality within Microsoft Teams.

We recommend that the path between the end user’s device and Microsoft 365 is as short and direct as possible and uses local Internet egress that's close to the end user, this enables traffic to quickly reach the closest Microsoft network service front door location.

## Not using a proxy server is recommended

Many organizations utilize proxy servers today within their network. As Microsoft Teams media traffic is already encrypted, passing this traffic through a proxy server doesn't make the traffic any more secure.

Proxies can also cause issues. Performance-related problems can be introduced to the environment through latency and packet loss by attempting to route Teams traffic through a proxy server. These issues can occur if the proxy can't handle the traffic volume or routes traffic to a Microsoft network service front door location that is farther from the end user.

Issues such as these result in a negative experience within Teams.

We recommend that Teams traffic bypasses proxy server infrastructure, including SSL inspection. You can achieve this by placing Teams Phones and Teams Rooms devices on a dedicated VLAN with direct internet access.

## Windows-based Teams devices

Windows-based Teams meeting rooms, and Surface Hubs support some proxy servers, but don't support proxy servers that require authentication.

We recommend that these devices bypass your proxy infrastructure and access Microsoft 365 services via your firewall.

## Android-based Teams devices

Android-based Teams devices, including Teams phones, panels, displays, and boards don't support authenticated proxy servers or tenant restrictions. Contact your OEM partner for details on unauthenticated proxy support.

We recommend that these devices bypass your proxy infrastructure and access Microsoft 365 services via your firewall.

## If you need to use a proxy server

Some organizations have no option to bypass a proxy for Teams traffic. If that's the case for you, the problems mentioned earlier need to be kept in mind.

Note

If you use a privately signed certificate on your proxy infrastructure (commonly used for SSL inspection), you need to install the privately signed certificate and the certificate chain on the Teams meeting room device to allow the device to trust the certificate. Installing privately signed certificates on Teams phones and other Android-based Teams devices isn't supported.

Microsoft also strongly recommends:

- Using local, external DNS resolution (some cloud-based proxy solutions can cause DNS resolution to occur in another location).
- Ensuring the path between the Teams device and our service is as short and direct as possible
- Using direct UDP-based routing rather than relying on TCP-based routing for media
- Allowing UDP traffic for Teams Media (3478-3481) through your firewall
- Allowing all required URLs and IPs, including those for Azure, Office 365, Intune, and Teams Rooms Pro (where used) through your firewall.
- Following the other recommendations in our networking guidelines: [Prepare your organization's network for Teams](prepare-network)

Following this guidance helps minimize potential problems.

## Recommendation for Teams events optimized for large audiences and Teams view-only meetings

Attendees in Teams events [optimized for large audiences](plan-events) (such as town halls) and Teams view-only meetings receive the stream via TCP HTTPS. We recommend that you bypass proxy servers and disable SSL inspection for the following URLs:

- Commercial cloud

    - \*.ml.cdn.office.net
    - \*.ml.teams.microsoft.com
    - \*.ml.communications.svc.cloud.microsoft
    - \*.ml.communications.svc.static.microsoft
- Government clouds

    - \*.ml.gcc.teams.microsoft.com
    - \*.ml.dod.teams.microsoft.us
    - \*.ml.gov.teams.microsoft.us
