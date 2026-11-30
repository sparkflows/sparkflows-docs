Agent Runtime Deployment
========================

A deployment lets other software call an agent over HTTP, without anyone opening
Fire. Fire freezes one **version** of the agent and runs it as a small web service
of its own, the **Agent Runtime**. A CRM, a CI pipeline, a nightly script or
another team's backend calls it with an API key and gets the agent's answer back.

Fire still tracks everything: every call shows up as a run, you see the
deployment's health, issue and revoke keys, and switch versions (or roll back)
without a restart.

.. contents:: On this page
   :local:
   :depth: 1

Key terms
---------

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Term
     - Meaning
   * - **Version**
     - A frozen copy of the agent. Editing the agent afterwards does not change it.
   * - **Deployment**
     - One version running somewhere, with its own address, keys and health. An
       agent can have several deployments at once.
   * - **Agent Runtime**
     - The process that runs a deployment: Fire's agent engine in deployment mode.
   * - **API key** (``fadk_…``)
     - Sent by a caller to use one deployment. Create one per caller.
   * - **Agent runtime token**
     - A secret set once by an administrator. Fire and its runtimes use it to
       trust each other.
   * - **Runtime key** (``fadr_…``)
     - A Self-managed deployment's own key, derived from the token. It is already
       in the start command, so nobody handles the token itself.

How it works
------------

.. figure:: ../../../_assets/agentic-ai-guide/deploy/architecture.png
   :alt: Fire, the Agent Runtime and your app
   :width: 90%

   Your app only talks to the runtime. The runtime talks to Fire.

#. **Deploy.** Fire freezes the version. For Docker, Kubernetes and Cloud Run,
   Fire starts the runtime; for Self-managed you start it with a command Fire
   gives you.
#. **Report in.** The runtime reports to Fire every 20 seconds. Fire's reply tells
   it which version to run and which API keys are valid. The first report turns
   the deployment **Live**.
#. **Serve.** An app sends ``POST /invoke`` with a key; the runtime checks the
   key, runs the agent, reports the run to Fire and returns the outputs.
#. **Lost contact.** If reports stop for more than 90 seconds, Fire shows
   **Live, lost contact** and sends an alert.

.. note::

   The runtime must be able to reach Fire, and callers must be able to reach the
   runtime. Fire needs to reach the runtime only to show a run's live progress and
   to resume a run waiting for an approval.

Choosing where to run
---------------------

.. list-table::
   :header-rows: 1
   :widths: 16 21 21 21 21

   * -
     - Self-managed
     - Docker
     - Kubernetes
     - Google Cloud Run
   * - **Who starts it**
     - You, with Fire's command
     - Fire
     - Fire (Helm)
     - Fire (Google's API)
   * - **Where**
     - Any machine that can reach Fire
     - Fire's server or a remote Docker host
     - Any cluster Fire can reach
     - Your Google Cloud project
   * - **Fire needs**
     - Nothing extra
     - ``docker`` CLI
     - ``helm`` + kubeconfig
     - A Google service-account key
   * - **Good for**
     - Locked-down networks, quick trials
     - One server, demos
     - Production on your own cluster
     - Managed, scales to zero, Gemini without keys

**Trying it out:** Self-managed or Docker. **Production on your own
infrastructure:** Kubernetes. **Nothing to manage, or Gemini without keys:**
Cloud Run.

In this section
---------------

.. toctree::
   :maxdepth: 1

   setup
   deployments-page
   self-managed
   docker
   kubernetes
   cloud-run
   manage-deployments
   troubleshooting-reference
