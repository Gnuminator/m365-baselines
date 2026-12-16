---
source: https://learn.microsoft.com/purview/sit-defn-australia-drivers-license-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "gwRkoBDeaDQn7H2gQVlJ6f2hvyU="
last_modified: Wed, 09 Dec 2026 01:22:58 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-australia-drivers-license-number
sha256: 86235535e9141da3219d235b9e984b6d4cdcd411ad9f8aab0f1096574a4d217f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Australia Driver's License Number entity definition

## Format

Supports format of all states and territories with either six to 10 digits or six alphanumeric characters

## Pattern

six to 10 digits and six alphanumeric characters

- two digits
- optional space or hyphen
- two digits
- optional space or hyphen
- four digits

OR

- three digits
- optional space or hyphen
- three digits
- optional space or hyphen
- three or four digits

OR

- one digit
- optional space or hyphen
- three digits
- optional space or hyphen
- three digits
- optional space or hyphen
- three digits

OR

- seven digits

OR

- one letter
- five digits

OR

- two letters
- four digits

OR

- four digits
- two letters

## Checksum

No

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Definition

A Data Loss Prevention policy has medium confidence that detects this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_australia\_drivers\_license\_number finds content that matches the pattern.
- A keyword from Keyword\_australia\_drivers\_license\_number is found.

```xml
<!-- Australia Drivers License Number -->
<Entity id="1cbbc8f5-9216-4392-9eb5-5ac2298d1356" patternsProximity="300" recommendedConfidence="75">
   <Pattern confidenceLevel="75">
        <IdMatch idRef="Regex_australia_drivers_license_number" />
        <Match idRef="Keyword_australia_drivers_license_number" />
    </Pattern>
 </Entity>
```

## Keywords

### Keyword\_australia\_drivers\_license\_number

- international driving permits
- australian automobile association
- international driving permit
- DriverLicence
- DriverLicences
- Driver Lic
- Driver Licence
- Driver Licences
- DriversLic
- DriversLicence
- DriversLicences
- Drivers Lic
- Drivers Lics
- Drivers Licence
- Drivers Licences
- Driver'Lic
- Driver'Lics
- Driver'Licence
- Driver'Licences
- Driver' Lic
- Driver' Lics
- Driver' Licence
- Driver' Licences
- Driver'sLic
- Driver'sLics
- Driver'sLicence
- Driver'sLicences
- Driver's Lic
- Driver's Lics
- Driver's Licence
- Driver's Licences
- DriverLic#
- DriverLics#
- DriverLicence#
- DriverLicences#
- Driver Lic#
- Driver Lics#
- Driver Licence#
- Driver Licences#
- DriversLic#
- DriversLics#
- DriversLicence#
- DriversLicences#
- Drivers Lic#
- Drivers Lics#
- Drivers Licence#
- Drivers Licences#
- Driver'Lic#
- Driver'Lics#
- Driver'Licence#
- Driver'Licences#
- Driver' Lic#
- Driver' Lics#
- Driver' Licence#
- Driver' Licences#
- Driver'sLic#
- Driver'sLics#
- Driver'sLicence#
- Driver'sLicences#
- Driver's Lic#
- Driver's Lics#
- Driver's Licence#
- Driver's Licences#
