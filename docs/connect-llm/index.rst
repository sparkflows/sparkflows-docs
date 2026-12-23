Connect an LLM
==============

An agent needs an **LLM**: the AI model that reads your question and writes the
answer. You connect it once, and every agent can use it.

**You need only one.** Choose yours and follow its steps:

.. list-table::
   :header-rows: 1
   :widths: 26 44 30

   * - LLM
     - Choose it if
     - You need
   * - `Open model`_
     - You want models such as Nemotron, GPT-OSS or Llama, online or on your own
       server
     - A free account, or your own server
   * - `Google Gemini`_
     - You don't have an LLM yet. **You can get an API key for free**
     - A Google account
   * - `Anthropic (Claude)`_
     - You want Claude models
     - An Anthropic API key
   * - `Azure OpenAI`_
     - Your company runs GPT models in its Azure account
     - The endpoint and key from your Azure administrator
   * - `OpenAI`_
     - You want GPT models
     - An OpenAI API key

Open the LLM tab
----------------

Every LLM is added from the same place in Sparkflows. You need to be an
administrator.

#. Click **Administration** in the top bar, then **Global/Group Connections** in
   the left menu.

#. Click **Add Connection**, then **Add Connection For All**.

   .. figure:: /_assets/connect-llm/add-connection.png
      :alt: The Global/Group Connections page with the Add Connection menu open, showing Add Connection For All and Add Connection For Group
      :width: 100%

#. Click the **LLM** tab, then the LLM you want.

   .. figure:: /_assets/connect-llm/llm-tab.png
      :alt: The Add Connection window on the LLM tab, with cards for Anthropic (Claude), Azure OpenAI, Google Gemini, Open model and OpenAI
      :width: 100%

Name the connection ``LLM-Connection``. The sample agents and apps look for this
name.

Open model
----------

Open models run online at a provider, on your own computer or on your company's
server. Choose where yours runs:

.. tab-set::

   .. tab-item:: OpenRouter

      OpenRouter runs the models for you and has many free ones.

      #. Go to `openrouter.ai/keys <https://openrouter.ai/keys>`_ and sign in,
         or create a free account.

      #. Create an API key, name it ``Sparkflows``, and copy it.

      #. In Sparkflows, `open the LLM tab`_ and click **Open model**. Fill in:

         * **Connection Name**: ``LLM-Connection``
         * **Provider**: **OpenRouter**
         * **API Key**: paste your key
         * **Model Name**: type ``:free`` to see the free models, then pick one,
           for example ``nvidia/nemotron-3.5-lightning:free``

         .. figure:: /_assets/connect-llm/openrouter.png
            :alt: The Open model form with the name LLM-Connection, the provider OpenRouter, a key and a free Nemotron model
            :width: 100%

      Free models have limits. At the time of writing, OpenRouter allows 20
      requests a minute and 50 a day, and one question to an agent can use
      several.

   .. tab-item:: Groq

      Groq runs the models for you, and you can start for free.

      #. Go to `console.groq.com/keys <https://console.groq.com/keys>`_ and sign
         in, or create a free account.

      #. Create an API key, name it ``Sparkflows``, and copy it.

      #. In Sparkflows, `open the LLM tab`_ and click **Open model**. Fill in:

         * **Connection Name**: ``LLM-Connection``
         * **Provider**: **Groq**
         * **API Key**: paste your key
         * **Model Name**: pick a model, for example ``openai/gpt-oss-120b``

   .. tab-item:: Ollama on this computer

      Ollama is a free program that runs models on your own computer. There is
      no key to copy.

      #. Download Ollama from `ollama.com/download
         <https://ollama.com/download>`_, install it and open it.

      #. Open **Terminal** on a Mac, or **PowerShell** on Windows, and run this
         command. It downloads the Llama 3.2 model, about 2 GB:

         .. code-block:: bash

            ollama pull llama3.2

      #. In Sparkflows, `open the LLM tab`_ and click **Open model**. Fill in:

         * **Connection Name**: ``LLM-Connection``
         * **Provider**: **Ollama**
         * **Model Name**: click the box and pick ``llama3.2:latest``

         .. figure:: /_assets/connect-llm/ollama.png
            :alt: The Open model form with the name LLM-Connection, the provider Ollama, no key and the model llama3.2
            :width: 100%

      Small models are good for simple questions. They often make mistakes when
      an agent uses tools or reads files, as most sample agents do. For those,
      use a larger model or `Google Gemini`_.

   .. tab-item:: Your company's server

      Ask the person who runs the server for its address, the model name and, if
      it needs one, a key.

      In Sparkflows, `open the LLM tab`_ and click **Open model**. Fill in:

      * **Connection Name**: ``LLM-Connection``
      * **Provider**: the server's program, for example **vLLM**. If you don't
        know it, choose **Other provider or server**
      * **Server URL**: the address, for example ``http://llm-server:8000``
      * **API Key**: leave it empty if the server has none
      * **Model Name**: click the box and pick your model, or type its name and
        press **Enter**

      .. figure:: /_assets/connect-llm/vllm.png
         :alt: The Open model form with the provider vLLM, the server URL http://llm-server:8000 and the model Qwen3-32B
         :width: 100%

