---
source: https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/rdp-sign-in
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "X0P7h2jsTIduNmcPA6fC/wtUyNg="
last_modified: Fri, 04 Dec 2026 07:26:59 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/rdp-sign-in
sha256: a0839111fabd4d9c286d1bd80fdb9155bcfb5cef22f3bf76d8e9d3b8b845ae87
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remote Desktop sign-in with Windows Hello for Business

You can use Windows Hello for Business to sign in to a remote desktop session, using the redirected smart card capabilities of the Remote Desktop Protocol (RDP). This is possible by deploying a certificate to the user's device, which is then used as the supplied credential when establishing the RDP connection to another Windows device.

This article describes two certificate deployment approaches, where authentication certificates are deployed to the Windows Hello for Business container:

- Using Microsoft Intune with SCEP or PKCS connectors
- Using an Active Directory Certificate Services (AD CS) enrollment policy

Important

If you deploy the certificate using Microsoft Intune, and you have [User Account Control](../../application-security/application-control/user-account-control/) configured to *Prompt for credentials on the secure desktop*, you won't be able to use the *run as* feature. In such scenario, when you try to execute an application with elevated privileges and choose the Windows Hello for Business credential, you'll receive the error message: **The username or password is incorrect**.

Tip

Consider using Remote Credential Guard instead of Windows Hello for Business for RDP sign-in. Remote Credential Guard provides single sign-on (SSO) to RDP sessions using Kerberos authentication, and doesn't require the deployment of certificates. For more information, see [Remote Credential Guard](../remote-credential-guard).

## How it works

Windows generates and stores cryptographic keys using a software component called a *key storage provider* (KSP):

- Software-based keys are created and stored using the *Microsoft Software Key Storage Provider*
- Smart card keys are created and stored using the *Microsoft Smart Card Key Storage Provider*
- Keys created and protected by Windows Hello for Business are created and stored using the *Microsoft Passport Key Storage Provider*

A certificate on a smart card starts with creating an asymmetric key pair using the Microsoft Smart Card KSP. Windows requests a certificate based on the key pair from your enterprises issuing certificate authority, which returns a certificate that is stored in the user's Personal certificate store. The private key remains on the smart card and the public key is stored with the certificate. Metadata on the certificate (and the key) stores the key storage provider used to create the key (remember the certificate contains the public key).

The same concept applies to Windows Hello for Business, except that the keys are created using the Microsoft Passport KSP. The user's private key remains protected by the device's security module (TPM) and the user's gesture (PIN/biometric). The certificate APIs hide the complexity. When an application uses a certificate, the certificate APIs locate the keys using the saved key storage provider. The key storage providers direct the certificate APIs on which provider they use to find the private key associated with the certificate. This is how Windows knows you have a smart card certificate without the smart card inserted, and prompts you to insert the smart card.

Windows Hello for Business emulates a smart card for application compatibility, and the Microsoft Passport KSP prompts the user for their biometric gesture or PIN.

Note

Remote Desktop with biometric doesn't work with [Dual Enrollment](hello-feature-dual-enrollment) or scenarios where the user provides alternative credentials.

## System requirements

Here's a list of requirements to enable RDP sign-in with Windows Hello for Business:

- A PKI infrastructure based on AD CS or third-party
- Windows Hello for Business deployed to the clients
- If you plan to support Microsoft Entra joined devices, the domain controllers must have a certificate, which serves as a *root of trust* for the clients. The certificate ensures that clients don't communicate with rogue domain controllers

If you plan to deploy certificates using Microsoft Intune, here are more requirements:

- Ensure you have the infrastructure to support either [SCEP](/en-us/mem/intune/protect/certificates-scep-configure) or [PKCS](/en-us/mem/intune/protect/certificates-pfx-configure) deployment
- Deploy the root CA certificate and any other intermediate certificate authority certificates to Microsoft Entra joined Devices using a [Trusted root certificate policy](/en-us/mem/intune/protect/certificates-trusted-root)

## Create a certificate template

The process of creating a certificate template is applicable to scenarios where you use an on-premises Active Directory Certificate Services (AD CS) infrastructure. You must first create a certificate template, and then deploy certificates based on that template to the Windows Hello for Business container.

The certificate template configuration is different depending on whether you deploy certificates using Microsoft Intune or an Active Directory enrollment policy. Select the option that best suits your needs.

