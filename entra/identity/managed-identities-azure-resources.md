---
source: https://learn.microsoft.com/entra/identity/managed-identities-azure-resources
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZvzQtDHqnqeIQujfEyDvdgNSCks="
last_modified: Sat, 05 Dec 2026 09:20:37 GMT
learn_updated_at: 2026-02-19T18:10:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/
sha256: 8610393b4f7914da0b1c26e1c0d36e186bc950271e4bb170268bf40adf11296a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Managed identities for Azure resources documentation

Learn how to use managed identities in Microsoft Entra ID.

## About managed identities

### Overview

- [What is managed identities for Azure resources?](overview)

## Configure managed identities on Azure virtual machines

### How-To Guide

- [Portal](qs-configure-portal-windows-vmss)
- [CLI](qs-configure-cli-windows-vmss)
- [PowerShell](qs-configure-powershell-windows-vmss)
- [Azure Resource Manager Template](qs-configure-template-windows-vmss)
- [REST](qs-configure-rest-vmss)

## Use managed identities on VMs

### How-To Guide

- [Acquire an access token](qs-configure-rest-vmss)
- [Sign in to PowerShell and CLI](how-to-use-vm-sign-in)
- [Use with Azure SDK](how-to-use-vm-sdk)

## Configuring applications

### How-To Guide

- [Configure an application to trust a managed identity (preview)](/en-us/entra/workload-id/workload-identity-federation-config-app-trust-managed-identity?toc=/entra/identity/managed-identities-azure-resources/toc.json)

## Assign a managed identity access to another Azure resource

### How-To Guide

- [Portal](how-to-configure-managed-identities-scale-sets?pivots=identity-mi-methods-azp)
- [CLI](how-to-assign-access-azure-resource?pivots=identity-mi-access-cli)
- [PowerShell](how-to-assign-access-azure-resource?pivots=identity-mi-access-powershell)
