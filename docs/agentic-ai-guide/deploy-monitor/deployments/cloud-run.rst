Google Cloud Run
================

Fire creates a Cloud Run service for the deployment in your Google Cloud project.
You get an ``https://…run.app`` address, the service scales to zero when idle (so
idle costs nothing), and **Stop** deletes the service.

.. contents:: On this page
   :local:
   :depth: 1

How it works
------------

* Fire calls the Cloud Run and Secret Manager APIs directly, as its own Google
  identity: the service-account key in ``gcp.json.keyFile``, or Fire's own
  identity when Fire runs in Google Cloud. No ``gcloud`` is needed on the Fire
  server.
* Secrets (the token and any state database URL) are stored in **Secret
  Manager**. The service reads them by reference, and only the runtime's service
  account is granted access.
* The agent runs as its own service account (**Runs as**). Gemini steps on a
  connection set to Google Cloud (Vertex AI) therefore need **no API key**.
* Callers use the deployment's API keys, not Google logins; Cloud Run's own
  authentication is disabled for the service.
* CPU stays allocated while an instance is alive, so long runs and approvals
  continue after the first response. With minimum instances at 0, an idle
  instance is removed about 15 minutes after the last call and Fire shows
  **Live, idle**.

Set up once per Google project
------------------------------

#. Enable billing, then run:

   .. code-block:: bash

      fire/fireagent/deploy/cloud-run/setup.sh PROJECT REGION

   This enables the required APIs (Cloud Run, Secret Manager, Artifact Registry,
   Cloud Build, Vertex AI, Resource Manager), creates an image repository named
   ``sparkflows``, and creates the runtime service account ``fire-agent-runtime``
   with the *Vertex AI User* role.

#. Build the image in Google Cloud:

   .. code-block:: bash

      fire/fireagent/docker/cloud-build.sh PROJECT REGION sparkflows TAG

#. Grant Fire's own identity (e.g. a service account ``fire-deployer``) these
   roles:

   * Cloud Run Admin
   * Secret Manager Admin
   * Service Account User on the runtime's service account
   * Artifact Registry Reader on the image repository

#. Paste its JSON key into ``gcp.json.keyFile``.

   .. note::

      New Google organizations often block key creation
      (``iam.disableServiceAccountKeyCreation``); you may need that policy lifted
      for the project.

#. In Fire, set ``gcp.projectId``, ``gcp.location``,
   ``app.agentRuntime.gcp.image``, ``app.agentRuntime.gcp.serviceAccount``, and
   Fire's **public HTTPS address** in ``app.agentRuntime.fireUrl``. Cloud Run is
   on the internet, so it cannot report in to a Fire that is not.

Deploy
------

Click **New deployment**, pick the agent and version, choose **Google Cloud
Run**, leave fields empty to use the configured defaults, and click **Deploy**.

.. figure:: ../../../_assets/agentic-ai-guide/deploy/cloud-run-new-deployment.png
   :alt: New deployment, Google Cloud Run
   :width: 60%

   New deployment, Google Cloud Run

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Field
     - Purpose (empty uses the default)
   * - **Project, Region**
     - ``gcp.projectId`` and ``gcp.location`` (default ``us-central1``).
   * - **Runs as**
     - ``app.agentRuntime.gcp.serviceAccount``, else the project's default
       compute account.
   * - **Min / Max instances**
     - Default 0 and 1. Min 0 costs nothing idle but the first call after a quiet
       spell is slower; min 1 keeps one instance warm. Max above 1 requires a
       state database.
   * - **CPU / Memory**
     - Default 1 CPU and 2Gi per instance.
   * - **Cloud SQL instance**
     - ``project:region:instance``, when the state database is in Cloud SQL.
   * - **State database**
     - Optional PostgreSQL URL; Fire stores it in Secret Manager.

Expect **Live** in about 40 seconds, or about two minutes the first time an image
is pulled. The panel links to the service and its logs in the Google Cloud
console.

.. figure:: ../../../_assets/agentic-ai-guide/deploy/cloud-run-live.png
   :alt: Live Cloud Run deployment
   :width: 90%

   A Live Cloud Run deployment, with links to the service and its logs

.. figure:: ../../../_assets/agentic-ai-guide/deploy/cloud-run-history.png
   :alt: Cloud Run deployment history
   :width: 90%

   History: deployed, reported in, live, key created

After deploying
---------------

* Callers use the HTTPS address with an API key; nothing else is exposed.
* **Cold start:** the first call after scaling to zero takes about 35 seconds. Set
  **Min instances** to 1 if that matters.
* **Stop** deletes the Cloud Run service and any state-database secret Fire
  created. The shared token secret remains, since other deployments use it.

Example: Gemini with no API keys
--------------------------------

A one-step agent on a Gemini connection set to Google Cloud (Vertex AI), location
``global``, with no API key, went **Live** in 40 seconds and answered questions
by calling Gemini as ``fire-agent-runtime``.

.. tip::

   Use a current Gemini model. Google closes older models to new projects (for
   example, ``gemini-2.5-flash`` returned *not found* on a new project in
   November 2026, while 3.x models worked). **Model Garden** in the Google Cloud
   console shows which models your project can use.
