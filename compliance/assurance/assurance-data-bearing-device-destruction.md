---
source: https://learn.microsoft.com/compliance/assurance/assurance-data-bearing-device-destruction
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "d3yplZX0Dyx0G2vICzRfM7A9P7Q="
last_modified: Fri, 04 Dec 2026 03:09:31 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-data-bearing-device-destruction
sha256: f0fb886d8c94404ad674ef173db5cf70fea9c5b3a5dec388ea79874607a56749
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data-bearing device destruction - Microsoft Service Assurance

## Data destruction overview

Microsoft has data-bearing device (DBD) guidelines, policies, security requirements, and procedures for handling and managing DBDs within Microsoft datacenters.

A DBD is any storage device capable of storing customer or proprietary Microsoft data:

- Hard disk drives (HDD)
- Solid-state drives (SSD)
- USB drives
- IO Accelerator cards
- SD/Compact Flash cards
- HSM cards
- PCIe SSD cards
- NVDIMM (Non-Volatile Dual In-line Memory Module)

Failed DBDs used within Microsoft datacenters are audited and destroyed within the datacenter campus. You can retire any asset from service and evaluate it for disposal in a manner that matches its security and privacy requirements and asset classification. Follow any applicable rules, laws, and regulations.

Microsoft uses three categories of data sanitization for DBDs and assets containing data:

- **Clear**: relates to the logical techniques that help to sanitize data in all user-addressable storage locations for protection against simple noninvasive data recovery techniques. These techniques typically apply through the standard read and write commands to the storage device, such as by rewriting with a new value or using a menu option to reset the device to the factory state (where rewriting isn't supported).
- **Purge**: relates to physical or logical techniques that render target data recovery infeasible using state-of-the-art laboratory techniques.
- **Destroy**: renders target data recovery infeasible using state-of-the-art laboratory techniques and results in the subsequent inability to use the media for storage of data.

Purge and destroy sanitization uses tools and processes approved by the Security Group. Records are kept of the erasure and destruction of assets. Devices that fail to complete the clear are successfully degaussed (for magnetic media only), multipin punched (for chip-based boards such as SSDs), or destroyed.

## Clear

If you evaluate a retired asset and determine that it's nonaccessible, clear it by using an approved data eradication solution. Microsoft datacenters use the NIST SP-800-88 clear guidelines.

## Purge

Depending on the on-site configuration and device availability, some devices are purged before destruction. Purge devices include NSA-approved degaussers for magnetic media and multi-pin punch devices for solid-state media. Microsoft datacenters use the NIST SP-800-88 purge guidelines.

## Destroy

If you evaluate a retired asset and determine that it's accessible, destroy it onsite by using an approved standard operating procedure that meets NIST SP-800-88 guidelines. These DBDs are physically and logically tracked to maintain chain of custody through final disposition.

Each Microsoft datacenter uses an on-site process to sanitize and dispose of failed and retired DBDs. During this process, Microsoft personnel ensure chain of custody is maintained throughout the disposal process.

## Resources

- [NIST Special Publication 800-88](https://csrc.nist.gov/publications/detail/sp/800-88/rev-1/final)
