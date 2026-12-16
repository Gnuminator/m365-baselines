---
source: https://learn.microsoft.com/defender-endpoint/configure-mssp-notifications
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "DoYB9NiAl01tM3966vZJOUMPVfY="
last_modified: Mon, 14 Dec 2026 13:38:40 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/configure-mssp-notifications
sha256: ce90f23cba5884f804823b344efb1b18f4ea1fd2cced5f3ac247cbb54bfcc668
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure alert notifications that are sent to MSSPs - Microsoft Defender for Endpoint

Note

This step can be done by either the MSSP customer or MSSP. MSSPs must be granted the appropriate permissions to configure this on behalf of the MSSP customer.

After access the portal is granted, alert notification rules can be created so that emails are sent to MSSPs when alerts associated with the tenant are created and set conditions are met.

For more information, see [Create rules for alert notifications](/en-us/defender-xdr/configure-email-notifications#create-rules-for-alert-notifications).

These check boxes must be checked:

- **Include organization name** - The customer name will be added to email notifications
- **Include tenant-specific portal link** - Alert link URL will have tenant specific parameter (tid=target\_tenant\_id) that allows direct access to target tenant portal
