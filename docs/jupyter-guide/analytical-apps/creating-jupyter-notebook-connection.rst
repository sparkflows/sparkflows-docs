Create Jupyter Notebook Connection
==================================

A **Jupyter Notebook** connection tells Sparkflows how to run your notebooks on a
Kubernetes cluster. You need one before you can create an app that runs a Jupyter
notebook.

You can make a connection for:

* **Everyone**: All users can use it.
* **A group**: The users of the group can use it.
* **A project**: Everyone with access to the project can use it.

Before you start
----------------

* **You are an administrator.**
* **You have a Kubernetes cluster** that can reach your Sparkflows server.

Step 1: Turn on Jupyter Notebook
--------------------------------

#. Open **Administration**. On the left, under **Configurations and Connections**,
   click **Configurations**.

#. Click **Connection**.

#. Find **Enable Jupyter Notebook connection** and turn it on. Its full name is
   ``connection.jupyterNotebook.enabled``.

   .. figure:: ../../_assets/jupyter/jupyter_enable.PNG
      :alt: The setting connection.jupyterNotebook.enabled with the value true
      :width: 70%

#. Click **Save changes**.

Step 2: Add the connection
--------------------------

#. In **Administration**, open **Global/Group Connections**.

   .. figure:: ../../_assets/aws/livy/administration.png
      :alt: The Administration page
      :width: 70%

#. Click **Add Connection**, then **Add Connection For All** or **Add Connection
   For Group**.

   .. figure:: ../../_assets/azure/synapse_addconnection.png
      :alt: The Add Connection menu with the choices For All and For Group
      :width: 70%

#. Choose **Jupyter Notebook**. For a group connection, also choose the group.

   .. figure:: ../../_assets/jupyter/jupyter_notebook_connection.PNG
      :alt: Jupyter Notebook in the list of compute connections
      :width: 60%

#. Fill in the **General** tab:

   .. list-table::
      :header-rows: 1
      :widths: 30 70

      * - Field
        - What to enter
      * - Connection Name
        - A name that helps you find the connection.
      * - Description
        - Optional. A few words about the connection.
      * - Postback URL
        - The address where the notebook sends its results, for example
          ``http://sparkflows.example.com:8080/messageFromSparkJob``. If you leave
          it empty, Sparkflows uses its own address.

   .. figure:: ../../_assets/jupyter/add_jupyter_connection_1.png
      :alt: The General tab of the Jupyter Notebook connection
      :width: 60%

   .. note::

      The Kubernetes cluster must be able to reach the **Postback URL**. If not,
      no results appear in Sparkflows.

#. Fill in the **Kubernetes** tab:

   .. list-table::
      :header-rows: 1
      :widths: 30 70

      * - Field
        - What to enter
      * - Path
        - The path of the Kubernetes configuration file on the Sparkflows server,
          for example ``/home/user1/.kube/kubeconfig``. Leave it empty if
          Sparkflows itself runs inside Kubernetes.
      * - Namespace
        - The Kubernetes namespace where the notebook runs. If you leave it empty,
          it is ``default``.
      * - Notebook Docker image
        - The Docker image for the notebook. If you leave it empty, it is
          ``sparkflows/fire:jupyternotebook.4``.

   .. figure:: ../../_assets/jupyter/add_connection_kubernetes.png
      :alt: The Kubernetes tab of the Jupyter Notebook connection
      :width: 60%

#. Click **Save**.

Next step
---------

:doc:`Create an application that runs a Jupyter notebook
</jupyter-guide/analytical-apps/creating-analytical-app>`.
