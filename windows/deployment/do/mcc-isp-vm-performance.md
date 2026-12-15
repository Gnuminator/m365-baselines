---
source: https://learn.microsoft.com/windows/deployment/do/mcc-isp-vm-performance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ONhNc+PoYgaHWqiIgZ8SmVB4Qbc="
last_modified: Sat, 05 Dec 2026 09:00:03 GMT
learn_updated_at: 2026-06-16T21:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-isp-vm-performance
sha256: b7ef80d3eb5df35741339d6fa534fc9248da360b0280a54664bfca4d9c943eb0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enhancing cache performance - Microsoft Connected Cache for ISPs

To make sure you're maximizing the performance of your cache node, review the following information:

#### OS requirements

The Microsoft Connected Cache module is optimized for Ubuntu 24.04 LTS. Install Ubuntu 24.04 LTS on a physical server or VM of your choice.

#### NIC requirements

- Multiple NICs on a single Microsoft Connected Cache instance are supported using a *link aggregated* configuration.
- 10 Gbps NIC is the minimum speed recommended, but any NIC is supported.

#### Drive performance

The maximum number of disks supported is 9. When configuring your drives, we recommend SSD drives as cache read speed of SSD is superior to HDD. In addition, using multiple disks is recommended to improve cache performance.

RAID disk configurations are discouraged as cache performance will be impacted. If using RAID disk configurations, ensure striping.

### Hardware configuration example

There are many hardware configurations that suit Microsoft Connected Cache. As an example, a customer has deployed the following hardware configuration and is able to achieve a peak egress of about 35 Gbps:

**Dell PowerEdge R330**

- 2 x Intel(R) Xeon(R) CPU E5-2630 v3 @ 2.40 GHz, total 32 core
- 48 GB, Micron Technology 18ASF1G72PDZ-2G1A1, Speed: 2133 MT/s
- 4 - Transcend SSD230s 1 TB SATA Drives
- Intel Corporation Ethernet 10G 2P X520 Adapter (Link Aggregated)

## Enhancing virtual machine performance

In virtual environments, the cache server egress peaks at around 1.1 Gbps. If you want to maximize the egress in virtual environments, it's critical to change two settings.

### Virtual machine settings

Change the following settings to maximize the egress in virtual environments:

1. Enable **Single Root I/O Virtualization (SR-IOV)** in the following three locations:

    - The BIOS of the Connected Cache virtual machine
    - The network card properties of the Connected Cache virtual machine
    - The hypervisor for the Connected Cache virtual machine

    Microsoft has found these settings to double egress when using a Microsoft Hyper-V deployment.
2. Enable high performance in the BIOS instead of energy savings. Microsoft has found this setting to also nearly double egress in a Microsoft Hyper-V deployment.
