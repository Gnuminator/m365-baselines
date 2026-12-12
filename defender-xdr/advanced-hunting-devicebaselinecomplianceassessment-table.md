---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-devicebaselinecomplianceassessment-table
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "iov7fgv4wLlVEgAiIXisko/qorY="
last_modified: Sat, 05 Dec 2026 09:23:25 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicebaselinecomplianceassessment-table
sha256: f7a38285fffa0aacd0bc676fb9c66380bae4e76ee441dc4ab79defded0a7f203
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# DeviceBaselineComplianceAssessment table in the advanced hunting schema - Microsoft Defender XDR

**Applies to:**

- Microsoft Defender
- Microsoft Defender for Endpoint

Important

Some information relates to prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

The `DeviceBaselineComplianceAssessment` table in the advanced hunting schema contains baseline compliance assessment snapshot, which indicates the status of various security configurations related to baseline profiles on devices.

This advanced hunting table is populated by records from Microsoft Defender for Endpoint. If your organization hasn't deployed the service in Microsoft Defender, queries that use the table aren't going to work or return any results. For more information about how to deploy Defender for Endpoint in the Defender portal, read [Deploy supported services](deploy-supported-services).

For information on other tables in the advanced hunting schema, see [the advanced hunting reference](advanced-hunting-schema-tables).

| Column name | Data type | Description |
| --- | --- | --- |
| `DeviceId` | `string` | Unique identifier for the device in the service |
| `DeviceName` | `string` | Fully qualified domain name (FQDN) of the device |
| `OSPlatform` | `string` | Platform of the operating system running on the device. This indicates specific operating systems, including variations within the same family, such as Windows 11, Windows 10 and Windows 7. |
| `OSVersion` | `string` | Version of the operating system running on the device |
| `ConfigurationId` | `string` | Identifier for a configuration within a specific benchmark and benchmark version |
| `ProfileId` | `string` | Unique identifier for the profile |
| `IsCompliant` | `nullable bool` | Indicates whether the device that initiated the event is compliant or not |
| `IsApplicable` | `boolean` | Indicates whether the configuration or policy is applicable |
| `Source` | `dynamic` | The registry path or other location used to determine the current device setting |
| `RecommendedValue` | `dynamic` | Set of expected values for the current device setting to be compliant |
| `CurrentValue` | `dynamic` | Set of detected values found on the device |
| `IsExempt` | `boolean` | Indicates whether the device is exempt from having the baseline configuration |
