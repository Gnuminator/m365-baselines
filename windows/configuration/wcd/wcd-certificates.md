---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-certificates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lro0ejKM/n1An9M+9/t+7rBxJf0="
last_modified: Sat, 05 Dec 2026 08:59:48 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-certificates
sha256: 62b940417c3eda637935e083428d1c341aa6ae72a8d773a9532b65d0cfdbfb8c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Certificates

Use to deploy Root Certificate Authority (CA) certificates to devices. The following list describes the purpose of each setting group.

- In CACertificates, you specify a certificate that will be added to the Intermediate CA store on the target device.
- In ClientCertificates, you specify a certificate that will be added to the Personal store on the target device, and provide (password, keylocation), (and configure whether the certificate can be exported).
- In RootCertificates, you specify a certificate that will be added to the Trusted Root CA store on the target device.
- In TrustedPeopleCertificates, you specify a certificate that will be added to the Trusted People store on the target device.
- In TrustedProvisioners, you specify a certificate that allows devices to automatically trust packages from the specified publisher.

## Applies to

| Setting groups | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| All setting groups | ✅ | ✅ | ✅ | ✅ |

## CACertificates

1. In **Available customizations**, select **CACertificates**, enter a friendly name for the certificate, and then click **Add**.
2. In **Available customizations**, select the name that you created.
3. In **CertificatePath**, browse to or enter the path to the certificate.

## ClientCertificates

1. In **Available customizations**, select **ClientCertificates**, enter a friendly name for the certificate, and then click **Add**.
2. In **Available customizations**, select the name that you created. The following table describes the settings you can configure. Settings in **bold** are required.

| Setting | Value | Description |
| --- | --- | --- |
| **CertificatePassword** |  |  |
| **CertificatePath** |  | Adds the selected certificate to the Personal store on the target device. |
| ExportCertificate | True or false | Set to **True** to allow certificate export. |
| **KeyLocation** | - TPM only- TPM with software fallback - Software only |  |

## RootCertificates

1. In **Available customizations**, select **RootCertificates**, enter a friendly name for the certificate, and then click **Add**.
2. In **Available customizations**, select the name that you created.
3. In **CertificatePath**, browse to or enter the path to the certificate.

## TrustedPeopleCertificates

1. In **Available customizations**, select **TrustedPeopleCertificates**, enter a friendly name for the certificate, and then click **Add**.
2. In **Available customizations**, select the name that you created.
3. In **TrustedCertificate**, browse to or enter the path to the certificate.

## TrustedProvisioners

1. In **Available customizations**, select **TrustedPprovisioners**, enter a CertificateHash, and then click **Add**.
2. In **Available customizations**, select the name that you created.
3. In **TrustedProvisioner**, browse to or enter the path to the certificate.
