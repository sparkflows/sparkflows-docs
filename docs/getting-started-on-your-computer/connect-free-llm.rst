Step 2: Connect a Free LLM
==========================

Agents need an LLM to think with. On this page you connect Sparkflows to one
for free. There are three ways to do it, and **you need only one**:

.. list-table::
   :header-rows: 1
   :widths: 34 38 28

   * - Option
     - Choose it if
     - You need
   * - **1. Google Gemini**
     - You are not sure which to choose
     - A Google account
   * - **2. Open model online** (OpenRouter or Groq)
     - You want to try open models such as Nemotron, Gemma or GPT-OSS
     - A free account with OpenRouter or Groq
   * - **3. Open model on your computer** (Ollama)
     - You want no account and no key, and your data to stay on your computer
     - About 2 GB of disk space for the model

If you change your mind later, delete the first ``LLM-Connection`` before you
add the new one: two connections cannot have the same name.

.. contents:: On this page
   :local:
   :depth: 1

Option 1: Google Gemini
-----------------------

You get a free **Google Gemini** API key from Google AI Studio. The free tier
is enough for everything in this guide, and you don't need to set up billing.

Create a project in Google AI Studio
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every Gemini API key belongs to a Google Cloud **project**, so you create a
project first.

#. Go to `Google AI Studio <https://aistudio.google.com/projects>`_ and sign
   in with your Google account. If AI Studio asks you to accept its terms,
   accept them. The **Projects** page opens.

   .. figure:: ../_assets/getting-started-laptop/18a1-aistudio-projects.png
      :alt: The Projects page in Google AI Studio with the Create a new project button at the top right
      :width: 90%

   If a project you want to use is already listed, skip to the next section.

#. Click **Create a new project**.

#. In **Name your project**, keep **Gemini Project** or type your own name.
   Click **Create project**.

   .. figure:: ../_assets/getting-started-laptop/18a2-aistudio-create-project.png
      :alt: The Create a new project window with the name Gemini Project and the Create project button
      :width: 45%

Get a free Gemini API key
~~~~~~~~~~~~~~~~~~~~~~~~~

#. Click **API Keys** in the left menu, then **Create API key** at the top
   right.

   .. figure:: ../_assets/getting-started-laptop/18a-aistudio-api-keys.png
      :alt: The API Keys page in Google AI Studio with the Create API key button at the top right and two keys on the Free tier
      :width: 90%

#. In **Create a new key**, fill in:

   * **Name your key**: ``Sparkflows``, so that you know later what the key is
     for.
   * **Choose an imported project**: pick your project.

   Click **Create key**.

   .. figure:: ../_assets/getting-started-laptop/18b-aistudio-create-key.png
      :alt: The Create a new key window with the name Sparkflows, a project chosen and the Create key button
      :width: 45%

#. The new key appears in the list, with **Free tier** under **Billing
   Tier**. Click the copy icon on its row, **Copy API key**, to copy the key.

   .. figure:: ../_assets/getting-started-laptop/18c-aistudio-copy-key.png
      :alt: The API keys list with the Copy API key icon on a key's row
      :width: 90%

Keep the key private, like a password: anyone who has it can use your free
quota. You can delete a key on the same page at any time.

Add the Gemini connection in Sparkflows
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Sparkflows reaches the LLM through a **connection**.

#. In Sparkflows, click **Administration** in the top bar, then **Global/Group
   Connections** in the left menu. Click **Add Connection**, then **Add
   Connection For All**.

   .. figure:: ../_assets/getting-started-laptop/19-add-connection.png
      :alt: The Global/Group Connections page with the Add Connection menu open, showing Add Connection For All and Add Connection For Group
      :width: 90%

#. Click the **LLM** tab, then **Google Gemini**.

   .. figure:: ../_assets/getting-started-laptop/20-connection-llm-types.png
      :alt: The Add Connection window on the LLM tab, showing Amazon Bedrock, Anthropic, Azure OpenAI, Google Gemini and OpenAI
      :width: 90%

#. Fill in the form:

   * **Credential Store**: keep **Do Not Use Credential Store**.
   * **Connection Name**: ``LLM-Connection``. The sample agents and apps
     look for a connection with this name.
   * **Host URL**: leave it empty.
   * **Authentication**: keep **API key (Gemini API)**.
   * **Google Api Key**: paste the key you copied.
   * **Gemini Chat Model**: click the refresh button next to it, then pick a
     model, for example ``gemini-2.5-flash``.

   .. figure:: ../_assets/getting-started-laptop/21-connection-gemini-form.png
      :alt: The Google Gemini connection form with Credential Store, Connection Name, Description, Host URL, Authentication and Google Api Key
      :width: 90%

