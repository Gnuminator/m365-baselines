---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Z/lxkexQ+zNwZgIqAauJMF7oXfI="
last_modified: Fri, 04 Dec 2026 04:30:58 GMT
learn_updated_at: 2026-11-02T06:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/
sha256: 3304c6d4cc4b361c00f6a35acfe4651acafdb6e4dbd06a2e53cd519a27061165
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Application Control for Windows

## Learn about Application Control

### Overview

- [What is Application Control?](appcontrol)
- [What is AppLocker?](applocker/applocker-overview)
- [App Control and AppLocker overview](appcontrol-and-applocker-overview)

## Learn about Policy Design

### Overview

- [Plan application trust and code signing](deployment/use-code-signing-for-better-control-and-protection)
- [Use signed metadata for scripts and non-PE files](design/use-signed-metadata-for-non-pe-files)
- [Applications that can bypass App Control and how to block them](design/applications-that-can-bypass-appcontrol)
- [Microsoft's Recommended Driver Blocklist](design/microsoft-recommended-driver-block-rules)
- [Example App Control policies](design/example-appcontrol-base-policies)
- [Managing multiple policies](design/deploy-multiple-appcontrol-policies)

### How-To Guide

- [Create an App Control policy for a lightly managed device](design/create-appcontrol-policy-for-lightly-managed-devices)
- [Create an App Control policy for a fully managed device](design/create-appcontrol-policy-for-fully-managed-devices)
- [Create an App Control policy for a fixed-workload](design/create-appcontrol-policy-using-reference-computer)
- [Create an App Control blocklist policy](design/create-appcontrol-deny-policy)
- [Deploy catalogs for unsigned and partially signed apps](deployment/deploy-catalog-files-to-support-appcontrol)
- [Using the App Control Wizard](design/appcontrol-wizard)

## Learn about Policy Configuration

### Overview

- [Understanding policy and file rules](design/select-types-of-rules-to-create)
- [Understanding App Control secure settings](design/understanding-appcontrol-policy-settings)

### How-To Guide

- [Allow managed installer and configure managed installer rules](design/configure-authorized-apps-deployed-with-a-managed-installer)
- [Allow reputable apps with ISG](design/use-appcontrol-with-intelligent-security-graph)
- [Managed MSIX and Appx Packaged Apps](design/manage-packaged-apps-with-appcontrol)
- [Allow com object registration](design/allow-com-object-registration-in-appcontrol-policy)
- [Manage plug-ins, add-ins, and modules](design/use-appcontrol-policy-to-control-specific-plug-ins-add-ins-and-modules)

## Learn how to deploy App Control Policies

### Overview

- [Using signed policies to protect against tampering](deployment/use-signed-policies-to-protect-appcontrol-against-tampering)
- [Audit mode policies](deployment/audit-appcontrol-policies)
- [Enforcement mode policies](deployment/enforce-appcontrol-policies)
- [Disabling App Control policies](deployment/disable-appcontrol-policies)

### Tutorial

- [Deployment with MDM](deployment/deploy-appcontrol-policies-using-intune)
- [Deployment with Configuration Manager](deployment/deploy-appcontrol-policies-with-memcm)
- [Deployment with script and refresh policy](deployment/deploy-appcontrol-policies-with-script)
- [Deployment with group policy](deployment/deploy-appcontrol-policies-using-group-policy)

## Learn how to troubleshoot and debug App Control events

### Overview

- [Debugging and troubleshooting](operations/appcontrol-debugging-and-troubleshooting)
- [Understanding event IDs](operations/event-id-explanations)
- [Understanding event Tags](operations/event-tag-explanations)

### How-To Guide

- [Querying events using advanced hunting](operations/querying-application-control-events-centrally-using-advanced-hunting)
