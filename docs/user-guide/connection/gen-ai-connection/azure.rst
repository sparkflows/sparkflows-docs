Azure OpenAI Connection
=======================

Use GPT models that your company runs in its own Azure account.

To set it up, follow the steps in :ref:`Connect an LLM <connect-llm/index:Azure OpenAI>`. This page covers
the other settings.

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
