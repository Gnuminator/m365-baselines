---
source: https://learn.microsoft.com/windows/deployment/volume-activation/monitor-activation-client
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6K6cN47ymvZqgZkGwjR6dyJT5lc="
last_modified: Sat, 05 Dec 2026 03:28:01 GMT
learn_updated_at: 2026-11-18T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/volume-activation/monitor-activation-client
sha256: 007d8cc660c8ac27614d1a7cde6786925f1a6dde307c2947852c5471b28eaa0c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor activation

Tip

Looking for information on retail activation?

- [Activate Windows](https://support.microsoft.com/windows/activate-windows-c39005d4-95ee-b91e-b399-2820fda32227).
- [Product activation for Windows](https://support.microsoft.com/windows/product-activation-for-windows-online-support-telephone-numbers-35f6a805-1259-88b4-f5e9-b52cccef91a0).

The success of the activation process for a computer running Windows can be monitored in several ways. The most popular methods include:

- Using the Volume Licensing Service Center website to track use of Multiple Activation Keys (MAKs).
- Using the `Slmgr /dlv` command on a client computer or on the Key Management Services (KMS) host. For a full list of options, see [Slmgr.vbs options for obtaining volume activation information](/en-us/windows-server/get-started/activation-slmgr-vbs-options).
- Using Windows Management Instrumentation (WMI) to view licensing status. WMI makes licensing status available to non-Microsoft or custom tools that can access WMI. Windows PowerShell can also be used to access WMI information.
- Most licensing actions and events are recorded in the Event log (for example, Application Log events 12288-12290).
- Microsoft System Center Operations Manager and the KMS Management Pack can provide insight and information to users of System Center Operations Manager.
- See [Troubleshooting activation error codes](/en-us/troubleshoot/windows-server/licensing-and-activation/troubleshoot-activation-error-codes) for information about troubleshooting procedures for MAK or the KMS.
- The Volume Activation Management Tool (VAMT) provides a single site from which to manage and monitor volume activations. For more information, see [Introduction to VAMT](introduction-vamt).
