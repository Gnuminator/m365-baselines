---
source: https://learn.microsoft.com/compliance/assurance/assurance-dealing-with-data-corruption
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TJfgBVP/2No9sVZ1XhTjtUGX7+I="
last_modified: Sat, 05 Dec 2026 08:23:03 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-dealing-with-data-corruption
sha256: f7c1d7f770aab9b92e144d99f38fc08eb6eec2edf79db6e1084aafbb4994311b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 Dealing with Data Corruption - Microsoft Service Assurance

One of the challenging aspects of running a large-scale cloud service is handling data corruption, given the large volume of data and independent systems. Data corruption can occur because of:

- Application or infrastructure bugs that corrupt some or all of the application state
- Hardware issues that result in lost data or an inability to read data
- Human operational errors
- Malicious hackers and insiders
- Incidents in external services that result in some loss of data

Because greater resiliency in data integrity means fewer data corruption incidents, Microsoft built into Microsoft 365 protection mechanisms to prevent corruption from happening, and systems and processes that enable us to recover data if it does. Checks and processes exist within the various stages of the engineering release process to increase resiliency against data corruption, including:

- System design
- Code organization and structure
- Code review
- Unit tests, integration tests, and system tests
- Trip wires tests and gates

Within Microsoft 365 production environments, peer replication between datacenters ensures that there are always multiple live copies of any data. Standard images and scripts recover lost servers, and replicated data restores customer data. In Exchange Online, every mailbox is hosted in [Database Availability Groups (DAGs)](/en-us/compliance/assurance/assurance-exchange-data-resiliency#database-availability-groups) and replicated to geographically separate datacenters within the same region. Each mailbox database has four copies distributed across datacenters within the DAG: one active copy, two up-to-date copies, and one 7-day lagged copy used in the rare event of catastrophic logical corruption. For SharePoint and OneDrive, [files are written simultaneously](/en-us/compliance/assurance/assurance-sharepoint-onedrive-data-resiliency#blob-storage-resilience) to a primary and secondary datacenter region. Multiple types of [checksums](/en-us/compliance/assurance/assurance-sharepoint-onedrive-data-resiliency#integrity-checks) are stored in metadata in a separate location from the corresponding files and ensure data integrity through all stages of the data lifecycle.

Because of the built-in data resiliency checks and processes, Microsoft maintains backups only of Microsoft 365 information system documentation (including security-related documentation), using built-in replication in SharePoint and our internal code repository tool, Source Depot. System documentation is stored in SharePoint, and Source Depot contains system and application images. Both SharePoint and Source Depot use versioning and are replicated in near real time.

## Resources

- [Exchange Database Availability Groups](/en-us/compliance/assurance/assurance-exchange-data-resiliency#database-availability-groups)
- [How does Exchange protect mailbox data?](/en-us/exchange/back-up-email#how-does-exchange-online-protect-mailbox-data)
- [SharePoint & OneDrive storage resilience](/en-us/compliance/assurance/assurance-sharepoint-onedrive-data-resiliency#blob-storage-resilience)
- [SharePoint & OneDrive integrity checks](/en-us/compliance/assurance/assurance-sharepoint-onedrive-data-resiliency#integrity-checks)
