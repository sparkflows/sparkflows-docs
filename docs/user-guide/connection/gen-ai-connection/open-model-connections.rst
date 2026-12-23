Open Model Connections
======================

An **Open model** connection lets Sparkflows agents and GenAI nodes use almost any LLM: from an online provider such as OpenRouter or Groq, or on your own server with a program such as Ollama or vLLM.

You choose the provider from a list and Sparkflows fills in the address. If yours is not in the list, paste the address you were given, and **Test Connection** works out the rest.

.. tip::

   New to this? Follow the steps in :ref:`Connect an LLM <connect-llm/index:Open model>`.

.. contents:: On this page
   :local:
   :depth: 1

What to choose
++++++++++++++

.. list-table::
   :header-rows: 1
   :widths: 36 28 36

   * - Where your model runs
     - Choose as Provider
     - Have ready
   * - An online provider, such as OpenRouter, Groq or Hugging Face
     - Its name
     - An API key from its website
   * - A server you run, such as Ollama, vLLM or LM Studio
     - Its name
     - The machine's name or IP address, if it is not the Sparkflows machine
   * - Anything else, such as your company's gateway
     - **Other provider or server**
     - The address, and the key or token if there is one

Create the connection
+++++++++++++++++++++

Step 1: Open the form
---------------------

#. Log in to Sparkflows as an administrator.
#. Go to **Administration > Global/Group Connections**.
#. Click **Add Connection** and choose **Add Connection For All**.
#. Click the **LLM** tab and choose **Open model**.

   .. figure:: /_assets/connect-llm/llm-tab.png
      :alt: The LLM tab of Add Connection with the Open model card
      :width: 100%

If you don't see **Open model**, your Sparkflows version is older than this feature. Follow :doc:`self-hosted-models` instead.

Step 2: Fill in the form
------------------------

* **Connection Name**: a name people will recognize, for example ``OpenRouter-Nemotron``. To run the sample projects, use ``LLM-Connection``.
* **Provider**: where your model runs.
* **API Format**: keep **OpenAI-compatible** unless you were told to use the other one. It appears only when both are possible.
* **Server URL**: filled in for you. Change it only if a server you run is on another machine: replace ``localhost`` with that machine's name or IP address.
* **API Key**: paste the key. Leave it empty if your server has none.
* **Model Name**: click the box to see the models and pick one. You can also type a name and press **Enter**.

.. figure:: /_assets/connect-llm/openrouter.png
   :alt: The Open model form filled in for OpenRouter
   :width: 100%

If **Next** is not active yet, the line beside it tells you what is still needed.

Step 3: Test and save
---------------------

#. Click **Next**, then **Test Connection**. Sparkflows sends a short question to the model.
#. When it says **Successfully Connected**, click **Save**.

.. figure:: /_assets/connect-llm/ollama-test.png
   :alt: The Preview and Save step with the message Successfully Connected
   :width: 100%

If it says something else, see `If the test fails`_.

Examples you can copy
+++++++++++++++++++++

Type a **Connection Name**, then use these values. Leave the rest as it is. Model names change over time, so pick another from the list if one is gone.

.. list-table::
   :header-rows: 1
   :widths: 22 16 26 36

   * - Example
     - Provider
     - API Key
     - Model Name
   * - Free models online
     - **OpenRouter**
     - From `openrouter.ai/keys <https://openrouter.ai/keys>`_
     - ``nvidia/nemotron-3.5-lightning:free``

       Type ``:free`` to see all free models
   * - GPT-OSS online
     - **Groq**
     - From `console.groq.com/keys <https://console.groq.com/keys>`_
     - ``openai/gpt-oss-120b``
   * - On your own machine
     - **Ollama**
     - Leave empty
     - ``llama3.2:latest``

       Run ``ollama pull llama3.2`` first

Connect one that is not in the list
+++++++++++++++++++++++++++++++++++

Providers and gateways usually give you an example request, like this one::

   curl https://ai.example.com/v1/messages \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -d '{"model": "my-model", ...}'

