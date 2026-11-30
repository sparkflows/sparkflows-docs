Self-managed
============

You start the runtime yourself, on any machine: a VM, an on-premises server,
another cloud, or an orchestrator Fire does not know about. Fire records the
deployment, gives you a start command, and monitors the runtime once it reports
in. Fire never starts or stops anything here.

.. contents:: On this page
   :local:
   :depth: 1

How it works
------------

* Each Self-managed deployment gets its own **runtime key** (``fadr_…``), derived
  from the agent runtime token and the deployment number. It is embedded in the
  start command, works only for this deployment, stops working when the
  deployment is deleted, and changes when the token changes.
* The runtime listens on port **8300 + deployment number** by default, clear of
  Fire's own engine on 8200.
* If a runtime reports in with a key Fire does not accept, the deployment shows
  **Runtime key not accepted** along with the correct command.

Requirements
------------

* The agent runtime token is set (see :doc:`setup`).
* If the runtime runs on another machine, ``app.agentRuntime.fireUrl`` must be
  reachable from it.
* The machine has either **Docker** (with access to the runtime image) or a
  **Python** with Fire's ``fireagent`` package - in practice, the Fire server's
  own ``engine-venv``. On any other machine, use the Docker command; the Python
  one fails with ``No module named fireagent``.
* Callers can reach the runtime's port.

Deploy
------

#. Click **New deployment**, pick the agent and version, and choose
   **Self-managed**. No fields are required.

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/self-managed-new-deployment.jpeg
      :alt: New deployment, Self-managed
      :width: 80%

      New deployment, Self-managed

   Optionally, **Change where it runs** sets:

   * **Host callers reach it on** - default ``localhost``; set the machine's
     address if it runs elsewhere (Fire shows this address to callers).
   * **Port** - default 8300 + deployment number.

#. Click **Deploy**. The panel shows **Waiting for you to start the runtime** with
   the start command.

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/self-managed-waiting.jpeg
      :alt: Waiting for the runtime, with the start command
      :width: 80%

      Waiting for the runtime, with the start command ready to copy

#. Choose **Docker** or **Python**, click **Copy**, and run the command on the
   target machine. For deployment #1:

   .. code-block:: bash
      :caption: Docker

      docker run -d --name agent-deployment-1 --restart unless-stopped -p 8301:8200 \
        --add-host=host.docker.internal:host-gateway \
        -e FIREAGENT_DEPLOYMENT_ID=1 \
        -e FIREAGENT_FIRE_URL=http://host.docker.internal:8098 \
        -e FIREAGENT_PUBLIC_URL=http://localhost:8301 \
        -e FIREAGENT_API_TOKEN=fadr_454f…7685 \
        fireagent-runtime:latest

   .. code-block:: bash
      :caption: Python

      FIREAGENT_DEPLOYMENT_ID=1 \
      FIREAGENT_FIRE_URL=http://localhost:8098 \
      FIREAGENT_PUBLIC_URL=http://localhost:8301 \
      FIREAGENT_API_TOKEN=fadr_454f…7685 \
      python -m fireagent 8301

   .. note::

      Inside a container ``localhost`` is the container itself, so the Docker
      command reaches a Fire on the same machine through
      ``host.docker.internal``. ``--add-host`` makes this work on Linux too.

#. Within seconds the runtime reports in and the status turns **Live** with its
   endpoint.

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/self-managed-live.jpeg
      :alt: Live, with its endpoint
      :width: 80%

      Live, with its endpoint

After deploying
---------------

* **Keep the process running.** Docker's restart policy handles this; for Python,
  use a service manager such as ``systemd``.
* Create API keys and start calling it - see :doc:`manage-deployments`.
* Version switches need no restart.
* **Stop** makes the runtime refuse calls, but removing the process or container
  is up to you.

Example: order-risk check
-------------------------

The *Order-Risk-Check* agent (five order fields in; approve, review or block out)
was deployed Self-managed with the Python command and was **Live** in about 20
seconds at ``http://localhost:8301``.

.. list-table::
   :header-rows: 1
   :widths: 55 45

   * - Call
     - Result
   * - Order A-2001: $89, US, long-time customer
     - approve, score 0
   * - Order A-2002: $1,499, Brazil, 3-day-old account, 12 items
     - block, score 110, four reasons
   * - Order A-2003: $750, US, 10-day-old account
     - review, score 50; block after switching to version 2, no restart
   * - Revoked key / stopped deployment
     - ``401`` / *The deployment is stopped*
