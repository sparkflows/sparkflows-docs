Connect Google Gemini
=====================

The easiest way to start for free. Google AI Studio gives you a **Google
Gemini** API key with a free tier. You don't need to set up billing.

**You need:** a Google account.

Step 1: Create a project in Google AI Studio
--------------------------------------------

Every Gemini API key belongs to a Google Cloud **project**, so you create a
project first.

#. Go to `Google AI Studio <https://aistudio.google.com/projects>`_ and sign
   in with your Google account. If AI Studio asks you to accept its terms,
   accept them. The **Projects** page opens.

   .. figure:: /_assets/getting-started-laptop/18a1-aistudio-projects.png
      :alt: The Projects page in Google AI Studio with the Create a new project button at the top right
      :width: 90%

   If a project you want to use is already listed, go to Step 2.

#. Click **Create a new project**.

#. In **Name your project**, keep **Gemini Project** or type your own name.
   Click **Create project**.

   .. figure:: /_assets/getting-started-laptop/18a2-aistudio-create-project.png
      :alt: The Create a new project window with the name Gemini Project and the Create project button
      :width: 45%

Step 2: Get your free API key
-----------------------------

#. Click **API Keys** in the left menu, then **Create API key** at the top
   right.

   .. figure:: /_assets/getting-started-laptop/18a-aistudio-api-keys.png
      :alt: The API Keys page in Google AI Studio with the Create API key button at the top right and two keys on the Free tier
      :width: 90%

#. In **Create a new key**, fill in:

   * **Name your key**: ``Sparkflows``, so that you know later what the key is
     for.
   * **Choose an imported project**: pick your project.

   Click **Create key**.

   .. figure:: /_assets/getting-started-laptop/18b-aistudio-create-key.png
      :alt: The Create a new key window with the name Sparkflows, a project chosen and the Create key button
      :width: 45%

#. The new key appears in the list, with **Free tier** under **Billing
   Tier**. Click the copy icon on its row, **Copy API key**, to copy the key.

   .. figure:: /_assets/getting-started-laptop/18c-aistudio-copy-key.png
      :alt: The API keys list with the Copy API key icon on a key's row
      :width: 90%

Step 3: Add the connection
--------------------------

.. include:: /_includes/llm-open-form.txt

3. Click the **LLM** tab, then **Google Gemini**.

#. Fill in these three fields and leave the rest as it is:

   * **Connection Name**: ``LLM-Connection``
   * **Google Api Key**: paste your key
   * **Gemini Chat Model**: open the list and pick a model, for example
     ``gemini-2.5-flash``

   .. figure:: /_assets/connect-llm/gemini.png
      :alt: The Google Gemini connection form with the name LLM-Connection, API key authentication, a key and the chat model gemini-2.5-flash
      :width: 100%

#. On the **Advanced Settings** tab, set **Max Tokens** to ``8192``, so that
   longer answers are not cut off.

Step 4: Test and save
---------------------

.. include:: /_includes/llm-test-save.txt

.. include:: /_includes/llm-test-example.txt

Gemini through Google Cloud (Vertex AI)
---------------------------------------

If your company uses Gemini in its own Google Cloud project, set
**Authentication** to **Google Cloud (Vertex AI)** in Step 3. You don't need an
API key. Fill in:

* **Project**: the Google Cloud project. Leave it empty to use the project
  Sparkflows runs in.
* **Location**: ``global`` serves every current Gemini model. A region such as
  ``us-central1`` keeps requests in that region.
* **Service account key**: a JSON key with the **Vertex AI User** role. Leave it
  empty when Sparkflows runs in Google Cloud.

If the test fails
-----------------

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - The message mentions
     - What to do
   * - *API key not valid*
     - Copy the key again with the copy icon in Google AI Studio.
   * - ``429`` or *quota*
     - You reached the limit of the free tier. Wait and test again, or set up
       billing in Google AI Studio.
   * - The model is not found
     - Pick another model from the list.
   * - A timeout, or the address cannot be reached
     - The Sparkflows server has no internet access to
       ``generativelanguage.googleapis.com``. Ask your network administrator to
       allow it.

.. include:: /_includes/llm-next.txt
