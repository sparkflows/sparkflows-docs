Snowflake
=========

In Sparkflows, you can connect to Snowflake. Your workflows then use this connection to read data from Snowflake and write data to it.

Who can create a connection
---------------------------

An administrator or any other user can create a Snowflake connection. A connection can be made for one of these levels:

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

#. The **Add Connection** window opens at the **Select Connector** step. Type *Snowflake* in the search box, then click **Snowflake**.

   .. figure:: ../../../_assets/connections/snowflake-select-connector.png
      :alt: The Select Connector step with Snowflake typed in the search box and the Snowflake connector below it
      :width: 100%

#. At the **Configure** step, fill in these fields:

   * **Credential Store**: keep **Do Not Use Credential Store**, or pick a credential store. If you pick one, type values in the ``$secret_key`` format to read them from the store.
   * **Authentication Type**: how Sparkflows signs in to Snowflake. Pick **USER_CREDENTIAL** for a user name and password, **OAUTH**, or **KEY PAIR**.
   * **Connection Name**: a name for the connection.
   * **Description**: a few words about the connection.
   * **URL**: the URL of your Snowflake account, such as ``https://<account>.snowflakecomputing.com``.
   * **Username** and **Password**: the Snowflake user that Sparkflows connects with.
   * **Warehouse**: the warehouse to use, such as ``COMPUTE_WH``.

   .. figure:: ../../../_assets/connections/snowflake_connection.PNG
      :alt: The Configure step of a Snowflake connection with the Authentication Type, URL, Username, Password and Warehouse fields
      :width: 100%

   For more about each authentication type, read :ref:`how to create a Snowflake connection<snowflake/creating-snowflake-connection:Create Snowflake Connection>`.

#. Click **Next**, check the details at the **Preview & Save** step, and save the connection.

Create a global or group connection
-----------------------------------

#. Click **ADMINISTRATION** in the top bar.
#. Click **Global Connections**.
#. Click **Add Connection** and pick one of these:

   * **Add Connection For All**: for a global connection.
   * **Add Connection For Group**: for a group connection.

#. Fill in the same details as for a project connection, and save the connection.

Read from Snowflake
-------------------

To read a Snowflake table, add a **Read Snowflake** node to your workflow. In the node list, it is under **Data-Connectors** > **Input** > **Database**. You can also type *Snowflake* in **Search Nodes** to find it.

Open the node and fill in these fields:

* **Auth Type**: the authentication type of your connection: **UserCredential**, **OAuth** or **KeyPair**.
* **Connection**: pick your Snowflake connection.
* **Snowflake Warehouse**, **Snowflake Database**, **Snowflake Schema** and **Snowflake Table/View**: the table or view to read. Type the names, or use the **Browse** button next to each field to pick them.

.. figure:: ../../../_assets/connections/snowflake-read-node.png
   :alt: The Read Snowflake node settings with the Auth Type, Connection, Warehouse, Database, Schema and Table/View fields
   :width: 100%

Write to Snowflake
------------------

To write data to Snowflake, add a **Save Snowflake** node to your workflow. In the node list, it is under **Data-Connectors** > **Output** > **Database**.

Fill in **Auth Type**, **Connection**, **Snowflake Warehouse**, **Snowflake Database** and **Snowflake Schema** the same way as for reading. Then fill in these fields:

* **Snowflake Table**: the table to write to.
* **Column Mapping**: match the columns by **Order** or by **Name**.
* **Save Mode**: what to do if the table already exists. **Append** adds the new rows to it, **Overwrite** replaces its data, **ErrorIfExists** stops with an error, and **Ignore** writes nothing.

.. figure:: ../../../_assets/connections/snowflake-save-node.png
   :alt: The Save Snowflake node settings with the table, Column Mapping and Save Mode fields
   :width: 100%

For more about these nodes, read :doc:`/snowflake/reading-snowflake` and :doc:`/snowflake/writing-snowflake`.
