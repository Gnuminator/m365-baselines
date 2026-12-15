---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-takeatest
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4kJOjF3/+ZzyoP6AoYZiOyOg9B8="
last_modified: Sat, 05 Dec 2026 08:59:52 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-takeatest
sha256: 973bdfe25b8e0e854d22283f1c82b8d115414fdaacdfc82d44c508dd89efb887
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# TakeATest

Use TakeATest to configure the Take A Test app, a secure browser for test-taking. Many schools use online testing for formative and summative assessments. It's critical that students use a secure browser that prevents them from using other computer or Internet resources during the test. For more information, see [Take tests in Windows 10](/en-us/education/windows/take-tests-in-windows-10).

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| All settings | ✅ |  |  |  |

## AllowScreenMonitoring

When set to True, students can record and take screen captures in the Take A Test app.

## AllowTextSuggestions

When set to True, students can see autofill suggestions from onscreen keyboards when typing in the Take A Test app.

## LaunchURI

Enter a link to an assessment that will be automatically loaded when the Take A Test app is opened.

## RequirePrinting

When set to True, students can print in the Take A Test app.

## TesterAccount

Enter the account to use when taking a test.

To specify a domain account, enter **domain\user**. To specify a Microsoft Entra account, enter `username@tenant.com`. To specify a local account, enter the username.
