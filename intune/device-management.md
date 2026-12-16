---
source: https://learn.microsoft.com/intune/device-management
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "gqYRiuVDj1jm13QE3bYY84ubtH0="
last_modified: Fri, 04 Dec 2026 21:45:18 GMT
learn_updated_at: 2026-09-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-management/
sha256: c1f8f5e020161105d877e71f905804255c319e5b00d86ff9563ebc27694352db
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device management

Perform operational actions on managed devices, run scripts and remediations, view device inventory, and generate reports in Microsoft Intune.

## Deployments (preview)

### Concept

- [Deployments overview](deployments/overview)

### How-To Guide

- [Create a deployment plan](deployments/create-deployment-plan)
- [Create a deployment](deployments/create-deployment)

### Reference

- [Permissions, scope tags, and approvals](deployments/rbac-scope-tags)
- [Known issues (preview)](deployments/known-issues)

## Get started with device management

### Overview

- [Device management overview](overview)

### Concept

- [Manage specialty devices](specialty-devices)

### How-To Guide

- [Create and assign device categories](create-device-categories)

## Run device actions

### How-To Guide

- [Wipe a device](actions/wipe)
- [Retire a device](actions/retire)
- [Sync a device](actions/sync)
- [Restart a device](actions/restart)
- [Find lost devices](actions/locate)
- [Collect diagnostics](actions/collect-diagnostics)
- [Remote lock](actions/remote-lock)
- [Fresh start for Windows devices](actions/fresh-start)

## Manage device passwords and keys

### How-To Guide

- [Reset passcode](actions/reset-passcode)
- [Remove passcode](actions/remove-passcode)
- [Disable Activation Lock](actions/disable-activation-lock)
- [Rotate BitLocker recovery keys](actions/rotate-bitlocker-keys)
- [Rotate FileVault recovery key](actions/rotate-filevault-recovery-key)
- [Rotate recovery lock passcode](actions/rotate-recovery-lock-passcode)

## Use scripts and remediations

### Concept

- [Understand the Intune Management Extension](tools/management-extension-windows)

### How-To Guide

- [Use remediations to detect and fix issues](tools/deploy-remediations)
- [Add PowerShell scripts to Windows devices](tools/run-powershell-scripts-windows)
- [Use shell scripts on macOS devices](tools/run-shell-scripts-macos)

### Reference

- [PowerShell scripts for remediations](tools/ref-remediation-scripts)

## View device inventory and status

### How-To Guide

- [Change a device's primary user](inventory-and-status/find-primary-user)
- [View device details](inventory-and-status/device-details)
- [View ChromeOS device information](inventory-and-status/chrome-enterprise-details)

### Concept

- [Surface Management Portal overview](tools/surface-management-portal)

## Generate and export reports

### How-To Guide

- [Microsoft Intune reports](reports/overview)
- [Export reports using Graph APIs](reports/export-graph-apis)

### Reference

- [Graph API report properties](reports/ref-graph-available-reports)

## Integrate with external services

### How-To Guide

- [Remote Help with ServiceNow](tools/setup-servicenow)
- [Set up TeamViewer integration](tools/setup-teamviewer)
- [Remotely administer devices with TeamViewer](tools/teamviewer-legacy)
