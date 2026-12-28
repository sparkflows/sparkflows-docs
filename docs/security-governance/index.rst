Security & Governance
=====================

Control who can sign in, what they can do and which data and credentials they can use, and keep a record of it.

Access
------

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :octicon:`key` Authentication and SSO
      :link: /installation/security/authentication/index
      :link-type: doc

      Database, LDAP, OAuth and SAML single sign-on.

   .. grid-item-card:: :octicon:`shield-lock` Kerberos
      :link: /installation/security/configuring-kerberos
      :link-type: doc

      Configure Kerberos for Sparkflows.

   .. grid-item-card:: :octicon:`people` Users, Groups and Roles
      :link: /installation/security/user-groups/index
      :link-type: doc

      Role-based access control (RBAC): users, groups, roles, permissions and project sharing.

   .. grid-item-card:: :octicon:`organization` Multi-Tenancy
      :link: /best-practices/multi-tenancy
      :link-type: doc

      Separate teams with groups and group-level resources.

Credentials
-----------

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :octicon:`lock` Credential Stores
      :link: /installation/security/credential-store/index
      :link-type: doc

      Azure Key Vault, AWS and local credential stores.

   .. grid-item-card:: :octicon:`key` Application Credentials
      :link: /user-guide/application-credentials/index
      :link-type: doc

      Store encrypted keys and values for a project or for everyone.

Data access, audit and agents
-----------------------------

.. grid:: 1 2 2 2
   :gutter: 3

   .. grid-item-card:: :octicon:`database` Data Access
      :link: /installation/security/user-groups/data-browser
      :link-type: doc

      Control which S3 locations each group can browse.

   .. grid-item-card:: :octicon:`shield` Databricks Security
      :link: /installation/security/user-groups/databricks-security
      :link-type: doc

      How Databricks tokens control what users can see and run.

   .. grid-item-card:: :octicon:`log` Audit Logs
      :link: /operations/operating
      :link-type: doc

      View and download audit reports of sign-ins and workflow changes.

   .. grid-item-card:: :octicon:`lock` HTTPS
      :link: /installation/configuration/https/index
      :link-type: doc

      Encrypt traffic to the Sparkflows server.

   .. grid-item-card:: :octicon:`shield-check` Agent Guardrails
      :link: /agentic-ai-guide/safety-guardrails/index
      :link-type: doc

      Limit what agents can do.

   .. grid-item-card:: :octicon:`law` Agent Governance
      :link: /agentic-ai-guide/deploy-monitor/monitor-govern
      :link-type: doc

      Review agent runs, costs and approvals.

.. toctree::
   :hidden:

   Authentication and SSO </installation/security/authentication/index>
   Kerberos </installation/security/configuring-kerberos>
   Users, Groups and Roles </installation/security/user-groups/index>
   Multi-Tenancy </best-practices/multi-tenancy>
   Credential Stores </installation/security/credential-store/index>
   Application Credentials </user-guide/application-credentials/index>
