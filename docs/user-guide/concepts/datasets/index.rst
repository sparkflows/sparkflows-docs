Datasets
========

A dataset tells Sparkflows how to read your data: where it is, what format it has, and the names and types of its columns. Workflows use datasets as their input, so you set this up once and use it in many workflows.

Where the data can come from
----------------------------

* **Files**, on the local file system, HDFS, DBFS or cloud storage. The formats are CSV, Avro, JSON, Parquet, Delta and XML. The path can point to one file or to a folder of files with the same columns.
* **Database tables**, through a connection to a database such as Snowflake, MySQL, PostgreSQL or Oracle.

Schema
------

Every dataset has a schema. It is the list of the dataset's columns, with the type of each one. Sparkflows reads the first rows of the data to find the schema, and you can change it before you save the dataset.

The Datasets page
-----------------

To see the datasets of a project, open the project and click **Datasets** in the left sidebar. Use the tabs at the top, such as **CSV** or **JDBC**, to show only one kind of dataset.

.. figure:: ../../../_assets/tutorials/dataset/Create-Dataset/NewDataset-5.png
   :alt: The Datasets page of a project with one CSV dataset
   :width: 100%

.. toctree::
   :maxdepth: 2

   creating-datasets.rst
