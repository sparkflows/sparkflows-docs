Google Cloud Storage Guide
====

Sparkflows integrates with various data systems, including Google Cloud Storage (GCS), allowing users to configure and automate the flow of data to and from GCS.

Google Cloud Storage (GCS) can be configured and accessed using two primary methods for authentication and authorization: Service Account. Here's a description of each:

#. Using Service Account

   In Google Cloud Platform (GCP), a service account is a special kind of Google account intended for use by applications or virtual machines (VMs), rather than individuals. It provides an identity for applications to interact with GCP services, enabling them to access resources, execute tasks, and perform operations within the GCP environment. 

   Service accounts are typically used for automated processes, APIs, and background tasks that require authentication and authorization.

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/gcp/admin-guide/gcs/service-account`

      Service account setup

   .. grid-item-card:: :doc:`/gcp/admin-guide/gcs/gcs-configuration`

      GCS Configuration In Sparkflows
     


.. toctree::
   :hidden:

   service-account.rst
   gcs-configuration.rst
  
