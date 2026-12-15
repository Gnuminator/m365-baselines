---
source: https://learn.microsoft.com/azure/sentinel/sentinel-solution-deprecation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uINRu5WUYY6hPp9/CUe4U6+pSxI="
last_modified: Sat, 05 Dec 2026 08:59:41 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solution-deprecation
sha256: aab3933a16861feeb3acba99c0b8dea85a9020e495af99161be6de11e5a2d7d3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Managing end-to-end lifecycle of deprecated solutions in Microsoft Sentinel

The document explains how to manage the lifecycle of out-of-the-box solutions in Microsoft Sentinel that the solution author no longer supports. This document explains how to identify the solutions that are marked for deprecation and what actions to take on those solutions.

## Reasons for solution deprecation

Here are some of the primary reasons why Solutions are sometimes deprecated in Microsoft Sentinel:

- The software service provider stopped supporting the product or service that sends data to Microsoft Sentinel.
- The author who originally published the solution is no longer actively supporting the solution or providing critical updates.
- The product or service is acquired by another company necessitating ownership transfer to a different entity.

In these cases, users have to uninstall the original solution and install alternate solutions where available. For more information on how to delete/uninstall solutions in Microsoft Sentinel, see [Delete installed Microsoft Sentinel out-of-the-box content and solutions](/en-us/azure/sentinel/sentinel-solutions-delete).

Warning

Microsoft Sentinel solutions that are deprecated are no longer supported by Microsoft. They aren't updated and bugs aren't fixed. As a result, functionality and reliability can degrade over time. Continued use should be carefully evaluated, and migration to a supported alternative is recommended.

## Identifying solutions that are marked as deprecated

Solutions that are marked as deprecated can be identified using the **DEPRECATED** tag against the solution name in Microsoft Sentinel content hub. Solutions that are marked as deprecated are shown first in the content hub, followed by other solutions in alphabetical order.

[![Screenshot of solutions marked as deprecated in Microsoft Sentinel content hub.](media/sentinel-solution-deprecation/solution-marked-deprecated.png)](media/sentinel-solution-deprecation/solution-marked-deprecated.png#lightbox)

## Actions to take on solutions that are marked as deprecated

1. Navigate to Microsoft Sentinel content hub and look for solutions that are flagged as **DEPRECATED** and the status shows **Installed**.
2. Select the solution matching this criterion. If an alternate solution is available, **Navigate to solution** button is visible at the bottom of the solutions details view. If the **Navigate to solution** button isn't available, this means that there are no alternate solutions available. In this case, proceed with uninstalling the deprecated solution.

    [![Screenshot showing navigate to solution option in content hub.](media/sentinel-solution-deprecation/navigate-to-solution.png)](media/sentinel-solution-deprecation/navigate-to-solution.png#lightbox)
3. Select on **Navigate to solution** button to go to the alternate solution and then select the **Install** button to install the new solution.
4. After you install the new solution, you can proceed to uninstall the deprecated solution. Disconnect the data connectors and remove the other content items that were part of the deprecated solution. For more information, see [Delete installed Microsoft Sentinel out-of-the-box content and solutions](/en-us/azure/sentinel/sentinel-solutions-delete).
5. Configure the new solution. For more information, see [Discover and manage Microsoft Sentinel out-of-the-box content](/en-us/azure/sentinel/sentinel-solutions-deploy?tabs=azure-portal#discover-content).

Note

Before configuring the alternate solution, make sure to fully remove all the content items in the deprecated solution to ensure that data isn't duplicated.
