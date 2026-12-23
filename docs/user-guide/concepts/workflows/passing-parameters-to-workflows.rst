Passing Parameters to Workflows
===============================

Parameters let you change the values a workflow uses without editing its nodes. For example, one workflow can filter houses by a minimum price, and you pick the price each time you run it.

Sparkflows runs workflows with spark-submit and passes the parameters to it. You can set parameters in several ways. If the same parameter is set in more than one place, this order decides which value wins, from strongest to weakest:

* Parameters given when you run the workflow.
* Parameters set in the workflow editor.
* Parameters set by a Specify Parameters node in the workflow.
* Parameters that a node creates while the workflow runs.

Setting Parameters in the Workflow Editor
-----------------------------------------

The example below uses a workflow that shows the houses above a minimum price that have at least a given number of bedrooms. The price and the number of bedrooms are parameters.

Workflow
^^^^^^^^

The workflow has three nodes:

* **Housing** reads the Housing dataset.
* **Row Filter** keeps the rows that match the parameters.
* **Print First N Rows** shows the rows that are left.

A **$** sign on a node means that the node uses a parameter.

.. figure:: ../../../_assets/user-guide/passing-parameters/Passing-Parameter/WF.png
   :alt: The workflow editor with the Housing, Row Filter and Print First N Rows nodes, with a $ sign on Row Filter
   :width: 100%

Defining Parameters
^^^^^^^^^^^^^^^^^^^

#. In the workflow editor, click **Add Parameters**. The **Add Description and Parameters** window opens.
#. Under **Parameters**, type a name on the left and its value on the right. Click the plus button to add another row.
#. Click **Save**.

This example has two parameters:

* ``min_price`` with the value 60000
* ``min_bedrooms`` with the value 3

.. figure:: ../../../_assets/user-guide/passing-parameters/Passing-Parameter/DefineParameter.png
   :alt: The Add Description and Parameters window with the min_price and min_bedrooms parameters
   :width: 70%

Using Parameters in a Node
^^^^^^^^^^^^^^^^^^^^^^^^^^

To use a parameter in a node field, write its name as ``${name}``. When the workflow runs, Sparkflows puts the value in its place.

The **Row Filter** node in this example has this **Conditional Expression**:

``price > ${min_price} AND bedrooms >= ${min_bedrooms}``

With the values above, it keeps the houses that cost more than 60000 and have 3 or more bedrooms.

.. figure:: ../../../_assets/user-guide/passing-parameters/Passing-Parameter/RowFilter1.png
   :alt: The Row Filter settings with the condition price > ${min_price} AND bedrooms >= ${min_bedrooms}
   :width: 100%

PySpark nodes can also read the parameters in their code. For example, a PySpark node can get a file path from a parameter and read that file.

Giving Parameters When You Run the Workflow
-------------------------------------------

You can give new values when you run the workflow. These values win over the values set in the workflow editor.

#. Click **Run** next to the workflow. The **Execute Workflow** page opens.
#. On the **Configuration** tab, find **Workflow Parameters**. You can enter the parameters in two ways:

   * **Raw Text**: type them as ``--var name=value``, with a space between each one.

     .. figure:: ../../../_assets/user-guide/passing-parameters/Passing-Parameter/ExecuteWF1.png
        :alt: Workflow Parameters in Raw Text view with --var min_price=80000 --var min_bedrooms=4
        :width: 80%

   * **Key-Value**: type each name in **KEY NAME** and its value in **VALUE DEFINITION**. Click **ADD ROW** to add another one.

     .. figure:: ../../../_assets/user-guide/passing-parameters/Passing-Parameter/ExecuteWF2.png
        :alt: Workflow Parameters in Key-Value view with min_price 80000 and min_bedrooms 4
        :width: 80%

#. Click **Execute**.

Setting Parameters with the Specify Parameters Node
---------------------------------------------------

The **Specify Parameters** node sets parameters inside the workflow. You can find it under **Data-Preparation** > **Control-Structures** in the node list.

#. Add the **Specify Parameters** node to the workflow and double-click it.
#. Click the plus button and type a name under **PARAMETER NAMES** and a value under **PARAMETER VALUES**.

   .. figure:: ../../../_assets/user-guide/passing-parameters/Passing-Parameter/SpecifyParameter.png
      :alt: The Specify Parameters settings with the parameter min_stories set to 2
      :width: 100%

#. Use the parameter in other nodes, for example in the **Conditional Expression** of a **Row Filter** node, such as ``stories >= ${min_stories}``.

You can still give a new value for the parameter when you run the workflow.

A Node Creating a Parameter While the Workflow Runs
---------------------------------------------------

A node can also create a parameter while the workflow runs. The node puts a new variable into the JobContext:

``jobContext.nodeGeneratedParameters.put(variable, count);``

Later nodes can then use it. For example:

* **NodeCount** puts the count of records into a variable in the JobContext.
* **NodeAssert** uses this variable when it checks its expressions.

Passing --var Parameters with spark-submit
------------------------------------------

You can also run a workflow on the cluster with spark-submit. In this case, pass parameters with ``--var``::

    spark-submit    --class fire.execute.WorkflowExecuteFromFile    --master yarn    --deploy-mode client   fire-core-3.1.0-jar-with-dependencies.jar    --postback-url http://<machine>:8080 --job-id 1      --workflow-file kmeans.wf    --var name1=value1  --var  name2=value2

In the workflow, use these parameters as ``$name1`` and ``$name2``. Nodes replace ``$name`` with the value you passed.

For example, pass ``--var id=3`` and use ``id > $id`` in the **Row Filter** node. Sparkflows replaces ``$id`` with ``3``.

Setting --var Parameters for All Jobs
-------------------------------------

You can also set ``--var`` parameters that Sparkflows passes to every job it runs. An administrator sets them in **Administration** > **All Configurations**, in the **app.vars** setting:

.. figure:: ../../../_assets/user-guide/passing-parameters-3.png
   :alt: The app.vars setting in All Configurations, with its description
   :width: 80%

**app.vars** takes a list of ``name=value`` pairs with a space between each pair. Sparkflows passes each pair to the jobs it runs as ``--var name=value``.
