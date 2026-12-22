Step 2: Connect a Free LLM
==========================

Agents need an LLM to think with. On this page you get a free **Google
Gemini** API key from Google AI Studio and connect Sparkflows to it. The free
tier is enough for everything in this guide, and you don't need to set up
billing.

.. contents:: On this page
   :local:
   :depth: 1

Create a project in Google AI Studio
------------------------------------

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
-------------------------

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

Add the connection in Sparkflows
--------------------------------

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

To use OpenAI, Anthropic, Azure OpenAI or Amazon Bedrock instead, see
:doc:`/agentic-ai-guide/quick-start/model-connections`.

Next: sample agents
-------------------

:doc:`/getting-started-on-your-computer/load-sample-agents`: load a
ready-made agent and run it.
