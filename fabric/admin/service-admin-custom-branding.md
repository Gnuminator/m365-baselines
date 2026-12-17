---
source: https://learn.microsoft.com/fabric/admin/service-admin-custom-branding
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "MsICk5DqlGOzmk9MKalO2HPr9oc="
last_modified: Sat, 05 Dec 2026 05:31:30 GMT
learn_updated_at: 2026-11-30T23:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/admin/service-admin-custom-branding
sha256: ae9bfbdafd69ab45ded8b0dbdf7670da55628bf05cc6d38f59edcc04f1febee3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add custom branding to the Power BI service - Microsoft Fabric

As a Fabric admin, you can change the look and feel of the Power BI service to match your organization's own branding. With custom branding, you can change the theme color that appears in the top navigation bar, add your company logo, and bring your default landing page to life by adding a cover image.

Custom branding changes the look of Power BI for your whole organization. Users can't override your custom branding with their own theme. Custom branding also appears to any external users who have access to your reports in B2B scenarios, helping to easily distinguish your organization.

## Before you begin

- Make sure you're a Fabric administrator.
- Prepare your images for upload. You need these files:
    - A logo file that's saved in *.png* format, is 10 KB or smaller, and is at least 200 x 30 pixels. Choosing a PNG file makes sure your logo has a high-resolution appearance on all screens and at all zoom levels. The logo appears on every page.
    - A cover image that's saved in *.jpg* or *.png* format, is 1 MB or smaller, and is at least 1920 x 160 pixels. Get creative with your choice with an image that complements your theme color and feels welcoming. The cover image appears only at the top of Home.
- Identify the hex or decimal code for your theme color. Your theme color appears on every page and provides the background for your logo. Choose a color that complements your logo and cover image or that matches other custom branding in your organization.

The following image indicates where each of these elements appears in the Power BI service:

1. Logo
2. Cover image
3. Theme color

[![Screenshot showing where custom brand appears.](media/service-admin-custom-branding/custom-brand-elements.png)](media/service-admin-custom-branding/custom-brand-elements.png#lightbox)

## Add custom branding

Follow these steps to customize the look of Power BI for your whole organization:

1. Sign in to the [Power BI service](https://app.powerbi.com) as a Fabric admin.
2. Select **OneLake catalog** &gt; **Govern** &gt; **Configurations** &gt; **Custom branding**.

    [![Screenshot showing how to get to custom branding settings.](media/service-admin-custom-branding/custom-brand-navigate.png)](media/service-admin-custom-branding/custom-brand-navigate.png#lightbox)
3. Upload a logo file.
4. Upload a cover image file, then crop as needed to adjust how the image appears on the page.
5. Select your theme color by using the color picker or by typing the hex or decimal code. ![Screenshot showing theme color picker.](media/service-admin-custom-branding/custom-brand-color-picker.png)
6. Select **Preview** to see how your custom branding looks before you publish.
7. When you're happy with your settings, select **Publish** to make the custom branding the default appearance for all users in your organization. The custom branding appears when you refresh your browser window. ![Screenshot showing all custom brand elements ready to publish.](media/service-admin-custom-branding/custom-brand-publish.png)

## Remove custom branding

Follow these steps to return the look of Power BI to the default settings:

1. Sign in to the Power BI service as a Fabric administrator.
2. Select **OneLake catalog** &gt; **Govern** &gt; **Branding settings**.
3. Select **Remove custom branding**, then select **Publish** to go back to the Power BI default look.
