---
source: https://learn.microsoft.com/entra/identity/app-provisioning/on-premises-custom-connector
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wEnSoY2iLuFgLgSEOFdGFIaHyII="
last_modified: Sat, 05 Dec 2026 09:52:35 GMT
learn_updated_at: 2026-02-05T23:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/on-premises-custom-connector
sha256: dd6a781da7567edb425d7b05b1f8d5f35f70ccf3a96ac8e165e5d7d60d4f004b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra provisioning to applications using custom connectors - Microsoft Entra ID

Microsoft Entra ID includes connectivity to provision into applications that support the following protocols and interfaces:

- [SCIM 2.0](on-premises-scim-provisioning)
- [SQL](tutorial-ecma-sql-connector)
- [LDAP](on-premises-ldap-connector-configure)
- [REST](on-premises-web-services-connector)
- [SOAP](on-premises-web-services-connector)
- [PowerShell](on-premises-powershell-connector)

For connectivity to applications that don't support one of the aforementioned protocols and interfaces, customers and [partners](/en-us/archive/technet-wiki/1589.fim-2010-mim-2016-management-agents-from-partners) have built custom [ECMA 2.0](/en-us/previous-versions/windows/desktop/forefront-2010/hh859557%28v=vs.100%29) connectors for use with Microsoft Identity Manager (MIM) 2016. ECMA2 connectors can be used to provision into apps with the Microsoft Entra provisioning agent and Extensible Connectivity(ECMA) Connector host, without needing MIM sync deployed.

## Exporting and importing a MIM connector

If you have a custom ECMA 2.0 connector in MIM, you can export its configuration by following the instructions [here](on-premises-migrate-microsoft-identity-manager#export-a-connector-configuration-from-mim-sync). You need to save the XML file, the DLL, and related software for your connector.

To import your connector, you can use the instructions [here](on-premises-migrate-microsoft-identity-manager#import-a-connector-configuration). You need to copy the DLL for your connector, and any of its prerequisite DLLs, to that same ECMA subdirectory of the Service directory. After the xml import, continue through the wizard and ensure that all the required fields are populated.

## Updating a custom connector DLL

When updating a connector with a newer build, ensure that the DLL is updated in all the required locations. Use these steps to properly update your custom connector DLL:

1. Close the Microsoft ECMA2Host Configuration Wizard.
2. Stop the Microsoft ECMA2Host service.
3. Manually update the custom connector DLL into each of the following folders.
    1. ECMA
    2. ECMA &gt; Cache &gt; {connector name}
    3. ECMA &gt; Cache &gt; {connector name} &gt; AutosyncService
4. Start the Microsoft ECMA2Host service.

Note

If multiple connectors are using the same custom DLL, complete step 3.ii and 3.iii for each connector.

## Troubleshooting

Custom connectors built for MIM rely on the [ECMA framework](/en-us/previous-versions/windows/desktop/forefront-2010/hh859557%28v=vs.100%29). If you're having difficulties importing and using a connector, please ensure that you're following best practices:

- Ensuring that methods in your connector are declared as public
- Excluding prefixes from method names. For example:
    - **Correct:** public Schema GetSchema (KeyedCollection&lt;string, ConfigParameter&gt; configParameters)
    - **Incorrect:** Schema PrefixGetSchema.GetSchema (KeyedCollection&lt;string, ConfigParameter&gt; configParameters)

The following table includes capabilities of the ECMA framework that differ between MIM and the Microsoft Entra provisioning agent. For a list of known limitations for the Microsoft Entra provisioning service and on-premises application provisioning, see [here](known-issues#on-premises-application-provisioning).

| **Capability** | **Comments** |
| --- | --- |
| Object type | Provisioning agent permits one object type |
| Partitions | Provisioning agent permits one partition |
| Hierarchies | Not used by provisioning agent |
| Full export | Not used by provisioning agent |
| ExportPasswordInFirstPass | Not supported |
| Normalizations | Not used by provisioning agent |
| Concurrent operations | Not used by provisioning agent |
| DeleteAddAsReplace | Not used by provisioning agent |
