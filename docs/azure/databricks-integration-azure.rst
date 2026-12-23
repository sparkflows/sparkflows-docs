Azure Databricks Integration Steps
======================

Sparkflows integrates with Databricks. It submits jobs to the Databricks clusters using the REST API of Databricks and have the results displayed back in Sparkflows.

Fire also fetches the list of databases and tables from Databricks, making it easier for the user to build their workflows and execute those workflows. In addition, Fire displays the list of Databricks clusters running for the user.

For detailed information on running Databricks on Azure, read the `Databricks Documentation. <https://docs.microsoft.com/en-us/azure/azure-databricks/quickstart-create-databricks-workspace-portal>`_

Below are the steps for integrating Sparkflows with your Databricks Clusters:

Step 1 : Install Sparkflows
-----------

Install Sparkflows on any machine. The machine has to be reachable from the Databricks cluster.

Step 2 : Upload Fire Core Jar to Databricks
----------------------------------

Upload Sparkflows Jar to Databricks. Sparkflows jobs running on Databricks make use of this jar file.

Upload ``fire-x.y.z/fire-core-lib/fire-spark_3.2.1-core-3.1.0-jar-with-dependencies.jar`` to Databricks. 

Upload it under Workspace as a Library on to Databricks. Follow the below steps: 

#. Login to **Databricks Cluster**.

#. Click on **Workspace** located on the left side pane.

      .. figure:: ../_assets/configuration/azure_workspace.PNG
         :alt: Databricks
         :width: 40%
   
#. Create a **new Library**.

      .. figure:: ../_assets/configuration/library_create.PNG
         :alt: Databricks
         :width: 40%
   
#. Upload ``fire-spark_3.2.1-core-3.1.0-jar-with-dependencies.jar`` from your machine.
   
   To upload click on **Drop JAR here** or you may upload in **DBFS**.


#. Click on **Create** after ``fire-spark_3.2.1-core-3.1.0-jar-with-dependencies.jar`` has been uploaded.

      .. figure:: ../_assets/configuration/createlibrary.PNG
         :alt: Databricks
         :width: 40%
#. Upload ``fire-3.1.0-py3-none-any.whl``. You can:
   
     * Upload the ``fire-3.1.0-py3-none-any.whl`` inside databricks library from either ``fire-x.y.z/dist`` or
     * Directly download it from the :ref:`Databricks Library.<databricks/admin-guide/databricks-library:Databricks Library>`

#. Upload ``workflowexecutedatabricks.py`` file to DBFS.

   For Python Job submission to Databricks Cluster:

      * Upload ``fire-x.y.z/dist/workflowexecutedatabricks.py`` file to DBFS.
      * Copy the **absolute path** which needs to be added in databricks connection in **DATABRICKS tab** for **Python file**. 

.. note:: It is mandatory to update the above path or else the Pyspark job will show the error message.

Step 3 : Install Databricks JDBC Driver
-----------------------------------

Fire needs the Databricks JDBC Driver to be installed. 

Install it in the ``fire-user-lib`` and ``fire-server-lib`` folder of the Fire installation.

You can download the Databricks JDBC Driver from the Databricks website using the links given below: 

     * https://docs.databricks.com/bi/jdbc-odbc-bi.html
     * https://databricks.com/spark/odbc-driver-download

The driver is available as a zip file, e.g. ``SimbaSparkJDBC-2.6.3.1003.zip``.

     * Unzip the downloaded file. It will create a directory like ``SimbaSparkJDBC-2.6.3.1003``.
     * Copy the JDBC jar file named ``SparkJDBC41.jar`` into ``fire-x.y.z/fire-user-lib`` and ``fire-x.y.z/fire-server-lib``.


Step 4 : Create your REST API token in Databricks
--------------

Rest API Token would be used in making REST API calls to Databricks from Sparkflows.

Create your token in Databricks by following the steps given below:

#. Login to your **Databricks Account**.

