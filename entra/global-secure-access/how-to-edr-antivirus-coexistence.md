---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-edr-antivirus-coexistence
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4uWnDEtS2TwaIRwTaZlGSOudbBU="
last_modified: Sat, 05 Dec 2026 09:50:42 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-edr-antivirus-coexistence
sha256: be3cf93d58de1fb8a0ea216aacd35ccffc2c5ab0b134bdb7f6c7eebd3670a243
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# EDR and antivirus coexistence with Global Secure Access client - Global Secure Access

Running antivirus solutions such as Microsoft Defender for Endpoint side by side with the Global Secure Access client can affect system performance. If your system experiences [high CPU usage or performance issues](/en-us/defender-endpoint/troubleshoot-performance-issues), exclude Global Secure Access client processes from your antivirus solution.

## Configuration overview

In your antivirus solution, configure exclusions and bypasses for all Global Secure Access client processes:

- `C:\Program Files\Global Secure Access Client\GlobalSecureAccessClientManagerService.exe`
- `C:\Program Files\Global Secure Access Client\GlobalSecureAccessEngineService.exe`
- `C:\Program Files\Global Secure Access Client\GlobalSecureAccessETLController.exe`
- `C:\Program Files\Global Secure Access Client\GlobalSecureAccessTunnelingService.exe`
- `C:\Program Files\Global Secure Access Client\TrayApp\GlobalSecureAccessClient.exe`
- `C:\Program Files\Global Secure Access Client\PolicyService\GlobalSecureAccessPolicyRetrieverService.exe`
- `C:\Program Files\Global Secure Access Client\LogsCollector\LogsCollector.exe`
- `C:\Program Files\Global Secure Access Client\AuthenticationRunner\GlobalSecureAccessAuthenticationRunner.exe`
- `C:\Program Files\Global Secure Access Client\AdvancedDiagnostics\GlobalSecureAccessClientAdvancedDiagnostics.exe`

To exclude these processes from Microsoft Defender for Endpoint, see [Configure custom exclusions for Microsoft Defender Antivirus](/en-us/defender-endpoint/configure-exclusions-microsoft-defender-antivirus).
