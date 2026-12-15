---
source: https://learn.microsoft.com/windows/deployment/usmt/xml-file-requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ACiXNnhEdXsFNxWldBx9Bvxvdk4="
last_modified: Sat, 05 Dec 2026 09:00:27 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/xml-file-requirements
sha256: a2493c671e450812561b48db8cfe1e31df4ea0c3a96d8f6ad99b0b07f9604aa0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# XML File Requirements

When creating custom **.xml** files, note the following requirements:

- **The file must be in Unicode Transformation Format-8 (UTF-8).** Save the file in this format and the following syntax must be specified at the beginning of each **.xml** file:

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    ```
- **The file must have a unique migration URL ID**. The URL ID of each file that is specified on the command line must be different. If two migration **.xml** files have the same URL ID, the second **.xml** file that is specified on the command line isn't processed. The second file isn't processed because USMT uses the URL ID to define the components within the file. For example, the following syntax must be specified at the beginning of each file:

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <migration urlid="http://www.microsoft.com/migration/1.0/migxmlext/<CustomFileName>">
    ```
- **Each component in the file must have a display name in order for it to appear in the Config.xml file.** This condition is because the `Config.xml` file defines the components by the display name and the migration URL ID. For example, specify the following syntax:

    ```xml
    <displayName>My Application</displayName>
    ```

For examples of custom **.xml** files, see [Custom XML examples](usmt-custom-xml-examples).
