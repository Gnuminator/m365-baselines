---
source: https://learn.microsoft.com/windows/security/identity-protection/certificate-in-use-events
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6EHeDIju/7ecsbukOfUZQtBV12A="
last_modified: Sat, 05 Dec 2026 17:32:12 GMT
learn_updated_at: 2026-11-25T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/certificate-in-use-events
sha256: bd11aea93c6f4237c97f9ec9fc4abd6fb80d5d8487addf1e9bdcd31da15f525e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Investigate Certificate-in-Use events on Windows

Certificate inventory shows which certificates are installed, but it doesn't prove which private key a workload uses at runtime. Certificate-in-Use (CIU) events provide evidence that a Windows process requested a private-key operation through an instrumented Windows cryptographic provider.

You can use CIU events to investigate unexpected certificate-use alerts, validate certificate rotation, and identify workloads that continue to use an older key. CIU evidence complements certificate inventory and application-specific diagnostics; it doesn't replace them.

Important

CIU availability, event versions, and fields can differ by Windows version and cryptographic provider. Validate the event contract on every Windows release included in your deployment.

## What a CIU event represents

When an application requests an instrumented private-key operation, such as signing or decryption, Windows can emit an event in the `Microsoft-Windows-Crypto-NCrypt/CertInUse` channel. The event describes the key operation and its local execution context.

A CIU event can help establish that:

- A private-key operation was requested through an instrumented Windows cryptographic path.
- The operation occurred at the recorded time on the local device.
- Process, service, provider, or key context can be available for investigation.
- Repeated events after certificate rotation can indicate that a workload instance still depends on the older key.

A CIU event doesn't establish by itself that:

- The associated certificate was trusted, unexpired, or accepted by a remote peer.
- The complete application transaction succeeded.
- A key belongs to only one certificate.
- No certificate use occurred when no event is present.

CIU is intended to identify relevant private-key activity. Public-key-only operations, such as signature verification or encrypting data for a recipient, shouldn't be treated as private-key-use evidence.

## Coverage and prerequisites

Before relying on CIU evidence, verify that:

- The Windows version exposes the `Microsoft-Windows-Crypto-NCrypt/CertInUse` event channel.
- The application performs its private-key operation through an instrumented Windows cryptographic provider.
- The event channel is enabled when required by your diagnostic procedure.
- Event retention covers the investigation window.
- Central collection, if used, preserves the event timestamp and source device identity.

Third-party cryptographic libraries, custom providers, hardware security modules, isolated environments, and applications that bypass Windows cryptographic APIs can require provider-specific diagnostics. Absence of CIU events must not be used as the sole evidence that a key is unused.

## View CIU events locally

### Use Event Viewer

1. Open **Event Viewer** with an account authorized to read the relevant logs.
2. Go to **Applications and Services Logs** &gt; **Microsoft** &gt; **Windows** &gt; **Crypto-NCrypt** &gt; **CertInUse**. The exact presentation can vary by Windows version.
3. Filter the log to the incident or certificate-rotation time window.
4. Review the event's **General** and **Details** views. Use the XML view when you need to preserve exact field names and values.

### Use PowerShell or wevtutil

Confirm that the channel exists:

```powershell
Get-WinEvent -ListLog 'Microsoft-Windows-Crypto-NCrypt/CertInUse'
```

If the command returns an access-denied error, reopen PowerShell with an account authorized to read the channel. Follow your organization's least-privilege and diagnostic-access procedures.

Inspect the channel configuration:

```cmd
wevtutil gl "Microsoft-Windows-Crypto-NCrypt/CertInUse"
```

Read the 100 most recent events:

```powershell
Get-WinEvent -LogName 'Microsoft-Windows-Crypto-NCrypt/CertInUse' -MaxEvents 100 |
    Format-List TimeCreated, Id, LevelDisplayName, Message
```

Read events from a bounded time window:

```powershell
$start = (Get-Date).AddHours(-4)
Get-WinEvent -FilterHashtable @{
    LogName = 'Microsoft-Windows-Crypto-NCrypt/CertInUse'
    StartTime = $start
} | Format-List TimeCreated, Id, Message
```

Export the native event log for offline investigation:

```cmd
wevtutil epl "Microsoft-Windows-Crypto-NCrypt/CertInUse" ".\CertInUse.evtx"
```

Enable logging or change retention only through an approved diagnostic procedure. Increased retention or collection can affect storage and operational-data handling.

## Interpret CIU evidence

The fields available depend on the Windows version, cryptographic provider, event version, and collection design.

| Evidence | What it can help determine | Important limitation |
| --- | --- | --- |
| Event timestamp | When the observed private-key operation occurred and whether use continued after a rotation. | Collection and forwarding delays can differ from the operation time. |
| Key operation | Whether the activity involved an instrumented signing or decryption operation. | CIU doesn't represent public-key-only operations such as signature verification. |
| Process and service context | Which process, service, account, scheduled task, or workload instance might have requested the operation. | The exact context varies by event version and provider; correlation can be required. |
| Provider and key identifiers | Which cryptographic provider or key identity was involved and whether events refer to the same key. | A key identifier isn't automatically a unique certificate identity or thumbprint. |
| Source device | Which computer produced the event. | Central collection must preserve source identity and timestamps accurately. |
| Frequency and continued use | Whether key use is isolated or recurring after certificate replacement. | Event volume isn't a complete transaction count unless coverage and collection are validated. |

Certificate subject, issuer, thumbprint, validity period, device ownership, and service ownership are enrichment data rather than guaranteed raw CIU fields. A monitoring system can display them only after correlating CIU key evidence and source metadata with authorized certificate and asset inventories. Correlation can be ambiguous when multiple certificate versions share one key pair.

