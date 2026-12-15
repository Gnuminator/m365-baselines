---
source: https://learn.microsoft.com/windows-365/enterprise/nested-virtualization
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "amF5WUA0b7GjKqSzZrd3lKQ9JJY="
last_modified: Fri, 04 Dec 2026 02:44:15 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/nested-virtualization
sha256: 84ff5f51173c28172ce72bcc1a1d1cb9f8f4384ccf7eb4314de95951fbfa50a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up virtualization-based workloads on your Windows 365 Cloud PC.

Virtualization-based workloads let customers use the following systems on their Windows 365 Enterprise Cloud PCs:

- Windows Subsystem for Linux (WSL)
- Sandbox
- Hyper-V

## Requirements

To use virtualization-based workloads, the Cloud PC must meet these requirements:

- 4vCPU or higher Cloud PC (Downsizing to 2vCPU Cloud PCs will disable nested virtualization).
- Be provisioned in one of the [supported regions](requirements?tabs=enterprise,ent#supported-azure-regions-for-cloud-pc-provisioning) for Windows 365. (Nested virtualization isn't currently supported in South Africa North).
- Some users might experience a decline in their 4vCPU Cloud PC performance when using nested virtualization. For more information on addressing such performance issues, see [Troubleshooting](troubleshooting#performance-decreases-with-nested-virtualization).

GPU Cloud PCs don't support nested virtualization.

## Set up virtualization-based workloads

To set up a specific virtualization-based workloads system, see the following articles:

- [Set up a WSL development environment](/en-us/windows/wsl/setup/environment).
- [Install Hyper-V on Windows 10](/en-us/virtualization/hyper-v-on-windows/quick-start/enable-hyper-v).
