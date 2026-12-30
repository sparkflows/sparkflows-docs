Overview
========

A Sparkflows chat assistant answers questions in everyday language. You build it in a project, choose the AI model it runs on, and tell it where to look for answers: in your documents or in your database. No code is needed.

To build one, see :doc:`/user-guide/chatbot/chat-assistant-features`.

What You Can Build
------------------

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Type
     - What it does
   * - Unstructured
     - Answers questions about documents, such as policies, manuals and reports. The documents are stored in a vector database, which finds the parts that fit the question.
   * - Structured
     - Answers questions about the tables of a database. It turns the question into SQL, runs it and shows the result as text, a table or a graph. It works with MySQL, PostgreSQL and other databases that you reach through JDBC.
   * - Agentic
     - Sends the questions to an agent you built in Sparkflows, which can also use tools to carry out tasks. See :doc:`/agentic-ai-guide/quick-start/agent-chatbot`.

Sample Answers
--------------

**From a database**

The user asks for the total sales by category and quarter. The assistant answers with a table, a graph and a short summary.

.. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/structured-chat2.png
   :alt: Answer from a database with a sales table, a bar chart and three findings
   :width: 100%

**From documents**

The user asks about the vacation policy. The answer ends with the file and the pages it came from.

.. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/unstructured-chat.png
   :alt: Answer about a vacation policy with the file name and page numbers below it
   :width: 100%

Key Features
------------

* **Your choice of model:** use a Gen AI connection to OpenAI, Azure OpenAI or Amazon Bedrock.
* **Topics:** users group their chats by topic. Each user sees only their own topics.
* **Files in the chat:** you can let users add files and ask about them.
* **Ready-made prompts:** you can offer up to five questions that users pick with one click.
* **System prompt:** you set the tone, the limits and the style of the answers.

Where It Helps
--------------

* **Financial services:** questions about credit analysis, loan rules and compliance documents.
* **Healthcare:** questions about medical documents, hospital procedures and patient guides.
* **IT support:** troubleshooting steps and answers from technical documents.
* **Legal:** finding the right passage in long legal documents.

Why Use Your Own Assistant
--------------------------

* **Better answers:** the assistant works from your own documents and data, so it guesses less than a general chatbot.
* **Current information:** a structured assistant reads the database each time someone asks a question.
* **Control over your data:** Sparkflows can run on your own servers, which helps you meet rules such as GDPR and HIPAA. The questions and the data needed for an answer go to the AI model you connect, so choose one your company allows.
* **Control over cost:** you choose the model for each assistant.

.. note::

   AI answers can be wrong. Check important answers against the source.
