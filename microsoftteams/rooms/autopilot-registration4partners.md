---
source: https://learn.microsoft.com/microsoftteams/rooms/autopilot-registration4partners
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IhvTgAPD6r7Ynhb9aEiv7C3/9Jk="
last_modified: Fri, 04 Dec 2026 08:59:28 GMT
learn_updated_at: 2025-12-03T09:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/autopilot-registration4partners
sha256: d3d7236532800b2e6dbb1a6936f21bda0a0b872b1d42a0653ef6c0301bd8cd9f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Teams Rooms Autopilot Registration for Partners - Microsoft Teams

Teams Rooms on Windows devices support Intune Autopilot, which enables a zero-touch deployment, to learn more about the overall process see: [Windows Autopilot and Autologin for Teams Rooms on Windows](/en-us/microsoftteams/rooms/autopilot-autologin).

One of the key portions of Autopilot is adding the hardware identity information from the Teams Rooms compute to the customers Intune environment. Registration can be completed in three ways:

1. [OEMs can automatically load the hardware identity](/en-us/autopilot/oem-registration)
2. [Cloud Solution Providers (CSPs) can use Partner Center to load the hardware identity](/en-us/autopilot/partner-registration)
3. [Customers can load the hardware identity in Intune](/en-us/autopilot/manual-registration)

This document provides step by step instructions for a Teams Rooms partner (that is a [Cloud Solution Provider](/en-us/partner-center/enroll/csp-overview)) how to add the Teams Rooms Autopilot hardware identity into a customer’s environment.

Important

If you're a CSP but aren’t deploying Teams Rooms devices, reference the [Intune documentation](/en-us/autopilot/partner-registration). If you're a Teams Rooms partner who isn't a [Cloud Solution Provider](/en-us/partner-center/enroll/csp-overview): use the OEM automatic registration method or gather the hardware identities for your customer to load directly.

## Step 1: Establish a CSP relationship with the customer environment

A CSP relationship with a customer is essential to add devices into their environment. Follow these instructions to: [request a CSP relationship with your customer](/en-us/autopilot/registration-auth)

Note

Typically, CSP relationships are for requesting administrative access to a customer environment, Granular Delegated Administrative Permissions (GDAP) **isn't** required for registering Autopilot hardware identities. You can request GDAP to assist your customer with other administrative activities, but it isn't required for this process.

## Step 2: Gather hardware identities

Adding hardware identities to a customer’s environment through Partner Center can be accomplished using one of three combinations of values. Different devices can be registered with different methods, but you must have one of the three sets of information per device as it allows the Intune Autopilot service to identify the device.

1. Serial Number + Manufacturer Name + Model Number

    1. This information is typically included in the packing invoice when hardware is ordered/delivered from a distributor or OEM
2. Windows PKID (Product Key ID)

    1. This information is frequently found on the label on the box for a Teams Room or on a sticker on the Teams Room itself. Some OEMs also make this information available on their website by providing proof of device purchase.
3. Device Hardware Hash

    1. This information is most frequently collected manually by running a script on the device itself however occasionally it's also available by contacting the Teams Rooms OEM.

Since the best practice for gathering this information can vary by Teams Rooms OEM, the [learn to deploy Teams Rooms on Windows in minutes](https://aka.ms/MTRAutoPilot) blog has information authored by each OEM on what is recommended for their products.

## Step 3: Retrieve the CSV template for uploading Autopilot hardware identities

1. Open [Partner Center](https://partner.microsoft.com/pcv/dashboard/overview)
2. Select **Customers**
3. Select your desired customer from the customer list
4. Select **Devices** from the left navigation rail
5. Select **Devices** in the tabs at the top
6. Select **Add group**
7. Select **Download** next to *You can see a sample CSV here*

## Step 4: Add the device identity information to the CSV

Open the CSV template, delete all of the sample information and add in the relevant information for the customers Teams Rooms devices.

## Step 5: Upload the CSV into Partner Center for the customer

1. Open [Partner Center](https://partner.microsoft.com/pcv/dashboard/overview)
2. Select **Customers**
3. Select your desired customer from the customer list
4. Select **Devices** from the left navigation rail
5. Select **Devices** in the tabs at the top
6. Select **Add group**
7. Enter a group name for this upload. Ensure the group name starts with “MTR-“ so devices are automatically populated into the Pro Management Portal
8. Select **Upload File** and attach the file created in step 4

## Step 6: Continue the Teams Rooms Autopilot setup steps

The Autopilot hardware identity registration is now complete. Continue with the Intune and Pro Management Portal configuration guidance outlined in the deployment documentation: [Windows Autopilot and Autologin for Teams Rooms on Windows](/en-us/microsoftteams/rooms/autopilot-autologin).

Note

The remaining Teams Rooms Autopilot + Autologin steps are completed by the customer administrator or using GDAP.
