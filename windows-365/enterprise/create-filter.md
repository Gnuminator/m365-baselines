---
source: https://learn.microsoft.com/windows-365/enterprise/create-filter
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "x2GNqppxVSU2vZ9iQKuFxIhxcGY="
last_modified: Sat, 05 Dec 2026 08:16:03 GMT
learn_updated_at: 2026-10-15T20:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/create-filter
sha256: 13a9cc65fdb49abbaf4708874edd4c6c5cea2109a935d5e12dc61a9d48f05994
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a filter for your Cloud PCs

You can create a filter to use when creating Intune policies and configurations. The filter you create can target all or some Cloud PCs, depending on the rules you configure. You can also use the filter that you create to exclude Cloud PCs from existing policies that are intended for physical devices only. There are three different categories of filters you can create for Cloud PCs:

- All Cloud PCs: This type of filter is useful for applying policies and configurations to all Cloud PCs in your organization.
- All Cloud PCs from a specific provisioning policy: This type of filter is useful for applying policies and configurations to Cloud PCs based on the same image and location.
- All Cloud PCs with a specific configuration: This type of filter is useful for applying policies and configurations to Cloud PCs based on computing power (vCPU and RAM) or internal storage.

## Create a filter for all Cloud PCs

In these steps, you’ll use the Model device property to create the filter.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Tenant Administration** &gt; **Filters** &gt; **Managed devices**.
2. Select **Create**, then enter the following:
    1. **Filter name** = "All Cloud PCs" (or some other name indicating it will contain all Cloud PCs)
    2. **Description** = "A filter containing all Cloud PC devices"
    3. **Platform** = "Windows 10 and later"
3. On the **Rules** page, enter the following:
    1. **Property** = "model (Model)"
    2. **Operator** = "Contains"
    3. **Value** = "Cloud PC".
4. Select **Add Expression** and enter the following:
    1. **And/Or** = "Or"
    2. **Property** = "model (Model)"
    3. **Operator** = "Contains"
    4. **Value** = "Windows 365". To create a filter for all GPU Cloud PCs, choose "GPU". To create a filter for Windows 365 Flex Cloud PCs, select "Cloud PC Flex".
5. To validate that it works, select **Preview**.
6. On the **Scope tags** page, select any desired scope tags to apply, then select **Next**.
7. On the **Review + create** page, select **Create**.

## Create a filter for all Cloud PCs from a specific provisioning policy

For the example below, we use "UX Engineering" as the name of the provisioning policy. Anywhere you see "UX Engineering" replace it with the name of your provisioning policy.

In these steps, you’ll use the Enrollment Profile Name and Device Model device property to create the filter.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Tenant Administration** &gt; **Filters**.
2. Select **Create**, then enter the following:
    1. **Filter name** = "All UX Engineering Cloud PC devices"
    2. **Description** = "A filter containing all UX Engineering Cloud PC devices"
    3. **Platform** = "Windows 10 and later"
    4. Select **Next**.
3. On the **Rules** page, enter the following:
    1. **Property** = "enrollmentProfileName (Enrollment profile name)"
    2. **Operator** = "Equals"
    3. **Value** = "UX Engineering"
4. To validate that it works, select **Preview**.
5. On the **Scope tags** page, select any desired scope tags to apply, then select **Next**.
6. On the **Review + create** page, select **Create**.

## Create a filter for all Cloud PCs with a specific configuration

For the example below, we use 2 vCPU and 4 GB RAM as the configuration. Anywhere you see "2vCPU/4GB" replace it with the desired configuration. You can also target a specific Cloud PC size by adding the OS storage as part of the configuration. You can follow the below steps and create a filter for any of the configurations that make up Cloud PC sizes.

In these steps, you'll use the Model device property to create the filter.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Tenant Administration** &gt; **Filters**.
2. Select **Create** &gt; **Managed devices**, then enter the following:
    1. **Filter name** = "All 2vCPU/4GB RAM Cloud PCs"
    2. **Description** = "A filter containing all Cloud PCs with the 2vCPU/4GB RAM configuration"
    3. **Platform** = "Windows 10 and later"
    4. Select **Next**.
3. On the **Rules** page, enter the following:
    1. **Property** = "model (Model)"
    2. **Operator** = "Contains"
    3. **Value** = "Cloud PC"
4. Select **Add Expression** and enter the following:
    1. **And/Or** = "Or"
    2. **Property** = "model (Model)"
    3. **Operator** = "Contains"
    4. **Value** = "Windows 365"
5. Select **Add Expression** and enter the following:
    1. **And/Or** = "And"
    2. **Property** = "model (Model)"
    3. **Operator** = "Contains"
    4. **Value** = "2vCPU/4GB"
6. To validate that it works, select **Preview**.
7. On the **Scope tags** page, select any desired scope tags to apply, then select **Next**.
8. On the **Review + create** page, select **Create**.

After you've created the filter, you can use the filter in the assignment page in [supported policies](/en-us/mem/intune/fundamentals/filters-supported-workloads).

For more information on using filters in Intune, see the following how-to guides:

- [Create a filter (Intune how-to guide)](/en-us/mem/intune/fundamentals/filters)
- [Supported filter properties](/en-us/mem/intune/fundamentals/filters-device-properties)
- [Filter reporting and troubleshooting](/en-us/mem/intune/fundamentals/filters-reports-troubleshoot)
