Installation and Upgrade
========================

Install Sparkflows on a laptop, virtual machine, cloud environment, Docker, or Kubernetes.

Choose Your Deployment Option
-----------------------------

Before installing Sparkflows, choose the deployment model that best fits your environment, use case, scalability, and operational requirements.

* **Deployment Overview** — Compare supported deployment models. See :doc:`/installation/deployment-overview/index`.
* **Docker Deployment** — Recommended for simple VM and container-based installations.
* **Linux VM Deployment** — Install Sparkflows directly on a Linux server.
* **Windows Deployment** — Install Sparkflows in Windows environments.
* **macOS / Developer Installation** — Lightweight setup for development, demos, and evaluation.
* **Cloud Deployment** — Guidance for AWS, Azure, GCP, and other cloud platforms.
* **Kubernetes Deployment** — Recommended for scalable and highly available enterprise environments.

.. list-table::
   :widths: 40 60
   :header-rows: 1

   * - Environment
     - Recommended Deployment
   * - Developer laptop
     - Docker, TGZ
   * - Single VM
     - Docker or TGZ installation
   * - Production enterprise
     - Kubernetes
   * - Cloud VM
     - Docker or TGZ installation
   * - Large-scale HA deployment
     - Kubernetes


.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/installation/installation/tgz-install`

      Install Sparkflows from the TGZ file on Linux, macOS or Windows

   .. grid-item-card:: :doc:`/installation/installation/docker-linux-install`

      Install Sparkflows with Docker on Linux, macOS or Windows

   .. grid-item-card:: :doc:`/installation/installation/windows-laptop-desktop-installer`

      Sparkflows Installer for Windows Laptop and Desktops

   .. grid-item-card:: :doc:`/installation/installation/kubernetes-install`

      Sparkflows Installation on Kubernetes

   .. grid-item-card:: :doc:`/aws/admin-guide/deploy-aws`

      Deploy Sparkflows on Amazon Web Services (EC2 and related services). See also the :doc:`/aws/index`.

   .. grid-item-card:: :doc:`/azure/admin-guide/deploy-azure`

      Deploy Sparkflows on Microsoft Azure. See also the :doc:`/azure/index`.

   .. grid-item-card:: :doc:`Deploy Sparkflows on GCP </gcp/admin-guide/installation-guide/index>`

      Deploy Sparkflows on Google Cloud Platform. See also the :doc:`/gcp/index`.


.. toctree::
   :hidden:

   tgz-install.rst
   docker-linux-install.rst
   windows-laptop-desktop-installer.rst
   kubernetes-install.rst