### Illustrative event data

The following fictional sample uses fields observed in one validated CIU implementation. Event identifiers and payload fields are build-specific and must be verified for the Windows releases in scope.

| Field | Fictional sample value | Meaning |
| --- | --- | --- |
| Channel | `Microsoft-Windows-Crypto-NCrypt/CertInUse` | Event channel containing the record. |
| Event ID / version | `16 / 0` on one validated build | Build-specific event identifier and schema version. |
| `procStart` | `2026-11-23 17:39:04` | Start time of the process associated with the observed key use. |
| `procPath` | `C:\Program Files\ExampleCo\Gateway\gateway.exe` | Executable associated with the private-key operation. |
| `serviceName` | `ExampleGatewaySvc` | Windows service context, when available. |
| `provider` | `Microsoft Software Key Storage Provider` | Cryptographic provider used for the operation. |
| `keyId` | `7AAC6F11716633B5C40D8D4E6F34E142` | Key-derived identifier used to group usage; it isn't a certificate thumbprint. |
| `sign` | `37` | Observed signing operations represented by the record or aggregation window. |
| `decrypt` | `0` | Observed decryption operations represented by the record or aggregation window. |
| `ephemeral` | `0` | Whether the key was identified as ephemeral in this implementation. |
| `firstUse` | `2026-11-23 17:40:02` | Earliest use represented in the record or aggregation window. |
| `lastUse` | `2026-11-23 17:42:18` | Latest use represented in the record or aggregation window. |

## Compare events with certificate inventory

Use certificate inventory to identify candidate certificates associated with the observed workload and key.

```powershell
Get-ChildItem Cert:\LocalMachine\My, Cert:\CurrentUser\My |
    Select-Object PSParentPath, Subject, Issuer, Thumbprint,
        NotBefore, NotAfter, HasPrivateKey
```

Additional stores and service-account profiles can also be relevant. Don't assume that the newest certificate in a store is the certificate a workload uses. Application configuration, subject-name selection, thumbprint pinning, service-account stores, managed-certificate systems, and cached handles can all affect runtime behavior.

## Investigate unexpected or old-key use

1. **Define the time window.** Record the alert, expiration, rotation, deployment, restart, and test-operation times. Preserve UTC and local time-zone information.
2. **Confirm a private-key operation occurred.** Reproduce signing or decryption through the same application path. A TCP or certificate-validation health check might not exercise the private key.
3. **Identify the execution context.** Correlate the event with process, service, task, application-pool, container, account, and device evidence. Verify that the process path and binary publisher are expected.
4. **Identify candidate certificates and keys.** Inspect relevant certificate stores and application configuration. Include older certificate versions that remain installed.
5. **Check every workload instance.** Review active and passive nodes, failover groups, containers, scheduled workers, deployment slots, recovery environments, and devices that were offline during rotation.
6. **Validate certificate-selection behavior.** Determine whether the application selects certificates by thumbprint, subject, issuer, key-container name, file path, environment variable, secret reference, or automatic discovery.
7. **Reload or restart safely.** A long-running process can retain a key handle or cached configuration. Follow the application's supported procedure and confirm all old process instances terminated.
8. **Generate a controlled operation.** Perform a supported signing or decryption action and inspect newly generated CIU events.
9. **Verify old-key use stops.** Monitor through a period that represents normal traffic and scheduled operations.
10. **Remove the old certificate only after validation.** Confirm replacement-key use, rollback readiness, recovery paths, and partner dependencies before removal or revocation.

## Troubleshoot missing events

If an expected event doesn't appear:

- Confirm that the channel exists, is enabled when required, and hasn't overwritten the investigation period.
- Confirm that the test performs signing or decryption with the private key.
- Confirm that the application uses Windows CNG or another instrumented provider instead of an independent cryptographic implementation.
- Check whether the workload runs under another user, service account, container, virtual machine, or remote node.
- Verify event-forwarding health, retention, and clock synchronization.
- Consult the application, hardware security module, or provider documentation for provider-specific diagnostics.

No matching event is a reason to validate coverage and collection health; it isn't proof that the certificate or key is unused.

## Collect a safe support package

Collect only the evidence needed to reproduce and correlate the issue:

- Expected behavior, observed behavior, and business impact.
- Exact timestamps and time zones for rotation, restart, alert, and test operations.
- Windows edition, version, build, and servicing level.
- A bounded export of the `CertInUse` channel, preferably in EVTX format.
- Process and service identity, application version, and provider or HSM information.
- Public certificate metadata such as subject, issuer, serial number, thumbprint, validity period, and public-key algorithm.
- A sanitized description of how the application selects its certificate.
- Evidence that the replacement was deployed and workload instances were reloaded.

Warning

Don't include private keys, PFX files, passwords, access tokens, application secrets, confidential customer payloads, or unrelated event logs.

## Security and privacy considerations

Treat CIU records as operational telemetry. Depending on the Windows build and collection design, they can contain timestamps and process, device, account, provider, key, or other diagnostic identifiers. Apply your organization's logging, privacy, retention, minimization, and access-control requirements.

A CIU investigation doesn't require collection of private-key material, passwords, PFX content, or application secrets.

## Limitations

- Event availability and fields can differ across Windows versions, event versions, and cryptographic providers.
- Not every library, HSM, application, or cryptographic path is covered.
- A key can be associated with multiple certificate versions.
- Event occurrence doesn't establish certificate trust, transaction success, or remote acceptance.
- Central monitoring can introduce collection and processing delays.
- Rarely executed workloads require observation across their normal schedule.
- CIU should complement certificate inventory, ownership, renewal, deployment, and change-management controls.
