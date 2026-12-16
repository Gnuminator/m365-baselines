---
source: https://learn.microsoft.com/defender-xdr/secure-score-data-storage-privacy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YfzRfA9hlmGhs9GasTRxIhVgpvQ="
last_modified: Sat, 05 Dec 2026 09:24:04 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/secure-score-data-storage-privacy
sha256: 7e57ec65ea0bdbc4f7b96f366f539c8facc7384a5b60c99eff188672fc42b72c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Secure score data storage and privacy - Microsoft Defender XDR

This section covers frequently asked questions regarding privacy and data handling for Secure Score.

## Data storage location

Secure score operates in the Microsoft Azure datacenters in the European Union, the United Kingdom, or in the United States. Customer data collected by the service may be stored in: (a) the geo-location of the tenant as identified during provisioning or, (b) if Secure Score uses another Microsoft online service to process such data, the geolocation as defined by the data storage rules of that other online service.

Customer data in pseudonymized form may also be stored in the central storage and processing systems in the United States.

Once configured, you can't change the location where your data is stored. This provides a convenient way to minimize compliance risk by actively selecting the geographic locations where your data resides.

## How long does Microsoft store my data? What is Microsoft's data retention policy?

### At service onboarding

By default, data is retained for 90 days based on your active licenses.

### At contract termination or expiration

Your data is kept and is available to you while the license is under grace period or suspended mode. At the end of this period, data that is associated to an expired or terminated license is erased from Microsoft's systems to make it unrecoverable, no later than 90 days from the associated contract termination or expiration.

Tip

Do you want to learn more? Engage with the Microsoft Security community in our Tech Community: [Microsoft Defender XDR Tech Community](https://techcommunity.microsoft.com/t5/microsoft-365-defender/bd-p/MicrosoftThreatProtection).
