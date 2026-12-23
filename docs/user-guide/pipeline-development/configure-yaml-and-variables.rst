Configure YAML files and Variables
==================================


The ``addYamlConfiguration`` node lets you add YAML config files and variables to a pipeline. Other nodes in the pipeline can then use these variables. When Sparkflows builds the Airflow DAG, it fills in the values of the variables. This node is only offered when Airflow is turned on.

YAML File Configuration
-----------------------

1. In the ``configFilePath`` field, add the names of the YAML config files.

2. In the ``airflowConfigKey`` field, add the name of the variable key defined in Airflow. Variables from ``airflowConfigKey`` win over variables with the same name from other places.

3. In the ``variablesList`` field, add the variable names and their values.


**The node settings look like this:**

.. figure:: ../../_assets/user-guide/pipeline/pipeline_upload_config_files.PNG
   :alt: configuration
   :width: 60%
   
   
**Here is an example of a YAML file and variables:**

**YAML file example:**


.. code-block:: bash

   dev:
      input:
         bucketname: fire-sample-data
         keyname: inputlocation
           
      output:
         bucketname: fire-sample-data
         keyname: outputlocation
   prod:
      input:
         bucketname: fire-sample-data
         keyname: inputlocation
           
      output:
         bucketname: fire-sample-data
         keyname: outputlocation
   customer_id: 62300



In the examples below, the variables ``ENV = dev``, ``INPUTPATH = input`` and ``OUTPUTPATH = output`` must be defined in Airflow.

.. code-block:: bash

 1.input_bucketname {{ENV}}.{{INPUTPATH}}.bucketname 
 2.output_bucketname {{ENV}}.{{OUTPUTPATH}}.bucketname
 3.input_key {{ENV}}.{{INPUTPATH}}.keyname
 4.output_key {{ENV}}.{{OUTPUTPATH}}.keyname
 


You can now use ``input_bucketname``, ``output_bucketname``, ``input_key`` and ``output_key`` inside single curly braces, such as ``{variable_name}``, to build full paths in the spark-submit command of the AddEMRStepNode.

.. figure:: ../../_assets/user-guide/pipeline/pipeline_define_variable.PNG
   :alt: variables used
   :width: 60%



**The spark-submit command looks like this:**

.. code-block:: bash

   spark-submit --master,yarn,--deploy-mode,client,--class,com.fire.SparkApp,s3://fire-sample-data/jar/fire-xml-parse-1.0-jar-with-dependencies.jar,--pipelineName,TestCustomXMLParser,--inputXmlLocation,s3://{input_bucketname}/{input_key},--outputFormat,parquet,--outputLocation,s3://{output_bucketname}/{output_key}, --customer_id {customer_id}
  


**In Airflow, define the variables used in the configuration node like this:**

The variables defined below are ``ENV``, ``INPUTPATH``, ``OUTPUTPATH`` and ``customer_id``.

.. figure:: ../../_assets/user-guide/pipeline/airflow_variable.PNG
   :alt: airflow variables
   :width: 60%
  
To reach fields in a nested YAML file, define the parent field as a variable in Airflow, as shown above.
