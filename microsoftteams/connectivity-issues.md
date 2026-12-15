---
source: https://learn.microsoft.com/microsoftteams/connectivity-issues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TEK15kRXxHZBL7ggbnj1qWxHYPA="
last_modified: Wed, 09 Dec 2026 13:20:35 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/connectivity-issues
sha256: a2a22057ec92ed8ce953ea6674a398d332bcd2878266fd3a9759889316913286
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot connectivity issues with Teams client - Microsoft Teams

Most issues discovered with the Microsoft Teams client can be traced back to firewall or proxy connectivity. Verifying that the necessary URLs, IP addresses and ports are opened in your firewall or proxy will minimize unnecessary troubleshooting. For specific information on URLs and IPs required for Microsoft Teams, please see the [Microsoft 365 and Office 365 URLs and IP Address](https://support.office.com/article/Office-365-URLs-and-IP-address-ranges-8548a211-3fe7-47cb-abb1-355ea5aa88a2) support article. The following scenarios require specific URLs and ports to be opened in the firewall.

- Authentication
- Microsoft Teams Client Connectivity
- Collaboration
- Media
- Shared Services
- Third Party Integration
- Skype for Business Interoperability
- Skype for Business Client Interoperability

## When Teams is offline or in low bandwidth conditions

The good news is that Teams keeps running even when you're offline or running in low bandwidth conditions. Teams saves all your unsent messages for existing chats (for up to 24 hours) and sends them as soon as you're back online. If you're offline for longer than 24 hours, Teams lets you choose to resend or delete unsent messages. We're working on adding this functionality to new chats and will update this documentation when that's available.
