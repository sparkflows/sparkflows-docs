Kubernetes
==========

Fire installs the ``agent-runtime`` Helm chart for the deployment into any cluster
it can reach - EKS, AKS, GKE, OpenShift, on-premises or a local kind cluster. It
turns **Live** once a pod is up, usually within a minute. **Stop** uninstalls the
release.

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
   * - Helm 3 or later
     - ``brew install helm``, or see the Helm install docs.
   * - ``kubectl`` (recommended)
     - Optional, but lets the dialog list your clusters and explain early why a
       pod cannot start.
   * - Kubeconfig for the cluster
     - In ``~/.kube/config`` of Fire's user, e.g. via
       ``aws eks update-kubeconfig``, ``gcloud container clusters get-credentials``
       or ``az aks get-credentials``. Managed clusters also need their login
       helper installed.
   * - Rights in the namespace
     - Create Deployments, Services and Secrets in ``sparkflows-agents`` (the
       built-in ``edit`` role is enough).
   * - Runtime image the nodes can pull
     - Push it to a registry and set ``app.agentRuntime.image`` (see
       :doc:`setup`). On kind: ``kind load docker-image fireagent-runtime:latest
       --name <cluster>``.
   * - Agent runtime token
     - ``app.agentRuntime.apiToken``.
   * - Fire's address for pods
     - Nothing to do for kind, Docker Desktop or minikube on the Fire machine. On
       a real cluster, set ``app.agentRuntime.fireUrl`` to an address pods can
       reach (server IP, name or internal load balancer).

The Helm chart ships with Fire. The dialog checks all of this every time.

Deploy
------

#. Click **New deployment**, pick the agent and version, and choose
   **Kubernetes**. Select the **Cluster** (from the Fire server's kubeconfig) and
   how callers reach it:

   * **ClusterIP** - callers inside the cluster only.
   * **NodePort** - a port on every node; choose the **Node port** (30000-32767).
   * **LoadBalancer** - your cloud's load balancer.

#. **Ready to deploy here?** checks Helm, the chart, cluster access, namespace
   rights, image availability, the node port and the report-in address. A red
   line explains the fix.

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/k8s-node-port-taken.jpeg
      :alt: Node port already in use
      :width: 85%

      Node port 30081 already used by another service, caught before deploying

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/k8s-check-green.jpeg
      :alt: All checks green
      :width: 85%

      After choosing 30083: all green, and Deploy is enabled

#. Click **Deploy**. **Starting the runtime** shows while Fire installs the
   release and waits for the pod.

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/k8s-starting.jpeg
      :alt: Starting; the pod coming up
      :width: 85%

      Starting; on the Fire server, the pod coming up

#. About 30 seconds later it is **Live**. On a cluster on the Fire machine, a
   NodePort deployment gets ``http://localhost:30083`` automatically; elsewhere,
   set the **Public URL** callers use (node address, load balancer or ingress).

   .. figure:: ../../../_assets/agentic-ai-guide/deploy/k8s-live.jpeg
      :alt: Live, with kubectl and helm commands
      :width: 85%

      Live, with *Look at it yourself*: ``kubectl`` and ``helm`` commands

Dialog fields
-------------

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Field
     - Purpose
   * - **Cluster**
     - Kubeconfig context (default: current). Fire remembers it, so **Stop**
       still works if the current context changes.
   * - **Callers reach it through**
     - ClusterIP, NodePort or LoadBalancer.
   * - **Node port**
     - For NodePort: 30000-32767. On kind, the port must be in the cluster's
       ``extraPortMappings``.
   * - **Public URL**
     - The address callers use; shown as the endpoint.
   * - **More settings**
     - Namespace (default ``sparkflows-agents``), Replicas (default 1; more
       require a state database), State database.

Under the hood
--------------

* Fire runs ``helm upgrade --install agent-deployment-<id> <chart> --namespace
  <ns> --create-namespace`` with a private values file.
* The release contains a Deployment (non-root, readiness and liveness probes,
  35-second graceful stop), a Service, and a Secret holding the token and state
  database URL.
* Kubernetes restarts crashed pods; Fire simply sees them report in again.
* More than one replica needs a state database, because an approval for a paused
  run can reach any replica.

If it cannot start
------------------

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Problem
     - What you see
   * - Cluster unreachable
     - *Fire cannot reach the cluster (kind-x). Check it is running and that the
       kubeconfig of the user Fire runs as works.*
   * - Node port taken
     - *That node port is already used in the cluster.* Fire uninstalls the
       half-made release, so no token Secret is left behind.
   * - Image cannot be pulled
     - **Failed** within about a minute: *the cluster cannot pull the runtime
       image … On kind, load it first: kind load docker-image …*
   * - Runtime keeps crashing
     - **Failed**: *keeps crashing at start (CrashLoopBackOff)*, with the
       ``kubectl … logs`` command to see why.
   * - No rights
     - *The cluster does not let Fire's user do this; give it the edit role in
       the namespace.*
