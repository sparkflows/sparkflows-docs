Connect Your Own LLM Server
===========================

Use a model that runs on your computer, on a server in your company, or behind a
company gateway. Your questions stay on machines you control.

Before you start
----------------

Have these three things ready. If someone else runs the server, ask them.

.. list-table::
   :header-rows: 1
   :widths: 22 42 36

   * - You need
     - What it is
     - Example
   * - **The address**
     - The machine's name or IP address, and the port
     - ``http://llm-server:8000``
   * - **The model name**
     - Exactly as the server lists it
     - ``Qwen/Qwen3-32B``
   * - **A key or token**
     - Only if the server asks for one
     - Many servers have none

Which one is yours?
-------------------

.. list-table::
   :header-rows: 1
   :widths: 58 42

   * - Your situation
     - Go to
   * - Nothing is running yet, and you want a model on this computer
     - `A. A model on this computer (Ollama)`_
   * - The model runs on another machine: vLLM, Ollama, LM Studio, LiteLLM or
       llama.cpp
     - `B. A model on another machine`_
   * - You were given a web address and a token, for example for your company's
       AI gateway
     - `C. A company gateway or any other server`_

A. A model on this computer (Ollama)
------------------------------------

**Ollama** is a free program that runs open models on your computer. There is no
key to copy.

#. Download Ollama from `ollama.com/download <https://ollama.com/download>`_,
   install it and open it.

#. Open **Terminal** on a Mac, or **PowerShell** on Windows, and run this
   command. It downloads the Llama 3.2 model, about 2 GB:

   .. code-block:: bash

      ollama pull llama3.2

#. In Sparkflows, go to **Administration**, then **Global/Group Connections**.
   Click **Add Connection**, then **Add Connection For All**.

#. Click the **LLM** tab, then **Open model**, and fill in:

   * **Connection Name**: ``LLM-Connection``
   * **Provider**: **Ollama**
   * **Model Name**: click the box and pick ``llama3.2:latest``

   .. figure:: /_assets/connect-llm/ollama.png
      :alt: The Open model form with the name LLM-Connection, the provider Ollama, no key and the model llama3.2
      :width: 100%

#. Go on to `Test and save`_.

Ollama must be running whenever your agents use it.

.. note::

   Models that fit on a laptop are good for simple questions. They often make
   mistakes when an agent uses tools or reads files, as most sample agents do.
   For those, use a larger model or :doc:`/connect-llm/google-gemini`.

B. A model on another machine
-----------------------------

#. **Check that the Sparkflows machine can reach the server.** On the machine
   where Sparkflows runs, use the server's own address in this command:

   .. code-block:: bash

      curl http://llm-server:8000/v1/models

   A list of models means it works, and it shows the exact model names. If the
   server needs a key, add ``-H "Authorization: Bearer YOUR_KEY"``.

#. In Sparkflows, go to **Administration**, then **Global/Group Connections**.
   Click **Add Connection**, then **Add Connection For All**.

#. Click the **LLM** tab, then **Open model**, and fill in:

   * **Connection Name**: ``LLM-Connection``
   * **Provider**: your server's program, for example **vLLM**
   * **Server URL**: replace ``localhost`` with the machine's name or IP
     address, for example ``http://llm-server:8000``
   * **API Key**: leave it empty if the server has none
   * **Model Name**: click the box and pick your model

   .. figure:: /_assets/connect-llm/vllm.png
      :alt: The Open model form with the provider vLLM, the server URL http://llm-server:8000 and the model Qwen3-32B
      :width: 100%

#. Go on to `Test and save`_.

These are the usual ports. Use your own if they were changed:

.. list-table::
   :header-rows: 1
   :widths: 24 38 38

   * - Server
     - Server URL
     - Key
   * - **Ollama**
     - ``http://<machine>:11434``
     - Not needed
   * - **vLLM**
     - ``http://<machine>:8000``
     - Only if started with ``--api-key``
   * - **LM Studio**
     - ``http://<machine>:1234``
     - Not needed
   * - **LiteLLM**
     - ``http://<machine>:4000``
     - The master key or a virtual key, if one is set up
   * - **llama.cpp**
     - ``http://<machine>:8080``
     - Not needed

C. A company gateway or any other server
----------------------------------------

You were probably given an example request like this one:

.. code-block:: bash

   curl https://ai.my-company.com/v1/chat/completions \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -d '{"model": "my-model", ...}'

Everything the form needs is in it:

#. In Sparkflows, go to **Administration**, then **Global/Group Connections**.
   Click **Add Connection**, then **Add Connection For All**.

#. Click the **LLM** tab, then **Open model**, and fill in:

   * **Connection Name**: ``LLM-Connection``
   * **Provider**: **Other provider or server**, the last one in the list
   * **Server URL**: the address, here
     ``https://ai.my-company.com/v1/chat/completions``
   * **API Key**: the token, here ``YOUR_TOKEN``
   * **Model Name**: type the model, here ``my-model``, and press **Enter**

   .. figure:: /_assets/connect-llm/gateway.png
      :alt: The Open model form with Other provider or server, a company address, a token and the model my-model
      :width: 100%

#. Go on to `Test and save`_.

**API Format** sets itself from a full address: one ending in ``/v1/messages`` is
**Anthropic-compatible**, and one ending in ``/chat/completions`` is
**OpenAI-compatible**.

Test and save
-------------

.. include:: /_includes/llm-test-save.txt

.. include:: /_includes/llm-test-example.txt

If the test fails
-----------------

.. list-table::
   :header-rows: 1
   :widths: 38 62

   * - What you see
     - What to do
   * - *Could not reach ...*, and the address has ``localhost``
     - ``localhost`` means the machine **Sparkflows** runs on, not the one you
       are sitting at. If the model runs elsewhere, use that machine's name or
       IP address.
   * - *Could not reach ...*, and Sparkflows runs in **Docker**
     - Inside Docker, ``localhost`` is the container. For a model on the same
       computer, use ``http://host.docker.internal:11434`` with Docker Desktop.
   * - *Could not reach ...*, and the model runs on another machine
     - Open the port in that machine's firewall. **Ollama** accepts only its own
       machine by default: start it with ``OLLAMA_HOST=0.0.0.0``. In **LM
       Studio**, turn on **Serve on Local Network**.
   * - The model is not available
     - Pick it from the **Model Name** list. On Ollama, ``ollama list`` shows the
       names.
   * - The server asks for a key
     - Paste the key or token you were given in **API Key**.
   * - The test passes, but agents on **vLLM** never use their tools
     - Start vLLM with ``--enable-auto-tool-choice`` and the
       ``--tool-call-parser`` for your model.

For every provider and setting, including an embedding model for Knowledge
search, see
:doc:`/user-guide/connection/gen-ai-connection/open-model-connections`.

.. include:: /_includes/llm-next.txt