#. On the **Advanced Settings** tab, set **Max Tokens** to ``8192`` so that
   longer answers are not cut off. Click **Next**.

#. Click **Test Connection**. When it says **Successfully Connected**, click
   **Save**.

That's it. Go on to :doc:`/getting-started-on-your-computer/load-sample-agents`.

Option 2: An open model online (OpenRouter or Groq)
---------------------------------------------------

**OpenRouter** and **Groq** run open models for you, so there is nothing to
install. You copy a key from their website and paste it into Sparkflows. The
steps below use OpenRouter, which has many free models.

Get a free OpenRouter key
~~~~~~~~~~~~~~~~~~~~~~~~~

#. Go to `openrouter.ai/keys <https://openrouter.ai/keys>`_ and sign in, or
   create a free account.

#. Create an API key, name it ``Sparkflows``, and copy it. Keep it private,
   like a password.

Add the Open model connection
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

#. In Sparkflows, click **Administration** in the top bar, then **Global/Group
   Connections** in the left menu. Click **Add Connection**, then **Add
   Connection For All**.

#. Click the **LLM** tab, then **Open model**.

   .. figure:: ../_assets/getting-started-laptop/22-connection-open-model-card.png
      :alt: The Add Connection window on the LLM tab, with the Open model card
      :width: 65%

#. Fill in the form. Leave everything else as it is.

   * **Connection Name**: ``LLM-Connection``. The sample agents and apps look
     for a connection with this name.
   * **Provider**: **OpenRouter**. The **Server URL** is filled in for you.
   * **API Key**: paste the key you copied.
   * **Model Name**: click the box and type ``:free`` to see only the free
     models. Pick one, for example ``nvidia/nemotron-3.5-lightning:free``.

   .. figure:: ../_assets/getting-started-laptop/23-open-model-openrouter.png
      :alt: The Open model form with the name LLM-Connection, the provider OpenRouter, a key and a free Nemotron model
      :width: 65%

#. Click **Next**, then **Test Connection**. When it says **Successfully
   Connected**, click **Save**.

.. note::

   OpenRouter limits how many requests you can send to free models: at the
   time of writing, 20 a minute and 50 a day. One question to an agent can use
   several requests. If you reach the limit, wait, or use another option on
   this page.

**To use Groq instead,** the steps are the same with these values:

* Get the key at `console.groq.com/keys <https://console.groq.com/keys>`_.
* **Provider**: **Groq**.
* **Model Name**: for example ``openai/gpt-oss-120b``.

Option 3: An open model on your computer (Ollama)
-------------------------------------------------

**Ollama** is a free program that runs open models on your own computer. There
is no key to copy, and your questions stay on your computer.

.. note::

   Small models that fit on a laptop are good for simple questions. They often
   make mistakes in agents that use tools or read files, as the sample agents
   in the next step do. For those, choose Option 1 or 2.

Install Ollama and get a model
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

#. Download Ollama from `ollama.com/download <https://ollama.com/download>`_,
   install it and open it.

#. Open **Terminal** on a Mac, or **PowerShell** on Windows, and run this
   command. It downloads the Llama 3.2 model, about 2 GB::

      ollama pull llama3.2

Add the Ollama connection
~~~~~~~~~~~~~~~~~~~~~~~~~

#. In Sparkflows, click **Administration**, then **Global/Group Connections**.
   Click **Add Connection**, then **Add Connection For All**.

#. Click the **LLM** tab, then **Open model**.

#. Fill in the form. Leave everything else as it is.

   * **Connection Name**: ``LLM-Connection``.
   * **Provider**: **Ollama**. The **Server URL** is filled in for you.
   * **API Key**: leave it empty.
   * **Model Name**: click the box and pick ``llama3.2:latest``.

   .. figure:: ../_assets/getting-started-laptop/24-open-model-ollama.png
      :alt: The Open model form with the name LLM-Connection, the provider Ollama, no key and the model llama3.2
      :width: 65%

#. Click **Next**, then **Test Connection**. When it says **Successfully
   Connected**, click **Save**.

Ollama must be running whenever you use the connection.

More ways to connect
--------------------

* Another provider, your company's own model server, or more settings:
  :doc:`/user-guide/connection/gen-ai-connection/open-model-connections`.
* OpenAI, Anthropic, Azure OpenAI or Amazon Bedrock:
  :doc:`/agentic-ai-guide/quick-start/model-connections`.

Next: sample agents
-------------------

:doc:`/getting-started-on-your-computer/load-sample-agents`: load a
ready-made agent and run it.
