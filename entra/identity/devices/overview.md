---
source: https://learn.microsoft.com/entra/identity/devices/overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "poWPI6ylEhmaMl9lwCr+h/2n3ng="
last_modified: Tue, 08 Dec 2026 09:04:51 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/devices/overview
sha256: ed1c6a6a95da16a26e7b4dbc842a8f7384195862d86042c3b26f1f453ba0d04d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is device identity in Microsoft Entra ID? - Microsoft Entra ID

A [device identity](/en-us/graph/api/resources/device) is an object in Microsoft Entra ID. This device object is similar to users, groups, or applications. A device identity gives administrators information they can use when making access or configuration decisions.

![Devices displayed in Microsoft Entra Devices blade](media/overview/azure-entra-devices-all-devices.png)

There are three ways to get a device identity:

- Microsoft Entra registration
- Microsoft Entra join
- Microsoft Entra hybrid join

Device identities are a prerequisite for scenarios like [device-based Conditional Access policies](../conditional-access/concept-conditional-access-grant) and [Mobile Device Management with the Microsoft Intune family of products](/en-us/mem/endpoint-manager-overview).

## Modern device scenario

The modern device scenario focuses on two of these methods:

- [Microsoft Entra registration](concept-device-registration)
    - Bring your own device (BYOD)
    - Mobile device (cell phone and tablet)
- [Microsoft Entra join](concept-directory-join)
    - Windows 11 and Windows 10 devices owned by your organization
    - [Windows Server 2019 and newer servers in your organization running as VMs in Azure](howto-vm-sign-in-azure-ad-windows)

[Microsoft Entra hybrid join](concept-hybrid-join) is seen as an interim step on the road to Microsoft Entra join. All three scenarios can coexist in a single organization.

## Resource access

Registering and joining devices to Microsoft Entra ID gives users Seamless Sign-on (SSO) to cloud-based resources.

Devices that are Microsoft Entra joined benefit from [SSO to your organization's on-premises resources](device-sso-to-on-premises-resources).

## Provisioning

Getting devices in to Microsoft Entra ID can be done in a self-service manner or a controlled process managed by administrators.
