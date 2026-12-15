---
source: https://learn.microsoft.com/windows/client-management/mdm/configuration-service-provider-support
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "T70+eB/I8dIMCvsbVznGVdFR22E="
last_modified: Fri, 04 Dec 2026 02:31:44 GMT
learn_updated_at: 2024-08-08T10:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/configuration-service-provider-support
sha256: 4e86df8620a90e0c1c7e07c988cb124eb1c582f78879cd0be11a2144a568617e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configuration service provider support

A configuration service provider (CSP) is an interface to read, set, modify, or delete configuration settings on the device. These settings map to registry keys or files. Some configuration service providers support the WAP format, some support SyncML, and some support both. SyncML is only used over-the-air for Open Mobile Alliance Device Management (OMA DM), whereas WAP can be used over-the-air for OMA Client Provisioning, or it can be included in the device image as a `.provxml` file that is installed during boot.

- For information about the bridge WMI provider classes that map to these CSPs, see [MDM Bridge WMI Provider](/en-us/windows/win32/dmwmibridgeprov/mdm-bridge-wmi-provider-portal).
- For CSP DDF files, see [Device description framework files](configuration-service-provider-ddf).
