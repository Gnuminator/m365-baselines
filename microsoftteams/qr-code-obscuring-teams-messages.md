---
source: https://learn.microsoft.com/microsoftteams/qr-code-obscuring-teams-messages
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zuKianGN28/4QEIRSFoJfwvrN5I="
last_modified: Fri, 04 Dec 2026 08:59:26 GMT
learn_updated_at: 2026-10-21T02:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/qr-code-obscuring-teams-messages
sha256: b1fcba97e9315793b27f8fdbb4c40cd04c1176140a566b887c3cdaadb43ee39e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# QR code obscuring in Microsoft Teams - Microsoft Teams

## Overview

Microsoft Teams provides additional protection for QR codes in Teams messages by obscuring images that contain QR codes by default. This experience applies to QR codes in messages from external senders. Users must explicitly reveal the image before they can view or scan the QR code.

This precautionary protection helps increase user awareness and encourages more deliberate interaction with QR code content, which can be used in phishing and fraud attempts. Obscuring QR codes helps ensure that they aren't immediately scannable without user intent.

## How QR code obscuring works in Teams

When an external user sends a message that contains an image with a QR code, Teams blurs the image.

![Screenshot of a Teams message with a blurred QR code image, showing the **Reveal QR code** option.](media/qr-code-obscuring-blur.png)

Users can select **Reveal QR code** to view or scan the QR code.

![Screenshot of a Teams message showing the QR code after a user selects **Reveal QR code** to reveal it.](media/qr-code-obscuring-reveal.png)

A blurred QR code doesn't mean that Teams identified the QR code as malicious. Teams applies this protection to reduce risk and help users make more informed decisions when interacting with QR codes.

## Key considerations

- This experience is enabled by default, and there are no admin controls to enable or disable it.
- This experience applies to QR codes in Teams messages sent by external users.
- This experience is supported on Teams desktop, web, and mobile clients.

Note

For users in China on Teams mobile, this experience applies to QR codes in messages sent by both internal and external users.
