---
source: https://learn.microsoft.com/intune-education/add-web-apps-edu
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GFLdyFIDCvI0auLftfQH92ed7Xc="
last_modified: Sat, 05 Dec 2026 20:45:00 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/add-web-apps-edu
sha256: 946343b77041907948a6d1e0f1f0a9faa58f0297d240e625b1c3d54ff3912a8e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add web apps to Intune for Education - Intune for Education

**Applies to**:

- iOS
- Windows

Add and deploy web apps throughout your school in Intune for Education. Students access web apps in a browser, such as Microsoft Edge or Safari. They gain access through a link that you send to their devices. On a Windows device, links appear in the **Start** menu. On an iOS device, links appear as web clips on the main app screen.

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

## Add a web app

1. Sign in to [Intune for Education](https://intuneeducation.portal.azure.com) and go to **Apps**.
2. Select **New app** &gt; **New web app**.

![Screenshot of the Apps page, highlighting the create new app option and the web app option.](media/add-web-app/new-web-app.png)
3. Enter the following details:

    - **URL**: The URL of the app that you want to assign.
    - **App name**: The display name for the app. On Windows devices, the name appears in the **Start** menu. On iOS devices, it appears as the web clip label on the home screen.
4. Under **Icon**, upload a PNG or JPG file to use as the app's icon.

![Screenshot of add a web app workflow highlighting the icon and file upload fields.](media/add-web-app/add-icon.png)
5. For **Description**, describe the purpose of the app. The description appears in Company Portal for apps marked as *available*. For all other apps, the description is only visible to admins in Intune for Education.
6. Select **Save**. After you save the app, you can view it in your inventory, under the *web app* type.

![Screenshot highlighting the new web app in the Apps inventory list.](media/add-web-app/web-app-inventory.png)

    Select the app to open its details and assignments. From here, you can also edit the app.

![Screenshot highlighting the Edit button and editing pane for the selected web app.](media/add-web-app/edit-web-app.png)
