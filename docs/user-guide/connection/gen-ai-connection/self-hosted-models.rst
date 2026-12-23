Self-Hosted Models
==================

.. tip::

   The **Open model** connection does this in one form, with the server's address filled in for you. See :doc:`open-model-connections`. The steps below, with the **OpenAI** and **Anthropic (Claude)** connections, keep working too.

Sparkflows agents and GenAI nodes can use a model that runs on your own server, such as a model served by Ollama, vLLM, llama.cpp or LM Studio, or a hosted service such as DeepSeek or Hugging Face. To connect to it, you create an **OpenAI-compatible** or an **Anthropic-compatible** connection that points to your server:

* An **OpenAI-compatible connection** is an **OpenAI** connection whose **Host URL** points to your server instead of ``api.openai.com``.
* An **Anthropic-compatible connection** is an **Anthropic** connection whose **Endpoint** is **Gateway or proxy** and whose **Gateway URL** points to your server instead of ``api.anthropic.com``.

Which one to create depends on the API your server serves:

.. list-table::
   :widths: 25 35 40
   :header-rows: 1

   * - Your server serves
     - Create
     - Example URL
   * - The OpenAI Chat Completions API
     - OpenAI-compatible connection
     - Ollama: ``http://<host>:11434/v1``

       vLLM: ``http://<host>:8000/v1``
   * - The Anthropic Messages API
     - Anthropic-compatible connection
     - Ollama: ``http://<host>:11434``

Most self-hosted servers, Ollama included, serve the OpenAI API, so the OpenAI-compatible connection is the usual choice.

Services that already offer a compatible API
++++++++++++++++++++++++++++++++++++++++++++

These servers and services already serve a compatible API, so you can connect to them directly. Use the URL below in the connection.

.. list-table::
   :widths: 24 38 38
   :header-rows: 1

   * - Server or service
     - OpenAI-compatible (Host URL)
     - Anthropic-compatible (Gateway URL)
   * - **Ollama**
     - ``http://<host>:11434/v1``
     - ``http://<host>:11434`` (Ollama 0.14.0 or later)
   * - **vLLM**
     - ``http://<host>:8000/v1``
     -
   * - **llama.cpp** (``llama-server``)
     - ``http://<host>:8080/v1``
     -
   * - **LM Studio**
     - ``http://<host>:1234/v1``
     -
   * - **Hugging Face Inference Providers**
     - ``https://router.huggingface.co/v1``, with a Hugging Face token as the API key
     -
   * - **Hugging Face Text Generation Inference (TGI)**
     - ``http://<host>:<port>/v1``
     -
   * - **DeepSeek API**
     - ``https://api.deepseek.com``, with a DeepSeek API key
     - ``https://api.deepseek.com/anthropic``, with a DeepSeek API key

The ports are each server's default; use your own if you changed them. Where the Anthropic column is empty, use the OpenAI-compatible connection. The model names to use are the ones the server or service lists, for example from ``ollama list``, the Hugging Face model page, or the provider's model list.


Before you create the connection
++++++++++++++++++++++++++++++++

Have these values ready:

* **The server URL**, for example ``http://10.0.0.5:11434/v1`` for Ollama.
* **The model name**, exactly as the server lists it, for example ``gemma3:12b``, ``qwen3:8b`` or ``gpt-oss:20b`` for Ollama.
* **An API key or token**, if your server or gateway checks one. Ollama and most local servers accept any value, so you can enter any text, for example ``ollama``.

The model must already be running and answering at that URL; this page covers creating the connection, not serving the model. Gen AI connections must also be enabled, as described in :doc:`index`.

.. note::

   The URL is called from the Sparkflows server, not from your browser. ``http://127.0.0.1`` or ``http://localhost`` works only when the model runs on the same machine as Sparkflows. If it runs on another machine, use that machine's IP address or host name, and make sure the Sparkflows server can reach its port.


Option 1: OpenAI-compatible connection
++++++++++++++++++++++++++++++++++++++

Step 1: Open the connection form (OpenAI)
-----------------------------------------

#. Log in to Sparkflows as an administrator.
#. Go to **Administration > Global/Group Connections**.
#. Click **Add Connection** and choose **Add Connection For All**.

   .. figure:: ../../../_assets/installation/connection/gen-ai/compatible/01-add-connection.png
      :alt: Add Connection For All
      :width: 100%

#. In the **Add Connection** dialog, click the **LLM** tab and choose **OpenAI**. This is the connection type for OpenAI-compatible servers too: what makes it OpenAI-compatible is the **Host URL** you enter in the next step.

   .. figure:: ../../../_assets/installation/connection/gen-ai/compatible/02-llm-tab.png
      :alt: The LLM tab with the OpenAI and Anthropic (Claude) connectors
      :width: 90%

Step 2: Fill in the General tab (OpenAI)
----------------------------------------

