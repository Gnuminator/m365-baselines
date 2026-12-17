---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-system-integrity
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "GyWEF1vMhRVHTFjMtAs4OHOl8fg="
last_modified: Fri, 04 Dec 2026 03:19:11 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-system-integrity
sha256: 4820bff123fc4d75ed6ed3c5d301bcab693f78c9693ffdcf6c55357344271636
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit System Integrity - Windows 10

Audit System Integrity determines whether the operating system audits events that violate the integrity of the security subsystem.

Activities that violate the integrity of the security subsystem include the following:

- Audited events are lost due to a failure of the auditing system.
- A process uses an invalid local procedure call (LPC) port in an attempt to impersonate a client, reply to a client address space, read to a client address space, or write from a client address space.
- A remote procedure call (RPC) integrity violation is detected.
- A code integrity violation with an invalid hash value of an executable file is detected.
- Cryptographic tasks are performed.

Violations of security subsystem integrity are critical and could indicate a potential security attack.

**Event volume**: Low.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | Yes | Yes | Yes | The main reason why we recommend Success auditing for this subcategory is to be able to get RPC integrity violation errors and auditing subsystem errors (event 4612). However, if you are planning to manually invoke “[4618](event-4618)(S): A monitored security event pattern has occurred”, then you also need to enable Success auditing for this subcategory. The main reason why we recommend Failure auditing for this subcategory is to be able to get [Code Integrity](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/dd348642%28v=ws.10%29) failure events. |
| Member Server | Yes | Yes | Yes | Yes | The main reason why we recommend Success auditing for this subcategory is to be able to get RPC integrity violation errors and auditing subsystem errors (event 4612). However, if you are planning to manually invoke “[4618](event-4618)(S): A monitored security event pattern has occurred”, then you also need to enable Success auditing for this subcategory. The main reason why we recommend Failure auditing for this subcategory is to be able to get [Code Integrity](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/dd348642%28v=ws.10%29) failure events. |
| Workstation | Yes | Yes | Yes | Yes | The main reason why we recommend Success auditing for this subcategory is to be able to get RPC integrity violation errors and auditing subsystem errors (event 4612). However, if you are planning to manually invoke “[4618](event-4618)(S): A monitored security event pattern has occurred”, then you also need to enable Success auditing for this subcategory. The main reason why we recommend Failure auditing for this subcategory is to be able to get [Code Integrity](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/dd348642%28v=ws.10%29) failure events. |

**Events List:**

- [4612](event-4612)(S): Internal resources allocated for the queuing of audit messages have been exhausted, leading to the loss of some audits.
- [4615](event-4615)(S): Invalid use of LPC port.
- [4618](event-4618)(S): A monitored security event pattern has occurred.
- [4816](event-4816)(S): RPC detected an integrity violation while decrypting an incoming message.
- [5038](event-5038)(F): Code integrity determined that the image hash of a file is not valid. The file could be corrupt due to unauthorized modification or the invalid hash could indicate a potential disk device error.
- [5056](event-5056)(S): A cryptographic self-test was performed.
- [5062](event-5062)(S): A kernel-mode cryptographic self-test was performed.
- [5057](event-5057)(F): A cryptographic primitive operation failed.
- [5060](event-5060)(F): Verification operation failed.
- [5061](event-5061)(S, F): Cryptographic operation.
- [6281](event-6281)(F): Code Integrity determined that the page hashes of an image file are not valid. The file could be improperly signed without page hashes or corrupt due to unauthorized modification. The invalid hashes could indicate a potential disk device error.
- [6410](event-6410)(F): Code integrity determined that a file does not meet the security requirements to load into a process.
