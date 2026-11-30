Using and Managing Deployments
==============================

Once a deployment is **Live**, give callers keys, call it, monitor it and move it
between versions.

.. contents:: On this page
   :local:
   :depth: 1

Create API keys
---------------

Open **API keys**, name the key after its caller (e.g. *Checkout service*,
*Partner team*), and click **New API key**. Copy it immediately - Fire stores
only a fingerprint and cannot show it again. One key per caller lets you revoke
one without affecting others.

Call the agent
--------------

On **Overview**, **Call it** lists the agent's inputs and provides a working
``curl`` command. Every input is optional; omitted inputs use the agent's saved
values.

.. figure:: ../../../_assets/agentic-ai-guide/deploy/call-it.jpeg
   :alt: Call it, with the agent's inputs
   :width: 85%

   *Call it*, with the agent's inputs

.. figure:: ../../../_assets/agentic-ai-guide/deploy/call-request-response.jpeg
   :alt: A caller's request and the agent's answer
   :width: 85%

   A caller's request and the agent's answer

Calling from code
~~~~~~~~~~~~~~~~~

LLM-based agents can take 10-30 seconds, so the asynchronous style
(``"wait": false``) is safer:

.. code-block:: python

   import requests, time

   AGENT, KEY = "http://agent-host:8301", "fadk_…"

   r = requests.post(f"{AGENT}/invoke", headers={"X-API-Key": KEY},
                     json={"inputs": {"order_id": "A-9001", "amount": "310.00"},
                           "wait": False}).json()

   while True:
       run = requests.get(AGENT + r["status_url"], headers={"X-API-Key": KEY}).json()
       if run.get("finished"):
           break
       time.sleep(3)

   print(run["status"], run["outputs"])

Omit ``"wait": false`` to block until the answer is ready, which is fine for
quick agents.

.. list-table:: Response codes
   :header-rows: 1
   :widths: 12 88

   * - Code
     - Meaning
   * - ``200``
     - Done. ``status`` is ``completed`` or ``failed``; results are in
       ``outputs``.
   * - ``202``
     - Accepted (asynchronous). Poll ``status_url``.
   * - ``401``
     - Missing, wrong or revoked key.
   * - ``429``
     - Too busy. Retry after ``Retry-After`` seconds.
   * - ``503``
     - The deployment is stopped.

``GET /health`` and ``GET /ready`` need no key - useful for load balancers and
uptime checks.

Monitor
-------

* **Runs** and **History** show every call and lifecycle event.
* **Alerts** takes email addresses and a webhook (Slack-style works). You are
  notified when a deployment fails, loses contact (once, not every 20 seconds),
  recovers, and - if enabled - when runs start failing (at most once every 10
  minutes). Use **Send test alert** to verify.

Update or roll back the version
-------------------------------

Editing the agent does not change what is deployed. When a new version is ready,
select it under **Run another version** and click **Update** (or **Roll back**
for an older one). No restart, same address, same keys - the next call uses it.

.. figure:: ../../../_assets/agentic-ai-guide/deploy/version-switch.jpeg
   :alt: The same order after switching to version 2
   :width: 85%

   The same order that got *review* on version 1 is blocked on version 2

Revoke a key
------------

Click **Revoke** on a key under **API keys**. Within seconds that caller gets
``401``; other keys keep working.

.. figure:: ../../../_assets/agentic-ai-guide/deploy/revoked-key.jpeg
   :alt: A revoked key gets 401
   :width: 85%

   A revoked key gets 401; the other key still works

Redeploy, stop and delete
-------------------------

* For different settings (another port, more replicas, another environment),
  deploy again. Deployments are independent - v3 can run on Docker for testing
  while v2 serves production on Kubernetes.
* **Stop** takes a deployment out of service. Once stopped or failed, **Delete**
  removes it. Its runs stay in history.

Keys and secrets
----------------

Three kinds of secret are kept deliberately separate:

.. list-table::
   :header-rows: 1
   :widths: 22 78

   * - Secret
     - Scope
   * - **Agent runtime token**
     - Owned by the administrator. Used by Fire, its engine and the runtimes it
       starts, always passed privately (env-file, Kubernetes Secret, Secret
       Manager), never on a command line.
   * - **Runtime key**
     - One Self-managed deployment. Derived from the token, embedded in the start
       command, valid only for that deployment's reports and runs, and visible
       only to users who can deploy in the project.
   * - **API key**
     - One caller of one deployment. Shown once, stored as a fingerprint, and
       refused within seconds of being revoked.

Callers never see Fire, and an API key opens only that deployment's ``/invoke``.
The agent runs with whatever connections its version uses, so grant those the
least access that works.
