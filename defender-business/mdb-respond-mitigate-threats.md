---
source: https://learn.microsoft.com/defender-business/mdb-respond-mitigate-threats
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OdHl0M/6MAYCUIJQcjOymkDvH6k="
last_modified: Sat, 05 Dec 2026 09:20:49 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-respond-mitigate-threats
sha256: 8e35121f38cb793b8e696c337320520d32b65b3374e75219ff496f56b0dd4603
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Respond to and Mitigate Threats in Microsoft Defender for Business - Microsoft Defender for Business

The Microsoft Defender portal enables your security team to respond to and mitigate detected threats. This article walks you through an example of how you can use Defender for Business to review threat indicators on the Home page, investigate at-risk devices in the device inventory, and take response actions such as running an antivirus scan or initiating an automated investigation.

## View detected threats

Use the following steps to view detected threats in the Defender portal and take response actions.

1. Go to the [Microsoft Defender portal](https://security.microsoft.com) and sign in.
2. Notice the cards on the Home page. These cards show how many threats were found, how many user accounts were affected, and which devices or other assets are at risk. The following image is an example:

    ![Screenshot of cards in the Microsoft Defender portal](media/mdb-examplecards.png)
3. Select a button or link on a card to view more details. For example, the **Devices at risk** card has a **View details** button. Select the **View details** button to open the **Devices** list, as shown in the following image:

    ![Screenshot of device inventory](media/mdb-device-inventory.png)

    The **Devices** page lists company devices with their risk level and exposure level.
4. Select an item, such as a device. A flyout pane opens with more details about alerts and incidents for the selected device, as shown in the following image:

    ![Screenshot of the flyout pane for a selected device](media/mdb-deviceinventory-selecteddeviceflyout.png)
5. On the flyout pane, review the details. Select the ellipsis (...) to open a menu of available actions, as shown in the following image:

    ![Screenshot of available actions for a selected device](media/mdb-deviceinventory-selecteddeviceflyout-menu.png)
6. Select an available action. For example, you might choose **Run antivirus scan**, which starts a quick scan with Microsoft Defender Antivirus on the device. Or, you could select **Initiate Automated Investigation** to trigger an automated investigation on the device.
