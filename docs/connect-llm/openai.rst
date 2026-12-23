Connect OpenAI
==============

Use GPT models in your agents with an API key from OpenAI.

**You need:** an OpenAI account with API credit.

.. note::

   A ChatGPT subscription does not pay for the API. OpenAI bills API use
   separately. Check your credit on the `billing page
   <https://platform.openai.com/account/billing/overview>`_.

Step 1: Get your API key
------------------------

#. Go to `platform.openai.com/api-keys <https://platform.openai.com/api-keys>`_
   and sign in.

#. Click **Create new secret key**, name it ``Sparkflows`` and create it.

#. Copy the key now. It starts with ``sk-``, and OpenAI shows it only once.

Step 2: Add the connection
--------------------------

.. include:: /_includes/llm-open-form.txt

3. Click the **LLM** tab, then **OpenAI**.

#. Fill in these three fields and leave the rest as it is:

   * **Connection Name**: ``LLM-Connection``
   * **OpenAI API Key / Authorization Token**: paste your key
   * **OpenAI Chat Model**: open the list and pick a model, for example
     ``gpt-4.1``

   .. figure:: /_assets/connect-llm/openai.png
      :alt: The OpenAI connection form with the name LLM-Connection, a key and the chat model gpt-4.1
      :width: 100%

   **Host URL** is already filled in with OpenAI's address.

Step 3: Test and save
---------------------

.. include:: /_includes/llm-test-save.txt

.. figure:: /_assets/connect-llm/openai-test.png
   :alt: The Preview and Save step for the OpenAI connection with the message Successfully Connected
   :width: 100%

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

More settings
-------------

You don't need these to start. They are on the **Advanced Settings** tab.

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

.. include:: /_includes/llm-next.txt
