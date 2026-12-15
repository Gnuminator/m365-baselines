---
source: https://learn.microsoft.com/windows/security/cloud-services/windows-autopilot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8+xr2h/bu3IRCSjFYpWVjPOF6kY="
last_modified: Sat, 05 Dec 2026 17:36:53 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/cloud-services/windows-autopilot
sha256: 750572170935d4ab772997bb4ba8de926c125675449a783b2318d69ca1880a99
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Autopilot

## Windows Autopilot at a glance

Traditionally, IT professionals spend significant time building and customizing images that will later be deployed to devices. If you're purchasing new devices or managing device refresh cycles, you can use Windows Autopilot to set up and preconfigure new devices, getting them ready for productive use. Autopilot helps you ensure your devices are delivered locked down and compliant with corporate security policies. The solution can also be used to reset, repurpose, and recover devices with zero touch by your IT team and no infrastructure to manage, enhancing efficiency with a process that's both easy and simple.

With Windows Autopilot, there's no need to reimage or manually set-up devices before giving them to the users. Your hardware vendor can ship them, ready to go, directly to the users. From a user perspective, they turn on their device, go online, and Windows Autopilot delivers apps and settings.

Windows Autopilot enables you to:

- Automatically join devices to Microsoft Entra ID or Active Directory via Microsoft Entra hybrid join
- Autoenroll devices into a device management solution like Microsoft Intune^[\[3\]](../overview#references)^ (requires a Microsoft Entra ID Premium subscription for configuration)
- Create and autoassignment of devices to configuration groups based on a device's profile
- Customize of the out-of-box experience (OOBE) content specific to your organization

Existing devices can also be quickly prepared for a new user with Windows Autopilot Reset. The reset capability is also useful in break/fix scenarios to quickly bring a device back to a business-ready state.

### Learn more

- [Windows Autopilot](/en-us/autopilot/overview)
- [Windows Autopilot Reset](/en-us/mem/autopilot/windows-autopilot-reset)
- [Windows Autopilot requirements](/en-us/autopilot/requirements)
- [Windows Autopilot Reset](/en-us/autopilot/windows-autopilot-reset)
- [Windows Autopilot device preparation](/en-us/autopilot/device-preparation/overview)
- [Microsoft Intune](microsoft-intune)
