---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/deployment/disable-appcontrol-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZZOddJ+vBFbgxrGPOey77WCMaAQ="
last_modified: Fri, 04 Dec 2026 03:27:06 GMT
learn_updated_at: 2026-11-17T12:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/deployment/disable-appcontrol-policies
sha256: 0a95f8cf5bf9bcacc5596314ecf3c414bfbc53a9f81427e49c7441fc8fb2b5b1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove App Control for Business policies

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](../feature-availability).

## Removing App Control policies

This article describes how to remove App Control policies that your organization deployed.

Warning

These procedures don't apply to [Windows-managed inbox App Control policies](../operations/inbox-appcontrol-policies). Don't modify, replace, or remove those policies, delete their files, or change permissions to bypass their protections. Doing so can weaken security or prevent Windows from starting.

Review the policy-specific documentation linked from [Inbox App Control policies](../operations/inbox-appcontrol-policies), as applicable, for supported settings and recovery instructions. The general boot-failure recovery procedure in this article isn't a substitute for that policy-specific guidance.

Before removing a policy, verify that your organization deployed it. Where [CiTool](../operations/citool-commands) is available, check `IsSystemPolicy` in its JSON output (**Platform Policy** in text output). If the value is `true`, skip the policy. Don't assume that a policy is organization-owned just because it isn't listed in the inbox-policy article.

Important

**Signed Base App Control policy**

If the base policy you are trying to remove is a signed App Control policy, you must first deploy a signed replacement policy that includes option **6 Enabled:Unsigned System Integrity Policy**.

The replacement policy must have the same PolicyId as the one it's replacing and a version that's equal to or greater than the existing policy. The replacement policy must also include &lt;UpdatePolicySigners&gt;.

To take effect, this policy must be signed with a certificate included in the &lt;UpdatePolicySigners&gt; section of the original policy you want to replace.

You must then restart the computer so that the UEFI protection of the policy is deactivated. ***Failing to do so will result in a boot start failure.***

Signed supplemental App Control policies can be removed in the same manner as unsigned policies, without the need to follow the preceding steps

Before removing any policy, you must first disable the method used to deploy it (such as Group Policy or MDM). Otherwise, the policy may redeploy to the computer.

To make a policy effectively inactive before removing it, you can first replace the policy with a new one that includes the following changes:

