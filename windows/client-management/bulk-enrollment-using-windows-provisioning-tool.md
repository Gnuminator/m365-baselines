---
source: https://learn.microsoft.com/windows/client-management/bulk-enrollment-using-windows-provisioning-tool
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "W4IS7q3ynJ+t9HnjAkZIDTII1nc="
last_modified: Sat, 05 Dec 2026 08:57:45 GMT
learn_updated_at: 2025-08-04T17:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/bulk-enrollment-using-windows-provisioning-tool
sha256: 8e2ed551614548082459773cf135b58a40397ce8628fdd820f08b8b3c7c31856
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Bulk enrollment

Bulk enrollment is an efficient way to set up an MDM server to manage a large number of devices without the need to reimage the devices. You can use the [Provisioning CSP](mdm/provisioning-csp) for bulk enrollment, except for the Microsoft Entra join enrollment scenario.

## Typical use cases

- Set up devices in bulk for large organizations for MDM management.
- Set up kiosks, such as ATMs or point-of-sale (POS) terminals.
- Set up school computers.
- Set up industrial machinery.
- Set handheld POS devices.

On the desktop, you can create an Active Directory account, such as `enrollment@contoso.com` and give it only the ability to join the domain. Once the desktop is joined with that admin account, then standard users in the domain can sign in to use it. This account is especially useful in getting a large number of desktop ready to use within a domain.

On the desktop and mobile devices, you can use an enrollment certificate or enrollment username and password, such as `enroll@contoso.com` and `enrollmentpassword`. These credentials are used in the provisioning package, which you can use to enroll multiple devices to the MDM service. Once the devices are joined, many users can use them.

Note

- Bulk-join isn't supported in Microsoft Entra join.
- Bulk enrollment doesn't work in Intune standalone environment.
- Bulk enrollment works in Microsoft Intune where the ppkg is generated from the Configuration Manager console.
- To change bulk enrollment settings, sign-in to **Microsoft Entra ID**, then **Devices**, and then select **Device Settings**. Change the number under **Maximum number of devices per user**.
- Bulk Token creation isn't supported with federated accounts.

## What you need