Copy its parts into the form:

#. **Provider**: choose **Other provider or server**.
#. **Server URL**: paste the address, here ``https://ai.example.com/v1/messages``.
#. **API Key**: paste the token, here ``YOUR_TOKEN``. It also works with ``Bearer`` in front.
#. **Model Name**: type the model, here ``my-model``, and press **Enter**.

.. figure:: /_assets/connect-llm/gateway-anthropic-format.png
   :alt: The Open model form for another server, with Anthropic-compatible chosen and the API Key Header field
   :width: 100%

Sparkflows takes care of the details:

* **The format.** A full address sets **API Format** for you: one ending in ``/v1/messages`` is **Anthropic-compatible**, and one ending in ``/chat/completions`` is **OpenAI-compatible**.
* **A short address.** If you were given only ``https://ai.example.com``, paste that. **Test Connection** finds the rest and completes it.
* **The key header.** Anthropic-compatible servers take the key as ``Authorization: Bearer`` or as ``x-api-key``. If the one in **API Key Header** is refused, **Test Connection** tries the other and sets it for you.

Providers in the list
+++++++++++++++++++++

Online providers
----------------

You need an API key from the provider's website. **Yes** in the last column means you can also choose **Anthropic-compatible**; the Server URL for it is filled in too.

.. list-table::
   :header-rows: 1
   :widths: 30 48 22

   * - Provider
     - Server URL (filled in for you)
     - Also Anthropic-compatible
   * - **OpenRouter**
     - ``https://openrouter.ai/api/v1``
     - Yes
   * - **Groq**
     - ``https://api.groq.com/openai/v1``
     -
   * - **Together AI**
     - ``https://api.together.xyz/v1``
     - Yes
   * - **Fireworks AI**
     - ``https://api.fireworks.ai/inference/v1``
     - Yes
   * - **Hugging Face**
     - ``https://router.huggingface.co/v1``
     - Yes
   * - **DeepInfra**
     - ``https://api.deepinfra.com/v1/openai``
     -
   * - **DeepSeek**
     - ``https://api.deepseek.com/v1``
     - Yes
   * - **Mistral AI**
     - ``https://api.mistral.ai/v1``
     -
   * - **NVIDIA NIM**
     - ``https://integrate.api.nvidia.com/v1``
     -
   * - **Cerebras**
     - ``https://api.cerebras.ai/v1``
     -
   * - **SambaNova**
     - ``https://api.sambanova.ai/v1``
     -
   * - **Perplexity**
     - ``https://api.perplexity.ai``
     -
   * - **xAI (Grok)**
     - ``https://api.x.ai/v1``
     - Yes
   * - **Cohere**
     - ``https://api.cohere.ai/compatibility/v1``
     -
   * - **Moonshot AI (Kimi)**
     - ``https://api.moonshot.ai/v1``
     - Yes
   * - **Z.ai (GLM)**
     - ``https://api.z.ai/api/paas/v4``
     - Yes
   * - **Alibaba Cloud (Qwen)**
     - ``https://dashscope-intl.aliyuncs.com/compatible-mode/v1``
     - Yes
   * - **MiniMax**
     - ``https://api.minimax.io/v1``
     - Yes
   * - **Novita AI**
     - ``https://api.novita.ai/openai/v1``
     - Yes
   * - **Nebius**
     - ``https://api.studio.nebius.com/v1``
     -
   * - **Baseten**
     - ``https://inference.baseten.co/v1``
     -
   * - **Vercel AI Gateway**
     - ``https://ai-gateway.vercel.sh/v1``
     - Yes
   * - **Ollama Cloud**
     - ``https://ollama.com/v1``
     - Yes

Servers you run
---------------

Keep **OpenAI-compatible** unless you need the other format.

