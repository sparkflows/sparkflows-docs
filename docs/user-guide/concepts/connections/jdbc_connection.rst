SQL Server
==========

In Sparkflows, you can connect to a SQL Server database. Your workflows then use this connection to read data from SQL Server and write data to it.

Before you start
----------------

The SQL Server JDBC driver must be installed in Sparkflows before you create the connection. To install it, see :doc:`/user-guide/connection/storage-connection/sql`.

Who can create a connection
---------------------------

An administrator or any other user can create a SQL Server connection. A connection can be made for one of these levels:

* **Global**: every user can use it.
* **Group**: only the members of the chosen group can use it.
* **Project**: only the project owner and the members of the groups the project is shared with can use it.

Create a project connection
---------------------------

#. Open your project.
#. Click **Settings** in the left sidebar.
#. Click the **Connections** tab.
#. Click **Add Connection**.

   .. figure:: ../../../_assets/connections/add-connection-project.png
      :alt: The Connections tab of the project settings with the Add Connection button
      :width: 100%

#. The **Add Connection** window opens at the **Select Connector** step. Type *SQL Server* in the search box, then click **SQL Server**.

   .. figure:: ../../../_assets/connections/sql-server-select-connector.png
      :alt: The Select Connector step with SQL Server typed in the search box and the SQL Server connector below it
      :width: 100%

#. At the **Configure** step, fill in these fields:

   * **Credential Store**: keep **Do Not Use Credential Store**, or pick a credential store. If you pick one, type values in the ``$secret_key`` format to read them from the store.
   * **Connection Name**: a name for the connection.
   * **Description**: a few words about the connection.
   * **URL**: the JDBC URL of the database, such as ``jdbc:sqlserver://<host>:1433;databaseName=<database>``.
   * **Username** and **Password**: the SQL Server user that Sparkflows connects with.
   * **Driver Class**: the JDBC driver class. It is already filled in with ``com.microsoft.sqlserver.jdbc.SQLServerDriver``.

   .. figure:: ../../../_assets/connections/sql-server-add-connection.png
      :alt: The Configure step of a SQL Server connection with the Connection Name, URL, Username, Password and Driver Class fields
      :width: 100%

#. Click **Next**, check the details at the **Preview & Save** step, and save the connection.

Create a global or group connection
-----------------------------------

#. Click **ADMINISTRATION** in the top bar.
#. Click **Global Connections**.
#. Click **Add Connection** and pick one of these:

   * **Add Connection For All**: for a global connection.
   * **Add Connection For Group**: for a group connection.

#. Fill in the same details as for a project connection, and save the connection.

Use the connection in a workflow
--------------------------------

To read a SQL Server table, add a **Read JDBC** node to your workflow. In the node list, it is under **Data-Connectors** > **Input** > **Database**. You can also type *JDBC* in **Search Nodes** to find it.

Open the node and fill in these fields:

* **Connection**: pick your SQL Server connection.
* **Database**, **Schema** and **Table**: the table to read. Type the names, or click **Browse DB**, **Browse Schema** and **Browse Table** to pick them.

.. figure:: ../../../_assets/connections/read-jdbc-node.png
   :alt: The Read JDBC node settings with the Connection, Database, Schema and Table fields
   :width: 100%

To write data to SQL Server, use a node under **Data-Connectors** > **Output** > **Database**, such as **Update JDBC** or **Upsert JDBC**.
