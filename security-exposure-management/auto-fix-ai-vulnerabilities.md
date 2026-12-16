---
source: https://learn.microsoft.com/security-exposure-management/auto-fix-ai-vulnerabilities
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qeGIX1nZ29CkE4eZPuWMFYlGmkg="
last_modified: Fri, 04 Dec 2026 08:25:42 GMT
learn_updated_at: 2026-07-15T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/auto-fix-ai-vulnerabilities
sha256: e05d6427e0b48fa4af69bce5a24927bc6f3305ca1181a7477b9bf6d7317c7bed
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Autofix agentic code vulnerabilities - Microsoft Security Exposure Management

After running an agentic code scan, use `defender fix` to generate AI-powered code fixes from your scan results.

## Prerequisites

Before you start:

- Install Defender CLI. See [Set up the Defender CLI](defender-cli).
- Install GitHub Copilot CLI. See [Installing GitHub Copilot in the CLI](https://docs.github.com/en/copilot/github-copilot-in-the-cli/installing-github-copilot-in-the-cli).
- Complete at least one scan and have a SARIF results file. See [Run agentic code scans](run-ai-code-security-scans).

## Apply fixes

To fix findings, run the following command with your SARIF results file:

```bash
defender fix ./defender-aiscan-<JOB_ID>.sarif
```

To fix findings at all severity levels, specify a severity threshold. Findings at or above the severity threshold are included.

```bash
defender fix ./results.sarif --severity low
```
