---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-devicebaselinecomplianceassessmentkb-table
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "K0vqYI60kMrXtLsgTpeXbbMl98g="
last_modified: Sat, 05 Dec 2026 09:23:25 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicebaselinecomplianceassessmentkb-table
sha256: a42a875cca31070c7ac1d28d9e841199f730893d356bd7a2ee65dd056d8aeeff
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# DeviceBaselineComplianceAssessmentKB table in the advanced hunting schema - Microsoft Defender XDR

Important

Some information relates to prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

The `DeviceBaselineComplianceAssessmentKB` table in the advanced hunting schema contains information about various security configurations used by baseline compliance to assess devices.

This advanced hunting table is populated by records from Microsoft Defender for Endpoint. If your organization hasn't deployed the service in Microsoft Defender, queries that use the table aren't going to work or return any results. For more information about how to deploy Defender for Endpoint in the Defender portal, read [Deploy supported services](deploy-supported-services).

For information on other tables in the advanced hunting schema, see [the advanced hunting reference](advanced-hunting-schema-tables).

| Column name | Data type | Description |
| --- | --- | --- |
| `ConfigurationId` | `string` | Identifier for a configuration within a specific benchmark and benchmark version |
| `ConfigurationName` | `string` | Display name of the configuration |
| `ConfigurationDescription` | `string` | Description of the configuration |
| `ConfigurationRationale` | `string` | Description of any associated risks and rationale behind the configuration |
| `ConfigurationCategory` | `string` | Category or grouping to which the configuration belongs |
| `BenchmarkProfileLevels` | `dynamic` | List of benchmark compliance levels for which the configuration is applicable |
| `CCEReference` | `string` | Unique Common Configuration Enumeration (CCE) identifier for the configuration |
| `RemediationOptions` | `string` | Recommended actions to reduce or address any associated risks |
| `ConfigurationBenchmark` | `string` | Industry benchmark recommending the configuration |
| `ConfigurationBenchmarkVersion` | `string` | Version of the industry benchmark recommending the configuration |
| `Source` | `dynamic` | The registry path or other location used to determine the current device setting |
| `RecommendedValue` | `dynamic` | Set of expected values for the current device setting to be compliant |
