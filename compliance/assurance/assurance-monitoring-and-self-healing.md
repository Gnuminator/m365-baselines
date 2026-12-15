---
source: https://learn.microsoft.com/compliance/assurance/assurance-monitoring-and-self-healing
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pL2twr2kDU/xuW8masdsWr1ITTk="
last_modified: Sat, 05 Dec 2026 08:23:08 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-monitoring-and-self-healing
sha256: 512f924cee2f762bd719f98b4958df24d089a769de5e1720788d25ec3057d317
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data monitoring and self-healing in Microsoft 365 - Microsoft Service Assurance

Given the scale of Microsoft 365, it would be impossible to keep customer data resilient and safe from malware without built-in monitoring that's comprehensive, alerting that's intelligent, and self-healing that's fast and reliable. Monitoring a set of services at the scale of Microsoft 365 is challenging. New mindsets and methodologies needed to be introduced, and new sets of technology needed to be created to operate and manage services in a connected global environment. We've moved away from the traditional monitoring approach of data collection and filtering to create alerts to an approach that's based on data analysis; taking signals and building confidence in that data and then using automation to recover or resolve the issue. This approach helps take humans out of the recovery equation, which in turn makes operations less expensive, faster, and less error prone.

Fundamental to Microsoft 365 monitoring is a collection of technologies that comprise our Data Insights Engine, which is built on Azure, SQL Azure, and [open-source streaming database technology](https://cassandra.apache.org/). It's designed to collect and aggregate data and reach conclusions. Currently, it processes more than 500 million events per hour from more than 100,000 servers (~15 TB per day) scattered across dozens of datacenters in many regions, and these numbers are growing.

Microsoft 365 uses *outside-in monitoring*, which involves creating synthetic transactions to test everything that's important. For example, in Exchange each scenario tests every database worldwide every five minutes in a scattered fashion, providing near continuous coverage of everything that lives in the system. From multiple locations, 250 million test transactions per day are performed to create a robust baseline or heartbeat for the service.

Microsoft 365 also uses the concept of *Red Alert*, which shrinks down all the monitoring signals from all of the machines in our datacenters to something manageable by a human being. The concept is simple: If something is happening across multiple signals, there must be something going on. It isn't about building confidence in one signal, it's about having reasonable fidelity for each signal so that you get greater accuracy. This monitoring system is so powerful that we don't have 24x7 staff watching our monitors; all we have is the machinery that wakes up if it detects a problem, in which case it will page the appropriate on-call personnel, or more often as is the case, it will just go ahead and solve the problem. Once we start collecting signals and building red alerts off them, we can start triangulating across all our service partitions.

Based on the combination of the failure alert and the Red Alerts, this alert indicates exactly which components could be having a problem, and that the system tries to correct the problem by itself by restarting a mailbox server.

In addition to self-healing capabilities such as single page restore, Exchange includes several features that take an approach to monitoring and self-healing, which focuses on preserving the end-user experience. These features include *Managed Availability*, which provides built-in monitoring and recovery actions, and AutoReseed, which automatically restores database redundancy after a disk failure.

## Managed Availability

Managed availability provides a native health checking and recovery solution that monitors and protects the end user's experience through recovery-oriented actions. Managed availability is the integration of built-in monitoring and recovery actions with the Exchange high availability platform. It's designed to detect and recover from problems as soon as they occur and are discovered by the system. Unlike previous external monitoring solutions and techniques for Exchange, managed availability doesn't try to identify or communicate the root cause of an issue. Instead, it's focused on recovery aspects that address three key areas of the end-user experience:

- **Availability** - Can users access the service?
- **Latency** - How is the experience for users?
- **Errors** - Are users able to accomplish what they want?

Managed availability is an internal feature that runs on every Microsoft 365 server running Exchange. It polls and analyzes hundreds of health metrics every second. If it finds something wrong, most of the time it fixes the issue automatically. But there are always issues that managed availability can't fix on its own. In those cases, managed availability escalates the issue to a Microsoft 365 support team via event logging.

## AutoReseed

Exchange servers are deployed in a configuration that stores multiple databases and their log streams on the same non-RAID disk. This configuration is often referred to as *just a bunch of disks* (JBOD) because it doesn't use storage redundancy mechanisms, such as RAID, to duplicate the data on the disk. When a disk fails in a JBOD environment, the data on that disk is lost.

Given the size of Exchange and the fact that it includes millions of disk drives, disk drive failures are a regular occurrence in Exchange. In fact, more than 100 fail every day. When a disk fails in an on-premises enterprise deployment, an administrator must manually replace the failed disk and restore the affected data. In a cloud deployment the size of Microsoft 365, having operators (cloud administrators) manually replacing disks isn't practical or economically feasible.

Automatic Reseed, or *AutoReseed*, is a feature that replaces the operator-driven action that normally responds to a disk failure, database corruption event, or other issue that necessitates a reseeding of a database copy. AutoReseed is designed to automatically restore database redundancy after a disk failure by using spare disks that you provision on the system. If a disk fails, the database copies stored on that disk are automatically reseeded to a preconfigured spare disk on the server, thereby restoring redundancy.
