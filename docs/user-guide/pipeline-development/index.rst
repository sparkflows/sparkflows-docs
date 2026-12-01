
Pipeline
====

Sparkflows enables users to create Pipelines. With pipelines, multiple workflows can be scheduled to be executed either sequentially or parallely. This provides the user to automate the data processing and modeling.

Sparkflows can execute the pipelines with or without Apache Airflow.

With Apache Airflow, Sparkflows supports many different kinds of nodes/tasks in the Pipeline.

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`pipeline-overview`

   .. grid-item-card:: :doc:`configure-pipeline`

   .. grid-item-card:: :doc:`create-pipeline`

   .. grid-item-card:: :doc:`convert-emr-pipelines-to databricks`

   .. grid-item-card:: :doc:`/user-guide/pipeline-development/nodes/index`

   .. grid-item-card:: :doc:`/user-guide/pipeline-development/emr-serverless-nodes/index`

   .. grid-item-card:: :doc:`/user-guide/pipeline-development/databricks-nodes/index`

   .. grid-item-card:: :doc:`/user-guide/pipeline-development/snowflake-nodes/index`

   .. grid-item-card:: :doc:`execute-pipeline`

   .. grid-item-card:: :doc:`retry-pipeline`

   .. grid-item-card:: :doc:`schedule-pipeline`

   .. grid-item-card:: :doc:`import-export-pipeline`

   .. grid-item-card:: :doc:`pipeline-history`

   .. grid-item-card:: :doc:`pipeline-troubleshoot`

   .. grid-item-card:: :doc:`execute-workflow`

   .. grid-item-card:: :doc:`configure-yaml-and-variables`

   .. grid-item-card:: :doc:`macros`

   .. grid-item-card:: :doc:`invoke_azure_functions`

   .. grid-item-card:: :doc:`ec2-instance-node`


.. toctree::
   :hidden:

   pipeline-overview.rst
   configure-pipeline.rst
   create-pipeline.rst
   convert-emr-pipelines-to-databricks.rst
   nodes/index.rst
   emr-serverless-nodes/index.rst
   databricks-nodes/index.rst
   snowflake-nodes/index.rst
   execute-pipeline.rst
   retry-pipeline.rst
   schedule-pipeline.rst
   import-export-pipeline.rst
   pipeline-history.rst
   pipeline-troubleshoot.rst
   execute-workflow.rst
   configure-yaml-and-variables.rst
   macros.rst
   invoke_azure_functions.rst
   ec2-instance-node.rst 
