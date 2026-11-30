REST API Examples using Curl
==========

This topic contains a range of examples that demonstrates how to use the Sparkflows APIs using curl.

Acquire Session Cookie Using curl
-----------------------------

When invoking the REST APIs of Sparkflows with curl, the first step is to log in and save the incoming cookie into a text file. This file would then be used in making subsequent REST calls via curl.

Save the incoming cookies using the ``-c`` option of ``curl`` into a file.

In the examples below, Sparkflows web server is running on the local machine at: ``localhost:8080``

You can replace it with your machine name and port.

* Login and save the session cookie into /tmp/cookies.txt*::

    curl -i -X POST -d username=admin -d password=admin -c /tmp/cookies.txt localhost:8080/login
    
In the above:

    * username = admin
    * password = admin
    * Incoming cookie gets saved into : /tmp/cookies.txt
    * REST API endpoint : localhost:8080/login



There are various categories of REST API's available:

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/processors`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/dataset`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/workflow`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/workflow-execution`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/dashboard`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/hdfs`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/hive`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/scheduler`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/users`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/groups`

   .. grid-item-card:: :doc:`/rest-api/rest-api-curl/import-workflow`

.. toctree::
   :hidden:

   processors.rst
   dataset.rst
   workflow.rst
   workflow-execution.rst
   dashboard.rst
   hdfs.rst
   hive.rst
   scheduler.rst
   users.rst
   groups.rst
   import-workflow.rst
   
   
   

