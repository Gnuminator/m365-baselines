---
source: https://learn.microsoft.com/windows/client-management/mdm/windowsautopilot-ddf-file
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "soRHCXlMznCc7vCYWHuWrxj9bU8="
last_modified: Sat, 05 Dec 2026 08:59:07 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/windowsautopilot-ddf-file
sha256: 5883c5b6c626a90f03c6b817738894a7105a0532fc6c01cf65c95ca2eac92372
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# WindowsAutopilot DDF file

Warning

Some information relates to pre-released product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

This topic shows the device description framework (DDF) for the **WindowsAutopilot** configuration service provider.

Looking for the DDF XML files? See [CSP DDF files download](configuration-service-provider-ddf).

```xml
<NodeName>WindowsAutopilot</NodeName>
        <Path>./Vendor/MSFT</Path>
        <DFProperties>
          <AccessType>
            <Get />
          </AccessType>
          <Description>These settings enable configuration of Windows Autopilot.</Description>
          <DFFormat>
            <node />
          </DFFormat>
          <Occurrence>
            <One />
          </Occurrence>
          <Scope>
            <Permanent />
          </Scope>
          <DFType>
            <MIME>com.microsoft/1.0/MDM/WindowsAutopilot</MIME>
          </DFType>
          <Applicability>
            <OsBuildVersion>99.9.99999, 10.0.19041.1202, 10.0.19042.1202, 10.0.19043.1202</OsBuildVersion>
            <CspVersion>1.0</CspVersion>
          </Applicability>
          <ExposedTo>
            <Mdm />
          </ExposedTo>
        </DFProperties>
        <Node>
          <NodeName>HardwareMismatchRemediationData</NodeName>
          <DFProperties>
            <AccessType>
              <Get />
            </AccessType>
            <Description>This data is used to remediate Autopilot hardware mismatches.</Description>
            <DFFormat>
              <chr />
            </DFFormat>
            <Occurrence>
              <One />
            </Occurrence>
            <Scope>
              <Permanent />
            </Scope>
            <DFType>
              <MIME>text/plain</MIME>
            </DFType>
          </DFProperties>
        </Node>
      </Node>
    </MgmtTree>
  </cspDefinition>
</identity>
```
