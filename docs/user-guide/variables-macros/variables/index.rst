Variables
===============

Overview
--------

Sparkflows allows you to define and use variables in various ways.

  * Variables can be defined at workflow level
  * Variables can be defined during workflow execution
  * Variables can be added using a scala node
  * Variables can be defined at the pipeline level
  * Variables can be used in the Pyspark node
  * Variables can be used in Application Connection
  * Variables can be defined at the project, group and global level
  * Variables can be imported using a INI or JSON file
  * Variables can be exported to a JSON file

Order of Precedence
-----------

When a variable is used in a node, below is the order of precedence:

  * Variables defined during execution override the variables at the workflow level
  * Variables defined in Scala/Pyspark node override the previous variables  
  * Variables defined at the project level, then group level and lowest precedence is variables defined at the global level


.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/workflow`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/node`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/pipeline`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/variables-in-wf-and-pipeline`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/spark-configuration`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/application_connection`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/global_or_group-variable`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/project-variable`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/import-variables`

   .. grid-item-card:: :doc:`/user-guide/variables-macros/variables/export-variables`



.. toctree::
   :hidden:

   workflow.rst
   node.rst
   pipeline.rst
   variables-in-wf-and-pipeline.rst
   spark-configuration.rst
   application_connection.rst
   global_or_group-variable.rst
   project-variable.rst
   import-variables.rst
   export-variables.rst
