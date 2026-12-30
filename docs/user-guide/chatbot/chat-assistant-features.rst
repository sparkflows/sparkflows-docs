Chat Assistant
==============

This page shows how to turn on the chat, create a chat assistant and ask it questions. For what an assistant can do, see :doc:`/user-guide/chatbot/introduction`.

**Before you start**

- You need a Gen AI connection to OpenAI, Azure OpenAI or Amazon Bedrock.
- For answers from documents, you need a connection to a Pinecone vector database.
- For answers from a database, you need a MySQL, PostgreSQL or JDBC connection.

Step 1: Turn On the Chat
------------------------

An administrator does this once.

#. Go to **Administration**, open **Configurations** and then **Module**.
#. Search for ``chatbot``, switch **Enable ChatBot** on and click **Save changes**. The name of this setting is ``module.enableChatbot``.

   .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/chat-tab-configuration.png
      :alt: Module settings with Enable ChatBot switched on
      :width: 80%

#. Go to **Administration**, open **User Management** and then the **Role** tab.

   .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/role-list.png
      :alt: Role tab of User Management with the list of roles
      :width: 100%

#. Click the role of the people who will use the chat, search for ``chatbot`` and switch on the permissions:

   - ``chatbot.view`` to see and use chat assistants
   - ``chatbot.modify`` to create and change them

   .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/config2.png
      :alt: A role with the permissions View chatbot and Configure chatbot switched on
      :width: 100%

#. Click **Update role**.

See :doc:`/installation/security/user-groups/user-group-roles-permissions` for more about roles.

Step 2: Create a Chat Assistant
-------------------------------

#. Open your project and click **Chat** in the menu on the left.
#. Click **Create Chat** and choose **Create Chat Assistant**. In a project without any chats, click **Create from Scratch**.

   .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/create-chat-assistant1.png
      :alt: The open Create Chat menu with Create Chat Assistant and Create Agentic Chat Assistant
      :width: 100%

#. Under **Chatbot core**, type a **Name** and choose a **Gen AI connection**. The **Description** is optional.
#. Under **Data source**, choose **Unstructured** for documents or **Structured** for a database, and fill in the fields described below.
#. Under **Prompts**, add instructions and ready-made questions if you want them.
#. Click **Create assistant**.

.. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/create-assistant-form.png
   :alt: Form for a new chat assistant with the name, the Gen AI connection, the data source and the privileges
   :width: 100%

**Fields for unstructured data**

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Field
     - What to enter
   * - Vector DB
     - The connection to the vector database that stores your documents.
   * - Index, Namespace
     - The place in the vector database where the documents are kept.
   * - Chunk size, Overlap
     - How the documents are split. Smaller chunks give more precise answers. The overlap keeps the text between two chunks connected.
   * - Save to database
     - Lets users add files to a topic. The files are stored in the vector database.
   * - Start chat with file
     - Shows a **+** button in the question box, so users can add a file and ask about it.

Without a vector database or a file, the assistant answers only from the model and your system prompt.

**Fields for structured data**

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Field
     - What to enter
   * - Database connection
     - The connection to your database. A connection that can only read is the safest choice.
   * - Database name
     - The database to use.
   * - Table names
     - The tables the assistant may use, separated by commas.
   * - Output SQL
     - Shows the SQL query with each answer.

.. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/structured-chatbot-details.png
   :alt: Form for a structured assistant with the database connection, the database sales and the tables orders and customers
   :width: 100%

**Prompts**

- **System prompt:** instructions for the assistant, for example the tone, the limits and the length of its answers.
- **Predefined prompts:** up to five questions that users can click instead of typing. Click **+ Add prompt** to add one.

Step 3: Add Documents
---------------------

This step is only for assistants with a vector database.

#. In the chat list, click the **Edit Chat** icon (pencil) on the card of the assistant.
#. Under **Source documents**, click **Browse File System** and choose the folder with your documents, or add single files under **Add Files**. The documents are stored in the vector database, and the assistant can use them for its answers.

   .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/edit-chat.png
      :alt: Data source part of the edit page with Source documents, Browse File System and Add Files
      :width: 85%

#. If your users may add files in the chat, check that **Start chat with file** is still on. The edit page can show it as off.
#. Click **Update assistant**.

The other icons on the card let you view, export or delete the assistant. **Import** above the list adds an assistant from an exported file.

.. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/chat-list.png
   :alt: Chat list with one assistant and the icons to view, edit, export and delete it
   :width: 100%

Step 4: Ask a Question
----------------------

#. Click the card of the assistant to open the chat.
#. To group your chats, click **+** next to **Topics**, type a **Topic Name** and click **Create**. If you skip this, your chats go into a topic named **Default**.

   .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/create-topic.png
      :alt: Create New Topic window with the topic name Working hours
      :width: 80%

#. Click one of the ready-made questions or type your own.

   .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/chat-start.png
      :alt: Chat page with the topic Paid leave, two ready-made questions and the question box
      :width: 100%

#. Press **Enter** or click the send button. Use **Shift** and **Enter** for a new line.

The answer appears below the question. Click **Copy** to copy it. An answer from documents ends with the files and pages it came from.

.. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/chat-answer.png
   :alt: Answer to a question about paid leave, with the question listed under its topic on the left
   :width: 100%

Step 5: Manage Topics and Chats
-------------------------------

Each question that starts a new chat is listed under its topic. Click it to read the questions and answers again. You only see the topics you created yourself.

- To rename or delete a topic, point at it, click **...** and choose **Rename** or **Delete**.

  .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/rename-delete.png
     :alt: Menu of the topic Paid leave with Rename and Delete
     :width: 50%

- To delete one chat, point at it, click **...** and choose **Delete**.

  .. figure:: ../../_assets/user-guide/machine-learning/generative-ai/chatbot/delete-thread.png
     :alt: Menu of a chat with Delete
     :width: 50%

.. warning::

   Deleting a topic also deletes all chats in it.
