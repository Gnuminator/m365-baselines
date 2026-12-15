---
source: https://learn.microsoft.com/purview/deprecating-ome-viewer
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "h/zW0WUxukBtWSAOPP+FNEflscY="
last_modified: Wed, 09 Dec 2026 06:48:31 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deprecating-ome-viewer
sha256: 0275d9cb2e10958f5b8ad6ecc3f5dc2470fc728c18f50d79a0141d9b868e3fe1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deprecating OME Viewer app

>
> *[Microsoft Purview service description](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)*

On August 15, 2018, we removed the Office 365 Message Encryption (OME) Viewer mobile app from Android and Apple stores. The Office 365 Message Encryption Viewer mobile app was required to read email messages and attachments that were encrypted with the previous version of OME on Apple and Android phones. Apart from removing the OME Viewer app, we aren't making any other changes to the previous version of OME.

## Changes from August 2018

As announced September 2017, we released a new version of [Office 365 Message Encryption](https://aka.ms/ome2017). Users can send encrypted and protected messages to anyone inside or outside the organization without the requirement of the mobile app. Since then, we added more capabilities:

- [Encrypt-only template](https://aka.ms/encryptonly)
- [Control to decrypt attachments](https://techcommunity.microsoft.com/t5/Security-Privacy-and-Compliance/Admin-control-for-attachments-now-available-in-Office-365/ba-p/204007)

With this change, users will no longer be able to download the Office 365 Message Encryption Viewer mobile app beginning August 1, 2018. As a result, mail recipients might not be able to read messages encrypted with the previous version of OME on some Android and Apple mobile devices. However, they can still read these messages on personal computers (by using desktop browsers). Users who already downloaded the app can still use it.

## Why this change was made

The new version of OME no longer requires a mobile app to read protected email messages and attachments. Customers using Microsoft Purview Message Encryption can view the protected message in Outlook mobile and noncustomers can view protected messages in a browser.

Requiring users to download a mobile app is another hurdle for customers to view protected messages. Microsoft Purview Message Encryption provides a better mobile experience.

## Can I still use the previous version of Office 365 Message Encryption

The previous version of Office 365 Message Encryption isn't deprecated at this time. However, we made significant enhancements to Microsoft Purview Message Encryption. These changes make it easier to encrypt and rights protect sensitive data you send to anyone on any device - including the ability for users to read protected messages directly in Outlook (desktop, mobile, and web).

## What do I need to do to prepare for this change

If your organization currently sends encrypted attachments to recipients that require the OME Viewer app, you should update your documentation and training resources.

We recommend updating existing Exchange mail flow rules to use Microsoft Purview Message Encryption so that your organization can take advantage of the new and improved capabilities. Once you set up Microsoft Purview Message Encryption, recipients don't need the OME Viewer app to read encrypted messages on mobile devices.

Microsoft recommends that you make a plan to move to Microsoft Purview Message Encryption as soon as it's reasonable for your organization. For instructions, see [Set up Microsoft Purview Message Encryption](set-up-new-message-encryption-capabilities). If you want to find out more about how message encryption works first, see [Message Encryption](ome).
