Setup and Runtime Image
=======================

An administrator configures deployments once. Docker, Kubernetes and the
Self-managed Docker command also need the runtime image.

.. contents:: On this page
   :local:
   :depth: 2

Administrator settings
----------------------

All settings live in **Administration > Configuration**; search for
``agentRuntime``.

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Setting
     - When and how to set it
   * - ``app.agentRuntime.apiToken``
     - **Required.** The agent runtime token. Use any long random value, for
       example the output of ``openssl rand -hex 32``. Fire stores it encrypted
       and shows it masked. Until it is set, **Deploy** reports that an
       administrator must set it. If ``fire-ui`` runs with
       ``FIREAGENT_API_TOKEN`` in its environment, that value wins.
   * - ``app.agentRuntime.fireUrl``
     - Fire's address as seen by runtimes. Needed when a runtime runs on a
       different machine than Fire, for example ``http://74.249.52.2:8080``.
       When empty, Fire uses its callback address (often ``localhost``) and
       converts it automatically for Docker, kind, Docker Desktop and minikube on
       Fire's own machine.
   * - ``app.agentRuntime.image``
     - The runtime image (default ``fireagent-runtime:latest``). It must exist
       where it runs, or be pullable from there.

Docker, Kubernetes and Cloud Run need a little more on the Fire server; see the
*Set up once* list on each environment's page. For Docker and Kubernetes the
**New deployment** dialog checks the setup before every deployment.

Permissions
-----------

.. list-table::
   :header-rows: 1
   :widths: 65 35

   * - Action
     - Requires
   * - See deployments, their runs, history and keys
     - **Read** on the project
   * - Deploy, stop, delete, switch versions, create or revoke keys, set alerts
     - **Execute** on the project
   * - See a Self-managed start command with its key
     - **Execute** (read-only users see a placeholder)
   * - Set the token and other settings
     - **Administrator**

Getting the runtime image
-------------------------

The runtime image is a container image of Fire's agent engine with its node
catalogue. Sparkflows does not publish one yet, so build it from source once per
Fire version.

Prerequisites
~~~~~~~~~~~~~

* The ``fire`` and ``fire-ui`` source folders side by side, on the same branch or
  release as the Fire you run.
* Docker with ``buildx`` (included in Docker Desktop).
* About 4 GB of free disk (the image is about 1.8 GB) and about 5 minutes.
* Internet access to Docker Hub and PyPI.

Build
~~~~~

.. code-block:: bash

   fire/fireagent/docker/build.sh fireagent-runtime:latest

The script builds the engine into wheels, installs the versions pinned in
``fire/python-env/requirements-3.11.lock``, verifies the imports and loads the
image into your local Docker. Without a name it tags
``fireagent-runtime:<engine version>``; retag it or set
``app.agentRuntime.image`` to that name.

.. tip::

   A ``ReadTimeoutError … files.pythonhosted.org`` is a slow-network PyPI
   timeout. Run the same command again.

Make it available where it runs
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Target
     - What to do
   * - Docker on the Fire server
     - Build it there. Nothing else.
   * - Another machine (e.g. an x86 server, built on a Mac)
     - Build for that CPU, push to a registry, and set
       ``app.agentRuntime.image``:

       .. code-block:: bash

          PLATFORM=linux/amd64 fire/fireagent/docker/build.sh registry.example.com/fireagent-runtime:1.0.0
          docker push registry.example.com/fireagent-runtime:1.0.0
   * - Kubernetes
     - Push to a registry the nodes can pull from and set
       ``app.agentRuntime.image``. For a private registry, add a pull secret:

       .. code-block:: bash

          kubectl -n sparkflows-agents patch serviceaccount default \
            -p '{"imagePullSecrets":[{"name":"regcred"}]}'
   * - kind cluster on your machine
     - kind cannot pull from your Docker; load the image (about 90 seconds):

       .. code-block:: bash

          kind load docker-image fireagent-runtime:latest --name <cluster>
   * - Google Cloud Run
     - Build in Google Cloud with
       ``fire/fireagent/docker/cloud-build.sh PROJECT REGION sparkflows TAG`` and
       set ``app.agentRuntime.gcp.image``. See :doc:`cloud-run`.

Keep it in step with Fire
~~~~~~~~~~~~~~~~~~~~~~~~~

The runtime should run the same engine and node catalogue as the Fire that
deploys it. After upgrading Fire, rebuild the image from the matching source,
preferably under a new tag (``fireagent-runtime:1.1.0``), and update
``app.agentRuntime.image``. New deployments use the new image; running ones keep
theirs until redeployed.

Verify
~~~~~~

.. code-block:: bash

   docker image inspect fireagent-runtime:latest --format '{{.Created}} {{.Architecture}} {{.Size}}'

Alternatively, open **New deployment** and choose **Docker** or **Kubernetes**:
the readiness check reports whether the image is available.
