---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/remote-connectivity-analyzer-tests
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "VeXIDi5bb5tbo2to/iFIfxyYvls="
last_modified: Sat, 05 Dec 2026 03:51:25 GMT
learn_updated_at: 2026-12-04T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/remote-connectivity-analyzer-tests
sha256: 948501caaecff8ec3007b80fef4b6fa3468ec129193cb26f5497c3a084c8ac26
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remote Connectivity Analyzer tests for Exchange Online

The [Microsoft Exchange Remote Connectivity Analyzer (ExRCA)](https://testconnectivity.microsoft.com/) helps you make sure that connectivity for your Exchange service is set up correctly. If you're having problems, it can also help you find and fix these problems. The ExRCA website can run tests to check for Microsoft Exchange ActiveSync, Exchange Web Services, Microsoft Outlook, and internet email connectivity.

## Remote Connectivity Analyzer tests

You can perform several tests with the ExRCA. The following tests work on Exchange 2010 and later versions, including Exchange Online:

- Exchange DNS (only available in the Office 365 tab)
- Exchange ActiveSync
- Exchange Web Services
- Outlook
- Internet email

### Exchange Domain Name Server (DNS) tests

You can run the following tests for Exchange DNS:

- **Help Identify My Issue with Exchange DNS (only available in the Office 365 tab)**: This test will check the external domain name settings for your verified domain in Office 365. The test will look for issues with mail delivery such as not receiving incoming email from the Internet and Outlook client connectivity issues that involve connecting to Outlook and Exchange Online.

### Exchange ActiveSync tests

You can run the following tests for Exchange ActiveSync:

- **Exchange ActiveSync**: This test simulates the steps that a mobile device uses to connect to an Exchange server using Exchange ActiveSync.

### Exchange Web Services connectivity tests

Note

Exchange Web Services (EWS) is being retired in Exchange Online. EWS functionality and related connectivity tests may be unavailable as the retirement progresses. For supported application integration scenarios, migrate to Microsoft Graph.

The Exchange Web Services tests check the settings for many of the Exchange Web Services. You can run the following tests for Exchange Web Services:

- **Synchronization, Notification, Availability, and Automatic Replies**: These tests walk through many basic Exchange Web Services tasks to confirm that they're working. This is useful for IT administrators who want to troubleshoot external access using Exchange Web Services clients in supported environments.
- **Service Account Access (Developers)**: This test verifies a service account's ability to access a specified mailbox, create and delete items in it, and access it via Exchange impersonation. This test is primarily used by application developers to test the ability to access mailboxes with alternate credentials.
- **Free/Busy (only available in the Office 365 tab)**: This test verifies that an Office 365 mailbox can access the free/busy information of an on-premises mailbox, and vice versa (one direction per test run).

### Microsoft Office Outlook Connectivity tests

You can run the following tests for Outlook connectivity:

- **Outlook Connectivity**: This test checks Outlook connectivity from the internet. Exchange Online supports MAPI over HTTP; [RPC over HTTP is no longer supported for Exchange Online](/en-us/troubleshoot/exchange/administration/rpc-over-http-end-of-support).

### Internet email tests

You can run the following tests for internet email:

- **Inbound SMTP E-Mail**: This test walks through the steps an internet email server uses to send inbound SMTP email to your domain.
- **Outbound SMTP E-Mail**: This test checks your outbound IP address for certain requirements. This includes Reverse DNS, Sender ID, and RBL checks.
- **POP Email**: This test walks through the steps an email client uses to connect to a mailbox using POP3.
- **IMAP Email**: This test walks through the steps an email client uses to connect to a mailbox using IMAP.
