---
source: https://learn.microsoft.com/exchange/policy-and-compliance/smime/smime
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "r1epOTbZlKxWRB++76r6Fbv6t6s="
last_modified: Wed, 09 Dec 2026 21:58:37 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/smime/smime
sha256: 9598a187bf2f0bff1b9d8fb4d3542bb5f2b6ee3ec4725a1ddfaed04181d91e62
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# S/MIME for message signing and encryption

**APPLIES TO:**![yes-img-16](../../exchangeserver/media/yes.png)2016 ![yes-img-19](../../exchangeserver/media/yes.png)2019 ![yes-img-se](../../exchangeserver/media/yes.png)Subscription Edition

As an administrator in Exchange Server, you can enable Secure/Multipurpose Internet Mail Extensions (S/MIME) for your organization. S/MIME is a widely accepted method (more precisely, a protocol) for sending digitally signed and encrypted messages. S/MIME allows you to encrypt emails and digitally sign them. When you use S/MIME, it helps the people who receive the message by:

- Ensuring that the message in their inbox is the exact message that started with the sender.
- Ensuring that the message came from the specific sender and not from someone pretending to be the sender.

To do this, S/MIME provides for cryptographic security services such as authentication, message integrity, and non-repudiation of origin (using digital signatures). S/MIME also helps enhance privacy and data security (using encryption) for electronic messaging.

S/MIME requires a certificate and publishing infrastructure that is often used in business-to-business and business-to-consumer situations. The user controls the cryptographic keys in S/MIME and can choose whether to use them for each message they send. Email programs such as Outlook search a trusted root certificate authority location to perform digital signing and verification of the signature.

For a more complete background about the history and architecture of S/MIME in the context of email, see [Understanding S/MIME](/en-us/previous-versions/tn-archive/aa995740%28v=exchg.65%29).

## Supported scenarios and technical considerations for S/MIME

You can set up S/MIME to work with any of the following end points:

- Outlook 2010 or later
- Outlook on the web (formerly known as Outlook Web App)
- Exchange ActiveSync (EAS)

The steps that you follow to set up S/MIME with each of these endpoints are slightly different. Generally, you need to complete these steps:

1. Install a Windows-based Certification Authority and set up a public key infrastructure to issue S/MIME certificates. Certificates issued by third-party certificate providers are supported. For details, see [Server Certificate Deployment Overview](/en-us/windows-server/networking/core-network-guide/cncg/server-certs/server-certificate-deployment-overview).
2. Publish the user certificate in an on-premises Active Directory Domain Services (AD DS) account in the **UserSMIMECertificate** and/or **UserCertificate** attributes. Your AD DS needs to be located on computers at a physical location that you control and not at a remote facility or cloud-based service somewhere on the Internet. For more information about AD DS, see [Active Directory Domain Services Overview](/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview).
3. Set up a virtual certificate collection in order to validate S/MIME. This information is used by Outlook on the web when validating the signature of an email and ensuring that it was signed by a trusted certificate.
4. Set up the Outlook or EAS end point to use S/MIME.

## Set up S/MIME with Outlook on the web

Setting up S/MIME with Outlook on the web involves these key steps:

1. [S/MIME settings for Outlook on the web in Exchange Server](smime-settings-for-owa).
2. [Set up Virtual Certificate Collection to Validate S/MIME](../../set-up-virtual-certificate-collection-to-validate-s-mime)

For information about how to send an S/MIME encrypted message in Outlook on the web, see [Encrypt messages by using S/MIME in Outlook on the web](https://support.microsoft.com/office/878c79fc-7088-4b39-966f-14512658f480).

## Related message encryption technologies

A variety of encryption technologies work together to provide protection for messages at rest and in transit. S/MIME can work simultaneously with the following technologies but isn't dependent on them:

- **Transport Layer Security (TLS)**: Encrypts the tunnel or the route between email servers in order to help prevent snooping and eavesdropping, and encrypts the connection between email clients and servers.

    Note

    Secure Sockets Layer (SSL) is being replaced by Transport Layer Security (TLS) as the protocol that's used to encrypt data sent between computer systems. They're so closely related that the terms "SSL" and "TLS" (without versions) are often used interchangeably. Because of this similarity, references to "SSL" in Exchange topics, the Exchange admin center, and the Exchange Management Shell have often been used to encompass both the SSL and TLS protocols. Typically, "SSL" refers to the actual SSL protocol only when a version is also provided (for example, SSL 3.0). To find out why you should disable the SSL protocol and switch to TLS, check out [Protecting you against the SSL 3.0 vulnerability](https://blogs.office.com/2014/10/29/protecting-ssl-3-0-vulnerability/).
- **BitLocker**: Encrypts the data on a hard drive in a datacenter so that if someone gets unauthorized access, they can't read it. For more information, see [BitLocker: How to deploy on Windows Server 2012 and later](/en-us/windows/security/information-protection/bitlocker/bitlocker-how-to-deploy-on-windows-server)
