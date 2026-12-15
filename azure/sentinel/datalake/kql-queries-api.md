---
source: https://learn.microsoft.com/azure/sentinel/datalake/kql-queries-api
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "QCcjSkPumL+KqTZyWllGRS/X9b0="
last_modified: Sat, 05 Dec 2026 09:20:02 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/kql-queries-api
sha256: 0358d90bb8f124b20a139408e71462aa6419528d4f8a01afb8fd4ac5fd0e4023
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run KQL queries on Microsoft Sentinel data lake using APIs - Microsoft Security

Microsoft Sentinel data lake supports running Kusto Query Language (KQL) queries programmatically by using REST APIs. Using the REST APIs enables security teams and automation systems to retrieve analytical results without using the Azure portal or interactive query editors. This article explains when to use the API, required permissions, and how to submit a basic query request.

## When to use the KQL query API

The KQL query API is designed for system-to-system access scenarios, including:

- Automation and orchestration workflows
- Background services and scheduled jobs
- Agent and security tools that require query results as input
- Integration with external systems or agents

For interactive investigation and ad-hoc analysis, run KQL queries from the Defender portal instead.

## Authentication and permissions

You can authenticate to the Sentinel data lake API by using either:

- A service principal
- A user access token

Note

Using a service principal currently Entra ID roles and Microsoft Defender XDR unified RBAC roles aren't supported for querying the Sentinel data lake through the Sentinel data lake KQL query API.

## Calling the API

**API endpoint**

All KQL queries are submitted by using the following REST endpoint:

`POST https://api.securityplatform.microsoft.com/lake/kql/v2/rest/query`

**Request body format**

A query request consists of:

- The KQL query
- The target workspace, specified as workspaceName-workspaceId

**Payload parameters**

| Field | Description |
| --- | --- |
| csl | The KQL query to execute |
| db | The Sentinel workspace name and workspace ID |

Sample payload:

```json
{
"csl": "SigninLogs | take 10",
"db": "workspace1-12345678-abcd-abcd-1234-1234567890ab"
}
```

**Submitting the request**

The request must include an OAuth 2.0 bearer token in the Authorization header.

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

The API returns query results in a structured JSON format that can be processed by automation workflows or applications.

### Optional query settings

You can include additional execution options in the request payload, such as:

- Server timeout
- Query consistency
- Read-only enforcement

Server timeout, query consistency, and read-only enforcement options are useful when running queries in automated or high-scale environments.

sample payload:

```json
{
    "csl": "SigninLogs | take 10",
    "db": "workspace1-12345678-abcd-abcd-1234-1234567890ab",
    "properties": {
        "Options": {
            "servertimeout": "00:04:00",
            "queryconsistency": "strongconsistency",
            "query_language": "kql",
            "request_readonly": false,
            "request_readonly_hardline": false
        }
    }
}
```

## Service limits and considerations

Query execution is subject to time and result size limits. For current limits, see: [Microsoft Sentinel data lake service limits](sentinel-lake-service-limits)
