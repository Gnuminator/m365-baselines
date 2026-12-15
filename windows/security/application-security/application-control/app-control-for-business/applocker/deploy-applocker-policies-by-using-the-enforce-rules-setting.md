---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/deploy-applocker-policies-by-using-the-enforce-rules-setting
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "G4jKvPEB4ZjGlnM5lFo+z4MVc5o="
last_modified: Fri, 04 Dec 2026 03:27:34 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/deploy-applocker-policies-by-using-the-enforce-rules-setting
sha256: 61ca59bd76959c5c6a97e4f92c9d8fa611a5df48c50938d64e735c7aa2d7987e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy AppLocker policies by using the enforce rules setting

This article for IT professionals describes the steps to deploy AppLocker policies by using the enforcement setting method.

## Background and prerequisites

These procedures assume that your AppLocker policies are deployed with the enforcement mode set to **Audit only**, and you have been collecting data through the AppLocker event logs and other channels to determine what effect these policies have on your environment and the policy's adherence to your application control design.

For info about the AppLocker policy enforcement setting, see [Understand AppLocker enforcement settings](working-with-applocker-rules#enforcement-modes).

For info about how to plan an AppLocker policy deployment, see [AppLocker Design Guide](applocker-policies-design-guide).

## Step 1: Retrieve the AppLocker policy

Updating an AppLocker policy that is currently enforced in your production environment can cause unintended results. Using Group Policy, you can export the policy from the Group Policy Object (GPO) and then update the rule or rules by using AppLocker on a reference or test PC. For the procedure to do these tasks, see [Export an AppLocker policy from a GPO](export-an-applocker-policy-from-a-gpo) and [Import an AppLocker policy into a GPO](import-an-applocker-policy-into-a-gpo). For local AppLocker policies, you can update the rule or rules by using the Local Security policy snap-in (secpol.msc) on your AppLocker reference or test PC. For the procedures to do this task, see [Export an AppLocker policy to an XML file](export-an-applocker-policy-to-an-xml-file) and [Import an AppLocker policy from another computer](import-an-applocker-policy-from-another-computer).

## Step 2: Alter the enforcement setting

Rule enforcement is applied to all rules within a rule collection, not to individual rules. AppLocker divides the rules into collections: executable files, Windows Installer files, packaged apps, scripts, and DLL files. For information about the enforcement mode setting, see [Understand AppLocker Enforcement Settings](working-with-applocker-rules#enforcement-modes). For the procedure to alter the enforcement mode setting, see [Configure an AppLocker policy for audit only](configure-an-applocker-policy-for-audit-only).

## Step 3: Update the policy

You can edit an AppLocker policy by adding, changing, or removing rules. However, you can't specify a version for the AppLocker policy by importing more rules. To ensure version control when modifying an AppLocker policy, use Group Policy management software that allows you to create versions of GPOs. An example of this type of software is the [Advanced Group Policy Management](/en-us/microsoft-desktop-optimization-pack/agpm/) feature from the Microsoft Desktop Optimization Pack.

Caution

You should not edit an AppLocker rule collection while it is being enforced in Group Policy. Because AppLocker controls what files are allowed to run, making changes to a live policy can cause unexpected behavior.

For the procedure to update the GPO, see [Import an AppLocker policy into a GPO](import-an-applocker-policy-into-a-gpo).

For the procedures to distribute policies for local PCs by using the Local Security Policy snap-in (secpol.msc), see [Export an AppLocker policy to an XML file](export-an-applocker-policy-to-an-xml-file) and [Import an AppLocker policy from another computer](import-an-applocker-policy-from-another-computer).

## Step 4: Monitor the effect of the policy

When a policy is deployed, it's important to monitor the actual implementation of that policy by monitoring your support organization's app access request activity and reviewing the AppLocker event logs. To monitor the effect of the policy, see [Monitor Application Usage with AppLocker](monitor-application-usage-with-applocker).

## Other resources

- For steps to perform other AppLocker policy tasks, see [Administer AppLocker](administer-applocker).
