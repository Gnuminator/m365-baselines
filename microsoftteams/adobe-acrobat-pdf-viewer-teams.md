---
source: https://learn.microsoft.com/microsoftteams/adobe-acrobat-pdf-viewer-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GA7Q2vYX9GlGlIXIwLcYYxBAKiE="
last_modified: Fri, 04 Dec 2026 02:43:22 GMT
learn_updated_at: 2026-05-29T12:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/adobe-acrobat-pdf-viewer-teams
sha256: b6fba0bc686373a76eeaf6243c9afcb8021627b8fc306be6d02c5d828c545baa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Adobe Acrobat as a default PDF viewer in Teams - Microsoft Teams

Note

This feature is available only for the Commercial environments and not for GCC, GCC(H), and DoD environments.

As an admin, you can set Adobe Acrobat as the default app to view and edit PDF files in Microsoft Teams. Your users can view and search the PDF files. The users can also comment on and annotate the PDF files for free after they sign in.

To configure Adobe Acrobat app as the default handler for PDF files in your org, complete the following steps as prerequisites:

- Allow Adobe Acrobat app.
- Install Adobe Acrobat app.

## Allow Adobe Acrobat app in your tenant

To set up the app as a default PDF viewer, [allow third-party apps in your org](manage-apps#manage-org-wide-app-settings) and then follow these steps:

1. Sign in to Teams admin center and access **Teams app** &gt; **[Manage apps](https://admin.teams.microsoft.com/policies/manage-apps)**.
2. Search for the Adobe Acrobat app and select it. It opens the app details page.
3. Select the **Permissions** tab and then select **Review permission**.

    [![Screenshot of app permission in Teams admin center.](media/permission-policy-new.png)](media/permission-policy-lightbox-new.png#lightbox)
4. Select **Accept**.

## Install Adobe Acrobat app for all users

To assign and make the Adobe Acrobat app available for all users, follow these steps:

1. In Teams admin center, go to **Teams app** &gt; [**Setup policies**](https://admin.teams.microsoft.com/policies/app-setup).
2. Under **Manage policies** tab, select **Global (Org-wide default)**, and then select **Edit**.

    [![Screenshot of setup policies for Adobe Acrobat app in Teams admin center.](media/setup-policies-new.png)](media/setup-policies-new.png#lightbox)
3. Under Installed apps, select **Add apps**.
4. Search **Adobe Acrobat**, select **Select** next to the app name and then select **Add**.

    [![Screenshot that shows how to Add Acrobat app for all users.](media/add-adobe-acrobat-new.png)](media/add-adobe-acrobat-lightbox-new.png#lightbox)
5. Select **Save**.
6. Optionally, you can allow single sign-on (SSO) with Microsoft Entra identity if you own a license of Adobe Acrobat. We recommend configuring SSO using the instructions available at [Set up identity and single sign-on](https://helpx.adobe.com/enterprise/using/set-up-identity.html).

After you complete the configuration, Teams uses Adobe Acrobat app as the default file handler for PDF files.

To selectively allow the Adobe Acrobat app for a few individuals or for a group, use [app permission policies](teams-app-permission-policies).

## Considerations and limitations

Know the following information about this functionality:

- Typically, it [takes a few hours](teams-app-setup-policies#considerations-and-limitations) for the app to be available to users after you apply the app setup policy to users.
- Comment or annotate on the PDF without signing in. For a complete list of functionality and the prerequisites, see [Manage PDF files in Teams with Acrobat app](https://www.adobe.com/content/dam/dx-dc/pdf/ue/acrobat-msft-teams-feature-comp-ue.pdf).
- The PDF files that are pinned as tabs in channels and the PDF files available in the `Assignments` app continue to open in the native viewer of Teams and not in the Adobe Acrobat app.
- Adobe Acrobat as a default PDF viewer in Teams works only on desktop and web clients. It isn't supported on the mobile client.
- Users need an Adobe Acrobat plan to use the premium tools such as Export PDF, Organize Pages, Combine Files, Compress PDF, and Protect PDF.
- To uninstall the app, users can remove the app from their Teams client. Admin can remove the Adobe Acrobat app using setup policy.
- If you block Adobe Acrobat app, then remove the app from the setup policy. It ensures that the user experience reverts to using the native PDF file viewer.
- If you face any issues to sign in to the Adobe Acrobat app in the Teams desktop client, then use [Teams in browser](https://teams.microsoft.com/) to sign in.
- For details on how your documents are secured, see [security for Acrobat](https://aka.ms/Adobe_Acrobat_Security).
- Once Adobe Acrobat is made the default PDF file handler, then a PDF file clicked in Teams opens in Teams. Users can't open PDF files in their desktop app using any setting in Teams. Users can download PDF files locally and open those in other apps.
