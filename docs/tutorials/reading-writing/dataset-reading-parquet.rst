Create Dataset on Parquet Files
=====================

Sparkflows supports reading from several file formats including Parquet files. Parquet files have schema embedded in them. Sparkflows is able to extract schema of Parquet files automatically.

Datasets
--------

The existing datasets are displayed on the Datasets page of specific application.

.. figure:: ../../_assets/tutorials/dataset/DatasetsDetails.png
   :alt: Dataset
   :width: 60%
   
Dataset Creation
----------------

Navigate to the ``Datasets`` page of your project. Click on the ``Create`` button and choose ``From Existing File``.

.. figure:: ../../_assets/tutorials/dataset/CreateDataSetSource.png
   :alt: Dataset
   :width: 60%

Then choose ``PARQUET`` as the file type. It will take you to the create dataset page of type Parquet.

.. figure:: ../../_assets/tutorials/dataset/CreateDatasetParquet.png
   :alt: Dataset
   :width: 60%

On the **Create Dataset page**, fill in the required fields as below.

.. figure:: ../../_assets/tutorials/dataset/DatasetFormParquet.png
   :alt: Dataset
   :width: 60%

Specify the name of the dataset you are creating.

After specifying name and path, click on the ``Update Sample Data / Schema`` button. This brings up the sample data, extracts the schema and displays it. Column names and data types can be changed in the ``Schema`` section.


.. figure:: ../../_assets/tutorials/dataset/SampleDatasetParquet.png
   :alt: Dataset
   :width: 60%

.. figure:: ../../_assets/tutorials/dataset/SchemaDatasetParquet.png
   :alt: Dataset
   :width: 60%
   
Clicking on the ``Save`` button creates the new Dataset for us.

.. figure:: ../../_assets/tutorials/dataset/SaveDatasetParquet.png
   :alt: Dataset
   :width: 60%

Now, you are ready to use the dataset in your workflows.
