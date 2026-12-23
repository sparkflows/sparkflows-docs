
Airflow MACRO Usage
-------------------

A macro is a variable that Airflow turns into a value when the pipeline runs. You can use macros to put values into the SQL code of a ``SQLOperator`` or the command of a ``BashOperatorAirflow``.

You can use macros in Sparkflows pipelines that run on Airflow. Any of the built-in Airflow macros listed in the Airflow documentation can be used: https://airflow.apache.org/docs/apache-airflow/stable/templates-ref.html

For example, this value uses the ``{{ prev_ds_nodash }}`` macro: ``"s3://fire-sample-data/output/outputIngestion/dt={{ prev_ds_nodash }}"``.



Default Variables
=================

Airflow passes the variables below by default. You can use them in all templates.

=====================================   ====================================
Variable                                Description
=====================================   ====================================
``{{ ds }}``                            The execution date as ``YYYY-MM-DD``
``{{ ds_nodash }}``                     The execution date as ``YYYYMMDD``
``{{ prev_ds }}``                       The previous execution date as ``YYYY-MM-DD``
                                        if ``{{ ds }}`` is ``2018-01-08`` and ``schedule_interval`` is ``@weekly``,
                                        ``{{ prev_ds }}`` will be ``2018-01-01``
``{{ prev_ds_nodash }}``                The previous execution date as ``YYYYMMDD`` if exists, else ``None``
``{{ next_ds }}``                       The next execution date as ``YYYY-MM-DD``
                                        if ``{{ ds }}`` is ``2018-01-01`` and ``schedule_interval`` is ``@weekly``,
                                        ``{{ next_ds }}`` will be ``2018-01-08``
``{{ next_ds_nodash }}``                The next execution date as ``YYYYMMDD`` if exists, else ``None``
``{{ yesterday_ds }}``                  The day before the execution date as ``YYYY-MM-DD``
``{{ yesterday_ds_nodash }}``           The day before the execution date as ``YYYYMMDD``
``{{ tomorrow_ds }}``                   The day after the execution date as ``YYYY-MM-DD``
``{{ tomorrow_ds_nodash }}``            The day after the execution date as ``YYYYMMDD``
``{{ ts }}``                            Same as ``execution_date.isoformat()``. Example: ``2018-01-01T00:00:00+00:00``
``{{ ts_nodash }}``                     Same as ``ts`` without ``-``, ``:`` and TimeZone info. Example: ``20180101T000000``
``{{ ts_nodash_with_tz }}``             Same as ``ts`` without ``-`` and ``:``. Example: ``20180101T000000+0000``
``{{ execution_date }}``                The execution_date (``pendulum.Pendulum``)
``{{ prev_execution_date }}``           The previous execution date (if available) (``pendulum.Pendulum``)
``{{ prev_execution_date_success }}``   Execution date from prior successful dag run (if available) (``pendulum.Pendulum``)
``{{ prev_start_date_success }}``       Start date from prior successful dag run (if available) (``pendulum.Pendulum``)
``{{ next_execution_date }}``           The next execution date (``pendulum.Pendulum``)
``{{ dag }}``                           The DAG object
``{{ task }}``                          The Task object
``{{ macros }}``                        A reference to the macros package, described below
``{{ task_instance }}``                 The task_instance object
``{{ end_date }}``                      Same as ``{{ ds }}``
``{{ latest_date }}``                   Same as ``{{ ds }}``
``{{ ti }}``                            Same as ``{{ task_instance }}``
``{{ params }}``                        A reference to the user-defined params dictionary which can be overridden by
                                        the dictionary passed through ``trigger_dag -c`` if you enabled
                                        ``dag_run_conf_overrides_params`` in ``airflow.cfg``
``{{ var.value.my_var }}``              Global defined variables represented as a dictionary
``{{ var.json.my_var.path }}``          Global defined variables represented as a dictionary
                                        with deserialized JSON object, append the path to the
                                        key within the JSON object
``{{ task_instance_key_str }}``         A unique, human-readable key to the task instance
                                        formatted ``{dag_id}_{task_id}_{ds}``
``{{ conf }}``                          The full configuration object located at
                                        ``airflow.configuration.conf`` which
                                        represents the content of your
                                        ``airflow.cfg``
``{{ run_id }}``                        The ``run_id`` of the current DAG run
``{{ dag_run }}``                       A reference to the DagRun object
``{{ test_mode }}``                     Whether the task instance was called using
                                        the CLI's test subcommand
=====================================   ====================================

.. figure:: ../../_assets/user-guide/pipeline/pipeline_macros.PNG
   :alt: Macros
   :width: 30%
   
   In the command below, the Airflow macro is put inside double curly braces to get the run date.
   
   ``spark-submit,--master,yarn,--deploy-mode,client,--class,com.fire.SparkApp,s3://fire-sample-data/jar/fire-xml-parse-1.0-jar-with-dependencies.jar,--pipelineName,TestCustomXMLParser,--inputXmlLocation,s3://fire-sample-data/input/,--outputFormat,parquet,--outputLocation,s3://fire-sample-data/output/test/ --date {{execution_date.strftime('%Y%m%d') }}``


Onboarding new Pipeline nodes
=============================

You can add your own custom pipeline nodes to Sparkflows for specific tasks. The steps are described here:

:doc:`/developer-guide/pipeline-node`
