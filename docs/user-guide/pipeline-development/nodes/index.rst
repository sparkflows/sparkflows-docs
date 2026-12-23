EMR Nodes
=========
This page lists the nodes you can add to a pipeline in Sparkflows. The nodes you see in the pipeline editor depend on whether Airflow is turned on.

Without Airflow, the node list has the **Workflow**, **Sticky Note** and **Trigger Next Pipeline** nodes.

* **Workflow** node runs a workflow from your project. You can connect one Workflow node to another to run a series of workflows one after another.

.. note:: The Workflow node is available only when no Airflow server is set up.

Here is a pipeline with three Workflow nodes connected one after another.

.. figure:: ../../../_assets/user-guide/pipeline/create-pipeline-new.png
   :alt: Pipeline editor with three Workflow nodes connected in a row
   :width: 100%

When **Airflow** is turned on, you can add these nodes:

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
