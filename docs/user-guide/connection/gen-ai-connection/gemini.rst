Google Gemini Connection
========================

Use Gemini models with an API key from Google AI Studio, or through Google Cloud.

To set it up, follow the steps in :ref:`Connect an LLM <connect-llm/index:Google Gemini>`. This page covers
the other settings.

Gemini through Google Cloud (Vertex AI)
---------------------------------------

If your company uses Gemini in its own Google Cloud project, set
**Authentication** to **Google Cloud (Vertex AI)**. You don't need an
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
