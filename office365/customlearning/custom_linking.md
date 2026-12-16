---
source: https://learn.microsoft.com/office365/customlearning/custom_linking
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "miYG1hfodZ0x74Zgk270H9P5KvM="
last_modified: Sat, 05 Dec 2026 08:33:58 GMT
learn_updated_at: 2025-06-26T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/customlearning/custom_linking
sha256: 1f88b1211c588387dd9bf9bc079ade05058026003f73013c9da4e341ed8f8a4a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Linking to Microsoft 365 learning pathways assets

With learning pathways, there are two ways to link to content:

- Link to the page that host the Web part filtered for the content you want to display
- Link directly to an instance of the Web part

## Link to a page

If you've created new pages and learning experiences with the Microsoft 365 learning pathways web part, you can link to the page with the Web part configured to show the content you want to display. In the previous section, we covered how to display Excel playlists on a page. You could now edit the Home page to link to the page.

1. From the Home page, click **Edit**.
2. Click **Edit details** in one of the Home page tiles. In this example, we edit the **Recommended playlists** tiles.
3. Under **Link**, click **Change**.

![Link to page](media/cg-linktopage.png)

1. Click **Site**, then **Site Pages**, click the page you want to link to, and then click **Open**. In this example, we link to the **Create-your-own-experience.aspx** page covered in the previous section.
2. Close the Hero properties pane, click **Publish**, and then test the link.

## Link to the Microsoft 365 learning pathways web part

Learning pathways gives you, the administrator, or an end-user, the ability to link to an instance of the Web part independent of the page that contains the Web part. You can share the copied link or link to it from other pages. The copied link, when clicked, shows the Microsoft 365 learning pathways web part instance in the CustomLLearningViewer.aspx page. Let's look at an example.

1. From the Home page, click **Microsoft365 training**.
2. Click **Microsoft Teams**, and then click **Intro to Microsoft Teams**.
3. Click the **Copy** icon.

![Link to web part](media/cg-linktowebpart.png)

1. Click Home from the Microsoft 365 learning pathways site menu.
2. Paste the copied URL in the address bar of the browser and press ENTER.

As shown in the following illustration, the link goes to the CustomLearningViewer.aspx page and displays the content based on the parameters in the copied link.

![Link to web part viewer](media/cg-linktowebpartviewer.png)
