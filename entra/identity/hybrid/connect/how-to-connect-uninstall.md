---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-uninstall
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ObfL4skAmkDbSs6SOr0KrbI1SOU="
last_modified: Tue, 08 Dec 2026 19:52:54 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-uninstall
sha256: 645bf1992c5dda8501f1df673062447deb42a78535921f8de02f4bc35bbd5360
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Uninstall Microsoft Entra Connect - Microsoft Entra ID

This document describes how to correctly uninstall Microsoft Entra Connect.

## Uninstall Microsoft Entra Connect from the server

The first thing you need to do is remove Microsoft Entra Connect from the server that it's running on. Use the following steps:

1. On the server running Microsoft Entra Connect, navigate to **Control Panel**.
2. Select **Uninstall a program**![Uninstall a program](media/how-to-connect-uninstall/uninstall-1.png)
3. Select **Microsoft Entra Connect**. ![Select Microsoft Entra Connect](media/how-to-connect-uninstall/uninstall-2.png)
4. When prompted, select **Yes** to confirm.
5. This confirmation brings up the Microsoft Entra Connect screen. Select **Remove**. ![Remove](media/how-to-connect-uninstall/uninstall-3.png)
6. Once this action completes, select **Exit**.
7. ![Exit](media/how-to-connect-uninstall/uninstall-4.png)
8. Back in **Control Panel** select **Refresh** and all of the components should be removed.
