---
source: https://learn.microsoft.com/exchange/policy-and-compliance/smime/smime-settings-for-owa
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "jh1cjMaHREKnDMemDAeJQ/Brigk="
last_modified: Wed, 09 Dec 2026 21:39:11 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/smime/smime-settings-for-owa
sha256: 6d0339535d419acf5ae0ead1263088871648ab0cd1ded4f141af81aa0c8f0dab
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# S/MIME settings in Outlook on the web

As an Exchange administrator, you can set up Outlook on the web (OWA) to allow sending and receiving S/MIME-protected messages. Use the [Get-SmimeConfig](/en-us/powershell/module/exchangepowershell/get-smimeconfig) and [Set-SmimeConfig](/en-us/powershell/module/exchangepowershell/set-smimeconfig) cmdlets to view and manage this feature in the Exchange Management Shell. To open the Exchange Management Shell, see [Open the Exchange Management Shell](/en-us/powershell/exchange/open-the-exchange-management-shell).

For detailed syntax and parameter information, see [Get-SmimeConfig](/en-us/powershell/module/exchangepowershell/get-smimeconfig) and [Set-SmimeConfig](/en-us/powershell/module/exchangepowershell/set-smimeconfig).

Make sure that you already have configured the S/MIME prerequisites as outlined in the article [S/MIME for message signing and encryption](smime).

Note

A complete list of browsers that support S/MIME is available in the [Exchange Server supportability matrix](../../plan-and-deploy/supportability-matrix#supported-browsers-for-outlook-on-the-web).

## Configure policies to install the S/MIME extensions in Web Browsers

S/MIME in Outlook on the web in the Chromium-based Microsoft Edge or in Google Chrome requires specific policy settings that are configured by an admin. Specifically, you need to set and configure the policy named [ExtensionInstallForcelist](/en-us/deployedge/microsoft-edge-browser-policies/extensioninstallforcelist) to install the Microsoft S/MIME extension in the browser. The policy value for the OWA S/MIME extension is: `maafgiompdekodanheihhgilkjchcakm;https://outlook.office.com/owa/SmimeCrxUpdate.ashx`. Applying this policy requires domain-joined computers, so using S/MIME in Chrome effectively requires domain-joined computers.

To ensure that the correct S/MIME extension is fetched for update, it's important to also add the following [ExtensionSettings](/en-us/deployedge/microsoft-edge-browser-policies/extensionsettings):

Registry path: `SOFTWARE\Policies\Microsoft\Edge\ExtensionSettings\maafgiompdekodanheihhgilkjchcakm` Value type: `DWORD` Value name: `override_update_url` Value data: `1`

To elaborate, `maafgiompdekodanheihhgilkjchcakm` is the extension id for S/MIME managed extension.

## Install the S/MIME Control in Web Browsers

The policy is a prerequisite for using S/MIME in Outlook on the web. It doesn't replace the S/MIME control that's installed by users. Users are prompted to download and install the S/MIME control in Outlook on the web during their first use of S/MIME. Or, users can proactively go to S/MIME in their Outlook on the web settings to get the download link for the control.

Ensure your admin hasn't configured [NativeMessagingUserLevelHosts](/en-us/deployedge/microsoft-edge-browser-policies/nativemessaginguserlevelhosts) policy to be disabled. This is to ensure communication is established with S/MIME control.

In case your organization has configured the Browser with a [NativeMessagingBlocklist](/en-us/deployedge/microsoft-edge-browser-policies/nativemessaginguserlevelhosts) policy, you must make sure to allowlist the S/MIME control there. Your admin can use the [NativeMessagingAllowlist](/en-us/deployedge/microsoft-edge-browser-policies/nativemessagingallowlist) policy to allow the Microsoft S/MIME Control. The value for the Microsoft S/MIME Control is: `com.microsoft.outlook.smime.chromenativeapp`.

## Allow the S/MIME Interaction with your OWA Domain

To allow the S/MIME to interact with your OWA Domain, the users are being asked to configure your OWA Domain once after clicking on an email with S/MIME Content. The user sees a yellow Mailtip with a link, which guides to the S/MIME Extension Options Page, on which they can add your OWA Domain to be allowed.
