Connect an Open Model Online
============================

**OpenRouter** and **Groq** run open models such as Nemotron and GPT-OSS for
you, so there is nothing to install. Both let you start for free.

**You need:** a free account with one of them.

Step 1: Get your API key
------------------------

.. tab-set::

   .. tab-item:: OpenRouter

      #. Go to `openrouter.ai/keys <https://openrouter.ai/keys>`_ and sign in,
         or create a free account.
      #. Create an API key, name it ``Sparkflows``, and copy it.

      OpenRouter has the widest choice of free models.

   .. tab-item:: Groq

      #. Go to `console.groq.com/keys <https://console.groq.com/keys>`_ and sign
         in, or create a free account.
      #. Create an API key, name it ``Sparkflows``, and copy it.

Step 2: Add the connection
--------------------------

.. include:: /_includes/llm-open-form.txt

3. Click the **LLM** tab, then **Open model**.

#. Fill in these fields and leave the rest as it is:

   .. list-table::
      :header-rows: 1
      :widths: 24 40 36

      * - Field
        - OpenRouter
        - Groq
      * - **Connection Name**
        - ``LLM-Connection``
        - ``LLM-Connection``
      * - **Provider**
        - **OpenRouter**
        - **Groq**
      * - **API Key**
        - Paste your key
        - Paste your key
      * - **Model Name**
        - Type ``:free`` to see the free models, then pick one, for example
          ``nvidia/nemotron-3.5-lightning:free``
        - For example ``openai/gpt-oss-120b``

   .. figure:: /_assets/connect-llm/openrouter.png
      :alt: The Open model form with the name LLM-Connection, the provider OpenRouter, a key and a free Nemotron model
      :width: 100%

   **Server URL** is filled in when you choose the provider.

Step 3: Test and save
---------------------

.. include:: /_includes/llm-test-save.txt

.. include:: /_includes/llm-test-example.txt

.. note::

   Free models have limits. At the time of writing, OpenRouter allows 20
   requests a minute and 50 a day, and one question to an agent can use several.
   If you reach the limit, wait, or choose another LLM.

Sparkflows knows more than 20 online providers, among them Together AI, Hugging
Face, DeepSeek and Mistral AI. See
:doc:`/user-guide/connection/gen-ai-connection/open-model-connections` for the
full list and for help when a test fails.

.. include:: /_includes/llm-next.txt