# [Microsoft Intune](#tab/intune)
1. Sign in to your issuing certificate authority (CA) and open *Server Manager*
2. Select **Tools &gt; Certification Authority**. The Certification Authority Microsoft Management Console (MMC) opens
3. In the MMC, expand the CA name and right-click **Certificate Templates &gt; Manage**
4. The Certificate Templates console opens. All of the certificate templates are displayed in the details pane
5. Right-click the **Smartcard Logon** template and select **Duplicate Template**
6. Use the following table to configure the template:

    | Tab Name | Configurations |
    | --- | --- |
    | *Compatibility* | - Clear the **Show resulting changes** check box<br>    - Select **Windows Server 2012 or Windows Server 2012 R2** from the *Certification Authority list*<br>    - Select **Windows Server 2012 or Windows Server 2012 R2** from the *Certification Recipient list* |
    | *General* | - Specify a **Template display name**, for example *WHfB Certificate Authentication*<br>    - Set the validity period to the desired value<br>    - Take note of the template name for later, which should be the same as the Template display name minus spaces (*WHfBCertificateAuthentication* in this example) |
    | *Extensions* | Verify the **Application Policies** extension includes **Smart Card Logon**. |
    | *Subject Name* | Select **Supply in the request**. |
    | *Request Handling* | - Set the Purpose to **Signature and smartcard logon** and select **Yes** when prompted to change the certificate purpose<br>    - Select the **Renew with same key** check box<br>    - Select **Prompt the user during enrollment**<br><br>**Note:** If you deploy certificates with a PKCS profile, select the option **Allow private key to be exported** |
    | *Cryptography* | - Set the Provider Category to **Key Storage Provider**<br>    - Set the Algorithm name to **RSA**<br>    - Set the minimum key size to **2048**<br>    - Select **Requests must use one of the following providers**<br>    - Select **Microsoft Software Key Storage Provider**<br>    - Set the Request hash to **SHA256** |
    | *Security* | Add the security principal used for SCEP or PKCS **Enroll** access |
7. Select **OK** to finalize your changes and create the new template. Your new template should now appear in the list of Certificate Templates
8. Close the Certificate Templates console

# [AD CS policy](#tab/adcs)
1. Sign in to your issuing certificate authority (CA) and open *Server Manager*
2. Select **Tools &gt; Certification Authority**. The Certification Authority Microsoft Management Console (MMC) opens
3. In the MMC, expand the CA name and right-click **Certificate Templates &gt; Manage**
4. The Certificate Templates console opens. All of the certificate templates are displayed in the details pane
5. Right-click the **Smartcard Logon** template and select **Duplicate Template**
6. Use the following table to configure the template:

    | Tab Name | Configurations |
    | --- | --- |
    | *Compatibility* | - Clear the **Show resulting changes** check box<br>    - Select **Windows Server 2012 or Windows Server 2012 R2** from the *Certification Authority list*<br>    - Select **Windows Server 2012 or Windows Server 2012 R2** from the *Certification Recipient list* |
    | *General* | - Specify a **Template display name**, for example *WHfB Certificate Authentication*<br>    - Set the validity period to the desired value<br>    - Take note of the template name for later, which should be the same as the Template display name minus spaces (*WHfBCertificateAuthentication* in this example) |
    | *Extensions* | Verify the **Application Policies** extension includes **Smart Card Logon** |
    | *Subject Name* | - Select the **Build from this Active Directory** information button if it isn't already selected<br>    - Select **Fully distinguished name** from the **Subject name format** list if Fully distinguished name isn't already selected<br>    - Select the **User Principal Name (UPN)** check box under **Include this information in alternative subject name** |
    | *Request Handling* | - Set the Purpose to **Signature and smartcard logon** and select **Yes** when prompted to change the certificate purpose<br>    - Select the **Renew with same key** check box<br>    - Select **Prompt the user during enrollment** |
    | *Cryptography* | - Set the Provider Category to **Key Storage Provider**<br>    - Set the Algorithm name to **RSA**<br>    - Set the minimum key size to **2048**<br>    - Select **Requests must use one of the following providers**<br>    - Select **Microsoft Software Key Storage Provider**<br>    - Set the Request hash to **SHA256** |
    | *Security* | Add the security group that you want to give **Enroll** access to. For example, if you want to give access to all users, select the **Authenticated** users group, and then select Enroll permissions for them. |
7. Select **OK** to finalize your changes and create the new template. Your new template should now appear in the list of Certificate Templates
8. Close the Certificate Templates console

### Add Microsoft Passport Key Storage Provider to the certificate template

1. Open an elevated Command Prompt and change to a temporary working directory
2. Execute the following command, replacing `<TemplateName>` with the **Template display name** noted in the table

    ```cmd
    certutil.exe -dstemplate <TemplateName> > <TemplateName.txt>
    ```
