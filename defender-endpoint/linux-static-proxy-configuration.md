---
source: https://learn.microsoft.com/defender-endpoint/linux-static-proxy-configuration
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "25hpw/YJ8fPxwjB5aPwmSGiuJ1w="
last_modified: Mon, 14 Dec 2026 10:33:06 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/linux-static-proxy-configuration
sha256: d941f68b7e719f64e38aa2707db69bea17d0485ec6b316f433ccf7e3af1cece4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure static proxy discovery for Microsoft Defender for Endpoint on Linux - Microsoft Defender for Endpoint

Microsoft Defender for Endpoint can discover a proxy server using the `HTTPS_PROXY` environment variable. The `HTTPS_PROXY` environment variable must be configured **both** at installation time and after the product has been installed.

## Configure static proxy discovery during installation

During installation, the `HTTPS_PROXY` environment variable must be passed to the Linux package manager (such as APT, YUM, or Zypper) that installs the Defender for Endpoint package. The package manager reads this variable so it can download packages through the specified proxy. You can configure the variable in any of the following ways:

- The `HTTPS_PROXY` variable is defined in `/etc/environment` with the following line. This sets the proxy globally so that all processes, including the package manager, can route traffic through the specified proxy server:

    ```bash
    HTTPS_PROXY="http://proxy.server:port/"
    ```
- The `HTTPS_PROXY` variable is defined in the package manager global configuration. This setting routes package downloads through the specified HTTPS proxy during installation. For example, in Ubuntu 18.04, you can add the following line to `/etc/apt/apt.conf.d/proxy.conf`:

    ```bash
    Acquire::https::Proxy "http://proxy.server:port/";
    ```

Caution

Defining `HTTPS_PROXY` in `/etc/environment` or in the package manager global configuration could define the proxy for other applications on your system. Use either of these methods with caution, and only if you intend the proxy setting to be global.
- The `HTTPS_PROXY` variable is prepended to the installation or uninstallation commands. This approach applies the proxy setting only for that single command invocation without affecting other applications. For example, with the APT package manager, prepend the variable as follows when installing Microsoft Defender for Endpoint:

    ```bash
    HTTPS_PROXY="http://proxy.server:port/" apt install mdatp
    ```

    Note

    Don't add sudo between the environment variable definition and apt, otherwise the variable won't be propagated.

The `HTTPS_PROXY` environment variable may similarly be defined during uninstallation.

Installation and uninstallation won't necessarily fail if a proxy is required but not configured. However, telemetry won't be submitted, and the operation could take longer due to network timeouts.

## Configure static proxy discovery after installation

After installation, configure Defender for Endpoint with a static proxy. You can configure Defender for Endpoint with a static proxy in two ways:

### Method 1: Configure static proxy discovery using the mdatp command-line tool

Run the following command on the endpoint to set the Defender for Endpoint runtime proxy through the `mdatp` CLI, enabling ongoing cloud connectivity through the specified proxy server.

```bash
mdatp config proxy set --value http://address:port
```

### Method 2: Configure static proxy discovery using managed configuration

Set the proxy in the managed configuration at `/etc/opt/microsoft/mdatp/managed/mdatp_managed.json`. This approach is suited for centrally managed deployments where a management tool distributes the configuration file. The following example shows the JSON schema for setting the cloud service proxy:

```json
{
  "cloudService":{
    "proxy": "http://proxy.server:port/"
  }
}
```

A management tool of choice can be used to deploy the managed configuration in `/etc/opt/microsoft/mdatp/managed/mdatp_managed.json`. For details about the managed configuration file format and deployment, see [Set preferences for Microsoft Defender for Endpoint on Linux](linux-preferences).
