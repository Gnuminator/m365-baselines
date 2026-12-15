---
source: https://learn.microsoft.com/azure/sentinel/datalake/notebooks-overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "tqsP1d/9ybz2nqDWUoB6Qm4De0I="
last_modified: Sat, 05 Dec 2026 09:20:03 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/notebooks-overview
sha256: 76c8ed28991a0114665d39c1b0c9bd54276ca9db9314733debb561222560d575
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exploring and interacting with lake data using Jupyter Notebooks - Microsoft Security

Jupyter notebooks are an integral part of the Microsoft Sentinel data lake ecosystem, offering powerful tools for data analysis and visualization. The notebooks are provided by the Microsoft Sentinel Visual Studio Code extension that allows you to interact with the data lake using Python for Spark (PySpark). Notebooks enable you to perform complex data transformations, run machine learning models, and create visualizations directly within the notebook environment.

The Microsoft Sentinel Visual Studio Code extension with Jupyter notebooks provides a powerful environment for exploring and analyzing lake data with the following benefits:

- **Interactive data exploration**: Jupyter notebooks provide an interactive environment for exploring and analyzing data. You can run code snippets, visualize results, and document your findings all in one place.
- **Integration with Python libraries**: The Microsoft Sentinel extension includes a wide range of Python libraries, enabling you to use existing tools and frameworks for data analysis, machine learning, and visualization.
- **Powerful data analysis**: With the integration of Apache Spark compute sessions, you can use the power of distributed computing to analyze large datasets efficiently. This allows you to perform complex transformations and aggregations on your security data.
- **Low-and-slow attacks**: Analyze large scale, complex, interconnected data related to security events, alerts, and incidents, enabling detection of sophisticated threats and patterns, such as lateral movement or low-and-slow attacks that can evade traditional rule-based systems.
- **AI and ML integration**: Integrate with AI and machine learning to enhance anomaly detection, threat prediction, and behavioral analysis, empowering security teams to build agents to automate their investigations.
- **Scalability**: Notebooks provide the scalability to process vast amounts of data cost efficiently and enable deep batch processing for uncovering trends, patterns, and anomalies.
- **Visualization capabilities**: Jupyter notebooks support various visualization libraries, enabling you to create charts, graphs, and other visual representations of your data, helping you gain insights and communicate findings effectively.
- **Collaboration and sharing**: Jupyter notebooks can be easily shared with colleagues, allowing for collaboration on data analysis projects. You can export notebooks in various formats, including HTML and PDF, for easy sharing and presentation.
- **Documentation and reproducibility**: Jupyter notebooks allow you to document your code, analysis, and findings in a single file, making it easier to reproduce results and share your work with others.

## Lake exploration scenarios for notebooks

The following scenarios illustrate how Jupyter notebooks in the Microsoft Sentinel Lake can be used to enhance security operations:

| Scenario | Description |
| --- | --- |
| **User behavior from failed sign ins** | Establish a baseline of normal user behavior by analyzing patterns of failed sign in attempts. Investigate operations attempted before and after the failed logins to detect potential compromise or brute-force activity. |
| **Sensitive data paths** | Identify users and devices that have access to sensitive data assets. Combine access logs with organizational context to assess risk exposure, map access paths, and prioritize areas for security review. |
| **Anomaly threat analysis** | Analyze threats by identifying deviations from established baselines, such as logins from unusual locations, devices, or times. Overlay user behavior with asset data to identify high-risk activity, including potential insider threats. |
| **Risk-scoring prioritization** | Apply custom risk scoring models to security events in the data lake. Enrich events with contextual signals such as asset criticality and user role to quantify risk, assess blast radius, and prioritize incidents for investigation. |
| **Exploratory analysis and visualization** | Perform exploratory data analysis across multiple log sources to reconstruct attack timelines, determine root causes, and build custom visualizations that help communicate findings to stakeholders. |

## Writing to the lake and analytics tier

You can write data to the lake tier and analytics tier using notebooks. The Microsoft Sentinel extension for Visual Studio Code provides a PySpark Python library that abstracts the complexity of writing to the lake and analytics tiers. You can use the `MicrosoftSentinelProvider` class's `save_as_table()` function to write data to custom tables or append data to existing tables in the lake tier or analytics tier. For more information, see [Microsoft Sentinel Provider class reference](sentinel-provider-class-reference).

## Jobs and scheduling

You can schedule jobs to run at specific times or intervals using the Microsoft Sentinel extension for Visual Studio Code. Jobs allow you to automate data processing tasks to summarize, transform, or analyze data in the Microsoft Sentinel data lake. Use jobs to process data and write results to custom tables in the lake tier or analytics tier. For more information, see [Create and manage Jupyter notebook jobs](notebook-jobs).

Notebook jobs can also use parameters defined in the notebook. Parameters let you reuse the same notebook job with different input values, such as running the same analysis for different users, entities, time ranges, or other investigation inputs. You can save parameter values with the job configuration and provide different values when you run the job manually. For more information, see [Create and manage parameterized notebook jobs](notebook-jobs#create-and-manage-parameterized-notebook-jobs).
