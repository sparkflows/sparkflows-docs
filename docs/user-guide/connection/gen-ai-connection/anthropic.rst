Anthropic (Claude) Connection
=============================

Use Claude models with an API key from Anthropic.

To set it up, follow the steps in :ref:`Connect an LLM <connect-llm/index:Anthropic (Claude)>`. This page covers
the other settings.

Claude through a company gateway
--------------------------------

If your company gave you its own address for Claude, set **Endpoint** to
**Gateway or proxy**. Two more fields appear:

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
   second connection, such as :ref:`OpenAI <connect-llm/index:OpenAI>`, for the embeddings.
