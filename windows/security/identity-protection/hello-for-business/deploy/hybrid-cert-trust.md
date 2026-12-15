---
source: https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/deploy/hybrid-cert-trust
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VSwnnDhKSyExGiIbSED2Ulmfj/M="
last_modified: Sat, 05 Dec 2026 17:26:04 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/deploy/hybrid-cert-trust
sha256: c078fe51a1bfe8402d263114276fd71971e20ce838fef9047110a696bd582907
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Hello for Business hybrid certificate trust deployment guide

**This article describes Windows Hello for Business functionalities or scenarios that apply to:**

- **Deployment type:** [hybrid !\[\](images/information.svg)](./#deployment-models)
- **Trust type:** [certificate trust !\[\](images/information.svg)](./#trust-types)
- **Join type:** [Microsoft Entra join !\[\](images/information.svg)](./), [Microsoft Entra hybrid join !\[\](images/information.svg)](./)

Important

Windows Hello for Business *cloud Kerberos trust* is the recommended deployment model when compared to the *key trust model*. It is also the recommended deployment model if you don't need to deploy certificates to the end users. For more information, see [cloud Kerberos trust deployment](hybrid-cloud-kerberos-trust).

## Requirements

Before starting the deployment, review the requirements described in the [Plan a Windows Hello for Business Deployment](./) article.

Ensure that the following requirements are met before you begin:

- [Public Key Infrastructure](./#pki-requirements)
- [Authentication](./#authentication-to-microsoft-entra-id)
- [Device configuration](./#device-configuration-options)
- [Licensing for cloud services](./#licensing-for-cloud-services-requirements)
- [Prepare users to use Windows Hello](prepare-users)

## Deployment steps

Once the prerequisites are met, deploying Windows Hello for Business consists of the following steps:

- [Configure and validate the Public Key Infrastructure](hybrid-cert-trust-pki)
- [Configure Active Directory Federation Services](hybrid-cert-trust-adfs)
- [Configure and enroll in Windows Hello for Business](hybrid-cert-trust-enroll)
- (optional) [Configure single sign-on for Microsoft Entra joined devices](../hello-hybrid-aadj-sso)

## Federated authentication to Microsoft Entra ID

Windows Hello for Business hybrid certificate trust requires Active Directory to be federated with Microsoft Entra ID using AD FS. You must also configure the AD FS farm to support Microsoft Entra registered devices.

If you're new to AD FS and federation services:

- Review [key AD FS concepts](/en-us/windows-server/identity/ad-fs/technical-reference/understanding-key-ad-fs-concepts) prior to deploying the AD FS farm
- Review the [AD FS design guide](/en-us/windows-server/identity/ad-fs/design/ad-fs-design-guide-in-windows-server-2012-r2) to design and plan your federation service

Once you have your AD FS design ready, review [deploying a federation server farm](/en-us/windows-server/identity/ad-fs/deployment/deploying-a-federation-server-farm) to configure AD FS in your environment

The AD FS farm used with Windows Hello for Business must be Windows Server 2016 with minimum update of [KB4088889 (14393.2155)](https://support.microsoft.com/help/4088889).

## Device registration and device write-back

Windows devices must be registered in Microsoft Entra ID. Devices can be registered in Microsoft Entra ID using either *Microsoft Entra join* or *Microsoft Entra hybrid join*. For Microsoft Entra hybrid joined devices, review the guidance on the [plan your Microsoft Entra hybrid join implementation](/en-us/entra/identity/devices/hybrid-join-plan) page.

Refer to the [Configure Microsoft Entra hybrid join for federated domains](/en-us/entra/identity/devices/how-to-hybrid-join#federated-domains) guide to learn more about using Microsoft Entra Connect Sync to configure Microsoft Entra device registration. For a **manual configuration** of your AD FS farm to support device registration, review the [Configure AD FS for Microsoft Entra device registration](/en-us/entra/identity/devices/hybrid-join-manual) guide.

Hybrid certificate trust deployments require the *device write-back* feature. Authentication to AD FS needs both the user and the device to authenticate. Typically the users are synchronized, but not devices. This prevents AD FS from authenticating the device and results in Windows Hello for Business certificate enrollment failures. For this reason, Windows Hello for Business deployments need device write-back.

Note

Windows Hello for Business is tied between a user and a device. Both the user and device need to be synchronized between Microsoft Entra ID and Active Directory. Device write-back is used to update the `msDS-KeyCredentialLink` attribute on the computer object.

If you manually configured AD FS, or if you ran Microsoft Entra Connect Sync using *Custom Settings*, you must ensure to configure **device write-back** and **device authentication** in your AD FS farm. For more information, see [Configure Device Write Back and Device Authentication](/en-us/windows-server/identity/ad-fs/operations/configure-device-based-conditional-access-on-premises#configure-device-write-back-and-device-authentication).

### Public Key Infrastructure

An enterprise public key infrastructure (PKI) is required as *trust anchor* for authentication. Domain controllers require a certificate for Windows clients to trust them. The enterprise PKI and a certificate registration authority (CRA) are required to issue authentication certificates to users. Hybrid certificate trust deployment uses AD FS as a CRA.

During Windows Hello for Business provisioning, users receive a sign-in certificate through the CRA.
