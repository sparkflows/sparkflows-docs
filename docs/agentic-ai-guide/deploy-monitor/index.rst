Deploy and Monitor
==================

Deploy and Monitor covers taking an agent from testing to production: evaluating its quality,
making it available to users and systems, and monitoring its behavior once it is live.

.. panels::
    :container: container-lg pb-3
    :column: col-lg-6 col-md-6 col-xs-12 p-2

    :doc:`/agentic-ai-guide/deploy-monitor/deploy-agents`

    Ways to make an agent available, deployment status, moving agents between
    environments, and a pre-deployment checklist.

    ---

    :doc:`/agentic-ai-guide/deploy-monitor/deployments/index`

    Run an agent as a standalone service (Self-managed, Docker, Kubernetes or
    Google Cloud Run) that other software calls with an API key.

    ---

    :doc:`/agentic-ai-guide/deploy-monitor/evaluate-agents`

    Evaluating agents using run traces, execution analytics and a test set.

    ---

    :doc:`/agentic-ai-guide/deploy-monitor/monitor-govern`

    Monitoring agents in production through runs, traces, token costs and
    approvals, with periodic governance reviews.

.. toctree::
   :hidden:

   deploy-agents.rst
   deployments/index
   evaluate-agents.rst
   monitor-govern.rst
