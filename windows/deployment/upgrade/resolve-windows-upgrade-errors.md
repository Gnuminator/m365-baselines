---
source: https://learn.microsoft.com/windows/deployment/upgrade/resolve-windows-upgrade-errors
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2/AYm3FwEbg+NraEXowrRinjT3Y="
last_modified: Fri, 04 Dec 2026 02:55:17 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/upgrade/resolve-windows-upgrade-errors
sha256: 4cbfe06b5e82a08f8809ae6d1f5d3d4390b63b83e4c1ac9070e042f33cb5c7b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resolve Windows upgrade errors - Windows IT Pro

Important

This article contains technical instructions for IT administrators. The article isn't intended for non-IT administrators such as home or consumer users.

This article contains a brief introduction to the Windows installation processes, and provides resolution procedures that IT administrators can use to resolve issues with a Windows upgrade.

The article is divided into subtopics of different technical levels. Basic level provides common procedures that can resolve several types of upgrade errors. Advanced level requires some experience with detailed troubleshooting methods.

The following four levels are assigned:

- Level 100: Basic
- Level 200: Moderate
- Level 300: Moderate advanced
- Level 400: Advanced

## In this guide

See the following articles in this section:

- [Quick fixes](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-quick-fixes?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json): (Level 100) Steps to take to eliminate many Windows upgrade errors.
- [SetupDiag](setupdiag): (Level 300) SetupDiag is a new tool to help isolate the root cause of an upgrade failure.
- [Troubleshooting upgrade errors](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-issues-troubleshooting?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json): (Level 300) General advice and techniques for troubleshooting Windows upgrade errors, and an explanation of phases used during the upgrade process.
- [Windows Error Reporting](windows-error-reporting): (Level 300) How to use Event Viewer to review details about a Windows upgrade.
- [Upgrade error codes](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-error-codes?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json): (Level 400) The components of an error code are explained.
    - [Result codes](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-error-codes?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json#result-codes): Information about result codes.
    - [Extend codes](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-error-codes?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json#extend-codes): Information about extend codes.
- [Log files](log-files): (Level 400) A list and description of log files useful for troubleshooting.
    - [Log entry structure](log-files#log-entry-structure): The format of a log entry is described.
    - [Analyze log files](log-files#analyze-log-files): General procedures for log file analysis, and an example.
- [Resolution procedures](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-resolution-procedures?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json): (Level 200) Causes and mitigation procedures associated with specific error codes.
    - [0xC1900101](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-resolution-procedures?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json#0xc1900101): Information about the 0xC1900101 result code.
    - [0x800xxxxx](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-resolution-procedures?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json#0x800xxxxx): Information about result codes that start with 0x800.
    - [Other result codes](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-resolution-procedures?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json#other-result-codes): Additional causes and mitigation procedures are provided for some result codes.
    - [Other error codes](/en-us/troubleshoot/windows-client/deployment/windows-10-upgrade-resolution-procedures?toc=/windows/deployment/toc.json&amp;bc=/windows/deployment/breadcrumb/toc.json#other-error-codes): Additional causes and mitigation procedures are provided for some error codes.
- [Submit Windows upgrade errors](submit-errors): (Level 100) Submit upgrade errors to Microsoft for analysis.
