---
source: https://learn.microsoft.com/compliance/anz/e8-mfa-windows-linux-servers-legacy-apps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "76WMalDWyech0xCuX1QPNf5wJRA="
last_modified: Sat, 05 Dec 2026 08:22:54 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-mfa-windows-linux-servers-legacy-apps
sha256: 11c190053cf04d62282c657c07d77e4e6107b5df0c39994e87c1ab94651de564
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Phishing resistant multifactor authentication for access to desktops, servers, and data repositories - Essential Eight

Maturity levels 2 and 3 require phishing resistant authentication methods for access to desktops, servers. Maturity level 3 requires phishing resistant authentication methods for data repositories. The section describes the options available to meet these requirements using Microsoft Entra.

## MFA for access to desktops

### Windows

Windows Hello for Business can be used to enable multifactor authentication for unlocking and accessing Windows devices.

To learn more, see [Windows Hello for Business Overview](/en-us/windows/security/identity-protection/hello-for-business/hello-overview).

### macOS

A Microsoft Entra multifactor option to unlock and access macOS isn't currently available.

### Linux desktop

A Microsoft Entra multifactor option to unlock and access Linux desktops isn't currently available.

## MFA for access to Windows and Linux servers

This section describes support for implementing phishing resistant methods mentioned previously for both application and virtual device sign-in scenarios.

| Target System | Integration Actions |
| --- | --- |
| Azure Linux virtual machine | Enable the [Linux virtual machine for Microsoft Entra sign-in](/en-us/azure/active-directory/devices/howto-vm-sign-in-azure-ad-linux) |
| Azure Windows virtual machine | Enable the [Windows virtual machine for Microsoft Entra sign-in](/en-us/azure/active-directory/devices/howto-vm-sign-in-azure-ad-windows) |
| Azure Virtual Desktop | Enable [Azure virtual desktop for Microsoft Entra sign-in](/en-us/azure/architecture/example-scenario/wvd/azure-virtual-desktop-azure-active-directory-join) |
| Virtual machines hosted on-premises or in other clouds | Enable [Azure Arc](/en-us/azure/azure-arc/overview) on the virtual machine then enable Microsoft Entra sign-in. (Currently available for Linux. Support for Windows virtual machines hosted in these environments is on our roadmap.) |
| Non-Microsoft virtual desktop solutions | Integrate non-Microsoft virtual desktop solution as an app in Microsoft Entra |

## MFA for access to data repositories

Implementing multifactor authentication for access to data repositories. A nonexhaustive list of data repositories that integrate with Microsoft Entra includes:

- Azure Databricks: [Enable conditional access for Azure Databricks](/en-us/azure/databricks/administration-guide/access-control/conditional-access)
- Azure SQL Database: [Connect to Azure SQL Database with Microsoft Entra multifactor authentication](/en-us/azure/azure-sql/database/active-directory-interactive-connect-azure-sql-db)
- Azure Storage: [Authorize access to blobs using Microsoft Entra ID](/en-us/azure/storage/blobs/authorize-access-azure-active-directory)
- Microsoft Fabric: [Conditional access in Microsoft Fabric](/en-us/fabric/security/security-conditional-access)

Data repositories that don't natively integration with Microsoft Entra can be configured for access using Microsoft Entra Private Access. See section MFA for legacy applications.

## Application sign-in scenarios from different clients

Authentication methods aren't uniformly supported across all operating systems browsers and native applications.

For the latest information, see [Native app and browser support of FIDO2 passwordless authentication](/en-us/azure/active-directory/authentication/fido2-compatibility).

## Multifactor authentication for legacy applications

MFA can be enabled for legacy applications that don’t support modern authentication by using Microsoft Entra’s secure hybrid access capability. The two options available for legacy applications include Microsoft Entra's native Application Proxy feature or using a partner solution from one of Microsoft Entra’s secure hybrid access partners.

For more information, see [Microsoft Entra Private Access - Apply Conditional Access](/en-us/entra/architecture/sse-deployment-guide-private-access#sample-poc-scenario-apply-conditional-access).
