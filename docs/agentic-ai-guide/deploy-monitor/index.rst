Deploy and Monitor
==================

Deploy and Monitor covers taking an agent from testing to production: evaluating its quality,
making it available to users and systems, and monitoring its behavior once it is live.

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :octicon:`upload` Deploy Agents
      :link: /agentic-ai-guide/deploy-monitor/deploy-agents
      :link-type: doc

      Ways to make an agent available, deployment status, moving agents between environments, and a pre-deployment checklist.

   .. grid-item-card:: :octicon:`container` Agent Runtime Deployment
      :link: /agentic-ai-guide/deploy-monitor/deployments/index
      :link-type: doc

      Run an agent as a standalone service (Self-managed, Docker, Kubernetes or Google Cloud Run) that other software calls with an API key.

   .. grid-item-card:: :octicon:`checklist` Evaluate Agents
      :link: /agentic-ai-guide/deploy-monitor/evaluate-agents
      :link-type: doc

      Evaluating agents using run traces, execution analytics and a test set.

   .. grid-item-card:: :octicon:`pulse` Monitor & Govern
      :link: /agentic-ai-guide/deploy-monitor/monitor-govern
      :link-type: doc

      Monitoring agents in production through runs, traces, token costs and approvals, with periodic governance reviews.

.. toctree::
   :hidden:

   deploy-agents.rst
   deployments/index
   evaluate-agents.rst
   monitor-govern.rst
