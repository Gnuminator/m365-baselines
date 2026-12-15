---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-http-node
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VNJYIBmgfN1C6arL+rXVzmplFZg="
last_modified: Fri, 04 Dec 2026 02:39:47 GMT
learn_updated_at: 2026-12-01T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-http-node
sha256: 97b878400ba1b2070a461dc089aa3e234587c1b0bccfa2d406e8efe17199a59c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Make HTTP requests - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

In Copilot Studio, you can extend an agent's capabilities by calling external REST APIs using the **HTTP Request** node in a topic. This call can be helpful when you need to retrieve data from an external system or manipulate data on that system.

## Use the HTTP Request node

1. Select the **Add node**![](media/authoring-http-node/icon-add-node-20-pixels.png) icon under the node after which you want to call an external API, point to **Advanced**, and select **Send HTTP request**.
2. In the **URL** box, enter the URL for the API endpoint you want to call.
3. Select the appropriate request **Method** from the dropdown. GET, POST, PATCH, PUT, and DELETE methods are supported.

    ![Screenshot of completed API URL and method dropdown](media/authoring-http-node/select-http-method.png)
4. Under **Headers and body** on the node, select **Edit**. The **HTTP Request properties** panel appears.
5. Optionally add one or more headers to the HTTP request. Select **Add** to add each header's key and value.

    ![Screenshot of headers key value pair list for HTTP node.](media/authoring-http-node/add-headers.png)

    You can use the headers section to pass authentication tokens, content type, or any other required headers for the API you're calling. For example, you might add a header like `Authorization: Bearer <your_token>` to authenticate the request.
6. Optionally specify content in the body of the HTTP request. By default, no content is sent in the body of the request.
7. On the node, select the response data type you want.

    You can provide an example JSON response, which you can usually find in the documentation for the API you're calling. It generates a Power Fx variable, allowing you to use it elsewhere in your agent, with intellisense support in the Power Fx editor. Select **From Sample Data** and then select **Get schema from sample JSON**. Paste your sample response into the editor and select **Confirm**.
8. Under **Save response as** choose where you want the HTTP request response to be stored, either by creating a new variable or by selecting an existing one.

## Send content in the HTTP request body

1. Under **Headers and body** on the node, select **Edit** to open the **HTTP Request properties** panel.
2. Under **Body**, select the appropriate content type. By default, **Body** is set to **No Content**, which is most commonly used with the GET request. To add content to the body, select the option you want.

    ![Screenshot of the body content options.](media/authoring-http-node/body-content-options.png)

    - **JSON Content**: JSON content allows you to provide a JSON object in the request body, which is commonly used for POST or PUT requests. When you select this option, an editor allows you to enter your JSON content.

        You can also specify your JSON content using Power Fx, allowing you to include dynamic values and reference variables. Select **Edit JSON**, select **Formula**, and then enter a Power Fx object (any existing JSON that was entered is converted into a Power Fx object for you). At runtime, the system converts your formula into JSON.

        ![Screenshot of the Edit JSON menu.](media/authoring-http-node/body-content-json.png)
    - **Raw content**: Raw content lets you insert a string of data into the request body. The string can be of any content type you specify. Enter raw content as a Power Fx formula.

## Error handling and timeout

The **HTTP Request** node has multiple options for handling situations where the HTTP request fails or returns an error.

By default, the feature raises an error. This means that when an HTTP request returns an error or fails to execute, the agent stops its operation and triggers the **On Error** system topic, displaying an error message.

However, you can configure the error handling to not trigger the **On Error** system topic. Instead, you can make it store the HTTP status code and any error response body into variables that you specify. You can interrogate these variables as needed, and the topic can continue to run. This configuration is useful in scenarios where you want the agent to continue operation, even if a particular HTTP request fails.

To configure the error handling behavior of an **HTTP Request** node:

1. Under **Headers and body**, select **Edit**. The **HTTP Request properties** panel appears.
2. Under **Error handling**, select the desired behavior: **Raise an error**, or **Continue on error**.
3. If you select **Continue on error**, configure variables for the status code and error response body.

    ![Screenshot of the 'HTTP Request properties' panel for an 'HTTP Request' node showing the error handling configuration, to continue on error. Variables for the status code and error response body are selected.](media/authoring-http-node/error-handling.png)

    In this example, if the HTTP request fails, the agent stores the HTTP status code in the `Topic.StatusCode` variable, and the response body in the `Topic.ErrorResponse` variable. The agent continues to its next steps in the topic.

    The **Error response** variable type is **Any**. You can use a [Parse value](authoring-variables#parse-values) node to convert this variable into a Power Fx record.
4. Change the value for **Request timeout** (in milliseconds) if you want. The default value is 30 seconds.
