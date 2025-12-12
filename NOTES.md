# Implementation Notes

Filtering on portfolio summary:
When calculating the data for the portfolio summary, two more calculations are added one for available projects and another for retired projects. In this manner data is retrieved once from the backend and filtered data is immediately available without needing additional requests.

If more granular filtering is needed such as filtering by vintage and/or price per tonne a different strategy would be more beneficial, perhaps introducing caching and precalculating values to ensure user experience is not impacted by long and complex data requests

As to the display of data, the order was was not changed the default view shows all projects summary, and then the user can filter for summaries of the available projects and retired projects.

The filtering can also be extended to the data table although this was not explicitly requested and therefore remained unchanged.

