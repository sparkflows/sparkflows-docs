Workflows & Automation
======================

Design workflows on a visual canvas, make them reusable, chain them into pipelines, and run them on a schedule or when an event happens.

Design
------

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :octicon:`workflow` Workflow Designer
      :link: /user-guide/concepts/workflows/index
      :link-type: doc

      Create and run workflows, pass parameters and view the results.

   .. grid-item-card:: :octicon:`checklist` Workflow Wizard
      :link: /user-guide/workflow-wizard/index
      :link-type: doc

      Build data cleaning, visualization, profiling and machine learning workflows with a wizard.

   .. grid-item-card:: :octicon:`sparkle-fill` AI Assistant
      :link: /user-guide/ai-assistant/index
      :link-type: doc

      Describe a workflow or pipeline in plain English and have it built for you.

   .. grid-item-card:: :octicon:`tools` Utility Nodes
      :link: /user-guide/utilities/index
      :link-type: doc

      Send email, decrypt PGP files, call REST services and run stored procedures.

   .. grid-item-card:: :octicon:`git-branch` Control Structures
      :link: /user-guide/control-structures/index
      :link-type: doc

      Run steps in a loop, or only when a condition is met.

   .. grid-item-card:: :octicon:`code` Variables and Macros
      :link: /user-guide/variables-macros/index
      :link-type: doc

      Reuse values across workflows, projects and environments.

   .. grid-item-card:: :octicon:`sliders` Runtime Parameters
      :link: /user-guide/runtime-parameters/index
      :link-type: doc

      Set values when a workflow runs.

Automate
--------

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :octicon:`git-merge` Pipelines
      :link: /user-guide/pipeline-development/index
      :link-type: doc

      Run several workflows in order or in parallel, with or without Apache Airflow.

   .. grid-item-card:: :octicon:`clock` Scheduling
      :link: /user-guide/scheduler/index
      :link-type: doc

      Run workflows and pipelines on a schedule and get alerts.

   .. grid-item-card:: :octicon:`zap` Event Triggers
      :link: /user-guide/scheduler/triggering-workflows-by-event
      :link-type: doc

      Start a workflow when an event arrives on a Kafka topic.

Best practices
--------------

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :octicon:`light-bulb` Workflow Best Practices
      :link: /best-practices/workflows
      :link-type: doc

      Choose nodes that keep a workflow fast.

   .. grid-item-card:: :octicon:`light-bulb` Airflow Best Practices
      :link: /best-practices/airflow
      :link-type: doc

      Keep DAGs short, manage sensors and tune parallelism.

   .. grid-item-card:: :octicon:`light-bulb` MWAA Best Practices
      :link: /best-practices/mwaa
      :link-type: doc

      Separate tenants on Amazon Managed Workflows for Apache Airflow.

For every node you can use in a workflow, see the
`Processors reference <https://sparkflows-processors.readthedocs.io/en/latest/index.html>`_. For the nodes of an agent
flow, see :doc:`/agentic-ai-guide/node-reference`.

.. toctree::
   :hidden:

   Workflow Designer </user-guide/concepts/workflows/index>
   Workflow Wizard </user-guide/workflow-wizard/index>
   AI Assistant </user-guide/ai-assistant/index>
   Utility Nodes </user-guide/utilities/index>
   Control Structures </user-guide/control-structures/index>
   Variables and Macros </user-guide/variables-macros/index>
   Runtime Parameters </user-guide/runtime-parameters/index>
   Pipelines </user-guide/pipeline-development/index>
   Scheduling </user-guide/scheduler/index>
   Event Triggers </user-guide/scheduler/triggering-workflows-by-event>
   Workflow Best Practices </best-practices/workflows>
   Airflow Best Practices </best-practices/airflow>
   MWAA Best Practices </best-practices/mwaa>