Then test and save:

#. Click **Next**, then **Test Connection**.

#. When you see **Successfully Connected**, click **Save**.

   .. figure:: /_assets/connect-llm/ollama-test.png
      :alt: The Preview and Save step for an Ollama connection with the message Successfully Connected
      :width: 100%

For more than 20 other providers and every setting, see
:doc:`/user-guide/connection/gen-ai-connection/open-model-connections`.

Google Gemini
-------------

.. tip::

   **You can get a Gemini API key for free.** Google AI Studio has a free tier,
   and you don't need to set up billing.

Create a project in Google AI Studio
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every Gemini API key belongs to a Google Cloud **project**, so you create a
project first.

#. Go to `Google AI Studio <https://aistudio.google.com/projects>`_ and sign in
   with your Google account. If AI Studio asks you to accept its terms, accept
   them. The **Projects** page opens.

   .. figure:: /_assets/getting-started-laptop/18a1-aistudio-projects.png
      :alt: The Projects page in Google AI Studio with the Create a new project button at the top right
      :width: 90%

   If a project you want to use is already listed, go to `Get your free API
   key`_.

#. Click **Create a new project**.

#. In **Name your project**, keep **Gemini Project** or type your own name.
   Click **Create project**.

   .. figure:: /_assets/getting-started-laptop/18a2-aistudio-create-project.png
      :alt: The Create a new project window with the name Gemini Project and the Create project button
      :width: 45%

Get your free API key
~~~~~~~~~~~~~~~~~~~~~

#. Click **API Keys** in the left menu, then **Create API key** at the top
   right.

   .. figure:: /_assets/getting-started-laptop/18a-aistudio-api-keys.png
      :alt: The API Keys page in Google AI Studio with the Create API key button at the top right and two keys on the Free tier
      :width: 90%

#. In **Create a new key**, fill in:

   * **Name your key**: ``Sparkflows``, so that you know later what the key is
     for.
   * **Choose an imported project**: pick your project.

   Click **Create key**.

   .. figure:: /_assets/getting-started-laptop/18b-aistudio-create-key.png
      :alt: The Create a new key window with the name Sparkflows, a project chosen and the Create key button
      :width: 45%

#. The new key appears in the list, with **Free tier** under **Billing Tier**.
   Click the copy icon on its row, **Copy API key**, to copy the key.

   .. figure:: /_assets/getting-started-laptop/18c-aistudio-copy-key.png
      :alt: The API keys list with the Copy API key icon on a key's row
      :width: 90%

Add Gemini in Sparkflows
~~~~~~~~~~~~~~~~~~~~~~~~

#. In Sparkflows, `open the LLM tab`_ and click **Google Gemini**. Fill in these
   three fields and leave the rest as it is:

   * **Connection Name**: ``LLM-Connection``
   * **Google Api Key**: paste your key
   * **Gemini Chat Model**: open the list and pick a model, for example
     ``gemini-2.5-flash``

   .. figure:: /_assets/connect-llm/gemini.png
      :alt: The Google Gemini connection form with the name LLM-Connection, API key authentication, a key and the chat model gemini-2.5-flash
      :width: 100%

#. On the **Advanced Settings** tab, set **Max Tokens** to ``8192``, so that
   longer answers are not cut off.

#. Click **Next**, then **Test Connection**. When you see **Successfully
   Connected**, click **Save**.

Anthropic (Claude)
------------------