.. list-table::
   :header-rows: 1
   :widths: 22 38 40

   * - Server
     - Server URL (filled in for you)
     - API Key
   * - **Ollama**
     - ``http://localhost:11434``
     - Not needed
   * - **LM Studio**
     - ``http://localhost:1234``
     - Not needed
   * - **vLLM**
     - ``http://localhost:8000``
     - Only if vLLM was started with ``--api-key``
   * - **LiteLLM**
     - ``http://localhost:4000``
     - The master key or a virtual key, if one is set up
   * - **llama.cpp**
     - ``http://localhost:8080``
     - Not needed

.. note::

   ``localhost`` is the machine **Sparkflows** runs on, not the one your browser runs on. If the model runs on another machine, use that machine's name or IP address, and make sure the Sparkflows machine can reach its port.

Add an embedding model (only for knowledge search)
++++++++++++++++++++++++++++++++++++++++++++++++++

Skip this unless you use Knowledge Bases or document search. They need an embedding model, which turns text into vectors.

#. Open the **Advanced Settings** tab of the form.
#. **Embedding Model**: pick one, for example ``nomic-embed-text`` on Ollama. Run ``ollama pull nomic-embed-text`` first.
#. **Embedding URL**: leave it empty, unless the embedding model runs on another server.

.. figure:: /_assets/connect-llm/open-model-advanced.png
   :alt: The Advanced Settings tab with Embedding Model and Embedding URL
   :width: 100%

An **Anthropic-compatible** connection has no embedding model. Create a second, OpenAI-compatible connection for it. For vector sizes and other setups, see *Use a self-hosted embedding model* in :doc:`self-hosted-models`.

Use it in agents and workflows
++++++++++++++++++++++++++++++

* **Agents**: open the agent and choose the connection as its **Model Connection**. In an agent workflow, double-click the **Agent** step and choose it in **Select Connection**.
* **Workflows**: in nodes such as **LLM Query** and **LLM Document Query**, choose it in the connection field.

Two things that help:

* **Use a large enough model for agents.** Small models answer simple questions well, but often make mistakes when an agent uses tools or reads files. If an agent gives wrong or empty answers, try a larger model first.
* **Give Ollama more memory for long conversations.** On most laptops Ollama keeps only about 4,000 tokens in mind. In the Ollama app, open **Settings** and raise the context length.

Change the connection later
+++++++++++++++++++++++++++

On **Global/Group Connections**, click **Edit Details** on the connection. The saved key stays as it is unless you type a new one.

The **API Format** cannot be changed after the connection is created. To use the other one, add a new connection.

If the test fails
+++++++++++++++++

The message tells you which address was called and why it failed.

.. list-table::
   :header-rows: 1
   :widths: 42 58

   * - The message says
     - What to do
   * - This provider asks for an API key
     - Paste the key in **API Key** and test again.
   * - The address is right; check the API key
     - Copy the key again from the provider. It may be incomplete, expired or turned off.
   * - The model ... is not available there
     - Pick a model from the **Model Name** list.
   * - Could not reach ...
     - Check that the server is running. If the address has ``localhost`` but the model runs on another machine, use that machine's name or IP address.
   * - Could not reach ..., and Sparkflows runs in **Docker**
     - Inside Docker, ``localhost`` is the container. For a model on the same computer, use ``http://host.docker.internal:11434`` with Docker Desktop.
   * - Could not reach ..., and the model runs on another machine
     - Open the port in that machine's firewall. **Ollama** accepts only its own machine by default: start it with ``OLLAMA_HOST=0.0.0.0``. In **LM Studio**, turn on **Serve on Local Network**.
   * - The server is there but has no OpenAI-compatible (or Anthropic-compatible) API at this address
     - Paste the address from the provider's documentation. If it ends in ``/v1/messages``, choose **Anthropic-compatible**. If it ends in ``/chat/completions``, choose **OpenAI-compatible**.
   * - ... failed (429)
     - You reached the provider's limit. Wait a little, or choose another model or plan.
   * - The test passes, but agents on **vLLM** never use their tools
     - Start vLLM with ``--enable-auto-tool-choice`` and the ``--tool-call-parser`` for your model.
