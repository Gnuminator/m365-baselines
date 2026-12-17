---
source: https://learn.microsoft.com/power-bi/explore-reports/end-user-reports
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "1gUABV5J05+701byVcn1FmpuAzI="
last_modified: Fri, 04 Dec 2026 19:57:58 GMT
learn_updated_at: 2026-11-23T22:08:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/power-bi/explore-reports/end-user-reports
sha256: eeb80dfed9bbd9a0c90aa89585704bd842928cc4139ff6d044b41e24b08e6e2f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reports in the Power BI Service - Power BI

**Applies to:** ✅ Power BI service

A Power BI report is a multiperspective view into a semantic model, with visuals that represent findings and insights from that semantic model. A report can have a single visual or many pages of visuals. Depending on your job role, you might be someone who designs reports, or a business user who consumes reports. This article is for business users.

## The parts of a report

[![Screenshot showing the Sales and Marketing Sample report page.](media/end-user-reports/power-bi-numbered-report.png)](media/end-user-reports/power-bi-numbered-report.png#lightbox#lightbox)

A. This report has six pages (or tabs). The example shows the **Sentiment** page. B. This page has five visuals and a page title. C. The **Filters** pane shows all applied filters. To collapse the **Filters** pane, select the arrow (**&gt;**). D. The Power BI banner shows the report's title and sensitivity label. Select the title to open a menu that shows the report location, date it was last updated, and contact information for the report creator. E. The action bar contains links to numerous actions you can take on this report. Some actions require extra permissions. For example, based on your permissions, you might be able to edit, subscribe, and share the report. All users can add a comment, view a bookmark, or generate automatic insights. Select **More options** (**...**) to see the full list of report actions.

If you're new to Power BI, read [Basics of the Power BI service](../fundamentals/service-basic-concepts) to get a good foundation. You can view, share, and annotate reports on mobile devices. For more information, see [Explore reports in the Power BI mobile apps](mobile/mobile-reports-in-the-mobile-apps).

## Advantages of reports

Power BI bases a report on a single semantic model. Report designers create the visuals in a report to represent pieces of information. Presenting data as visuals makes it easier to grasp the meaning of what you're seeing. Also, the visuals aren't static; they update as the underlying data changes. The designers do the prework, adding visuals that they believe are interesting, but you get to explore and dig deeper. You can interact with the visuals and filters as you dig into the data to discover insights and find answers. The extent of what you can do with a report depends on your role and the permissions the report designer assigns to you.

## Safely interact with content

As you explore and interact with your content by filtering, slicing, subscribing, and exporting, you can't corrupt the reports. Your work doesn't affect the underlying semantic model or the original shared dashboards, reports, and apps.

Note

You can't damage your data. The Power BI service is a great place for you to explore and experiment without worrying about breaking something.

## Save your changes or revert to the default settings

Your changes don't affect underlying data, but that doesn't mean you can't save your changes. You can, but those changes only affect your view of the content. To revert to the report's default view, select the **Reset** icon.

![Screenshot of the Reset to default icon.](media/end-user-reports/power-bi-reset.png)

## Dashboards versus reports

It's easy to confuse [dashboards](end-user-dashboards) with reports because they're both canvases filled with visualizations, but there are major differences. The following table shows an overview of the different capabilities of dashboards and reports:

| **Capability** | **Dashboards** | **Reports** |
| --- | --- | --- |
| **Pages** | One page | One or more pages |
| **Data sources** | One or more report or semantic model per dashboard | A single semantic model per report |
| **Filtering** | No, you can't filter or slice | Yes, there are many ways to filter, highlight, and slice |
| **Can see underlying semantic model tables and fields** | No; can export data, but can't see the semantic model tables and fields in the dashboard itself | Yes; can see semantic model tables and fields and values that you have permissions to see |
| **Customization** | No | Yes; depending on your permissions you can cross-filter, change visual type, apply design features, add bookmarks and comments, generate QR codes, analyze in Excel, and much more |
| **Pinning** | Can pin existing visuals (tiles) only from current dashboard to your other dashboards | Can pin visuals (as tiles) and entire report pages to any of your dashboards |
