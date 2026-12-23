Cassandra
=========

Sparkflows has a processor that allows you to connect with Cassandra. Apache Cassandra is a distributed NoSQL database designed for handling large amounts of data.

Before creating a workflow using the Read and Save Cassandra nodes, you must first set up a connection to the Cassandra database in Sparkflows. To learn how to create this connection, click on  :ref:`Create Cassandra Connection<user-guide/connection/storage-connection/cassandra:Cassandra Connection>`.

This document will cover the following key aspects:

* Workflow Creation
* Read Cassandra Node Configuration
* Save Cassandra Node Configuration


Workflow
--------

Below is a sample workflow to read and save data to Cassandra database table. It uses the **Cassandra nodes** to read and write data.

.. figure:: ../../_assets/tutorials/cassandra/cassandra-workflow.png
   :alt: Sample workflow using Read Cassandra and Save Cassandra
   :width: 60%

Read Cassandra
--------------
This node can be used to **read data** from a **Cassandra Database Table**.



Node Configuration
^^^^^^^^^^^^^^^^^^

To configure the Read Cassandra node, define the following connection details:

.. figure:: ../../_assets/tutorials/cassandra/cassandra-read.png
   :alt: Read Cassandra node configuration
   :width: 60%


* ``CONNECTION`` : Select a **Cassandra Connection** from the dropdown menu.
* ``CASSANDRA TABLE NAME`` : Enter a table name from the Cassandra Database whose data is intended to be fetched.
* ``CASSANDRA KEYSPACE NAME`` : Enter Cassandra Keyspace name to which the table belongs. A Keyspace refers to a group of tables within a Cassandra database.
* Click the **InferSchema** button to fetch and load the selected table schema and then click on **Save** button.

Save Cassandra
--------------
This node can be used to **save data** to a **Cassandra Database Table**.


Node Configuration
^^^^^^^^^^^^^^^^^^

To configure the Save Cassandra node, define the following connection details

.. figure:: ../../_assets/tutorials/cassandra/cassandra-save.png
   :alt: Save Cassandra node configuration
   :width: 60%

* ``CONNECTION`` : Select a **Cassandra Connection** from the dropdown menu.
* ``CASSANDRA TABLE NAME`` : Enter a table name from the Cassandra Database where the data is intended to be saved.
* ``CASSANDRA KEYSPACE NAME`` : Enter Cassandra Keyspace name to which the table belongs and click on **Save** button. A Keyspace refers to a group of tables within a Cassandra database.
