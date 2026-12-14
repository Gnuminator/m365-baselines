---
source: https://learn.microsoft.com/defender-endpoint/investigate-ip
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "skNX7VLQs0j2jvICt7Q66hymB1E="
last_modified: Mon, 14 Dec 2026 11:23:04 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/investigate-ip
sha256: 6a7c5f2b5ce9f8ea2db4dd0772ca8461c71b12c431fd569625eeb227938a2971
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Investigate an IP address associated with an alert - Microsoft Defender for Endpoint

Examine possible communication between your devices and external internet protocol (IP) addresses.

Identifying all devices in the organization that communicated with a suspected or known malicious IP address, such as Command and Control (C2) servers, helps determine the potential scope of breach, associated files, and infected devices.

You can find information from the following sections in the IP address view:

- IP geo information
- Alerts related to this IP
- IP in organization observations
- Prevalence in organization

## IP geolocation information

In the IP address view, the left pane provides IP details (if available).

- Organization (ISP)
- ASN
- Country
- State
- City
- Carrier
- Latitude
- Longitude
- Postal code

## Related alerts

The **Related alerts** section provides a list of alerts that are associated with the IP.

## IP activity observed in the organization

The **IP activity observed in the organization** section provides a list of devices that have a connection with this IP and the last event details for each device (the list is limited to 100 devices).

## IP prevalence in the organization

The **IP prevalence in the organization** section displays how many devices have connected to this IP address, and when the IP was first and last seen. You can filter the results of this section by time period; the default period is 30 days.

**Investigate an external IP:**

1. Enter the IP address in the **Search** field.
2. Select the IP suggestion box and open the IP side panel.
3. Select **Enter**.

Details about the IP address are displayed, including: registration details (if available), prevalence of devices in the organization that communicated with this IP Address (during selectable time period), and the devices in the organization that were observed communicating with this IP address.

Note

Search results will only be returned for IP addresses observed in communication with devices in the organization.

Use the IP search filters at the top of the page to define the search criteria. You can also use the timeline search box to filter the displayed results of all devices in the organization observed communicating with the IP address, the file associated with the communication and the last date observed.

Clicking any of the device names will take you to that device's view, where you can continue to investigate reported alerts, behaviors, and events.