- Windows devices.
- Windows Configuration Designer (WCD) tool.

    To get the WCD tool, download from the [Microsoft Store](https://www.microsoft.com/store/productId/9NBLGGH4TX22). For more information about the WCD tool, see [Windows Configuration Designer](/en-us/windows/configuration/provisioning-packages/provisioning-install-icd) and [Getting started with Windows WCD](/en-us/windows/configuration/provisioning-packages/provisioning-install-icd).
- Enrollment credentials (domain account for enrollment, generic enrollment credentials for MDM, enrollment certificate for MDM.).
- Wi-Fi credentials, computer name scheme, and anything else required by your organization.

    Some organizations require custom APNs to be provisioned before talking to the enrollment endpoint or custom VPN to join a domain.

## Create and apply a provisioning package for on-premises authentication

Using the WCD, create a provisioning package using the enrollment information required by your organization. Ensure that you have all the configuration settings.

1. Open the WCD tool.
2. Select **Advanced Provisioning**.

    ![icd start page.](images/bulk-enrollment7.png)
3. Enter a project name and select **Next**.
4. Select **All Windows editions**, since Provisioning CSP is common to all Windows editions, then select **Next**.
5. Skip **Import a provisioning package (optional)** and select **Finish**.
6. Expand **Runtime settings** &gt; **Workplace**.
7. Select **Enrollments**, enter a value in **UPN**, and then select **Add**. The UPN is a unique identifier for the enrollment. For bulk enrollment, this UPN must be a service account that is allowed to enroll multiple users, such as `enrollment@contoso.com`.
8. On the left navigation pane, expand the **UPN** and then enter the information for the rest of the settings for enrollment process. Here's the list of available settings:

    - **AuthPolicy** - Select **OnPremise**.
    - **DiscoveryServiceFullUrl** - specify the full URL for the discovery service.
    - **EnrollmentServiceFullUrl** - Optional and in most cases, it should be left blank.
    - **PolicyServiceFullUrl** - Optional and in most cases, it should be left blank.
    - **Secret** - Password

    For detailed descriptions of these settings, see [Provisioning CSP](mdm/provisioning-csp). Here's the screenshot of the WCD at this point.

    ![bulk enrollment screenshot.](images/bulk-enrollment.png)
9. Configure the other settings, such as the Wi-Fi connections so that the device can join a network before joining MDM (for example, **Runtime settings** &gt; **ConnectivityProfiles** &gt; **WLANSetting**).
10. After adding all the settings, select **Save** on the **File** menu.
11. On the main menu, select **Export** &gt; **Provisioning package**.

    ![icd menu for export.](images/bulk-enrollment2.png)
12. Enter the values for your package and specify the package output location.

    ![enter package information.](images/bulk-enrollment3.png)![enter additional information for package information.](images/bulk-enrollment4.png)![specify file location.](images/bulk-enrollment6.png)
13. Select **Build**.

    ![icb build window.](images/bulk-enrollment5.png)
14. Apply the package to some test devices and verify that they work. For more information, see Apply a provisioning package.
15. Apply the package to your devices.

## Create and apply a provisioning package for certificate authentication

Using the WCD, create a provisioning package using the enrollment information required by your organization. Ensure that you have all the configuration settings.

1. Open the WCD tool.
2. Select **Advanced Provisioning**.
3. Enter a project name and select **Next**.
4. Select **Common to all Windows editions**, since Provisioning CSP is common to all Windows editions.
5. Skip **Import a provisioning package (optional)** and select **Finish**.
6. Specify the certificate:

    1. Go to **Runtime settings** &gt; **Certificates** &gt; **ClientCertificates**.
    2. Enter a **CertificateName** and then select **Add**.
    3. Enter the **CertificatePassword**.
    4. For **CertificatePath**, browse and select the certificate to be used.
    5. Set **ExportCertificate** to False.
    6. For **KeyLocation**, select **Software only**.

    ![icd certificates section.](images/bulk-enrollment8.png)
7. Specify the workplace settings.

    1. Got to **Workplace** &gt; **Enrollments**.
    2. Enter the **UPN** for the enrollment and then select **Add**. The UPN is a unique identifier for the enrollment. For bulk enrollment, this UPN must be a service account that is allowed to enroll multiple users, such as `enrollment@contoso.com`.
    3. On the left column, expand the **UPN** and then enter the information for the rest of the settings for enrollment process. Here's the list of available settings:
        - **AuthPolicy** - Select **Certificate**.
        - **DiscoveryServiceFullUrl** - specify the full URL for the discovery service.
        - **EnrollmentServiceFullUrl** - Optional and in most cases, it should be left blank.
        - **PolicyServiceFullUrl** - Optional and in most cases, it should be left blank.
        - **Secret** - the certificate thumbprint.

    For detailed descriptions of these settings, see [Provisioning CSP](mdm/provisioning-csp).
8. Configure the other settings, such as the Wi-Fi connection so that the device can join a network before joining MDM (for example, **Runtime settings** &gt; **ConnectivityProfiles** &gt; **WLANSetting**).
9. After adding all the settings, select **Save** on the **File** menu.
10. Export and build the package (steps 10-13 in previous section).
11. Apply the package to some test devices and verify that they work. For more information, see Apply a provisioning package.
12. Apply the package to your devices.

## Apply a provisioning package

- [Apply a package during initial setup](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package#during-initial-setup)
- [Apply a package after initial setup](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package#after-initial-setup)
- [Apply a package directly](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package#apply-directly)
- [Apply a package from the Settings app](/en-us/windows/configuration/provisioning-packages/provisioning-apply-package#windows-settings).

## Validate that the provisioning package was applied

1. Go to **Settings** &gt; **Accounts** &gt; **Access work or school**.
2. Select **Add or remove a provisioning package**. You should see your package listed.

## Retry logic if there's a failure

- If the provisioning engine receives a failure from a CSP, it retries provisioning three times in a row.
- If all immediate attempts fail, a delayed task is launched to try provisioning again later. It will retry four times at a decaying rate of 15 minutes -&gt; 1 hr -&gt; 4 hr -&gt; "Next System Start". These attempts are run from the SYSTEM context.
- It also retries the provisioning each time it's launched, if started from somewhere else as well.
- In addition, provisioning will be restarted in the SYSTEM context after a sign in and the [system is idle](/en-us/windows/win32/taskschd/task-idle-conditions).