* **Connection Name**: A name people will recognize, for example ``Ollama-Gemma3-12B``.
* **Description**: Optional, for example the server and model.
* **Host URL**: Your server's address, not ``api.openai.com``. This is what makes the connection OpenAI-compatible. For example ``http://10.0.0.5:11434/v1``. The base ending in ``/v1``, the full ``.../v1/chat/completions`` address, or a bare ``http://10.0.0.5:11434`` all work: Sparkflows adds ``/v1`` to a bare host.
* **OpenAI API Key / Authorization Token**: The server's token, sent as ``Authorization: Bearer <token>``. For a server that does not check it, such as Ollama, enter any text, for example ``ollama``.
* **OpenAI Chat Model**: Open the list to see the models the server reports. Pick one, or type the exact model name, for example ``gemma3:12b``, and click **Use model "gemma3:12b"** below the box.

.. figure:: ../../../_assets/installation/connection/gen-ai/compatible/03-openai-general.png
   :alt: OpenAI-compatible connection to Ollama: the General tab
   :width: 90%

Step 3: Advanced Settings, optional (OpenAI)
---------------------------------------------

You need these fields only if you use embeddings: knowledge retrieval (RAG) in agents, Knowledge Bases, or embedding nodes. Chat alone does not need them. See :ref:`user-guide/connection/gen-ai-connection/self-hosted-models:Use a self-hosted embedding model` below for each setup.

* **OpenAI Embedding Model**: the embedding model's name on your server, for example ``nomic-embed-text`` on Ollama.
* **OpenAI Embedding Url**: leave it as it is if the embedding model runs on the same server as the chat model. Sparkflows then sends embeddings to the **Host URL**. Change it only when the embedding model runs on another server.

Leave the other advanced fields as they are.

Step 4: Test and save (OpenAI)
------------------------------

#. Click **Next**. The **Preview & Save** step shows the values you entered.
#. Click **Test Connection**. Sparkflows sends a short chat request to the model.
#. When the test succeeds, click **Save**.

   .. figure:: ../../../_assets/installation/connection/gen-ai/compatible/04-openai-preview.png
      :alt: The Preview & Save step with Test Connection and Save
      :width: 90%

If the test fails, the message names the URL that was called:

* **Connection refused or timed out**: the Sparkflows server cannot reach the URL. Check the host, port and firewall.
* **404 or 405**: check the Host URL. For Ollama it is ``http://<host>:11434/v1``.
* **Model not available**: the model name does not match the server. Pick it from the list, or check the server's model list, for example with ``ollama list``.


Option 2: Anthropic-compatible connection
+++++++++++++++++++++++++++++++++++++++++

Use this when your server or gateway serves the Anthropic Messages API (``/v1/messages``), for example Ollama, the DeepSeek API, or an LLM gateway.

Step 1: Open the connection form (Anthropic)
--------------------------------------------

#. Go to **Administration > Global/Group Connections**, click **Add Connection** and choose **Add Connection For All**.
#. Click the **LLM** tab and choose **Anthropic (Claude)**. This is the connection type for Anthropic-compatible servers too: what makes it Anthropic-compatible is choosing **Gateway or proxy** and entering your server's URL in the next step.

Step 2: Fill in the General tab (Anthropic)
-------------------------------------------

* **Connection Name**: For example ``Ollama-Anthropic-Qwen3``.
* **Description**: Optional.
* **Endpoint**: **Gateway or proxy**. **Anthropic API** is for Anthropic's own service at ``https://api.anthropic.com``. The **Gateway URL** and **API Key Header** fields appear once **Gateway or proxy** is chosen.
* **Gateway URL**: Your server's address, for example ``http://10.0.0.5:11434`` for Ollama. Enter it without ``/v1``. A URL ending in ``/v1`` or the full ``.../v1/messages`` address also works: Sparkflows removes the ending.
* **API Key Header**: The header the server reads its token from. **Authorization: Bearer** suits most gateways and Ollama; choose **x-api-key** if your gateway expects it.
* **Anthropic Api Key**: The gateway's token. For a server that does not check it, such as Ollama, enter any text, for example ``ollama``.
* **Anthropic Chat Model**: Pick from the list, or type the exact model name, for example ``qwen3:8b``, and click **Use model "qwen3:8b"** below the box.

.. figure:: ../../../_assets/installation/connection/gen-ai/compatible/05-anthropic-general.png
   :alt: Anthropic-compatible connection to Ollama: Gateway or proxy
   :width: 90%

**Max Tokens** on the **Advanced Settings** tab is optional.

Step 3: Test and save (Anthropic)
---------------------------------

#. Click **Next**. The **Preview & Save** step shows the values you entered.
#. Click **Test Connection**, and when the test succeeds, click **Save**.


Use a self-hosted embedding model
+++++++++++++++++++++++++++++++++

