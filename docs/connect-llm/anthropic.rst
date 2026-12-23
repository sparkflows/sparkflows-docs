Connect Anthropic (Claude)
==========================

Use Claude models in your agents with an API key from Anthropic.

**You need:** an account on the Claude Platform, where Anthropic's API keys are
created.

Step 1: Get your API key
------------------------

#. Go to `platform.claude.com/keys/api-keys
   <https://platform.claude.com/keys/api-keys>`_ and sign in.

#. Click **Create key** and name it ``Sparkflows``. If you are asked how you
   want to connect, choose **Somewhere else**.

#. Copy the key now. It starts with ``sk-ant-``, and it is shown only once.

Step 2: Add the connection
--------------------------

.. include:: /_includes/llm-open-form.txt

3. Click the **LLM** tab, then **Anthropic (Claude)**.

#. Fill in these three fields and leave the rest as it is:

   * **Connection Name**: ``LLM-Connection``
   * **Anthropic API Key**: paste your key
   * **Anthropic Chat Model**: open the list and pick a model, for example
     ``claude-sonnet-5-6``

   .. figure:: /_assets/connect-llm/anthropic.png
      :alt: The Anthropic connection form with the name LLM-Connection, Anthropic API chosen, a key and the chat model claude-sonnet-5-6
      :width: 100%

#. On the **Advanced Settings** tab, set **Max Tokens** to ``8192``, so that
   longer answers are not cut off.

Step 3: Test and save
---------------------

.. include:: /_includes/llm-test-save.txt

.. figure:: /_assets/connect-llm/anthropic-test.png
   :alt: The Preview and Save step for the Anthropic connection with the message Successfully Connected
   :width: 100%

Claude through a company gateway
--------------------------------

If your company gave you its own address for Claude, set **Endpoint** to
**Gateway or proxy** in Step 2. Two more fields appear:

* **Gateway URL**: the address you were given.
* **API Key Header**: keep **Authorization: Bearer** unless you were told to use
  ``x-api-key``.

Paste the gateway's token as the **Anthropic API Key**.

If the test fails
-----------------

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - The message mentions
     - What to do
   * - ``401`` or *invalid x-api-key*
     - Copy the key again. If you no longer have it, create a new one.
   * - *credit balance*
     - Add credit in the billing settings of your Claude Platform account.
   * - ``429`` or *rate limit*
     - You sent too many requests. Wait a minute and test again.
   * - The model is not available
     - Pick another model from the list.
   * - A timeout, or the address cannot be reached
     - The Sparkflows server has no internet access to ``api.anthropic.com``. Ask
       your network administrator to allow it.

.. note::

   Anthropic has no embedding models. To search your documents with
   :doc:`Knowledge </agentic-ai-guide/building-agents/rag-knowledge>`, add a
   second connection, such as :doc:`/connect-llm/openai`, for the embeddings.

.. include:: /_includes/llm-next.txt
