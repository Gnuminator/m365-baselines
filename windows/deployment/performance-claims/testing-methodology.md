---
source: https://learn.microsoft.com/windows/deployment/performance-claims/testing-methodology
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TCf2ajUDOwC0kXHdWDYGLwVsvrM="
last_modified: Sat, 05 Dec 2026 09:00:07 GMT
learn_updated_at: 2026-11-04T03:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/performance-claims/testing-methodology
sha256: a40e0ef8e6d3c6cfda675359686ae07096cad22fb7880eabbda0f8ef7d89d1ad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Testing methodology

This section consolidates the documented steps for running a selection of synthetic benchmarks that Microsoft uses in performance evaluation. The following list shows some of the benchmarks that Microsoft regularly uses for device testing, along with the testing process for each benchmark.

Note

The methodology described on this page applies to internal Microsoft testing conducted between December 2024 and March 2026.

Some tools used in performance evaluations require non-Microsoft benchmarks that have licensing or usage fees. Other tools might require licensing or usage fees to enable offline testing and prevent automatic uploading of results to online databases.

If application or benchmark updates introduce changes that affect the steps documented in this article, or if version information changes, check the official documentation or in-app instructions. They provide the most up-to-date and accurate execution procedures. Don't rely solely on the steps listed in this article.

## Device setup

- Complete the out-of-box experience, selecting default settings.
- Check that the date and time are correct.
- In **Settings**, go to **System** &gt; **Power & battery**. Under **Screen, sleep, & hibernate timeouts**, select **Never** for **Turn my screen off after** and **Make my device sleep after**.
- In **Settings**, go to **Windows Update** and check for updates to install them.
- In Microsoft Store, go to **Downloads** &gt; **Check for updates** and install them.
- Open Microsoft Edge browser and complete Edge setup including any available updates.
- Install all benchmarks and tests by using default settings.
- For Procyon® Office - Microsoft 365 or Office applications are required, and you might need to purchase these applications.
- Run a full antivirus scan.
- Pause Windows Updates before running any tests.
- Don't re-enable networking while the benchmark is running.
- Don't launch the benchmark while networking is enabled.
- Gather results and exit the benchmark.
- Ensure that the device is fully charged before testing.
- Restart the device and leave it idle for at least 15 minutes before running any tests.

## Required steps before launching benchmarking procedures

Before you launch a benchmark, follow these steps:

1. Disable Wi-Fi.

    1. Go to Device Manager and disable the Wi-Fi device.
2. Disable Ethernet if your device supports it.
3. Physically disconnect the Ethernet connection if your device supports it.
4. Turn on airplane mode.
5. Reconfirm that networking is disabled.
6. Reboot the device.
7. Wait 15 minutes before running any tests.

Note

This procedure is required for all benchmarks except those that require a network connection. For this procedure and all benchmarks, use your best efforts to do the following: (i) purchase a fully licensed version of the test to prevent automatic upload or sharing of test results, or (ii) select the options to disable automatic uploading or sharing of test results.

## Cinebench® R24

Download and install Cinebench® R24 from Maxon ([link](https://www.maxon.net/en/downloads/cinebench-2024-downloads)).

### Running the test

1. Launch Cinebench®.
2. Select **Start** next to the test you want to run on the top left of the screen.
3. When the test finishes, record the results.
4. Wait 15 minutes before rerunning the test.

## Procyon® Office

Download and install Procyon® Office Productivity benchmark from UL ([link](https://benchmarks.ul.com/procyon/office-productivity-benchmark)).

This test runs both the Procyon® Office Productivity benchmark and Procyon® Office Productivity benchmark MP (multi-platform). Microsoft recommends running both tests. You can apply the following procedure to both tests.

### Setting up the test

1. Install a licensed version of Microsoft 365 and launch the following applications at least twice, verifying that the applications are signed in and updated: Microsoft Excel, Microsoft PowerPoint, Microsoft Word, and Microsoft Outlook.
2. Launch Procyon®.
3. Select **Settings** and enter the Procyon® Office Productivity license key.
4. Close Procyon®.

### Running the test

1. Launch Procyon® and verify you're using a licensed version.
2. Select **Test Suite**.
3. Select the **Office Productivity** test.
4. Select **Run** to start the test.
5. When the test finishes, record the results.
6. Wait 15 minutes before running the test again.

## Procyon® AI Computer Vision

Download and install Procyon® AI Computer Vision Benchmark from UL ([link](https://benchmarks.ul.com/procyon))

### Setting up the test

1. Launch Procyon®.
2. Enter the registration code.
3. Check for and install any updates.
4. Close Procyon®.

### Running the test

1. Launch Procyon®.
2. On **My suite**, select **AI Computer Vision Benchmark**.
3. Select the test that matches your silicon and select **Run**.
4. When the test finishes, record the results.
5. Wait 15 minutes before running the test again.

## 3DMark®

Download and install the 3DMark® benchmark from UL ([link](https://benchmarks.ul.com/3dmark)).

### Setting up the test

1. Launch 3DMark®.
2. Enter the registration code.
3. Check for and install any updates.
4. Close 3DMark®.

### Running the test

1. Launch 3DMark®.
2. On the 3DMark® main page, select **Run** under the benchmark that you want.
3. When the test finishes, record the results.
4. Wait 15 minutes before running the test again.

## Geekbench®

Download and install Geekbench® 6 using default settings from [Geekbench](https://www.geekbench.com/).

### Running the test

1. Launch Geekbench®.
2. Select **Run** on the benchmark that you want.
3. Record the result.

## In-game benchmarks

### Setting up the tests

1. Launch the game.
2. Find the benchmark settings within the title.

### Running the test

1. Find the benchmarks in the Graphics sections of the settings within the game. For example, check **Shadow of the Tomb Raider®: Display and Graphics** or **Cyberpunk 2077®: Graphics**.
2. Run the benchmark.
3. Record the results when the test finishes.
4. Wait 15 minutes before running the test again.

## Windows Assessment and Deployment Kit (ADK) Web Browsing, Local Video Playback, and Streaming

*(Coming soon)*

## Detailed test results

To ensure transparency, we list the tested devices and their results. Access the reports from Microsoft and external non-Microsoft sources.

[Acer® detailed test results](acer-detailed-test-results)

[ASUS® detailed test results](asus-detailed-test-results)

[Dell® Technologies detailed test results](dell-detailed-test-results)

[HP® detailed test results](hp-detailed-test-results)

[Lenovo® detailed test results](lenovo-detailed-test-results)

[Microsoft Surface detailed test results](microsoft-surface-detailed-test-results)

[Samsung® detailed test results](samsung-detailed-test-results)