Knowledge retrieval (RAG) turns documents and questions into vectors with an **embedding model**. That model can run on your own server too, as long as the server serves the OpenAI embeddings API (``POST /v1/embeddings``). Ollama, vLLM and llama.cpp all do.

Embeddings go through an **OpenAI** connection. Anthropic-compatible connections are used for chat.

**Case 1: the embedding model runs on the same server as the chat model.** This is the usual Ollama setup, where one server holds both models.

#. On **Global/Group Connections**, click **Edit Details** on your OpenAI-compatible connection and open the **Advanced Settings** tab.
#. Set **OpenAI Embedding Model** to the embedding model's name, for example ``nomic-embed-text``. On Ollama, pull it first with ``ollama pull nomic-embed-text``.
#. Leave **OpenAI Embedding Url** as it is. Sparkflows sends the embeddings to the connection's **Host URL**, for example ``http://10.0.0.5:11434/v1/embeddings``.
#. Click **Next**, then **Update**.

**Case 2: the embedding model runs on another server.** For example, vLLM serves one model per server, so the embedding model often has its own port.

#. On **Global/Group Connections**, click **Edit Details** on your OpenAI-compatible connection and open the **Advanced Settings** tab.
#. Set **OpenAI Embedding Model** to the embedding model's name.
#. Set **OpenAI Embedding Url** to the embedding server, for example ``http://10.0.0.6:8001/v1``. You can enter the ``/v1`` base or the full ``/v1/embeddings`` address.
#. Click **Next**, then **Update**. The connection's API key is sent to both servers.

**Case 3: your chat model uses an Anthropic-compatible connection.** Create a second, OpenAI-compatible connection for the embedding model, as in Case 1 or 2. Then choose that connection as the **Embedding Connection** of your Knowledge Base.

**Where the embedding model is used:**

* **Agents:** when the agent's **Select Connection** is an OpenAI connection, it also supplies the embeddings for knowledge retrieval. The agent's **Embedding Model / Deployment** field can name another model; leave it empty to use the connection's **OpenAI Embedding Model**.
* **Knowledge Bases:** the **Embedding Connection** of the Knowledge Base indexes the uploaded documents. An agent that uses the Knowledge Base searches with the same connection and model.

.. important::

   * **Match the dimension.** Every embedding model produces vectors of a fixed size, for example 768 for ``nomic-embed-text``. The vector index (Pinecone index, pgvector column) and the agent's **Embedding Dimensions** must use that same number. Check the size on the model's page.
   * **Index and search with the same model.** Documents indexed with one embedding model are searched with that same model. If you change the embedding model, index the documents again.


Examples from a working setup
+++++++++++++++++++++++++++++

**Gemma on the Sparkflows server, OpenAI-compatible.** A Gemma 4 12B model served by llama.cpp on the same machine as Sparkflows, so the Host URL is ``http://127.0.0.1:8000/v1``. The chat model name is the one the server reports.

.. figure:: ../../../_assets/installation/connection/gen-ai/compatible/08-gemma-general.png
   :alt: OpenAI-compatible connection to a local Gemma model
   :width: 90%

**Test Connection** on the **Preview & Save** step shows **Connection is valid**:

.. figure:: ../../../_assets/installation/connection/gen-ai/compatible/09-gemma-test.png
   :alt: Test Connection succeeded for the local Gemma model
   :width: 90%

**DeepSeek through a gateway, Anthropic-compatible.** A DeepSeek model, ``deepseek-flash``, reached through a company gateway that serves the Anthropic Messages API. The Endpoint is **Gateway or proxy**, and the Gateway URL is the gateway's full ``.../v1/messages`` address (its host name is blurred in the picture). The test passes in the same way. To call DeepSeek directly instead, enter ``https://api.deepseek.com/anthropic`` and your DeepSeek API key.

.. figure:: ../../../_assets/installation/connection/gen-ai/compatible/06-deepseek-general.png
   :alt: Anthropic-compatible connection to a DeepSeek model through a gateway
   :width: 90%

.. figure:: ../../../_assets/installation/connection/gen-ai/compatible/07-deepseek-test.png
   :alt: Test Connection succeeded for the DeepSeek model
   :width: 90%


Use the connection
++++++++++++++++++

**Agents**

#. Open the agent and double-click each **Agent** step.
#. On **LLM Configuration**, choose the new connection in **Select Connection**.
#. Many self-hosted models, such as Gemma, gpt-oss and Qwen, think before they answer. Set **Reasoning Effort** to **none** for quicker answers.
#. Click **Save**.

**GenAI nodes in workflows**

In nodes such as **LLM Query**, **LLM Document Query** and **LLM Vision Query**, choose the same connection in the node's connection field.

.. note::

   Agents call their tools through the model, and tool calling works best with larger models. If an agent with tools gives wrong or empty answers, try a larger model.
