EMR Nodes
=========
This document outlines the various nodes that can be added to a Pipeline in Sparkflows.

Various nodes can be added to a Pipeline. Some of them are listed below:

*	**Workflow** node can be added to a Pipeline to execute a Workflow. A Workflow node can be connected to another Workflow node thus forming a series of workflows that can be executed one after another.

.. note:: Workflow node is available only when Airflow Server is not configured.


Below is an example of a Pipeline with multiple Workflows.

.. figure:: ../../../_assets/user-guide/pipeline/create-pipeline-new.png
   :alt: Pipeline
   :width: 60%

Below is a list of nodes available when **Airflow** is enabled:

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`pipeline-bash-operator`

   .. grid-item-card:: :doc:`emr-workflow-operator`

   .. grid-item-card:: :doc:`xml-parser-node`

   .. grid-item-card:: :doc:`s3-sensor-node`

   .. grid-item-card:: :doc:`add-dag-variables`

   .. grid-item-card:: :doc:`create-emr-jobflow`

   .. grid-item-card:: :doc:`add-step-emr-jobflow`

   .. grid-item-card:: :doc:`add-dag-arguments`

   .. grid-item-card:: :doc:`branch-python-operator`

   .. grid-item-card:: :doc:`python-operator`

   .. grid-item-card:: :doc:`emr-terminate`

   .. grid-item-card:: :doc:`empty-operator`

   .. grid-item-card:: :doc:`xml-mapping`

   .. grid-item-card:: :doc:`emr-step-sensor-operator`

   .. grid-item-card:: :doc:`emr-jobflow-sensor`

   .. grid-item-card:: :doc:`trigger-dag-run`


.. toctree::
   :hidden:

   pipeline-bash-operator.rst
   emr-workflow-operator.rst
   xml-parser-node.rst
   s3-sensor-node.rst
   add-dag-variables.rst
   create-emr-jobflow.rst
   add-step-emr-jobflow.rst
   add-dag-arguments.rst
   branch-python-operator.rst
   python-operator.rst
   emr-terminate.rst
   empty-operator.rst
   xml-mapping.rst
   emr-step-sensor-operator.rst
   emr-jobflow-sensor.rst
   trigger-dag-run.rst
