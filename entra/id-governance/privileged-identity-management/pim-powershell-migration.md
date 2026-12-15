---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-powershell-migration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NIwZg3zYoSJcRbIsWVftI+CazXA="
last_modified: Tue, 08 Dec 2026 19:50:06 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-powershell-migration
sha256: ab157f9e0aff12e53008de5476022e8f00dd0dc2b86ecc1ff5d7e73e39a8e556
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# PIM PowerShell for Azure resources migration guidance - Microsoft Entra ID Governance

## Overview

The following table provides guidance on using the new PowerShell cmdlets in the newer Azure PowerShell module.

## New cmdlets in the Azure PowerShell module

| Old AzureADPreview cmd | New Az cmd equivalent | Description |
| --- | --- | --- |
| Get-AzureADMSPrivilegedResource | [Get-AzResource](/en-us/powershell/module/az.resources/get-azresource) | Get resources |
| Get-AzureADMSPrivilegedRoleDefinition | [Get-AzRoleDefinition](/en-us/powershell/module/az.resources/get-azroledefinition) | Get role definitions |
| Get-AzureADMSPrivilegedRoleSetting | [Get-AzRoleManagementPolicy](/en-us/powershell/module/az.resources/get-azrolemanagementpolicy) | Get the specified role management policy for a resource scope |
| Set-AzureADMSPrivilegedRoleSetting | [Update-AzRoleManagementPolicy](/en-us/powershell/module/az.resources/update-azrolemanagementpolicy) | Update a rule defined for a role management policy |
| Open-AzureADMSPrivilegedRoleAssignmentRequest | [New-AzRoleAssignmentScheduleRequest](/en-us/powershell/module/az.resources/new-azroleassignmentschedulerequest) | Used for Assignment Requests Create role assignment schedule request |
| Open-AzureADMSPrivilegedRoleAssignmentRequest | [New-AzRoleEligibilityScheduleRequest](/en-us/powershell/module/az.resources/new-azroleeligibilityschedulerequest) | Used for Eligibility Requests Create role eligibility schedule request |
