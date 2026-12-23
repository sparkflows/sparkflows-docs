LLM Connections
===============

An LLM connection lets agents, chatbots, apps and GenAI nodes use a language
model. An administrator creates it once under **Administration**, then
**Global/Group Connections**, and everyone can choose it by name.

Not sure which one to create? Start with :doc:`/connect-llm/index`.

Set up a connection
-------------------

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Your model
     - Steps
   * - OpenAI
     - :doc:`/connect-llm/openai`
   * - Anthropic (Claude)
     - :doc:`/connect-llm/anthropic`
   * - Google Gemini
     - :doc:`/connect-llm/google-gemini`
   * - Azure OpenAI
     - :doc:`/connect-llm/azure-openai`
   * - Amazon Bedrock
     - :doc:`/connect-llm/amazon-bedrock`
   * - OpenRouter, Groq and other online providers
     - :doc:`/connect-llm/open-models-online`
   * - Your own server or a company gateway
     - :doc:`/connect-llm/self-hosted`

If you don't see LLM connections in Sparkflows, go to **Administration**, then
**Configurations**, then **Connection**, set ``connection.gen.ai.enabled`` to
``true`` and save.

More details
------------

.. toctree::
   :maxdepth: 1

   open-model-connections.rst
   self-hosted-models.rst
   nvidia.rst
   databricks-llm.rst
   palm-api.rst
