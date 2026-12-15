---
source: https://learn.microsoft.com/windows/security/identity-protection/smart-cards/smart-card-certificate-propagation-service
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iix80CFzqijUKUhzEHt2MxjWAn4="
last_modified: Fri, 04 Dec 2026 07:25:39 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/smart-cards/smart-card-certificate-propagation-service
sha256: 94d6ed8026bd4a99b15b6aafe23bcb7325800e97c6bde91d9195d478f7804c84
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Certificate propagation service

The certificate propagation service (CertPropSvc) is a Windows service that activates when a user inserts a smart card in a reader that is attached to the device. The action causes the certificates to be read from the smart card. The certificates are then added to the user's Personal store. Certificate propagation service actions are controlled by using Group Policy. For more information, see [Smart Card Group Policy and Registry Settings](smart-card-group-policy-and-registry-settings).

Note

The certificate propagation service must be running for smart card Plug and Play to work.

The following figure shows the flow of the certificate propagation service. The action begins when a signed-in user inserts a smart card.

1. The arrow labeled **1** indicates that the Service Control Manager (SCM) notifies the certificate propagation service (CertPropSvc) when a user signs in, and CertPropSvc begins to monitor the smart cards in the user session
2. The arrow labeled **R** represents the possibility of a remote session and the use of smart card redirection
3. The arrow labeled **2** indicates the certification to the reader
4. The arrow labeled **3** indicates the access to the certificate store during the client session

    ![Certificate propagation service.](images/sc-image302.gif)
5. A signed-in user inserts a smart card
6. CertPropSvc is notified that a smart card was inserted
7. CertPropSvc reads all certificates from all inserted smart cards. The certificates are written to the user's personal certificate store

Note

The certificate propagation service is started as a Remote Desktop Services dependency.

Properties of the certificate propagation service include:

- `CERT_STORE_ADD_REPLACE_EXISTING_INHERIT_PROPERTIES` adds certificates to a user's Personal store
- If the certificate has the `CERT_ENROLLMENT_PROP_ID` property (as defined by `wincrypt.h`), it filters empty requests and places them in the current user's request store, but it doesn't propagate them to the user's Personal store
- The service doesn't propagate any computer certificates to a user's Personal store or propagate user certificates to a computer store
- The service propagates certificates according to Group Policy options that are set, which might include:
    - **Turn on certificate propagation from the smart card** specifies whether a user's certificate should be propagated
    - **Turn on root certificate propagation from smart card** specifies whether root certificates should be propagated
    - **Configure root certificate cleanup** specifies how root certificates are removed

## Root certificate propagation service

Root certificate propagation is responsible for the following smart card deployment scenarios when public key infrastructure (PKI) trust hasn't yet been established:

- Joining the domain
- Accessing a network remotely

In both cases, the computer isn't joined to a domain, and therefore, trust isn't being managed by group policy. However, the objective is to authenticate to a remote server, such as the domain controller. Root certificate propagation provides the ability to use the smart card to include the missing trust chain.

When the smart card is inserted, the certificate propagation service propagates any root certificates on the card to the trusted smart card root computer certificate stores. This process establishes a trust relationship with the enterprise resources. You might also use a subsequent cleanup action when the user's smart card is removed from the reader, or when the user signs out. This is configurable with group policy. For more information, see [Smart Card Group Policy and Registry Settings](smart-card-group-policy-and-registry-settings).

For more information about root certificate requirements, see [Smart card root certificate requirements for use with domain sign-in](smart-card-certificate-requirements-and-enumeration#smart-card-root-certificate-requirements-for-use-with-domain-sign-in).
