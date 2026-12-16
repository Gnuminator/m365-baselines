---
source: https://learn.microsoft.com/security-exposure-management/run-ai-code-security-scans
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UDlcYXkWupprGGS7F/AwRseoJSk="
last_modified: Sat, 05 Dec 2026 09:24:18 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/run-ai-code-security-scans
sha256: 81753a11c0a749e62420b752938be12e1c326777d21dc0fdfc3ab6a192fc1f49
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run agentic code scans - Microsoft Security Exposure Management

Use the Defender CLI to submit agentic code scans, monitor job status, and view results.

## Prerequisites

Before you start:

- Defender CLI is installed. See, [Set up the Defender CLI](defender-cli).
- Authenticate with your credentials.
- Navigate to your repository:

    ```bash
    cd /path/to/your/repo
    ```

## Run your first scan

Submit a scan and wait for results in a single command:

```bash
defender scan ai-scan submit .
```

This command archives your repository code, submits it to the agentic code security service for analysis, and waits for the scan to complete.

## Async workflow

For long-running scans, use the async workflow to submit a job and check status independently.

```bash
# Step 1: Submit and get a job ID
defender scan ai-scan submit .
# Output: Job submitted: <JOB_ID>

# Step 2: Check job status
defender status ai-scan <JOB_ID>

# Step 3: (Optional) Wait for completion and download results
defender status wait <JOB_ID> -o results.sarif
```

## Set severity thresholds

To limit results to high and critical findings only:

```bash
defender scan ai-scan submit . --severity high
```

## View results in the portal

After a scan finishes, the Microsoft Defender portal publishes the results. To view the results:

1. Go to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Exposure Management** &gt; **Initiatives** &gt; **Codename MDASH - Agentic code scanner (preview)**.

## Manage jobs

Use the following commands to list and cancel scan jobs:

```bash
defender status                         # List all tracked jobs
defender status cancel <JOB_ID>         # Cancel a running job
```
