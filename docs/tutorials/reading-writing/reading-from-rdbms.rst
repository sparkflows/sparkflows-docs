Read from RDBMS
=======================

Fire has JDBC Processors for reading from JDBC sources or writing to JDBC sinks. In order to connect to a JDBC source like MySQL/Oracle/DB2 etc. the JDBC driver needs to be installed in Sparkflows. 

Use the steps here for installing the corresponding JDBC driver for your RDBMS:

- https://docs.sparkflows.io/en/latest/operations/installing-jdbc-drivers.html


Workflow for reading from MySQL
--------------------------------

Below is a workflow which reads data from MySQL and prints the result from ``Print N Rows`` processor. It reads in the data from the ``Loandata`` table in MySQL.

.. figure:: ../../_assets/user-guide/read-jdbc-wf.png
   :alt: JDBC workflow
   :width: 60%
   
   
JDBC Processor Configuration
----------------------------

On the **General** tab of the Read JDBC processor, fill in these fields:

* **Connection** : Select the saved connection to your database. See :doc:`/user-guide/connection/storage-connection/index` to create one.
* **Database** : Enter the database name, or pick it with **Browse DB**.
* **Table** : Enter the table name, or pick it with **Browse Table**.

.. figure:: ../../_assets/user-guide/JDBCNodeConfiguration1.png
   :alt: Read JDBC General tab
   :width: 60%
   
Getting the Table Schema
------------------------------------

On the **InferSchema** tab, click **InferSchema**. Sparkflows reads the table from MySQL and fills in the column names and types.

.. figure:: ../../_assets/user-guide/JDBCShemaRefresh1.png
   :alt: Read JDBC InferSchema tab
   :width: 60%

Specifying a Sub-Query
----------------------

In the **Table** field of the Read JDBC processor, anything that is valid in a FROM clause of a SQL query can be used. For example, instead of a full table we could also use a subquery.

 
More details are available on the Spark Guide : https://spark.apache.org/docs/1.6.0/sql-programming-guide.html#jdbc-to-other-databases


Executing the processor shows the records read from MySQL Table.

.. figure:: ../../_assets/user-guide/ResultJDBC1.png
   :alt: JDBC Result Output
   :width: 60%
   

JDBC Drivers
-------------

Below are the JDBC URL's for some databases:

* MySQL : com.mysql.jdbc.Driver
* PostgreSQL : org.postgresql.Driver
* Oracle : oracle.jdbc.driver.OracleDriver

Examples of JDBC URL
--------------------

Below are some examples of JDBC URL for reading from Relational sources:

* MySQL : jdbc:mysql://localhost:3306/mydb
* PostgreSQL : jdbc:postgresql://localhost:5432/mydb