#. Click on **Account** icon located in the top right corner.

      .. figure:: ../_assets/configuration/user_setting.PNG
         :alt: Databricks
         :width: 60%
   
#. Click on **User Settings**.

      .. figure:: ../_assets/configuration/user_setting.PNG
         :alt: Databricks
         :width: 60%

#. Click on **Generate New Token**.

      .. figure:: ../_assets/configuration/token.PNG
         :alt: Databricks
         :width: 60%

#. Add **Comment** and **Lifetime(days)** for token expiry and click on **Generate**.


      .. figure:: ../_assets/configuration/token_update.PNG
         :alt: Databricks
         :width: 60%

#. Copy the **token** generated before you Click on **Done**.

      .. figure:: ../_assets/configuration/token_generated.PNG
         :alt: Databricks
         :width: 40%


Step 5 : Create Databricks Connection in Sparkflows
-----------------------------------

Follow the below steps:

#. Enable Databricks in Sparkflows. To enable:

    * Login to **Sparkflows** application  
    
    * Navigate to -> **Administration** -> **Configurations** -> **Connection** 
    
    * Now, enable Databricks connection by setting the below **parameter** :

      ::

        connection.databricks.enabled : true

#. Create a connection in Sparkflows to Databricks. 

    * You can choose the type of connection:

        * **Global Connection** which is available for everyone to use. 
      
          It can be created by the Administrator under **Administration/Global Connections**.

        * **Project Connection** which is available to the Project and its users only.

          It can be created by any user inside their Project. 
 
    * Enter the **parameters** to create connection as shown in the tables below:

      The below table shows parameter details to be entered into GENERAL Tab:

      .. list-table:: 
         :widths: 10 20 30
         :header-rows: 1

         * - Title
           - Description
           - Value
         * - Connection Name
           - Connection Name
           - Name of Connection
         * - Token
           - Token
           - Token created in above steps  
         * - Postback URL
           - Postback URL
           - Postback URL through which Databricks sent result back to Sparkflows
         * - Title 
           - Title of Selected Connection
           - Title of Selected Connection  
         * - Description 
           - Connection Description 
           - Connection Description
         * - URL
           - URL for selected Connection type
           - Add URL for Databricks Connection


      .. figure:: ../_assets/configuration/databricks-connection.PNG
         :alt: Databricks Connection
         :width: 40%

      The below table shows parameter details to be entered into DATABRICKS Tab:

      .. list-table:: 
         :widths: 10 20 30
         :header-rows: 1

         * - Title
           - Description
           - Value
         * - Fire core jar
           - Fire core jar
           - Fire core jar PATH uploaded in databricks library.
         * - Python file
           - Python file
           - Python file PATH as uploaded in the above step.  
         * - Fire pyspark libraries
           - Fire pyspark libraries
           - Fire pyspark libraries PATH uploaded in databricks library.
         * - DBFS Scratch directory 
           - DBFS Scratch directory
           - Scratch directory on Databricks DBFS where app has Read, Write and Delete Privilege.
  
      .. figure:: ../_assets/configuration/databricks_jar.PNG
         :alt: Postback URL
         :width: 40%

      For more information refer the :ref:`Sparkflows-Databricks Admin Guide.<databricks/admin-guide/index:Databricks Admin Guide>` 

#. Test Connection

   Once the above configurations are updated, click on **Test Connection**. 
     
#. Save Connection

   Click **Save**  after you receive the success notification. This will create the connection.
   
    .. figure:: ../_assets/configuration/databricks_test.PNG
         :alt: Postback URL
         :width: 40%

For more information, read Sparkflows documentation on :ref:`Databricks Connection.<databricks/admin-guide/databricks-connections:Databricks Connection>`

Now, we are ready to start using the Databricks Connection in Sparkflows to:

* Browse DBFS.
* View your Databricks Clusters.
* Browse your Databricks Databases & Tables.
* Create Workflows which Read from and Write to Databricks.

