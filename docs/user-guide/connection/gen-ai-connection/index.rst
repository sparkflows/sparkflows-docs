LLM Connections
===============

An LLM connection lets agents, chatbots, apps and GenAI nodes use a language
model. An administrator creates it once under **Administration**, then
**Global/Group Connections**, and everyone can choose it by name.

To set one up step by step, see :doc:`/connect-llm/index`.

If you don't see LLM connections in Sparkflows, go to **Administration**, then
**Configurations**, then **Connection**, set ``connection.gen.ai.enabled`` to
``true`` and save.

More details
------------

.. toctree::
   :maxdepth: 1

   open-model-connections.rst
   self-hosted-models.rst
   gemini.rst
   anthropic.rst
   azure.rst
   open-ai.rst
   bedrock.rst
   nvidia.rst
   databricks-llm.rst
   palm-api.rst
