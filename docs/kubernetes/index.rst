
Kubernetes Guide
=========

Sparkflows is integrated with Kubernetes.

There are two scenarios:

* You have a Kubernetes Cluster and Sparkflows can integrate with it.
* You have VM's and need Kubernetes installed on it along with Sparkflows.

If you are on-premise, we recommend installing Rancher.

Sparkflows adds the following services:

  * Sparkflows : for self-serve Advanced Data Analytics.
  * Minio : for distributed storage.
  * Apache HIVE : for Data Catelog.
  * Apache Spark : for Distributed Processing.
  * Jupyter : For Machine Learning with Notebooks.

This document captures the steps for installing Sparkflows.

  
.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/kubernetes/rancher`

      Installing Rancher Kubernetes Edition and Rancher.

   .. grid-item-card:: :doc:`/kubernetes/fire-insights`

      Installing Fire Inisights on Kubernetes Cluster.

   .. grid-item-card:: :doc:`/kubernetes/minio`

      Installing minio on Kubernetes Cluster.

   .. grid-item-card:: :doc:`/kubernetes/spark`

      Installing Apache Spark on Kubernetes Cluster.

   .. grid-item-card:: :doc:`/kubernetes/hive`

      Installing Hive.

   .. grid-item-card:: :doc:`/kubernetes/jupyter`

      Installing Jupyter.

   .. grid-item-card:: :doc:`/kubernetes/spark-job`

      Submitting a Spark Job on a Kubernetes Cluster.
   
 
.. toctree::
   :hidden:
   
   kubernetes/index.rst
   rancher.rst
   fire-insights.rst
   minio.rst
   spark.rst
   hive.rst
   jupyter.rst
   spark-job.rst
   
   
   
   
   
   

   
   
   
   

   
   
