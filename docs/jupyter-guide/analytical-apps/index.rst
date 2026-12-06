Analytical Apps
=================

Analytical Apps can be built on top of Jupyter Notebooks. These apps provide a web interface for business and power users to seamlessly interact with Jupyter Notebooks and view the output results.

In order to output text, tables, charts from Jupyter Notebook to Analytical App a Sparkflows, an SDK is used. It communicates back with the Sparkflows Server to which the user is logged in.

The Jupyter Notebook can be wrapped in a Docker Container and executed by Sparkflows on a Kubernetes Cluster.

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/jupyter-guide/analytical-apps/pre-requisites`

      Pre-requisites requirements

   .. grid-item-card:: :doc:`/jupyter-guide/analytical-apps/create-notebook`

      Steps for creating Jupyter Notebook 

   .. grid-item-card:: :doc:`/jupyter-guide/analytical-apps/output-to-analytical-app`

      Steps to output results to Analytical App

   .. grid-item-card:: :doc:`/jupyter-guide/analytical-apps/create-docker-image`

      Steps for creating Docker image

   .. grid-item-card:: :doc:`/jupyter-guide/analytical-apps/creating-jupyter-notebook-connection`

      Steps for creating Jupyter Notebook connection

   .. grid-item-card:: :doc:`/jupyter-guide/analytical-apps/creating-analytical-app`

      Steps for creating Analytical App
    

.. toctree::
   :hidden:
 
   pre-requisites.rst
   create-notebook.rst
   output-to-analytical-app.rst
   create-docker-image.rst
   creating-jupyter-notebook-connection.rst
   creating-analytical-app.rst
   
   
