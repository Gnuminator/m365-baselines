---
source: https://learn.microsoft.com/security-exposure-management/trigger-on-demand-scan
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Fr5Mw0XqfFqBXkyrFvvYZr7gzLA="
last_modified: Fri, 04 Dec 2026 06:32:35 GMT
learn_updated_at: 2026-09-15T12:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/trigger-on-demand-scan
sha256: 6f9232f5fd06ec5c38cac284042dc5ca045ebd12766af6bdd1c83a2287b902ea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Trigger an on-demand agentic scan - Microsoft Security Exposure Management

After activating the SCM connector, the ability to trigger an on-demand agentic code scan for onboarded repositories.

Important

Onboarded repositories become available within up to one hour.

## Prerequisites

- A SCM connector created and activated. See [Create a GitHub connector](create-github-connector) or [Create an Azure DevOps connector](create-azure-devops-connector)

## Step 1: Open Manage scans

1. In the [Microsoft Defender portal](https://security.microsoft.com), go to **Exposure management** &gt; **Initiatives**.
2. Open the **Codename MDASH - Agentic code scanner (preview)** initiative, and then select **Open initiative page**.
3. Select the **Manage scans** button (next to the **Settings** button).

## Step 2: View the list of repositories

The side panel lists every repository discovered through the SCM connectors activated in your tenant.

For each repository, you can see:

- Repository name
- Repository size
- Organization name
- SCM type
- Scan status — last scan
- Tokens consumed in the last scan

The repository size and tokens consumed signals can help your security team predict the impact of a rescan.

## Step 3: Select a repository and run a scan

1. Select the repository you want to scan.
2. Select **Start scan**.
3. In the confirmation dialog, choose the scan configuration to use **for this scan only** — **Standard**, or select **MAI Cyber** **(Preview)** — then select **Scan repo**. The selection applies to this scan only. A scan configuration whose required models aren't deployed shows an inline error and can't be selected. For the models required by each configuration, see [Deploy the required models](/en-us/security-exposure-management/mdash-foundry-integration).

*If your tenant already has 10 queued scans from the portal and the CLI combined, a warning appears. You can still submit the scan. Queued scans that don't start running within 72 hours of submission are automatically cleaned up, so some queued scans might not run.*

A notification appears confirming the scan was started. The new scan appears in the **Scans** tab and progresses through its lifecycle.
