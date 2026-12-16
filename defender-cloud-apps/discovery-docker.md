---
source: https://learn.microsoft.com/defender-cloud-apps/discovery-docker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NIws/6fxj6sjonrKPZkcQLiFmdQ="
last_modified: Mon, 14 Dec 2026 13:37:57 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/discovery-docker
sha256: ec909c02476bd801be2185631915085cfeb33d56d8bf98a6ebda0260f537caf9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure automatic log upload for continuous reports in Microsoft Defender for Cloud Apps - Microsoft Defender for Cloud Apps

Log collectors enable you to easily automate log upload from your network. The log collector runs on your network and receives logs over Syslog or FTP. Each log is automatically processed, compressed, and transmitted to the portal. FTP logs are uploaded to Microsoft Defender for Cloud Apps after the file finished the FTP transfer to the Log Collector. For Syslog, the Log Collector writes the received logs to the disk. Then the collector uploads the file to Defender for Cloud Apps when the file size is larger than 40 KB.

After a log is uploaded to Defender for Cloud Apps, it's moved to a backup directory. The backup directory stores the last 20 logs. When new logs arrive, the old ones are deleted. Whenever the log collector disk space is full, the log collector drops new logs until it has more free disk space (this shouldn't happen if prerequisites are properly met). You'll receive a warning on the **Log collectors** tab of the **Upload logs automatically** settings when the log collector drops new logs because disk space is full.

Before setting up automatic log file collection, verify your log matches the expected log type. You want to make sure Defender for Cloud Apps can parse your specific file. For more information, see [Using traffic logs for cloud discovery](create-snapshot-cloud-discovery-reports#log-format).

Note

- Defender for Cloud Apps provides support for forwarding logs from your SIEM server to the Log Collector assuming the logs are being forwarded in their original format. However, it is highly recommended that you integrate the log collector directly with your firewall and/or proxy.
- The log collector compresses data before it is uploaded. The outbound traffic on the log collector will be 10% of the size of the traffic logs it receives.
- If the log collector encounters issues, you will receive an alert after data wasn't received for 48 hours.

## Prerequisites

Make sure your environment meets the following system requirements:

- Disk space 250 GB
- CPU cores: 2
- CPU Architecture: Intel® 64 and AMD 64
- RAM: 4 GB
- Set your firewall as described in [Network requirements](/en-us/defender-cloud-apps/network-requirements)

Note

To install a new log collector version, you must stop the log collector, remove the current image, and then install the new one.

Note

If you have an existing log collector and want to remove the collector container before deploying the log collector again, or if you simply want to remove the collector container, run the following commands:

`docker stop <collector_name>`

`docker rm <collector_name>`

## Log collector performance

The Log collector can successfully handle log capacity of up to 50 GB per hour. The main bottlenecks in the log collection process are:

- Network bandwidth - Your network bandwidth determines the log upload speed.
- I/O performance of the virtual machine - Determines the speed at which logs are written to the log collector's disk. The log collector has a built-in safety mechanism that monitors the rate at which logs arrive and compares it to the upload rate. In cases of congestion, the log collector starts to drop log files. If your setup typically exceeds 50 GB per hour, it's recommended that you split the traffic between multiple log collectors.
