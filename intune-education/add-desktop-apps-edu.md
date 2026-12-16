---
source: https://learn.microsoft.com/intune-education/add-desktop-apps-edu
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/2PrCRYxsHaOzZWd4jH2d2K/T3w="
last_modified: Sat, 05 Dec 2026 20:44:56 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/add-desktop-apps-edu
sha256: 930e01536f8ce62d05c365e277957c793037d249a90088330977a6064c9bdf68
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add desktop apps to Intune for Education - Intune for Education

**Applies to**:

- Windows

Upload and add desktop apps to your Intune for Education inventory. After you add the apps, you can [assign them to groups](assign-apps) and install them on Windows devices.

To complete these steps, you need the installation file for the app that you want to add.

1. Sign in to the Intune for Education portal.
2. Go to **Apps**.
3. Select **New app** &gt; **New desktop app**.
4. Enter the following details:

    - **File**: Upload an MSI installer for the app.
    - **App name**: The name of the app to appear on devices.
    - **Description**: A description of the app to help you quickly identify it.
    - **Publisher**: The name of the app publisher, to help you quickly identify the app developer.
    - **Icon**: Upload a PNG or JPG file to use as the app's icon.
5. Select the folder icon, and then select the app installation file from your computer.
6. Enable **Don't check app version when installing** if the app already updates itself by way of developer updates. When you enable this setting, Intune doesn't try to install an old version of the app if another version is already found on your device. For example, apps like Google Chrome and Mozilla Firefox regularly update since their developers actively make updates available.
7. Select **Save**. The app uploads to Intune for Education. When the upload finishes, you can [assign the app to devices](assign-apps).

    ![The add new desktop app screen, with all fields filled out for sample app, evernote.](media/apps-004-filled-out-desktop-app.png)

Tip

If you receive a message that the app doesn't have an installation file or can't be found, the file didn't upload properly. To fix this problem, upload and save the file again.
