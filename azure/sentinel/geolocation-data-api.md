---
source: https://learn.microsoft.com/azure/sentinel/geolocation-data-api
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ACU8VR85PsiyOhRHqQIDkrGE5bI="
last_modified: Sat, 05 Dec 2026 09:20:11 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/geolocation-data-api
sha256: 6603b5203da8ed92650b80267143cf1c3721f82a15c3e23d9422906347ee2dcc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enrich entities with geolocation data in Microsoft Sentinel using REST API

This article shows you how to enrich entities in Microsoft Sentinel with geolocation data using the REST API.

Important

This feature is currently in PREVIEW. The [Azure Preview Supplemental Terms](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) include additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

## Common URI parameters

The following are the common URI parameters for the geolocation API:

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| **{subscriptionId}** | path | yes | GUID | The Azure subscription ID |
| **{resourceGroupName}** | path | yes | string | The name of the resource group within the subscription |
| **{api-version}** | query | yes | string | The version of the protocol used to make this request. As of April 30 2021, the geolocation API version is *2019-01-01-preview*. |
| **{ipAddress}** | query | yes | string | The IP Address for which geolocation information is needed, in an IPv4 or IPv6 format. |
|  |  |  |  |  |

## Enrich IP Address with geolocation information

This command retrieves geolocation data for a given IP Address.

### Request URI

| Method | Request URI |
| --- | --- |
| **GET** | `https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityInsights/enrichment/ip/geodata/?ipaddress={ipAddress}&api-version={api-version}` |
|  |  |

### Responses

| Status code | Description |
| --- | --- |
| **200** | Success |
| **400** | IP address not provided or is in invalid format |
| **404** | Geolocation data not found for this IP address |
| **429** | Too many requests, try again in the specified timeframe |

### Fields returned in the response

| Field name | Description |
| --- | --- |
| **ASN** | The autonomous system number associated with this IP address |
| **carrier** | The name of the carrier for this IP address |
| **city** | The city where this IP address is located |
| **cityCf** | A numeric rating of confidence that the value in the 'city' field is correct, on a scale of 0-100 |
| **continent** | The continent where this IP address is located |
| **country** | The country/region where this IP address is located |
| **countryCf** | A numeric rating of confidence that the value in the 'country' field is correct on a scale of 0-100 |
| **ipAddr** | The dotted-decimal or colon-separated string representation of the IP address |
| **ipRoutingType** | A description of the connection type for this IP address |
| **latitude** | The latitude of this IP address |
| **longitude** | The longitude of this IP address |
| **organization** | The name of the organization for this IP address |
| **organizationType** | The type of the organization for this IP address |
| **region** | The geographic region where this IP address is located |
| **state** | The state where this IP address is located |
| **stateCf** | A numeric rating of confidence that the value in the 'state' field is correct on a scale of 0-100 |
| **stateCode** | The abbreviated name for the state where this IP address is located |

## Throttling limits for the API

This API has a limit of 100 calls, per user, per hour.

### Sample response

```rest
"body":
{
    "asn": "12345",
    "carrier": "Microsoft",
    "city": "Redmond",
    "cityCf": 90,
    "continent": "north america",
    "country": "united states",
    "countryCf": 99
    "ipAddr": "1.2.3.4",
    "ipRoutingType": "fixed",
    "latitude": "40.2436",
    "longitude": "-100.8891",
    "organization": "Microsoft",
    "organizationType": "tech",
    "region": "western usa",
    "state": "washington",
    "stateCf": null
    "stateCode": "wa"
}
```
