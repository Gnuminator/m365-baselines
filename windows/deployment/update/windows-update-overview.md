---
source: https://learn.microsoft.com/windows/deployment/update/windows-update-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2l7BZaB2fHjKef4d6rVM5Aomoj4="
last_modified: Sat, 05 Dec 2026 06:28:32 GMT
learn_updated_at: 2025-10-02T15:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-overview
sha256: 7da044420de153efee299415e3a540fbd0269e0e4a3c4770c6138442232ea4c5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get started with Windows Update

>
> Applies to: Windows 10

With the release of Windows 10, we moved the update model to the Unified Update Platform. Unified Update Platform (UUP) is a single publishing, hosting, scan and download model for all types of OS updates, client devices for all Windows-based operating systems, for everything from monthly quality updates to new feature updates.

Use the following information to get started with Windows Update:

- Understand the UUP architecture
- Understand [how Windows Update works](how-windows-update-works)
- Find [Windows Update log files](windows-update-logs)
- Learn how to [troubleshoot Windows Update](/en-us/troubleshoot/windows-client/deployment/windows-update-issues-troubleshooting?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json)
- Review [common Windows Update errors](/en-us/troubleshoot/windows-client/deployment/common-windows-update-errors?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json) and check out the [error code reference](windows-update-error-reference)
- Review [other resources](/en-us/troubleshoot/windows-client/deployment/additional-resources-for-windows-update) to help you use Windows Update
- Review [Windows IT Pro Blog](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/bg-p/Windows10Blog) section of Microsoft Blogs.

## Unified Update Platform (UUP) architecture

To understand the changes to the Windows Update architecture that UUP introduces let's start with some new key terms.

![Windows Update terminology.](images/update-terminology.png)

- **Update UI** - The user interface to initiate Windows Update check and history. Available under **Settings --&gt; Update & Security --&gt; Windows Update**.
- **Update Session Orchestrator (USO)**- A Windows OS component that orchestrates the sequence of downloading and installing various update types from Windows Update.

    Update types-

    - OS Feature updates
    - OS Security updates
    - Device drivers
    - Defender definition updates

        Note

        Other types of updates, like Office desktop updates, are installed if the user opts into Microsoft Update.

        Store apps aren't installed by USO, today they are separate.
- **Windows Update Client/ UpdateAgent** - The component running on your PC. It's essentially a DLL that is downloaded to the device when an update is applicable. It surfaces the APIs needed to perform an update, including those needed to generate a list of payloads to download, as well as starts stage and commit operations. It provides a unified interface that abstracts away the underlying update technologies from the caller.
- **Windows Update Arbiter handle**- Code that is included in the UpdateAgent binary. The arbiter gathers information about the device, and uses the CompDB(s) to output an action list. It is responsible for determining the final "composition state" of your device, and which payloads (like ESDs or packages) are needed to get your device up to date.
- **Deployment Arbiter**- A deployment manager that calls different installers. For example, CBS.

Additional components include the following-

- **CompDB** - A generic term to refer to the XML describing information about target build composition, available diff packages, and conditional rules.
- **Action List** - The payload and additional information needed to perform an update. The action list is consumed by the UpdateAgent, as well as other installers to determine what payload to download. It's also consumed by the "Install Agent" to determine what actions need to be taken, such as installing or removing packages.
