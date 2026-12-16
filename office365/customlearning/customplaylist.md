---
source: https://learn.microsoft.com/office365/customlearning/customplaylist
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wiJ0X6HXTbm1XIUO8Kh5vUGEANM="
last_modified: Sat, 05 Dec 2026 08:34:02 GMT
learn_updated_at: 2025-06-26T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/customlearning/customplaylist
sha256: 419dd6a49cac9256dc71b5ca07b38966b63189bd9beeca12550603944facd02f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customize and share playlists

## Create a Playlist

A playlist is a compilation of "assets". An "asset" is a SharePoint page or existing item of Microsoft training content. When you create a playlist, you select assets that go together to create a learning path for your user.

The benefit of adding SharePoint pages is that you can create SharePoint pages with a YouTube video or videos hosted in your organization. You can also create pages with Forms or other Office 365 content.

#### Step 1: Create a SharePoint page for your playlist

In this example, we would create a SharePoint page to add to the playlist. Then, we would create a page with a YouTube video web part and Text web part. These instructions assume you're using the SharePoint Online service.

#### Create a new page

1. Select the Settings menu &gt; Site Contents &gt; Site Pages &gt; New &gt; Site Page.
2. In the title area, type Use the Teams command box
3. Select the Add a new section, and then select Two Columns.

    ![two column add](media/clo365addtwocolumn.png)
4. In the left-hand box, select Add a new web part, and then select Embed.
5. In a Web browser, go to this URL https://youtu.be/wYrRCRphrp0 and get the embedded code for the video.
6. In the SharePoint Web part, select Add Embed code and then paste it into the Embed box.
7. In the right-hand box, select Add a new web part, and then select Text.
8. In a Web browser, go to this URL: `https://support.office.com/article/13c4e429-7324-4886-b377-5dbed539193b`. Copy the Try it! Instructions from the page and paste them into the Text Web part. Your page should look like the following.

![Embed page](media/clo365teamscommandbox.png)

1. Select **Publish**, and then copy the URL of the page and paste it in Notepad

#### Step 2: Create the Playlist

1. Navigate to the **Custom Learning Administration** page in your site experience.

    ![Custom admin](media/custom_admin.png)
2. Make sure **Category** is selected
3. Select on the category where you'd like your new playlist to appear
4. Next to the category name, select on the plus symbol

    ![Custom add playlist](media/custom_addplay.png)
5. Fill in the values as shown in the example below and select **Create**.

    ![Page where you enter playlist details.](media/custom_details.png)

    - **Title** - Display name of the playlist
    - **Description** - Information about what will be learned
    - **Category** - Preselected based on your initial selection
    - **Sub Category** - Preselected based on your initial selection
    - **Technology** - Select as applicable
    - **Level** - Beginner, Intermediate, or Advanced
    - **Audience** - This allows you to target content based on a predefined list of roles provided by Microsoft.
6. Select **Save Detail**

Tip

You can customize the icon image for your playlist. Click the image icon and insert a URL of a previously uploaded image. Make sure the image is located within the Custom Learning site collection or in another location that all users will have access to the file.

![Custom image](media/custom_image.png)

#### Step 3: Add assets to the playlist

In this step, you can add existing assets from Microsoft and the SharePoint page you created to the playlist.

1. Once you have saved the details for your Playlist, you can use the Search for Existing Assets.
2. **Enter in any search term** to see a list of predefined assets that are available from other playlists. **Click on the name** of an asset to include it in your new playlist.

    ![Custom search playlist](media/custom_slist.png)

    You can also add the SharePoint page you created earlier or create one from scratch in the experience.
3. Select on the **New Asset** option in the Playlist Assets dialog
4. Give your asset a **Title**. Once entered, more options display

    ![Custom new page](media/custom_newpage.png)
5. You can now create a new asset page in SharePoint Online or enter in the URL of an existing page to add it to your custom playlist.
6. **Category**, **Sub Category**, and **Technology** fields are prepopulated based on your previous selections for this playlist.
7. Make the appropriate selections for Level and Audience for this individual asset.
8. Select **Save Asset** to add it to the custom playlist
9. Repeat these steps, either searching or adding individual pages, until your playlist is complete.
10. Select **Close Playlist** to save

Your playlist with this content would now be available anywhere you have installed / embedded the Custom Learning web part.

Note

If you made a mistake once you have closed the playlist, you can delete it from the category by clicking the X next to the playlist name.

#### Things to Think About

Custom playlists can be used to assist your end users in various tasks. Do you have a time off request form? A form to request hardware equipment? Any existing training assets can be programmed into the experience.

## Share Playlists

1. Navigate to any playlist within the web part or site experience
2. In the upper left hand corner, you can see three icons
3. Select on the icon representing a link
4. Copy the URL to the playlist

    ![Share playlist](media/share.png)

This URL can now be inserted in your site navigation or utilized in other communications to take your employees directly to that playlist.

### Next Steps - [Drive Adoption](driveadoption)
