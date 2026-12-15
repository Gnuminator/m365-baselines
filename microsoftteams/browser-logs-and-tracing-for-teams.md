---
source: https://learn.microsoft.com/microsoftteams/browser-logs-and-tracing-for-teams
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MNm4Ssb9u8/PyBnsZcG00kGzn3E="
last_modified: Wed, 09 Dec 2026 13:21:07 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/browser-logs-and-tracing-for-teams
sha256: 8597de11b72a65f6f6ea33f0c44881e3214ba23d657511a5cd237844ec26e8c3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Browser logs and tracing for Teams - Microsoft Teams

For some categories of errors, Microsoft Support might require you to collect a browser trace. A browser trace can provide important details about the state of the Teams client when the error occurs. This article describes how to collect browser and WebRTC logs for Teams.

## Browser logs

Before you start the browser trace, make sure that you’re signed in to Teams. It's important to sign in before you start the trace so the trace doesn't contain sensitive sign-in information.

After you’ve signed in, select one of the following links, as appropriate for your browser, and follow the provided steps.

- [Chrome & Microsoft Edge (Chromium)](/en-us/azure/azure-portal/capture-browser-trace#google-chrome-and-microsoft-edge-chromium?preserve-view=true#resolution)
- [Microsoft Edge](/en-us/azure/azure-portal/capture-browser-trace#microsoft-edge-edgehtml?preserve-view=true#resolution)
- [Safari](/en-us/azure/azure-portal/capture-browser-trace#apple-safari?preserve-view=true#resolution)
- [Firefox](/en-us/azure/azure-portal/capture-browser-trace#firefox?preserve-view=true#resolution)

Note

In the steps, replace all references to the Azure portal with the Teams client.

## WebRTC logs in browsers

WebRTC logs can assist Microsoft Support by providing connection details for audio and video calls. Follow the steps to access the WebRTC logs in Microsoft Edge (Chromium) or Chrome:

1. Open a new tab and go to one of the following URLs:

    - Microsoft Edge (Chromium): `edge://webrtc-internals/`
    - Chrome: `chrome://webrtc-internals/`
2. Open the Teams Web application and reproduce the problem.
3. Go back to the tab that was accessed in step 1 and you'll see at least two tabs:

    - GetUserMedia Requests
    - `https://teams.microsoft.com/url`
4. Choose the tab with the name of the Teams application and save the page content.
