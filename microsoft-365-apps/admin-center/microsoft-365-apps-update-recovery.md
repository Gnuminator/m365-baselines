---
source: https://learn.microsoft.com/microsoft-365-apps/admin-center/microsoft-365-apps-update-recovery
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5EbFQUaAmpkY+/roCTdFix70tz8="
last_modified: Sat, 05 Dec 2026 21:18:19 GMT
learn_updated_at: 2026-12-01T21:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/admin-center/microsoft-365-apps-update-recovery
sha256: 398b8399582510d42e606d7ad4293c7c030839e24e4997634c80fd0d674f65d6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 Apps Update Recovery - Microsoft 365 Apps

Microsoft 365 Apps Update Recovery identifies devices that run outdated Microsoft 365 Apps builds and takes recovery actions to help update them to a current, supported version. This feature helps protect your organization from the security, reliability, and compatibility risks of outdated builds.

Update Recovery is enabled by default. You don't need to take any action if you want Microsoft to identify and remediate devices that aren't staying current with updates. Microsoft determines which devices are eligible for Update Recovery.

## Data collected in Audit mode

Update Recovery collects diagnostic data to help identify why Microsoft 365 Apps isn't updating and whether a device meets the prerequisites for recovery. This section describes the data collected in Audit mode. In this mode, Update Recovery collects information without attempting recovery operations, but it does write local diagnostic and run-completion information.

In Audit mode, Update Recovery reads device-level Click-to-Run configuration and collects a limited inventory of Windows Installer (MSI) Office products. It doesn't check licenses for all users, query cloud-based license entitlements, or verify activation. It also doesn't run repairs or create snapshots.

### Device effects in Audit mode

Audit mode performs the following actions in addition to reading local configuration:

- Writes a marker key at `HKLM\SOFTWARE\Microsoft\Office\OfficeRemediation\<revision-guid>+Audit` with status, outcome, Office builds before and after the run, and counts by mode. The service uses this marker to determine that the run completed.
- Restricts the access control list (ACL) for the `+Audit` registry key to SYSTEM and Administrators.
- Contacts Microsoft services to check reachability of the Office Content Delivery Network (CDN) and the device's own channel content on the CDN, retrieve its configuration from Microsoft, and upload diagnostic data.
- Writes a local Click-to-Run log file for each run to the running account's temporary folder. When running as SYSTEM, this folder is `C:\Windows\Temp`.

### Diagnostic information

The following table describes the diagnostic information that Update Recovery sends to Microsoft in Audit mode. This information helps identify the causes of update failures and determine whether a device qualifies for recovery.

