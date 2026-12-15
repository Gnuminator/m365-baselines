---
source: https://learn.microsoft.com/windows/security/hardware-security/hypervisor-enforced-paging-translation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "paKtT1a/eQXqtwktSKobQzx3jvE="
last_modified: Fri, 04 Dec 2026 10:28:37 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/hardware-security/hypervisor-enforced-paging-translation
sha256: e7859bd503c7dfbc7b5c39517c9a0aeb3abfed2d0cb56f28ec1f298dbf290fb6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hypervisor-enforced paging translation (HVPT)

## Hypervisor-enforced paging translation (HVPT) at a glance

Hypervisor-enforced Paging Translation (HVPT) is a security enhancement that enforces the integrity of guest virtual address to guest physical address translations to help protect critical system data from write-what-where attacks where the attacker can write an arbitrary value to an arbitrary location often as the result of a buffer overflow. HVPT helps protect page tables that configure critical system data structures.
