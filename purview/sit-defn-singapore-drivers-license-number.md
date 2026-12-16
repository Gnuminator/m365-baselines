---
source: https://learn.microsoft.com/purview/sit-defn-singapore-drivers-license-number
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Yi4jPGDne5uuQSPiqDpTGmMKnKg="
last_modified: Wed, 09 Dec 2026 12:15:47 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-defn-singapore-drivers-license-number
sha256: a257e73916fd2d1084a7a2b94ab44e920acf4ec211919fb7bb353f41a4034fbd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Singapore driver's license number entity definition

## Format

Nine alphanumeric characters.

## Pattern

- One letter followed by
- seven digits followed by
- One letter

## Keyword Highlighting

Supported

When keyword highlighting is supported in the contextual summary for a sensitive information type or a trainable classifier, in the **Contextual Summary** view of activity explorer, the keywords in a document that were matched to a policy are highlighted.

## Checksum

NA

## Definition

A DLP policy has high confidence of detection for this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_singapore\_driving\_license finds content that matches the pattern.
- A keyword from Keyword\_singapore\_driving\_license or Keywords\_eu\_driver's\_license\_number\_common is found.

A DLP policy has low confidence of detection for this type of sensitive information if, within a proximity of 300 characters:

- The regular expression Regex\_singapore\_driving\_license finds content that matches the pattern.

```xml
      <!-- Singapore Driving License Number -->
      <Entity id="beaa54d7-ec6a-4160-a37b-f3916b68934b" patternsProximity="300" recommendedConfidence="85" relaxProximity="true">
        <Pattern confidenceLevel="85">
          <IdMatch idRef="Regex_singapore_driving_license" />
          <Any minMatches="1">
            <Match idRef="Keywords_eu_driver's_license_number_common" />
            <Match idRef="Keyword_singapore_driving_license" />
          </Any>
        </Pattern>
        <Pattern confidenceLevel="65">
          <IdMatch idRef="Regex_singapore_driving_license" />
        </Pattern>
      </Entity>
```

## Keywords

**Keyword\_singapore\_driving-license**

- Licence number
- licence no
- licence#
- lesen memandu
- lesen pemandu
- nombor lesen
- 驾驶执照
- 驾驶 执照
- 驾驶执照号码
- 驾驶 执照 号码

**Keywords\_eu\_driver's\_license\_number\_common**

- driverlic
- driverlics
- driverlicense
- driverlicenses
- driverlicence
- driverlicences
- driver lic
- driver lics
- driver license
- driver licenses
- driver licence
- driver licences
- driverslic
- driverslics
- driverslicence
- driverslicences
- driverslicense
- driverslicenses
- drivers lic
- drivers lics
- drivers license
- drivers licenses
- drivers licence
- drivers licences
- driver'lic
- driver'lics
- driver'license
- driver'licenses
- driver'licence
- driver'licences
- driver' lic
- driver' lics
- driver' license
- driver' licenses
- driver' licence
- driver' licences
- driver'slic
- driver'slics
- driver'slicense
- driver'slicenses
- driver'slicence
- driver'slicences
- driver's lic
- driver's lics
- driver's license
- driver's licenses
- driver's licence
- driver's licences
- dl#
- dls#
- driverlic#
- driverlics#
- driverlicense#
- driverlicenses#
- driverlicence#
- driverlicences#
- driver lic#
- driver lics#
- driver license#
- driver licenses#
- driver licences#
- driverslic#
- driverslics#
- driverslicense#
- driverslicenses#
- driverslicence#
- driverslicences#
- drivers lic#
- drivers lics#
- drivers license#
- drivers licenses#
- drivers licence#
- drivers licences#
- driver'lic#
- driver'lics#
- driver'license#
- driver'licenses#
- driver'licence#
- driver'licences#
- driver' lic#
- driver' lics#
- driver' license#
- driver' licenses#
- driver' licence#
- driver' licences#
- driver'slic#
- driver'slics#
- driver'slicense#
- driver'slicenses#
- driver'slicence#
- driver'slicences#
- driver's lic#
- driver's lics#
- driver's license#
- driver's licenses#
- driver's licence#
- driver's licences#
- driving licence
- driving license
- dlno#
- driv lic
- driv licen
- driv license
- driv licenses
- driv licence
- driv licences
- driver licen
- drivers licen
- driver's licen
- driving lic
- driving licen
- driving licenses
- driving licence
- driving licences
- driving permit
- dl no
- dlno
- dl number
