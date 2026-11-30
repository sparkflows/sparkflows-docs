Troubleshooting and Reference
=============================

.. contents:: On this page
   :local:
   :depth: 1

Troubleshooting
---------------

.. list-table::
   :header-rows: 1
   :widths: 30 30 40

   * - Symptom
     - Usual cause
     - Fix
   * - *An administrator needs to set the Agent runtime token*
     - No token set
     - Set ``app.agentRuntime.apiToken``.
   * - Stuck on **Waiting for runtime**
     - Not started, or cannot reach Fire
     - Start it; check its log for *cannot report in*; set
       ``app.agentRuntime.fireUrl`` to an address that machine can reach.
   * - ``No module named fireagent``
     - That Python lacks Fire's engine
     - Run it on the Fire server, or use the Docker command.
   * - **Runtime key not accepted**
     - Old command, or the token changed
     - Restart with the command shown now.
   * - Red line under **Ready to deploy here?**
     - Something missing on the Fire server
     - Do what the line says, then **Check again**.
   * - Docker or Kubernetes: **Failed**, *It did not start*
     - Port taken, image missing or not pullable, runtime crashing
     - Follow the message, then deploy again.
   * - **Deploying, cannot reach Fire**
     - Fire's address does not work from the runtime
     - Set ``app.agentRuntime.fireUrl`` to an address it can reach.
   * - Cloud Run: *may not read the runtime image*
     - Missing Artifact Registry Reader
     - Grant it on the repository.
   * - Cloud Run stuck on **Deploying**, *cannot reach Fire*
     - Fire is not reachable from the internet
     - Set a public HTTPS address in ``fireUrl``.
   * - Caller gets ``401``
     - Wrong, missing or revoked key
     - Create a new key; send it as ``X-API-Key``.
   * - **Live, lost contact**
     - Runtime down or cut off
     - Check the process, container or pod. It recovers once reports resume.

Good to know
------------

* **One agent, many deployments.** Each deployment pins its own version, so an
  agent can run several versions in several places at once.
* **Saving does not deploy.** Saving in the editor does not create a version;
  deploying *the agent as saved now* does. Use **Run another version** to put a
  change live.
* **No direct browser calls.** Browser cross-origin rules block calls from web
  pages on other sites. Servers, scripts and backends are fine; put a backend in
  front for web pages.
* **Paused runs need a state database.** A run waiting for approval lives in
  memory unless the deployment has a PostgreSQL state database.
* **A runtime Fire cannot reach still serves calls,** as long as ``fireUrl`` is
  correct, but live run views and approval resumption will not work. For real
  use, run it where Fire can reach it.
* **Rotating the token** is just changing the setting. Fire restarts its own
  engine; Docker, Kubernetes and Cloud Run deployments must be redeployed, and
  Self-managed runtimes need their new command (they show **Runtime key not
  accepted** until then).
* **Deploy to Vertex AI**, the older one-click option on an agent, is a separate
  feature: it runs the agent inside Google's Reasoning Engine for Fire's own use,
  without an address, keys or the Deployments page.

Settings
--------

.. list-table::
   :header-rows: 1
   :widths: 40 25 35

   * - Setting
     - Default
     - Purpose
   * - ``app.agentRuntime.apiToken``
     - empty
     - Agent runtime token (encrypted)
   * - ``app.agentRuntime.fireUrl``
     - empty (base of ``app.postMessageURL``)
     - Fire's address for runtimes
   * - ``app.agentRuntime.image``
     - ``fireagent-runtime:latest``
     - Image for Docker, Kubernetes and Self-managed Docker
   * - ``app.agentRuntime.helmChart``
     - empty
     - Helm chart for Kubernetes
   * - ``app.agentRuntime.gcp.image`` / ``.gcp.serviceAccount``
     - empty
     - Cloud Run image and runtime account
   * - ``gcp.json.keyFile``, ``gcp.projectId``, ``gcp.location``
     - -, -, ``us-central1``
     - Fire's Google identity and defaults

Deployment API (signed-in users)
--------------------------------

All paths are under ``/api/v1/agent-deployments``.

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Call
     - Purpose
   * - ``POST /``
     - Create: ``{agentId, environment, versionNo?, name?, settings?}``;
       ``environment`` is ``self-managed``, ``docker``, ``kubernetes`` or
       ``cloud-run``
   * - ``GET /?projectId=``
     - A project's deployments
   * - ``GET /{id}``
     - One deployment, with start commands and inputs
   * - ``POST /{id}/stop`` · ``DELETE /{id}``
     - Stop; delete a stopped or failed one
   * - ``POST /{id}/version``
     - ``{versionNo}`` to update or roll back
   * - ``GET /{id}/runs`` · ``GET /{id}/events``
     - Runs; history
   * - ``GET|POST /{id}/keys`` · ``DELETE /{id}/keys/{keyId}``
     - List, create (key shown once), revoke
   * - ``GET|PUT /{id}/alerts`` · ``POST /{id}/alerts/test``
     - Alert targets; test alert

Runtime API (callers)
---------------------

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Call
     - Purpose
   * - ``POST /invoke`` + ``X-API-Key``
     - ``{"inputs": {…}, "wait": true|false}``
   * - ``GET /invoke/{run_id}`` + ``X-API-Key``
     - A run's status and outputs
   * - ``GET /health``, ``GET /ready``
     - Health checks; no key needed

Runtime environment variables
-----------------------------

.. list-table::
   :header-rows: 1
   :widths: 35 65

   * - Variable
     - Meaning
   * - ``FIREAGENT_DEPLOYMENT_ID``
     - Which deployment this runtime serves
   * - ``FIREAGENT_FIRE_URL``
     - Fire's address, as the runtime reaches it
   * - ``FIREAGENT_PUBLIC_URL``
     - The address callers use (shown in Fire)
   * - ``FIREAGENT_API_TOKEN``
     - The token, or a Self-managed deployment's runtime key
   * - ``FIREAGENT_STATE_DB``
     - Optional PostgreSQL URL for paused runs

Timings
-------

.. list-table::
   :header-rows: 1
   :widths: 60 40

   * - Event
     - Timing
   * - Runtime reports in
     - Every 20 s
   * - **Lost contact** shown
     - After 90 s of silence
   * - Fire-started deployment fails if it never reports in
     - 10 min
   * - Revoked key refused
     - Within a few seconds
   * - Failed-run alerts
     - At most one per 10 min
   * - Cloud Run removes an idle instance
     - About 15 min after the last call
