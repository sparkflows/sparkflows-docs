Connect an LLM
==============

An agent needs an **LLM**: the AI model that reads your question and writes the
answer, such as GPT, Claude or Gemini. You connect it once, and every agent can
use it.

Which LLM do you want to use?
-----------------------------

Pick one card and follow its page. **You need only one.**

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :octicon:`gift` I don't have one yet
      :link: /connect-llm/google-gemini
      :link-type: doc
      :columns: 12

      Start with **Google Gemini**. It has a free tier, and you only need a
      Google account.

   .. grid-item-card:: :octicon:`key` OpenAI
      :link: /connect-llm/openai
      :link-type: doc

      You have, or can create, an API key at OpenAI for GPT models.

   .. grid-item-card:: :octicon:`key` Anthropic (Claude)
      :link: /connect-llm/anthropic
      :link-type: doc

      You have, or can create, an API key at Anthropic for Claude models.

   .. grid-item-card:: :octicon:`server` My own or my company's server
      :link: /connect-llm/self-hosted
      :link-type: doc

      The model runs on Ollama, vLLM, LM Studio or another server, or behind a
      company gateway.

   .. grid-item-card:: :octicon:`globe` Open models online
      :link: /connect-llm/open-models-online
      :link-type: doc

      Use Nemotron, GPT-OSS and others through **OpenRouter** or **Groq**. Free
      to start.

   .. grid-item-card:: :octicon:`cloud` Azure OpenAI
      :link: /connect-llm/azure-openai
      :link-type: doc

      Your company runs GPT models in its own Azure account.

   .. grid-item-card:: :octicon:`cloud` Amazon Bedrock
      :link: /connect-llm/amazon-bedrock
      :link-type: doc

      Your company uses Claude, Titan or other models through AWS.

How they compare
----------------

.. list-table::
   :header-rows: 1
   :widths: 30 22 48

   * - Option
     - Cost
     - Where your questions go
   * - :doc:`Google Gemini </connect-llm/google-gemini>`
     - Free tier, then paid
     - Google
   * - :doc:`OpenAI </connect-llm/openai>`
     - Paid
     - OpenAI
   * - :doc:`Anthropic </connect-llm/anthropic>`
     - Paid
     - Anthropic
   * - :doc:`Open models online </connect-llm/open-models-online>`
     - Free models, with limits
     - The provider you choose
   * - :doc:`Self-hosted </connect-llm/self-hosted>`
     - Your own hardware
     - They stay on your server
   * - :doc:`Azure OpenAI </connect-llm/azure-openai>` or :doc:`Amazon Bedrock </connect-llm/amazon-bedrock>`
     - Paid through your cloud account
     - Your company's cloud account

What you will do
----------------

The steps are the same for every LLM:

#. **Get the key** from the provider. A server of your own may not need one.
#. **Fill in the form.** In Sparkflows you choose the LLM from this window and
   paste the key.

   .. figure:: /_assets/connect-llm/llm-tab.png
      :alt: The Add Connection window on the LLM tab, with cards for Amazon Bedrock, Anthropic (Claude), Azure OpenAI, Google Gemini, Open model and OpenAI
      :width: 100%

#. **Test and save.** Sparkflows asks the model a short question to check that
   everything works.

Good to know
------------

* **Name it** ``LLM-Connection``. The sample agents and apps look for this name.
* **You need to be an administrator.** If you don't see **Administration** in
  the top bar, ask your administrator to add the connection.
* **To switch to another LLM later,** delete the first ``LLM-Connection`` and
  add the new one with the same name. Two connections cannot share a name.
* **Keep your key private,** like a password. Put it only in the connection,
  never in an agent's instructions.
* **No LLM tab?** Go to **Administration**, then **Configurations**, then
  **Connection**, set ``connection.gen.ai.enabled`` to ``true`` and save.

.. toctree::
   :hidden:

   google-gemini
   openai
   anthropic
   self-hosted
   open-models-online
   azure-openai
   amazon-bedrock
