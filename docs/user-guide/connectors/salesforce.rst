Salesforce
==========
Sparkflows enables to Read from and Write to Salesforce using cdata JDBC Driver.

Below are the steps for Downloading and Configuring cdata JDBC Driver and Reading and Writing to Salesforce in Sparkflows.

Download and Configure cdata JDBC Driver
----------------------------------------

Login to cdata Salesforce JDBC Driver page and click on ``Download Trial`` version, after adding some required information. The driver file can be downloaded in zip format in your system.

* cdata JDBC Driver URL :  https://www.cdata.com/drivers/salesforce/download/jdbc/


.. figure:: ../../_assets/user-guide/salesforce/3.PNG
   :alt: CData Salesforce JDBC driver download page
   :width: 65%


.. figure:: ../../_assets/user-guide/salesforce/4.PNG
   :alt: CData Salesforce JDBC driver download form
   :width: 65%

.. figure:: ../../_assets/user-guide/salesforce/5.PNG
   :alt: CData Salesforce JDBC driver download confirmation
   :width: 65%

Once the dowload completes, unzip that and extract jar from file **setup.jar** with below command and accept END USER LICENSE AGREEMENT with some required information.

::

    java -jar setup.jar

.. figure:: ../../_assets/user-guide/salesforce/6.PNG
   :alt: CData driver setup jar installer
   :width: 65%

.. figure:: ../../_assets/user-guide/salesforce/7.PNG
   :alt: CData end user license agreement
   :width: 65%

.. figure:: ../../_assets/user-guide/salesforce/8.PNG
   :alt: CData driver installation progress
   :width: 65%

On Successful completion of the above steps, go to the path where you installed salesforce driver and point to the below path:

::

    $salesforce_home/lib/


.. figure:: ../../_assets/user-guide/salesforce/9.PNG
   :alt: Installed CData Salesforce JDBC jar location
   :width: 65%

Configure cdata JDBC Driver in Sparkflows
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Now, cdata JDBC Driver jar can be configured in Sparkflows to Read and Write to Salesforce using JDBC Processors.

Below are the steps to configure cdata JDBC Driver in Sparkflows and read and write to Salesforce.

- Copy the jar file ``cdata.jdbc.salesforce.jar`` to ``fire-user-lib`` and ``fire-server-lib`` and restart the Sparkflows server.
- Login to Sparkflows application and go inside project and workflow tab to create a sample workflow with Read and Write to Salesforce using **Read Salesforce** & **Save JDBC** Processors.

Read Salesforce
---------------

Before creating a workflow using the Read and Save Salesforce nodes, you must first set up a connection to the Salesforce data cloud using JDBC connection in Sparkflows. To learn how to create this connection, click on  :ref:`Create Salesforce JDBC Connection<user-guide/connection/storage-connection/salesforce/salesforce-connection:Creating Salesforce Connection>`.

Sparkflows has a processor **Read Salesforce** that allows you to read data from Salesforce. It reads data from the specified Table in the Query.

**Read Salesforce** connector can be configured as below.

.. figure:: ../../_assets/user-guide/salesforce/salesforce-read.png
   :alt: Read Salesforce processor configuration
   :width: 65%

* **SOQL:** Enter a Sql Query to fetch data from Salesforce Table.
* **User Name:** Enter Salesforce Platform User Name.
* **Password:** Enter Salesforce Platform access Password.
* **Read Option:** Select either **Data** or **Object** from the dropdown. Select **Data** option to fetch data using the SOQL query. Select **Object** option to fetch Object list along with the Schema Details.
* Click on the **Infer Schema** button to fetch the selected Table schema. It infers the schema and pass it on to the next processor for further processing.

Save Salesforce
---------------

To save data to Salesforce table **Save JDBC** connector can be used.

It needs to be carried out in two steps:

* First to create a JDBC connection
* Then use it to save data.

**JDBC Connection** can be configured as below.

.. figure:: ../../_assets/user-guide/salesforce/salesforce-jdbc-connection.png
   :alt: JDBC connection settings for Salesforce
   :width: 65%

* **Connection Type:** Select **JDBC** in the **Connection Type** from the dropdown.
* **Connection Name:** Enter an Identifier for the connection in **Connection Name**.
* **URL:** Enter Salesforce database url.
* **Usename:** Enter login username to access the Salesforce database.
* **Password:** Enter login password to access the Salesforce database.
* **Title:** Enter a title for the Salesforce connection.
* **Description:** Enter a description for the Salesforce connection.
* **Driver Class:** Enter the Salesforce driver class name.

**Save JDBC** connector can be configured as below.

.. figure:: ../../_assets/user-guide/salesforce/salesforce-save.png
   :alt: Save JDBC configuration for Salesforce
   :width: 65%

* **Connection:** Select **JDBC Connection** created for the **Salesforce** database.
* **DB Table:** Enter the Database Table name to save data to.
* **Truncate:** Select an appropriate value from the dropdown.
* **Save Mode:** Select an appropriate value from the dropdown.

Workflow
--------

* A sample workflow to read and save data to Salesforce database can be created as below. It uses the **Read Salesforce** node to read and **Save JDBC** node to write data.
* This workflow transforms data before saving the data to Salesforce Table. On Successful execution of workflow, the data will be written to Salesforce.

.. figure:: ../../_assets/user-guide/salesforce/salesforce-workflow.png
   :alt: Workflow reading from and writing to Salesforce
   :width: 65%