| Category | Information collected |
| --- | --- |
| Device and installation state | Windows version and build, classification of the device's update audience, whether the device's effective update audience differs from its configured channel (for example, a preview-channel device that receives Current Channel updates), update channel/audience GUID, public CDN feed GUID, and Click-to-Run service configuration. The channel/audience GUID is a shared channel identifier, not a per-device identifier. Checks also report whether Office update COM components are registered, whether the Office Click-to-Run COM+ application is present, and whether required update configuration, folders, the update repository, and installation components are present and readable. These checks don't verify component integrity or signatures. |
| Device environment | Free disk space in bytes for the system drive and the Office drive, without drive letters or paths. Network cost information includes metered or unmetered status, roaming status, and whether the connection is over its data limit. Power information includes AC or battery operation, battery percentage rounded down to the nearest 10%, battery saver status, and whether a battery is present. |
| Office scheduled tasks | State of six Office scheduled tasks: whether each task exists and is enabled, days since its last run, last result, next run, and missed runs. |
| Configuration Manager | CcmExec service state, Configuration Manager client version, and whether Intune or Configuration Manager manages the Office workload in a co-managed environment. |
| Telemetry settings | Windows `AllowTelemetry` policy, machine-level Office `SendTelemetry` policy, and DiagTrack service state. |
| Update policies and configuration | Group Policy and cloud update settings, update channel, installed and target versions, and whether updates are enabled. This information also includes settings that keep Office on a specific version, update deferrals, deadlines, notifications, update management settings, and last-modified dates of policy and configuration registry keys at day granularity. Click-to-Run override settings include the update-detection task override, frequent-update buffer, watcher interval, and whether SKU-to-SKU changes are blocked. |
| Update progress and blockers | Timing and results for each update stage, recent servicing activity, whether updates are ready or paused, error codes, pending restarts, service issues, and running Office apps. Update Recovery reports only well-known Office executable names and applies privacy filtering to those names. |
| Office products and licensing | Device-level Click-to-Run product release IDs, consumer or commercial product classifications, perpetual or subscription license models, and cached license status. This information also includes shared computer activation and device-based licensing settings, per-product tenant check result codes, and whether evidence of a commercial tenant or business product is present. License estimates use only locally cached information and don't verify activation. |
| MSI Office products | Whether MSI Office products are installed alongside Click-to-Run, their architecture (32-bit or 64-bit), product count, and product family names. Update Recovery derives family names from product codes, not display names, to protect privacy. The list includes up to 32 distinct product families. |
| Recovery eligibility and results | Prerequisite check results, reasons a device would or wouldn't qualify for recovery, and the observed Office build. The results also confirm that Update Recovery didn't attempt a recovery operation or create a snapshot in Audit mode. |
| Diagnostic collection status | Collection start time and duration, temporary process ID, component revision, how the component was started, execution mode, error and exit codes, and information about run counts and limits. Update Recovery also reports whether collection was interrupted or incomplete. |

Update Recovery also reports whether information is unavailable, incomplete, or exceeds collection limits. This information helps identify devices with configuration problems or corrupted components.

### Privacy safeguards

For registry-based diagnostic collection, Update Recovery uses an explicit list of allowed values. This list excludes values that contain identity or location information, such as email addresses, tenant identifiers, product keys, installation identifiers, and full paths and URLs. It also excludes free-form exception messages from individual update stages. A privacy filter checks allowed values and replaces values whose names or content indicate that they might contain identity or location information. These safeguards don't exclude identifiers that the diagnostic data pipeline already attaches to reports.

Some checks read local configuration to determine a diagnostic category without sending the original value to Microsoft. For example, Update Recovery reports whether the update source is the Office CDN, a custom web or network source, a local source, or unknown. It doesn't send the full update-source URL. Folder checks report whether folders are present or readable, not their paths. Audience checks report a classification rather than the original value. Update Recovery does send the update channel/audience GUID and the public CDN feed GUID. These GUIDs are shared identifiers, not per-device identifiers.

Reports include the identifiers that the Microsoft 365 Apps diagnostic data pipeline already attaches, such as the diagnostic client ID and, for commercial devices, the tenant ID. Update Recovery doesn't add new identifiers.

## Decide whether to opt out

Keep Update Recovery enabled if you want Microsoft to perform recovery actions on devices that run outdated Microsoft 365 Apps builds.

Opt out if your organization uses alternative methods to identify and remediate devices that aren't staying current with updates. After you opt out, your organization is responsible for monitoring outdated Microsoft 365 Apps builds and returning affected devices to a [supported version](/en-us/officeupdates/update-history-microsoft365-apps-by-date#supported-versions).

## Opt out of Microsoft 365 Apps Update Recovery

Opting out disables recovery actions only. Telemetry collection in Audit mode is always on and isn't optional. It continues even after you opt out of Update Recovery.

To opt out, follow these steps:

1. Sign in to the [Microsoft 365 Apps admin center](https://config.office.com/) with an admin account.
2. Go to **Customization** &gt; **Device Configuration** &gt; **Modern Apps Settings**.
3. Select **Microsoft 365 Apps Update Recovery**.
4. Clear the option to enable Microsoft 365 Apps Update Recovery, and then save your changes.

You can return to this setting and enable recovery actions again at any time.
