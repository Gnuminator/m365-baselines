---
source: https://learn.microsoft.com/microsoftteams/create-a-team-template
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3vRGP865LqxjqUK40modt5zdD9w="
last_modified: Wed, 09 Dec 2026 13:19:28 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/create-a-team-template
sha256: 171a30f58cac7e9ed51b0d7d3345e5881d9f6ef3e20a7955d5fcbc566a4ed738
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a custom team template in Microsoft Teams - Microsoft Teams

A custom team template is a predefined team structure with a set of channels, tabs, and apps. You can develop a template that helps you create the right collaboration space quickly. Your custom team template uses your preferred settings.

To get started:

1. Sign in to the Teams admin center.
2. In the left navigation, expand **Teams** &gt; **Team templates**.
3. Select **Add**.

    ![An image of the Team templates dialog with Add highlighted.](media/team-templates-new.png)
4. In the **Team templates** section, select **Create a brand new template**.
5. In the **Template settings** section, complete the following fields and then select **Next**:

    - Template name
    - Template short and long descriptions
    - Locale visibility

    ![Screenshot of the Team templates settings naming dialog.](media/template-add-a-name.png)
6. In the **channels, tabs, and apps** section, add any channels and apps that your team needs.

    1. In the **Channels** section, select **Add**.
    2. In the **Add** dialog, name the channel.
    3. Add a description.
    4. Decide if the channel should be shown by default.
    5. Search for an app name that you want to add to the channel.
    6. Select **Apply** when finished.

    ![Screenshot of the Team templates channels, tabs, and apps screen.](media/template-channels-tabs-apps.png)
7. Select **Submit** when completed.

Your new template is displayed in the **Team templates** list. The template can be used to create a team in Teams.

Note

It can take up to 24 hours for teams users to see a custom template change in the gallery.

## Customizing Website Tab apps

Note

This feature is in early preview

You might want to specify URLs for website tabs for channels in custom team templates. End users who create teams with templates will have website tabs that are preset to the specified site URL.

To get started:

1. Create a new team template or edit an existing team template.
2. In the Channels section, add a new channel or select an existing channel and select **Edit**.
3. In the **Add an app for this template** section, add a Website app.

    ![Screenshot that shows how to add a app.](media/add-an-app-template.png)
4. Select the edit icon and input the URL of your choice.

    ![Screenshot that shows how to add an app url.](media/add-url-app-template.png)
5. Select **Save** for your tab app edits, and then select **Apply** to save your changes.

## Known issues

**Problem**: If you created a team from a custom template that contained additional custom tabs, you might see blank tabs in place of your custom tab apps. Your default tabs (such as **Posts**, **Files**, and **Wiki**) will appear as expected.

**Solution**: To fix this issue, remove the custom tab and add a new tab with the same app. If you don't have permissions to remove the custom tab and add a new tab, contact the team owner for assistance.

We're currently working on a fix for future teams created from custom templates.

**Problem**: When you use Teams in the browser, some websites don't support being rendered within a Teams tab.

![Screenshot that shows a browser error message.](media/browser-error-message.png)

**Solution**: If you have trouble viewing the contents of the website tab, you'll be redirected to either open the tab in a separate webpage, or open Teams in the desktop app instead to view your website tab app.
