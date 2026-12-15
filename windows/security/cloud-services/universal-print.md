---
source: https://learn.microsoft.com/windows/security/cloud-services/universal-print
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Uf5hsyBCB5ip5r1CVojLYI+hkzs="
last_modified: Fri, 04 Dec 2026 18:38:10 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/cloud-services/universal-print
sha256: 649cc91bc4292cd40dc76b86e94f1a9c9f9157e4ddd7bcddf5971c2b9261fd67
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Universal Print

## Universal Print at a glance

Universal Print eliminates the need for on-premises print servers. It also eliminates the need for print drivers from the users' Windows devices and makes the devices secure, reducing the malware attacks that typically exploit vulnerabilities in driver model. It enables Universal Print-ready printers (with native support) to connect directly to the Microsoft Cloud. All major printer OEMs have these [models](/en-us/universal-print/fundamentals/universal-print-partner-integrations). It also supports existing printers by using the connector software that comes with Universal Print.

Unlike traditional print solutions that rely on Windows print servers, Universal Print is a Microsoft-hosted cloud subscription service that supports a Zero Trust security model when using the Universal Print-ready printers. Customers can enable network isolation of printers, including the Universal Print connector software, from the rest of the organization's resources. Users and their devices don't need to be on the same local network as the printers or the Universal Print connector.

Universal Print aligns with Microsoft’s Zero Trust principles by enforcing strong identity verification and secure communication across all components of the print workflow. In practice, this means:

- All connections and API calls to Universal Print require authentication through Microsoft Entra ID, ensuring explicit identity verification for every request
- Every device‑to‑cloud connection uses TLS 1.2 or higher, protecting data in transit even under assume‑breach conditions
- Each registered printer is issued a unique device identity in the customer’s Microsoft Entra ID tenant. The printer is authenticated with its own certificate, ensuring it can access only its own resources
- Each acting application must register with Microsoft Entra ID and request only the specific Universal Print permission scopes it need, for example, scopes that allow the app to read printers, update printer attributes, or handle print‑job metadata. These scopes require explicit administrator consent and enforce least‑privilege access
- Each authentication flow is restricted to the exact permission scopes defined for that application, preventing over‑permissioning and limiting blast radius if an app is compromised

Additionally, Windows 11 includes device management support to simplify printer setup for users. With support from Microsoft Intune^[\[3\]](../overview#references)^, admins can now configure policy settings to provision specific printers onto the user's Windows devices.

Universal Print stores the print data in cloud securely in Office Storage, the same storage used by other Microsoft 365 products.

More information about handling of Microsoft 365 data (this includes Universal Print data) can be found [here](/en-us/microsoft-365/enterprise/m365-dr-overview).

The Universal Print secure release platform ensures user privacy, secures organizational data, and reduces print wastage. It eliminates the need for people to rush to a shared printer as soon as they send a print job to ensure that no one sees the private or confidential content. Sometimes, printed documents are picked up by another person or not picked up at all and discarded. Detailed support and configuration information can be found [here](/en-us/universal-print/fundamentals/universal-print-qrcode).

Universal Print supports Administrative Units in Microsoft Entra ID to enable the assignments of a *Printer Administrator* role to specific teams in the organization. The assigned team can configure only the printers that are part of the same Administrative Unit.

For customers who want to stay on print servers, we recommend using the Microsoft IPP Print driver. For features beyond what's covered in the standard IPP driver, use Print Support Applications (PSA) for Windows from the respective printer OEM.

- [Universal Print](https://www.microsoft.com/microsoft-365/windows/universal-print)
- [Data handling in Universal Print](/en-us/universal-print/data-handling)
- [Delegate Printer Administration with Administrative Units](/en-us/universal-print/portal/delegated-admin)
- [Print support app design guide](/en-us/windows-hardware/drivers/devapps/print-support-app-design-guide)

### Learn more

- [Discover Universal Print](/en-us/universal-print/discover-universal-print)
- [Data handling in Universal Print](/en-us/universal-print/data-handling)
- [Universal Print secure release](/en-us/universal-print/fundamentals/universal-print-qrcode)
- [Universal Print-ready printers and partner integrations](/en-us/universal-print/fundamentals/universal-print-partner-integrations)
- [Delegate printer administration with administrative units](/en-us/universal-print/portal/delegated-admin)
- [Print support app design guide](/en-us/windows-hardware/drivers/devapps/print-support-app-design-guide)
