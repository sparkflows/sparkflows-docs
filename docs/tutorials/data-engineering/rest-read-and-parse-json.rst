REST API Read and Parse JSON
============================

This workflow reads one JSON record from a URL, turns its fields into columns and prints the result.

Workflow
--------

The below workflow:

* Reads the JSON text from the URL.
* Turns the JSON fields into columns.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-engineering/rest-read-and-parse-json/read-parse-json-wf.png
   :alt: ReadandParse
   :width: 80%

Reading from URL
----------------

The ``Read URL Text File`` processor downloads the text from the URL you give. The whole record comes in as one row of text.


Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-read-and-parse-json/read-parse-config.png
   :alt: ReadandParse
   :width: 80%


Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-read-and-parse-json/read-parse-output.png
   :alt: ReadandParse
   :width: 80%


Parsing the JSON
----------------

The ``Parse JSON Column`` processor reads the fields inside the JSON text and gives each one its own column.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-read-and-parse-json/parse-json-config.png
   :alt: ReadandParse
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/rest-read-and-parse-json/parse-json-output.png
   :alt: ReadandParse
   :width: 80%

Prints the Result
------------------

It prints the result.
