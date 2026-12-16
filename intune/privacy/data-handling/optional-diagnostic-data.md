---
source: https://learn.microsoft.com/intune/privacy/data-handling/optional-diagnostic-data
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Q+SMxtQ0Fyz4h+Fkr2aY8OlH+xE="
last_modified: Fri, 04 Dec 2026 08:30:04 GMT
learn_updated_at: 2026-04-16T16:28:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/privacy/data-handling/optional-diagnostic-data
sha256: 0e61a580b3bc503778034675811075855cd098956d91e0d78d893d51f3bb7b1c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Optional diagnostic data that is collected by Intune client apps - Microsoft Intune

Intune collects various optional data to detect, diagnose, and fix problems from users through various Intune client apps. These optional diagnostic data we collect help to proactively detect problems in your organization so they can be addressed before they become an issue. Intune client apps include:

- iOS/iPadOS Company Portal
- macOS Company Portal
- Windows Company Portal
- Android Company Portal
- Android Intune app
- Microsoft Intune Management Agent for macOS
- Microsoft Intune Management Extension
- Android Mobile App Management (MAM)

The optional data collected from clients aren't required to successful run Intune services. The data collected helps:

- Provides enhanced information to help us proactively detect, diagnose, and fix issues.
- Makes product and service improvements.

## Data collected

Optional diagnostic data collected by Intune client apps may cover the following areas:

- Microsoft-generated user information
    - Microsoft Entra user ID
    - Device ID
    - Correlation ID
    - App Session ID
    - User Session ID
- Admin and account information
    - Tenant ID
    - Microsoft Entra tenant ID
- Hardware and software information
    - Device OS version
    - Device model
    - Device make
    - Application ID
    - User language
    - User time zone
- Service events and error information
    - Enrollment event
    - Failure event
        - Network failure
        - Runtime failure
        - Task schedule failure
        - Enrollment failure
        - Microsoft Entra authentication failure
    - Crash report
    - Consent state
    - Compliance status
    - Policy status
- Company Portal events
    - Company Portal error
    - Company Portal page action
    - Company Portal page view
    - Company Portal version
- Performance measurement
    - Duration
    - Response time

## Data not collected

The data do not include any customer information, like:

- Device name
- Phone number
- Contents to the user's files or photo.

## Turn off data collection

We think there are compelling reasons for people to share this optional data. All optional diagnostic data Microsoft collects during the use of any Microsoft 365 Apps for enterprise applications and services is pseudonymized as defined in the ISO/IEC 19944-1:2020 (section 8.3.3) standard.

Users can [turn off usage data collection](../../user-help/privacy/disable-usage-data-collection-android) for their individual devices.
