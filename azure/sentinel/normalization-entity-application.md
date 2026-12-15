---
source: https://learn.microsoft.com/azure/sentinel/normalization-entity-application
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Y8bJFUTbgmPDuu0erdQDpOS9g5A="
last_modified: Sat, 05 Dec 2026 09:20:25 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/normalization-entity-application
sha256: 8a2ade890e7e4678c20d67aa4bafc0906bdb1d588a4002ec7832a6f18c4ef59d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# The Advanced Security Information Model (ASIM) Application Entity reference - Microsoft Sentinel

## Prefixes

Different ASIM schemas prefix the entity fields by the following prefixes:

- `Src` is typically used to designate a client application.
- `Dst` or `Target` is commonly used to designate a remote application, typically on a server.

## Fields

| Field | Class | Type | Description |
| --- | --- | --- | --- |
| **AppName** | Optional | String | The name of the application. Example: `Facebook` |
| **AppId** | Optional | String | The ID of the application, as reported by the reporting device. If AppType is `Process`, `DstAppId` and `DstProcessId` should have the same value. Example: `124` |
| **AppType** | Optional | AppType | The type of the application. Supported values include: `Process`, `Service`, `Resource`, `URL`, `SaaS application`, `CSP`, and `Other`.This field is mandatory if DstAppName or DstAppId are used. |
| **ProcessName** | Optional | String | The file name of the process used by the application. Example: `C:\Windows\explorer.exe` |
| **Process** | Alias |  | Alias to the ProcessName Example: `C:\Windows\System32\rundll32.exe` |
| **ProcessId** | Optional | String | The process ID (PID) of the process the application is using. Example: `48610176` **Note**: The type is defined as *string* to support varying systems, but on Windows and Linux this value must be numeric. If you are using a Windows or Linux machine and used a different type, make sure to convert the values. For example, if you used a hexadecimal value, convert it to a decimal value. |
| **ProcessGuid** | Optional | String | A generated unique identifier (GUID) of the process used by the application.  Example: `01234567-89AB-CDEF-0123-456789ABCDEF` |
