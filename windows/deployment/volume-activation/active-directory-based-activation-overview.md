---
source: https://learn.microsoft.com/windows/deployment/volume-activation/active-directory-based-activation-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "T+6eLMMDevad+V+gYDqlQhLvYkA="
last_modified: Sat, 05 Dec 2026 09:00:29 GMT
learn_updated_at: 2026-11-18T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/volume-activation/active-directory-based-activation-overview
sha256: 5fd8598bd74a53139fd748965df125e7e38b32648eca575745c7447d0440103a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Active Directory-based activation overview

Active Directory-Based Activation (ADBA) enables enterprises to activate computers through a connection to their domain. Many companies have computers at offsite locations that use products that are registered to the company. Previously, these computers needed to either use a retail key or a Multiple Activation Key (MAK), or physically connect to the network to activate their products by using Key Management Services (KMS). ADBA provides a way to activate these products if the computers can join the company's domain. When the user joins their computer to the domain, the ADBA object automatically activates Windows installed on their computer, as long as the computer has a Generic Volume License Key (GVLK) installed. No single physical computer is required to act as the activation object, because it's distributed throughout the domain. ADBA has the following benefits:

- No additional devices required to maintain (KMS host)
- No RPC requirement, uses Lightweight Directory Access Protocol (LDAP)
- Works with Read-Only Domain Controller (RODC)

Note

ADBA activation only works in single forest, even if you have trust relationship setup. Each forest requires it's own ADBA object. KMS can work cross forest if the DNS SRV record is manually created under the DNS of each forest, provided 2-way trust relationship is created.

## ADBA scenarios

You might use ADBA if you only want to activate domain-joined devices.

If you have a server hosting the KMS service, it can be necessary to reactivate licenses if the server is replaced with a new host. Reactivating licenses isn't necessary When ADBA is used.

ADBA can also make load balancing easier when multiple KMS servers are present since the client can connect to any domain controller. ADBA is simpler than using the DNS service to load balance by configuring priority and weight values.

Some Virtual Desktop Infrastructure (VDI) solutions also require that new clients activate during creation before they're added to the pool. In this VDI scenario, ADBA can eliminate potential VDI issues that might arise due to a KMS outage.

## ADBA methods

VAMT enables IT Professionals to manage and activate the ADBA object. Activation can be performed using the following methods:

- **Online activation**: To activate an ADBA forest online, the user selects the **Online activate forest** function, selects a KMS Host key (CSVLK) to use, and gives the ADBA Object a name.
- **Proxy activation**: For a proxy activation, the user first selects the **Proxy activate forest** function, selects a KMS Host key (CSVLK) to use, gives the ADBA Object a name, and provides a file name to save the CILx file that contains the Installation ID. Next, the user takes that file to a computer that's running VAMT with an internet connection, then selects the **Acquire confirmation IDs for CILX** function on the VAMT landing page, and provides the original CILx file. When VAMT has loaded the Confirmation IDs into the original CILx file, the user takes this file back to the original VAMT instance, where the user completes the proxy activation process by selecting the **Apply confirmation ID to Active Directory domain** function.
