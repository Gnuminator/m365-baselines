---
source: https://learn.microsoft.com/sharepoint/query-throttling
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mkPK8hFVD+gitcEMC5ouvlUXsWQ="
last_modified: Fri, 04 Dec 2026 19:27:51 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/query-throttling
sha256: 96b8b4bd470e2f2d26aee48cc08fc139c4743ac7d292894a0ed7901917f8896a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage query client types - SharePoint in Microsoft 365

**APPLIES TO:**![yes-img-13](sharepointserver/media/yes.png)2013 ![yes-img-16](sharepointserver/media/yes.png)2016 ![yes-img-19](sharepointserver/media/yes.png)2019 ![yes-img-se](sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](sharepointserver/media/no.png)SharePoint in Microsoft 365

Learn how query client types decide in which order queries are performed.

A query client type is how a client performing a query tells the system what type of client it is. For example, a client might tell us it is UI, or an automated query. Query throttling monitors the use of resources and protects the search system. Administrators can use client-type information for throttling, to make sure lower-priority clients like automated queries don't squeeze out higher-priority clients like UI. Query client types are also used for things like logging, reports, and determining relevance.

The client sets the client type as a label in the query. The administrator configures the valid client types (though some are default and mandatory), and the client chooses one for each query.

Note

You can't turn query throttling on or off.

## Add a query client type

Note

You can change the name of a client type that has been created for your tenant only.

1. Go to [**More features** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185077), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

Note

If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the More features page.

1. Under **Search**, select **Open**.
2. On the search administration page, select **Manage Query Client Types**.
3. To add a client type, select **New Client Type**.
4. On the **Edit a client type** page, in the **Query Client Type** field, for the client type, enter a name.
5. From the **Throttling Tier** list, select either **Top**, **Middle**, or **Bottom**.

    Note

    Lower priority queries are throttled first. The search system processes queries from top tier to bottom tier.
6. Select **OK**.

## Prioritize a client query type

You can use throttling tiers to prioritize query processing. When the resource limit is reached, query throttling kicks in, and the search system processes queries, starting from the top tier, right through to the bottom tier.

1. Go to [**More features** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185077), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

Note

If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the More features page.

1. Under **Search**, select **Open**.
2. On the search administration page, select **Manage Query Client Types**.
3. Go to the **Client Type** section, and select the **System Type** that you want to change.
4. From the **Throttling Tier** list, select either **Top**, **Middle**, or **Bottom**.

    Note

    Lower priority queries are throttled first. The search system processes queries from top tier to bottom tier.
5. Select **OK**.
