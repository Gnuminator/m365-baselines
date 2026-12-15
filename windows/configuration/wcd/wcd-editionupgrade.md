---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-editionupgrade
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hUR2hz4vYTyWfiUMd6dv+GPuzGo="
last_modified: Fri, 04 Dec 2026 09:40:55 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-editionupgrade
sha256: 521af010fcc8cfe7eaaa955da6f30c10bb9cdd90cecaf14593f0e73126ade1e9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# EditionUpgrade

Use to upgrade the edition of Windows 10 on the device. [Learn about Windows 10 edition upgrades.](/en-us/windows/deployment/upgrade/windows-10-edition-upgrades)

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| ChangeProductKey | ✅ |  |  |  |
| UpgradeEditionWithLicense | ✅ |  | ✅ |  |
| UpgradeEditionWithProductKey | ✅ |  |  |  |

## ChangeProductKey

Enter a product key, which will be used to update the existing product key on the device.

## UpgradeEditionWithLicense

Browse to and select a license XML file for the edition upgrade.

## UpgradeEditionWithProductKey

Enter a product key for an edition upgrade of Windows 10 devices.

If a product key is entered in a provisioning package and the user begins installation of the package, a notification is shown to the user that their system will restart to complete the package installation. Upon explicit consent from the user to proceed, the package continues installation and changepk.exe runs using the product key. The user will receive a reminder notification 30 seconds before the automatic restart.

After the device restarts, the edition upgrade process completes. The user will receive a notification of the successful upgrade.
