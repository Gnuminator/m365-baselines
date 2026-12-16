---
source: https://learn.microsoft.com/defender-endpoint/ios-new-ux
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "CXNmyKcNpgQIr9wLFmbP4vd65/4="
last_modified: Mon, 14 Dec 2026 13:38:56 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/ios-new-ux
sha256: 8ec29acb0c83fa3293bb292f3e67bcd0581c473dace93adda09cf1c9ed8c835e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User experiences in Microsoft Defender for Endpoint on iOS - Microsoft Defender for Endpoint

As part of our ongoing commitment to deliver exceptional user experiences, we're excited to announce a series of upcoming changes to the user interface and overall experience of our **Microsoft Defender for Endpoint** mobile app.

The new enhancements are designed to improve usability, streamline navigation, and ensure our app meets the evolving needs of our users.

## Key changes - November 2025

In this release, we've made it easier for users to share feedback, including logs, to the Microsoft Defender team. The changes include:

- A new bottom pane that makes it easier for users to share feedback and logs
- A new **Send logs to Microsoft** option that enables users to quickly send logs to Microsoft

### Bottom pane experience

When users select **Help and Feedback** in the left navigation pane (Screen 1, accessible by tapping the profile picture), a new bottom feedback pane opens (Screen 2). This pane has been updated to improve readability and make it easier for users to share feedback.

The **Send feedback** option in the updated bottom pane enables users to share positive or negative feedback, along with Microsoft Defender and authenticator logs, which will be accessible to the Microsoft Defender team. When a user selects **Send feedback**, they're redirected to a new screen (Screen 3) where they can include logs along with their feedback submission.

![Screenshots showing how to send feedback and logs from the Microsoft Defender mobile app options menu.](media/ios-new-ux/bottom-experience-ios.png)

### One-click *Send Logs* experience

A new **Send logs to Microsoft** option has been added directly to the left navigation pane (Screen 1). This enables users to quickly send logs to Microsoft. It redirects them to the logs submission page (Screen 2). This option is particularly useful when a support case has been created and a support engineer is assigned, providing a convenient way for users to submit logs. Because this option doesn't allow users to include written feedback, the Defender team won't have access to the logs unless the incident ID is explicitly shared via mail or support request. This option only collects logs from the Defender app - it won't include logs from the Authenticator app.

![Screenshots showing how to send logs directly to Microsoft from the Microsoft Defender mobile app options menu.](media/ios-new-ux/one-click-feedback-ios.png)

## Key changes - Previous

We're pleased to introduce the **Device Protection** feature card for our enterprise users that includes Web Protection, Device Health and Jail break feature that has been designed to be more user-friendly and accessible. The updated feature cards now include recommendation cards. The first recommendation card will prominently display any active alerts, ensuring you stay informed. Additionally, a list of features will now be presented in the form of tiles as a part of L2 screens enhancing ease of use and navigation.

**The main changes involved are**:

- Main dashboard changes
- List the features inside one feature card
- Detailed features experience
- Recommendation cards for alerts
- Onboarding screens

### Main Dashboard changes

The main Dashboard screen that appears for enterprise users as per our latest rollout of enhancements to the application.

[![Screenshot that shows the Microsoft Defender for Endpoint Mobile Dashboard on iOS devices before the new update.](media/mde-ios-main-dash-new.png)](media/mde-ios-main-dash-new.png#lightbox)

### List the features inside one feature card

One feature card called **Device Protection** lists Web Protection, Device Health, and Jail Break. Previously, the dashboard had one card for each set of capabilities. In the new experience, only the Device Protection card changes.

[![Screenshot that shows the Microsoft Defender for Endpoint Feature Card.](media/mde-ios-list-new.png)](media/mde-ios-list-new.png#lightbox)

### Detailed feature experience

We updated all the subordinating screens associated with the **Device Protection** feature

1. **Web Protection**

    [![Screenshot that shows the web protection feature on the Defender for Endpoint on iOS app.](media/mde-ios-web-protection-new.png)](media/mde-ios-web-protection-new.png#lightbox)
2. **Device Health**

    Note

    Microsoft is deprecating the Device Health feature. Deprecation begins in mid-July 2026 and finishes by late July 2026.

    [![Screenshot that shows the new device health feature on the Defender for Endpoint on iOS app.](media/mde-device-health-new.png)](media/mde-device-health-new.png#lightbox)

### Recommendation cards for alerts

The structure of the dashboard is updated to include a recommendation card that contains active alerts (if any). In case there are multiple alerts, resolving the top alert brings forward the next one. Recommendation cards are implemented to provide a more cohesive user experience. These cards are designed to display important alerts and notifications prominently on the dashboard. Here are a few examples:

1. **Web Protection**

    [![Screenshot that shows the web protection  recommendation card feature on the Defender for Endpoint on iOS app.](media/mde-ios-web-protection-rec-card.png)](media/mde-ios-web-protection-rec-card.png#lightbox)
2. **Device Health (iOS Update)**

    Note

    Starting late July 2026, the Device Health (iOS Update) recommendation card no longer appears.

    [![Screenshot that shows the device health recommendation card feature on the MDE iOS app.](media/mde-ios-device-health-rec-card.png)](media/mde-ios-device-health-rec-card.png#lightbox)

### Onboarding screens

This section details these changes:

- VPN Permission flow while Onboarding
- VPN Permission flow after Onboarding
- TVM EUPI Screen

### VPN permission flow while onboarding

This is the main VPN Permission screen that appears to the enterprise's users as per our latest rollout of enhancements in the application.

#### Before

[![Screenshot that shows the Microsoft Defender for Endpoint mobile iOS setup before the new update.](media/ios-vpn-before.png)](media/mde-ios-main-dash-new.png#lightbox)

#### Now

[![Screenshot that shows the Microsoft Defender for Endpoint mobile iOS setup after the new update.](media/ios-vpn-after.png)](media/mde-ios-main-dash-new.png#lightbox)

### VPN permission flow after onboarding

This screen is seen when the VPN configuration is deleted from user's device, and the VPN needs to be re-enabled.

[![Screenshot that shows the Microsoft Defender for Endpoint mobile iOS re-enable screen.](media/ios-vpn-re-enable.png)](media/mde-ios-list-new.png#lightbox)

### TVM EUPI screen

We've enhanced the TVM EUPI screen as made it align with our current code flow.

#### Before

[![Screenshot that shows the Microsoft Defender for Endpoint mobile iOS TVM EUPI screen before the new update.](media/ios-tvm-before.png)](media/mde-ios-main-dash-new.png#lightbox)

#### Now

[![Screenshot that shows the Microsoft Defender for Endpoint mobile iOS TVM EUPI after the new update.](media/ios-tvm-after.png)](media/mde-ios-main-dash-new.png#lightbox)
