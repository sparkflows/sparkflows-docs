Connect Azure OpenAI
====================

Use GPT models that your company runs in its own Azure account.

**You need:** an Azure OpenAI resource with a model deployed in it. Your Azure
administrator can give you the four values in Step 1.

Step 1: Get the four values
---------------------------

.. list-table::
   :header-rows: 1
   :widths: 24 44 32

   * - You need
     - Where to find it
     - Example
   * - **Endpoint**
     - In the Azure portal, open your Azure OpenAI resource, then **Keys and
       Endpoint**
     - ``https://my-company.openai.azure.com``
   * - **Key**
     - On the same page: **KEY 1** or **KEY 2**
     - A long text
   * - **Deployment name**
     - In the list of deployments of your resource
     - ``gpt-4.1``
   * - **API version**
     - Ask your administrator, or use the example
     - ``2025-01-01-preview``

.. important::

   The **deployment name** is the name your company gave the model when it was
   deployed. It can be different from the model's own name.

Step 2: Add the connection
--------------------------

.. include:: /_includes/llm-open-form.txt

3. Click the **LLM** tab, then **Azure OpenAI**.

#. Fill in these fields and leave the rest as it is:

   * **Authentication Type**: **Token**
   * **Connection Name**: ``LLM-Connection``
   * **Azure OpenAI Endpoint URL**: the endpoint
   * **Token**: the key
   * **Model Name**: the deployment name. Pick it from the list, or type it and
     press **Enter**
   * **Api Version**: the API version

   .. figure:: /_assets/connect-llm/azure.png
      :alt: The Azure OpenAI connection form with Token authentication, the name LLM-Connection, an endpoint, a token, the model gpt-4.1 and an API version
      :width: 100%

Step 3: Test and save
---------------------

.. include:: /_includes/llm-test-save.txt

.. include:: /_includes/llm-test-example.txt

Sign in with an app instead of a key
------------------------------------

If your company does not allow keys, set **Authentication Type** to **Client
Credentials**. Your Azure administrator gives you these values from the app
registered in Microsoft Entra ID:

* **Client Id** and **Client Secret**: identify the app.
* **Token End Point URL**: the address that issues access tokens.
* **Scope**: the resource the app may use.

If the test fails
-----------------

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - The message mentions
     - What to do
   * - ``401`` or *invalid subscription key*
     - The key and the endpoint must come from the same resource. Copy both
       again.
   * - ``404`` or *deployment does not exist*
     - Enter the **deployment name**, not the model's name. A new deployment can
       take a few minutes to be ready.
   * - *API version not supported*
     - Try ``2025-01-01-preview``, or ask your administrator.
   * - ``429``
     - Your deployment reached its limit. Wait, or ask for a higher quota.

For :doc:`Knowledge </agentic-ai-guide/building-agents/rag-knowledge>` search,
also fill in **Embeddings Endpoint Url** on the **Advanced Settings** tab, for
example
``https://my-company.openai.azure.com/openai/deployments/<deployment>/embeddings?api-version=2024-06-01``.

.. include:: /_includes/llm-next.txt
