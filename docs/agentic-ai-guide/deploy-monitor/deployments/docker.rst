Docker
======

Fire runs the runtime as a Docker container, on its own server or on another
Docker host. Click **Deploy** and a container starts and turns **Live** on its
own, usually within 30 seconds. **Stop** removes it.

.. contents:: On this page
   :local:
   :depth: 1

Set up once on the Fire server
------------------------------

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Requirement
     - How
   * - Docker, usable by Fire
     - Docker Desktop on Mac or Windows; Docker Engine on Linux with Fire's user
       in the ``docker`` group (``sudo usermod -aG docker <user>``, then restart
       Fire). If Fire runs in a container, mount the Docker socket into it.
   * - Runtime image
     - ``fireagent-runtime:latest`` by default. Build it on the Fire server (see
       :doc:`setup`), or set ``app.agentRuntime.image`` to a registry image.
   * - Agent runtime token
     - ``app.agentRuntime.apiToken``.
   * - Fire's address for containers
     - Nothing to do for Docker on the Fire machine. For another Docker host, set
       ``app.agentRuntime.fireUrl`` to an address it can reach.
   * - Access for remote callers
     - Open ports 8300 and up in the server's firewall.

The deployment dialog checks all of these every time.

Deploy
------

#. Click **New deployment**, pick the agent and version, and choose **Docker**.
   Nothing else is required. Fire immediately runs **Ready to deploy here?**
   checks from its server.

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/docker-check-green.jpeg
      :alt: Ready to deploy check, all green
      :width: 85%

      All green: Docker runs, the image exists, the port is free, and a test
      container reached Fire

#. If a check fails, the red line explains the fix. **Deploy** stays disabled
   until you fix it and click **Check again** (a **Deploy anyway** link is
   available).

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/docker-port-in-use.jpeg
      :alt: Port already in use, caught before deploying
      :width: 85%

      A port already in use, caught before deploying

#. Click **Deploy**. The panel shows **Starting the runtime** while Fire waits for
   the container to report in.

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/docker-starting.jpeg
      :alt: Starting; the container on the Fire server
      :width: 85%

      Starting; on the Fire server, the container Fire started

#. About 20 seconds later it is **Live** at ``http://localhost:8301`` (8300 +
   deployment number). Create API keys and call it - see
   :doc:`manage-deployments`.

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/docker-live.jpeg
      :alt: Live, with Call it and Look at it yourself
      :width: 85%

      Live, with *Call it* and *Look at it yourself*

Optional settings
-----------------

Under **Change where it runs**:

* **Port** - default 8300 + deployment number.
* **Host callers reach it on** - default ``localhost``; set the server's name or
  IP when callers are on other machines.

A state database is available under **More settings**.

Inspecting the container
------------------------

**Overview** lists ready-to-copy commands to run on the Fire server, for example:

.. code-block:: bash

   docker ps --filter name=agent-deployment-1
   docker logs --tail 50 agent-deployment-1

Under the hood
--------------

* Fire runs ``docker run -d --name agent-deployment-<id> --restart unless-stopped
  -p <port>:8200 --add-host=host.docker.internal:host-gateway`` with the image
  from ``app.agentRuntime.image``.
* The token is passed through a private env-file, never the command line. The
  container is labelled ``sparkflows.agent-deployment`` and restarts after a
  reboot.
* **Stop** runs ``docker stop`` with a 30-second grace period for in-flight calls,
  then ``docker rm``.
* The API-only setting ``dockerHost`` (e.g. ``ssh://user@build-box``) targets
  another Docker host.

If it cannot start
------------------

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Problem
     - What you see
   * - Port already in use
     - Deploy fails at once: *Port 8305 is already in use on the Docker host.*
       No half-made container is left.
   * - Image missing
     - Deploy fails at once: *Docker cannot find the runtime image …*, with how
       to get it.
   * - Docker not running
     - *Docker is not running on the Fire server. Start it and deploy again.*
   * - Runtime crashes at start
     - **Failed** within about a minute, quoting the runtime's error. The
       container is kept for ``docker logs``; **Delete** removes it.
   * - Runtime cannot reach Fire
     - **Deploying, cannot reach Fire** after 45 seconds, with the address it
       tried.
