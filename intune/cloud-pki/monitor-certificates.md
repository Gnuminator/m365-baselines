---
source: https://learn.microsoft.com/intune/cloud-pki/monitor-certificates
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/PeBXiwn533PnYJEQChuAYLoAZg="
last_modified: Fri, 04 Dec 2026 21:39:23 GMT
learn_updated_at: 2026-04-29T12:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/cloud-pki/monitor-certificates
sha256: 62cf767e0a4d9747fdef0d86e2a0fead0a8e0202b77cea56a295d4163115c107
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor issued PKI certificates with Microsoft Intune - Microsoft Intune

Monitor the certificates deployed to Intune-managed devices by the Microsoft Cloud PKI service. Every Microsoft Cloud PKI issuing CA has a dashboard that shows the number of deployed certificates, including:

- Active certificates
- Expired certificates
- Revoked certificates
- Total number of issued certificates

You can also view SCEP certificates issued by Cloud PKI.

This article describes how to monitor certificates, revoke certificates, and view SCEP certificate reports in the Microsoft Intune admin center.

## View issued certificates

To view issued certificates, go to **Devices** &gt; **Monitor**, and then select **Certificates**.

![Admin center Monitor page with Certificates option highlighted.](media/monitor-certificates/monitor-certificates-cloud-pki.png)

## Monitor Cloud PKI issuing CA

Each Cloud PKI issuing CA has a monitoring dashboard. Select **View all certificates** to view all issued certificates. Certificate report details should be available within 24 hours of the certificate being successfully issued to the device.

![Certificate count dashboard for Microsoft Cloud PKI in admin center.](media/monitor-certificates/intune-certificate-count-cloud-pki.png)

From here, you can also manually revoke an issued leaf certificate.

1. Select **View all certificates**.
2. Select the **Subject name** of the certificate you want to revoke.
3. On the certificate's details page, select **Revoke**.

Tip

When you manually revoke a certificate from a user or device that has an active SCEP certificate profile assignment, then on the next device check-in a new certificate request is made by the device. A certificate is also issued. If you don't want to reissue a certificate to the device, remove all SCEP policy assignments.

## View SCEP certificate profile report

Go to **Devices** &gt; **Manage devices** &gt; **Configuration**. Select the SCEP profile, and then select **Certificates**.

![SCEP certificate profile report in the admin center.](media/monitor-certificates/scep-certificate-profile.png)
