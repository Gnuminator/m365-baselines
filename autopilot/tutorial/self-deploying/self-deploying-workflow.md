---
source: https://learn.microsoft.com/autopilot/tutorial/self-deploying/self-deploying-workflow
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "RrH1XoroefHSctV9IOzZaNNHTBg="
last_modified: Fri, 04 Dec 2026 08:09:01 GMT
learn_updated_at: 2026-06-22T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/tutorial/self-deploying/self-deploying-workflow
sha256: 5a01cab99294a056aeea7d5ba8ccbee1d2030af37f1a23057a718c59e7a25b13
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Overview for Windows Autopilot self-deploying mode in Intune

This step by step tutorial guides through using Intune to perform a Windows Autopilot self-deploying mode scenario.

The purpose of this tutorial is a step by step guide for all the configuration steps required for a successful Windows Autopilot self-deploying mode deployment using Intune. The tutorial is also designed as a walkthrough in a lab or testing scenario, but can be expanded for use in a production environment.

Before beginning, refer to the [How to: Plan your Microsoft Entra join implementation](/en-us/azure/active-directory/devices/azureadjoin-plan) to make sure all requirements are met for joining devices to Microsoft Entra ID.

## Windows Autopilot self-deploying mode overview

Windows Autopilot self-deploying mode is a Windows Autopilot solution that automates the configuration of Windows on a new device delivered directly from an IT department, OEM, or reseller to the end-user. Windows Autopilot for pre-provisioned deployment uses the existing Windows installation installed by the OEM at the factory. Windows Autopilot self-deploying mode is designed for kiosk like devices or devices shared by multiple users. For this reason, Windows Autopilot self-deploying mode doesn't support assigning users to the device. Additionally, Windows Autopilot self-deploying mode only supports Microsoft Entra join. It doesn't support Microsoft Entra hybrid join.

The main advantage of Windows Autopilot self-deploying mode over other Windows Autopilot deployments methods is that it minimizes the interaction needed during the initial deployment of the device. Interactions are minimized because there's no single user assigned to the device. After first powering on the device, usually the only interactions needed, if any, are:

- In certain scenarios, selecting the language, locale, and keyboard layout.
- Connecting to a wireless network if the device isn't connected to a wired network.

In certain scenarios after first turning on the device, such as when the device is on a wired network connection, zero interaction might be possible.

Windows Autopilot self-deploying mode can perform the following tasks during the deployment:

- Joins the device to Microsoft Entra ID.
- Enrolls the device in Intune.
- Installs applications.
- Applies device configuration policies such as BitLocker and Windows Hello for Business.
- Checks for compliance.

Once the Windows Autopilot self-deploying mode is complete, the device goes to the Windows sign-on screen and is ready for use. Any end-user signing in to the device needs to sign on with their Microsoft Entra credentials. For devices such as kiosks, it's also possible to configure Intune policies that automatically sign a user into the device.

## Workflow

The following steps are needed to configure and then perform a Windows Autopilot self-deploying mode in Intune:

- Step 1: [Set up Windows automatic Intune enrollment](self-deploying-automatic-enrollment)
- Step 2: [Register devices as Windows Autopilot devices](self-deploying-register-device)
- Step 3: [Create a device group](self-deploying-device-group)
- Step 4: [Configure and assign Windows Autopilot Enrollment Status Page (ESP)](self-deploying-esp)
- Step 5: [Create and assign Windows Autopilot profile](self-deploying-autopilot-profile)
- Step 6: [Deploy the device](self-deploying-deploy-device)

Note

Although the workflow is designed for lab or testing scenarios, it can also be used in a production environment. Some of the steps in the workflow are interchangeable and interchanging some of the steps might make more sense in a production environment. For example, the **Create a device group** step followed by the **Register devices as Windows Autopilot devices** step might make more sense in a production environment.

## Walkthrough