3. Open the text file created by the command above.

    - Delete the last line of the output from the file that reads `CertUtil: -dsTemplate command completed successfully.`
    - Modify the line that reads `pKIDefaultCSPs = "1,Microsoft Software Key Storage Provider"` to `pKIDefaultCSPs = "1,Microsoft Passport Key Storage Provider"`
4. Save the text file
5. Update the certificate template by executing the following command:

    ```cmd
    certutil.exe -dsaddtemplate <TemplateName.txt>
    ```

Note

You can verify that the template is updated by checking its properties.

[![Screenshot of the RDP certificate template updated with the Passport KSP.](images/rdp/rdp-certificate-template.png)](images/rdp/rdp-certificate-template.png#lightbox)

---

### Issue the certificate template

1. In the Certificate Authority console, right-click **Certificate Templates**, select **New &gt; Certificate Template to Issue**
2. From the list of templates, select the template you previously created (**WHFB Certificate Authentication**) and select **OK**. It can take some time for the template to replicate to all servers and become available in this list
3. After the template replicates, in the MMC, right-click in the Certification Authority list, select **All Tasks &gt; Stop Service**. Right-click the name of the CA again, select **All Tasks &gt; Start Service**

## Deploy certificates

The process of deploying certificates is different depending on whether you use Microsoft Intune or an Active Directory enrollment policy. Select the option that best suits your needs.

# [Microsoft Intune](#tab/intune)
This section describes how to configure a SCEP policy in Intune. Similar steps can be followed to configure a PKCS policy.

1. Go to the [**Microsoft Intune admin center**](https://go.microsoft.com/fwlink/?linkid=2109431)
2. Select **Devices &gt; Configuration profiles &gt; Create profile**
3. Select **Platform &gt; Windows 10 and later** and **Profile type &gt; Templates &gt; SCEP Certificate**
4. Select **Create**
5. In the *Basics* panel, provide a **Name** and, optionally, a **Description &gt; Next**
6. In the *Configuration settings* panel, use the following table to configure the policy:

    | Setting | Configurations |
    | --- | --- |
    | *Certificate Type* | User |
    | *Subject name format* | `CN={{UserPrincipalName}}` **Note:** if there's a mismatch between the user UPN suffix and the Active Directory domain FQDN, use `CN={{OnPrem_Distinguished_Name}}` instead. |
    | *Subject alternative name* | From the dropdown, select **User principal name (UPN)** with a value of `{{UserPrincipalName}}` |
    | *Certificate validity period* | Configure a value of your choosing |
    | *Key storage provider (KSP)* | **Enroll to Windows Hello for Business, otherwise fail** |
    | *Key usage* | **Digital Signature** |
    | *Key size (bits)* | **2048** |
    | *For Hash algorithm* | **SHA-2** |
    | *Root Certificate* | Select **+Root Certificate** and select the trusted certificate profile created earlier for the Root CA Certificate |
    | *Extended key usage* | - *Name:* **Smart Card Logon**<br>    - *Object Identifier:* `1.3.6.1.4.1.311.20.2.2`<br>    - *Predefined Values:* **Not configured**<br>    - *Name:* **Client Authentication**<br>    - *Object Identifier:* `1.3.6.1.5.5.7.3.2`<br>    - *Predefined Values:* **Client Authentication** |
    | *Renewal threshold (%)* | Configure a value of your choosing |
    | *SCEP Server URLs* | Provide the public endpoint(s) that you configured during the deployment of your SCEP infrastructure |
7. Select **Next**
8. In the *Assignments* panel, assign the policy to a security group that contains as members the devices or users that you want to configure and select **Next**
9. In the *Applicability Rules* panel, configure issuance restrictions, if needed, and select **Next**
10. In the *Review + create* panel, review the policy configuration and select **Create**

For more information how to configure SCEP policies, see [Configure SCEP certificate profiles in Intune](/en-us/mem/intune/protect/certificates-profile-scep). To configure PKCS policies, see [Configure and use PKCS certificate with Intune](/en-us/mem/intune/protect/certificates-pfx-configure).

Caution

If you deploy certificates via Intune and configure Windows Hello for Business via group policy, the devices will fail to obtain a certificate, logging the error code `0x82ab0011` in the `DeviceManagement-Enterprise-Diagnostic-Provider` log. To avoid the error, configure Windows Hello for Business via Intune instead of group policy.

# [AD CS policy](#tab/adcs)
Here are the steps to manually request a certificate using an Active Directory Certificate Services enrollment policy:

1. Sign in to a client that is Microsoft Entra hybrid joined, ensuring that the client has line of sight to a domain controller and the issuing CA
2. Open the **Certificates - Current User** Microsoft Management Console (MMC). To do so, you can execute the command `certmgr.msc`
3. In the left pane of the MMC, right-click **Personal &gt; All Tasks &gt; Request New Certificate…**
4. On the Certificate Enrollment screen, select **Next**
5. Under *Select Certificate Enrollment Policy*, select **Active Directory Enrollment Policy &gt; Next**
6. Under *Request Certificates*, select the check-box for the certificate template you created in the previous section (*WHfB Certificate Authentication*) and then select **Enroll**
7. After a successful certificate request, select **Finish** on the Certificate Installation Results screen

---

## Use non-Microsoft certification authorities

If you're using a non-Microsoft PKI, the certificate templates published to the on-premises Active Directory may not be available. For guidance with integration of Intune/SCEP with non-Microsoft PKI deployments, refer to [Use non-Microsoft certification authorities (CA) with SCEP in Microsoft Intune](/en-us/mem/intune/protect/certificate-authority-add-scep-overview).

As an alternative to using SCEP, or if none of the previously covered solutions work in your environment, you can manually generate Certificate Signing Requests (CSR) for submission to your PKI. To assist with this approach, you can use the [Generate-CertificateRequest](https://www.powershellgallery.com/packages/Generate-CertificateRequest) PowerShell commandlet.

The `Generate-CertificateRequest` commandlet generates an `.inf` file for a pre-existing Windows Hello for Business key. The `.inf` can be used to generate a certificate request manually using `certreq.exe`. The commandlet also generates a `.req` file, which can be submitted to your PKI for a certificate.

## Verify that the certificate is deployed

To verify that the certificate is correctly deployed to the Windows Hello for Business container, use the following command:

```cmd
certutil -store -user my
```

The output lists keys and certificates stored in the user store. If a certificate issued from your CA is deployed to the Windows Hello for Business container, the output displays the certificate with a `Provider` value of `Microsoft Passport Key Storage Provider`.

For example:

```cmd
C:\Users\amanda.brady>certutil -store -user my
my "Personal"
================ Certificate 0 ================
Serial Number: 110000001f4c4eccc46fc8f93a00000000001f
Issuer: CN=Contoso - Issuing CA, DC=CONTOSO, DC=COM
 NotBefore: 12/8/2023 6:16 AM
 NotAfter: 12/7/2024 6:16 AM
Subject: CN=amanda.brady@contoso.com
Non-root Certificate
Template: 1.3.6.1.4.1.311.21.8.2835349.12167323.7094945.1118853.678601.83.11484210.8005739
Cert Hash(sha1): 63c6ce5fc512933179d3c0a5e94ecba98092f93d
Key Container = S-1-12-1-../../login.windows.net/../amanda.brady@contoso.com
Provider = Microsoft Passport Key Storage Provider
Private key is NOT exportable
Encryption test passed
```

## User experience

Once users obtain their certificate, they can RDP to any Windows devices in the same Active Directory forest as the users' Active Directory account by opening Remote Desktop Connection (`mstsc.exe`). When connecting to the remote host, they're prompted to use Windows Hello for Business to unlock the private key of the certificate.

**Microsoft Entra joined device**

The user can authenticate using any available Windows Hello unlock gestures, including biometrics.

**Microsoft Entra hybrid joined device**

The credential prompt identifies the Windows Hello credential provider as *Security device credential*. The user must use the PIN credential provider to unlock.

![Screenshot of Remote Desktop Connection authentication prompt using biometrics.](images/rdp/rdc-entra-joined.png)

![Screenshot of Remote Desktop Connection authentication prompt using a PIN.](images/rdp/rdc-entra-hybrid-joined.png)

Here's a brief video showing the user experience from a Microsoft Entra joined device using fingerprint as unlock factor:

Note

The user must be authorized to connect to the remote server using the Remote Desktop protocol, for example by being a member of the Remote Desktop Users local group on the remote host.

## Compatibility

While users appreciate the convenience of biometrics, and administrators value the security, you might experience compatibility issues with applications and Windows Hello for Business certificates. In such scenarios, you can deploy a policy setting to revert to the previous behavior for the users needing it.

For more information, see [Use Windows Hello for Business certificates as smart card certificate](policy-settings#use-windows-hello-for-business-certificates-as-smart-card-certificates)

## Known issues

There's a known issue when attempting to perform TLS 1.3 client authentication with a Hello certificate via RDP. The authentication fails with the error: `ERR_SSL_CLIENT_AUTH_SIGNATURE_FAILED`. Microsoft is investigating possible solutions.
