OpenAI Connection
=================

Use GPT models with an API key from OpenAI.

To set it up, follow the steps in :ref:`Connect an LLM <connect-llm/index:OpenAI>`. This page covers
the other settings.

Advanced settings
-----------------

These fields are on the **Advanced Settings** tab.

.. list-table::
   :header-rows: 1
   :widths: 34 66

   * - Field
     - What it does
   * - **OpenAI Embedding Model**
     - Turns documents into vectors, for :doc:`Knowledge </agentic-ai-guide/building-agents/rag-knowledge>`
       search. ``text-embedding-3-small`` is already chosen.
   * - **OpenAI Embedding Url**
     - Change it only if your embedding model runs somewhere else.
   * - **Max Retries**
     - How many times to try again when a request fails.
   * - **Embedding Context Length**
     - The longest text the embedding model accepts, in tokens.
   * - **OpenAI Chat ID** and **Assistant Id**
     - Leave them empty unless you were given one.


If the test fails
-----------------

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - The message mentions
     - What to do
   * - ``401`` or *Incorrect API key*
     - Copy the key again. If you no longer have it, create a new one.
   * - ``429`` or *quota*
     - Your OpenAI account has no credit left, or you sent too many requests.
       Check the billing page.
   * - The model is not available
     - Pick another model from the list.
   * - A timeout, or the address cannot be reached
     - The Sparkflows server has no internet access to ``api.openai.com``. Ask
       your network administrator to allow it.