1. Replace the policy rules with "Allow \*" rules;
2. Set option **3 Enabled:Audit Mode** to change the policy to audit mode only;
3. Set option **11 Disabled:Script Enforcement**;
4. Allow all COM objects. See [Allow COM object registration in an App Control policy](/en-us/windows/security/application-security/application-control/app-control-for-business/design/allow-com-object-registration-in-appcontrol-policy#examples);
5. If applicable, remove option **0 Enabled:UMCI** to convert the policy to kernel mode only.

### Remove App Control policies using CiTool.exe

Beginning with Windows 11, version 22H2, and Windows Server 2025, you can remove organization-deployed App Control policies using `CiTool.exe`. From an elevated PowerShell session, enumerate policies first:

```powershell
CiTool.exe -lp -json
```

Select only policy IDs that match your organization's deployment records. Use the sample script to check ownership and remove the selected policies. If removal fails, investigate the error; don't bypass it by deleting files or changing ownership or permissions.

Note

Beginning with the Windows 11 2024 update, unsigned policies can be removed using CiTool.exe without requiring a restart. In previous versions of Windows, however, a restart is required to complete the removal process.

### Remove App Control policies using MDM solutions like Intune

You can use a Mobile Device Management (MDM) solution, like Microsoft Intune, to remove App Control policies from client machines using the [ApplicationControl CSP](/en-us/windows/client-management/mdm/applicationcontrol-csp).

Consult your MDM solution provider for specific information on using the ApplicationControl CSP.

Before issuing a delete operation, check [Policies/{Policy GUID}/PolicyInfo/IsSystemPolicy](/en-us/windows/client-management/mdm/applicationcontrol-csp#policiespolicy-guidpolicyinfoissystempolicy). Skip Windows-managed policies where this value is `true`. If the property can't be read, don't issue the delete operation. This ownership property is available on Windows 11, and Windows Server 2022 or later.

Then restart the computer.

### Remove App Control policies using script

Use the sample script's default CiTool removal method wherever CiTool is available. File deletion is an alternative for recovery of an organization-deployed policy, but isn't recommended as a workaround for a Windows-managed policy or a CiTool removal error.

For **multiple policy format (1903+) App Control policies**, policy files can exist in the following locations. Replace *PolicyId GUID* with the actual PolicyId of the organization-deployed policy.

- &lt;EFI System Partition&gt;\Microsoft\Boot\CiPolicies\Active\*{PolicyId GUID}*.cip
- &lt;OS Volume&gt;\Windows\System32\CodeIntegrity\CiPolicies\Active\*{PolicyId GUID}*.cip

For **single policy format App Control policies**, in addition to the two locations above, also look for a file called SiPolicy.p7b that may be found in the following locations:

- &lt;EFI System Partition&gt;\Microsoft\Boot\SiPolicy.p7b
- &lt;OS Volume&gt;\Windows\System32\CodeIntegrity\SiPolicy.p7b

Never delete all files in these folders or use wildcard deletion. Don't delete Windows-managed policy files.

On devices without CiTool, verify ownership through your management solution's ApplicationControl CSP and your deployment records before removing an organization-deployed policy. The sample script stops on those devices because it can't perform its ownership check. For older devices without the CSP ownership property, establish ownership from the original policy and deployment records; don't automate removal when ownership is uncertain.

Restart the computer after removing policy files.

#### Sample script to remove organization-deployed policies

Save the following script as `Remove-AppControlPolicies.ps1`. Run it as administrator and supply only policy IDs that your organization deployed and approved for removal. Complete the signed-base-policy prerequisites before using either removal method.

The script checks every selected policy before making changes, skips Windows-managed policies, and stops if ownership can't be determined. By default, it uses CiTool. Use `-DeletePolicyFiles` only for the organization-policy recovery procedure, not after a failed CiTool removal.

```powershell
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)]
    [guid[]]$PolicyIds,
    [switch]$DeletePolicyFiles
)

$CiTool = Join-Path $env:windir "System32\CiTool.exe"
if (-not (Test-Path -LiteralPath $CiTool)) {
    throw "CiTool is unavailable. Verify ownership through your management solution before removing policies."
}

$PolicyJson = & $CiTool -lp -json
if ($LASTEXITCODE -ne 0) {
    throw "CiTool couldn't enumerate policies. No policies were removed."
}

$Inventory = $PolicyJson | ConvertFrom-Json -ErrorAction Stop
if ($null -eq $Inventory.Policies) {
    throw "The policy inventory is unavailable. No policies were removed."
}

$PoliciesToRemove = @(
    foreach ($PolicyId in ($PolicyIds | Select-Object -Unique)) {
        $Matches = @($Inventory.Policies | Where-Object -ErrorAction Stop { [guid]$_.PolicyID -eq $PolicyId })
        if ($Matches.Count -ne 1 -or $Matches[0].IsSystemPolicy -isnot [bool]) {
            throw "Can't determine ownership of policy $PolicyId. No policies were removed."
        }
        if ($Matches[0].IsSystemPolicy) {
            Write-Warning "Skipping Windows-managed policy $PolicyId."
            continue
        }
        $Matches[0]
    }
)

if (-not $DeletePolicyFiles) {
    foreach ($Policy in $PoliciesToRemove) {
        $PolicyId = ([guid]$Policy.PolicyID).ToString("B")
        if ($PSCmdlet.ShouldProcess($PolicyId, "Remove organization-deployed policy")) {
            & $CiTool -rp $PolicyId -json
            if ($LASTEXITCODE -ne 0) {
                throw "CiTool couldn't remove policy $PolicyId. Don't bypass the error by deleting files."
            }
        }
    }
    return
}

$PoliciesToRemove = @($PoliciesToRemove | Where-Object {
    $PSCmdlet.ShouldProcess($_.PolicyID, "Delete organization-deployed policy files")
})
if ($PoliciesToRemove.Count -eq 0) {
    return
}

$MountPoint = Join-Path $env:SystemDrive "AppControlEFIMount"
if (Test-Path -LiteralPath $MountPoint) {
    throw "Mount point $MountPoint already exists. Use an unused mount point."
}
$EFIPartitions = @(Get-Partition -ErrorAction Stop | Where-Object IsSystem)
if ($EFIPartitions.Count -ne 1 -or -not $EFIPartitions[0].AccessPaths[0]) {
    throw "Can't identify the EFI system partition."
}

New-Item -Path $MountPoint -ItemType Directory -ErrorAction Stop | Out-Null
$Mounted = $false
try {
    mountvol $MountPoint $EFIPartitions[0].AccessPaths[0]
    if ($LASTEXITCODE -ne 0) {
        throw "Couldn't mount the EFI system partition."
    }
    $Mounted = $true
    $PolicyRoots = @(
        (Join-Path $env:windir "System32\CodeIntegrity")
        (Join-Path $MountPoint "EFI\Microsoft\Boot")
    )
    foreach ($Policy in $PoliciesToRemove) {
        $PolicyId = ([guid]$Policy.PolicyID).ToString("B")
        foreach ($Root in $PolicyRoots) {
            $Paths = @(Join-Path $Root "CiPolicies\Active\$PolicyId.cip")
            # The legacy single-policy GUID can also use SiPolicy.p7b.
            if ([guid]$Policy.PolicyID -eq [guid]"A244370E-44C9-4C06-B551-F6016E563076") {
                $Paths += Join-Path $Root "SiPolicy.p7b"
            }
            foreach ($Path in $Paths) {
                if (Test-Path -LiteralPath $Path -ErrorAction Stop) {
                    Remove-Item -LiteralPath $Path -Force -ErrorAction Stop
                }
            }
        }
    }
}
finally {
    if ($Mounted) {
        mountvol $MountPoint /D
        if ($LASTEXITCODE -ne 0) {
            throw "Couldn't dismount $MountPoint. Dismount it before continuing."
        }
    }
    Remove-Item -LiteralPath $MountPoint -ErrorAction Stop
}
```

Preview removal with `-WhatIf`, replacing the placeholder with your organization's policy ID:

```powershell
.\Remove-AppControlPolicies.ps1 -PolicyIds "{PolicyId GUID}" -WhatIf
```

After reviewing the preview, run the command without `-WhatIf`. To select multiple organization-deployed policies, pass a comma-separated list of policy IDs to `-PolicyIds`. Don't substitute the entire policy inventory for that list.

After any required restart, enumerate policies again and verify that the selected organization-deployed policies are no longer active. Windows-managed policies remaining in the inventory are expected.

## Remove App Control policies causing boot stop failures

An App Control policy that blocks boot critical drivers can cause a boot stop failure (BSOD) to occur, though this can be mitigated by setting option **10 Enabled:Boot Audit On Failure** in your policies. Additionally, signed App Control policies protect the policy from administrative manipulation and malware that has gained administrative-level access to the system. For this reason, signed App Control policies are intentionally more difficult to remove than unsigned policies even for administrators. Tampering with or removing a signed App Control policy will cause a BSOD to occur.

Use these steps only for a policy that your organization deployed. Don't use them to bypass protections on a Windows-managed policy.

To remove an organization-deployed policy that is causing boot stop failures:

1. If the policy is a **signed** App Control policy, turn off Secure Boot from your [UEFI BIOS menu](/en-us/windows-hardware/manufacture/desktop/boot-to-uefi-mode-or-legacy-bios-mode). For help with locating where to turn off Secure Boot within your BIOS menu, consult with your original equipment manufacturer (OEM).
2. Access the Advanced Boot Options menu on your computer and choose the option to **Disable Driver Signature Enforcement**. For instructions on accessing the Advanced Boot Options menu during startup, consult with your OEM. This option will suspend all code integrity checks, including App Control, for a single boot session.
3. Start Windows normally and sign in. Then, remove the organization-deployed policy files. Where CiTool is available, use the sample script with `-DeletePolicyFiles` and the specific policy ID from your deployment records. The script still skips Windows-managed policies.
4. If you turned off Secure Boot in step 1 above and your drive is protected by BitLocker, [suspend BitLocker protection](/en-us/troubleshoot/windows-client/windows-security/suspend-bitlocker-protection-non-microsoft-updates) then turn on Secure Boot from your UEFI BIOS menu.
5. Restart the computer.

Note

If your drive is protected by Bitlocker, you may need your Bitlocker recovery keys to perform steps 1-2 above.