#. Go to `platform.claude.com/keys/api-keys
   <https://platform.claude.com/keys/api-keys>`_ and sign in.

#. Click **Create key** and name it ``Sparkflows``. If you are asked how you
   want to connect, choose **Somewhere else**.

#. Copy the key now. It starts with ``sk-ant-``, and it is shown only once.

#. In Sparkflows, `open the LLM tab`_ and click **Anthropic (Claude)**. Fill in
   these three fields and leave the rest as it is:

   * **Connection Name**: ``LLM-Connection``
   * **Anthropic API Key**: paste your key
   * **Anthropic Chat Model**: open the list and pick a model, for example
     ``claude-sonnet-5-6``

   .. figure:: /_assets/connect-llm/anthropic.png
      :alt: The Anthropic connection form with the name LLM-Connection, Anthropic API chosen, a key and the chat model claude-sonnet-5-6
      :width: 100%

#. On the **Advanced Settings** tab, set **Max Tokens** to ``8192``, so that
   longer answers are not cut off.

#. Click **Next**, then **Test Connection**. When you see **Successfully
   Connected**, click **Save**.

   .. figure:: /_assets/connect-llm/anthropic-test.png
      :alt: The Preview and Save step for the Anthropic connection with the message Successfully Connected
      :width: 100%

Azure OpenAI
------------

#. Get these four values from your Azure administrator:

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
        - In the list of deployments of your resource. It can be different from
          the model's own name
        - ``gpt-4.1``
      * - **API version**
        - Ask your administrator, or use the example
        - ``2025-01-01-preview``

#. In Sparkflows, `open the LLM tab`_ and click **Azure OpenAI**. Fill in these
   fields and leave the rest as it is:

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

#. Click **Next**, then **Test Connection**. When you see **Successfully
   Connected**, click **Save**.

OpenAI
------

.. note::

   A ChatGPT subscription does not pay for the API. OpenAI bills API use
   separately. Check your credit on the `billing page
   <https://platform.openai.com/account/billing/overview>`_.

#. Go to `platform.openai.com/api-keys <https://platform.openai.com/api-keys>`_
   and sign in.

#. Click **Create new secret key**, name it ``Sparkflows`` and create it.

#. Copy the key now. It starts with ``sk-``, and OpenAI shows it only once.

#. In Sparkflows, `open the LLM tab`_ and click **OpenAI**. Fill in these three
   fields and leave the rest as it is:

   * **Connection Name**: ``LLM-Connection``
   * **OpenAI API Key / Authorization Token**: paste your key
   * **OpenAI Chat Model**: open the list and pick a model, for example
     ``gpt-4.1``

   .. figure:: /_assets/connect-llm/openai.png
      :alt: The OpenAI connection form with the name LLM-Connection, a key and the chat model gpt-4.1
      :width: 100%

#. Click **Next**, then **Test Connection**. When you see **Successfully
   Connected**, click **Save**.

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
   * - ``401`` or the API key
     - Copy the key again. If you no longer have it, create a new one.
   * - ``429``, *quota* or *credit*
     - You reached the provider's limit or have no credit left. Wait and test
       again, or check your billing page.
   * - ``404``, or the model is not available
     - Pick another model from the list. For Azure OpenAI, enter the
       **deployment name**, not the model's name.
   * - A timeout, or the address cannot be reached
     - The machine Sparkflows runs on cannot reach the LLM. Check the address, or
       ask your network administrator to allow it. ``localhost`` means the
       machine Sparkflows runs on, not the one you are sitting at.

Good to know
------------

* **No Administration in the top bar?** Ask your administrator to add the
  connection.
* **No LLM tab?** Go to **Administration**, then **Configurations**, then
  **Connection**, set ``connection.gen.ai.enabled`` to ``true`` and save.
* **To switch to another LLM later,** delete the first ``LLM-Connection`` and
  add the new one with the same name. Two connections cannot share a name.
* **Keep your key private,** like a password. Put it only in the connection,
  never in an agent's instructions.

Next step
---------

Your agents can now use this LLM. Choose what to do next:

* **Try a ready-made agent:** :doc:`load a sample agent </getting-started-on-your-computer/load-sample-agents>`
* **Build your own:** :doc:`build your first agent </agentic-ai-guide/quick-start/first-agent>`
