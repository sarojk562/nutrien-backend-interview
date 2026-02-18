# Projection Histogram Service

This small TypeScript/Express service exposes GET `/:column/histogram` for the `Projection2021.csv` data.

How it works
- Loads `Projection2021.csv` once at startup and parses all rows into memory.
- Computes histograms on-demand per request: for each request, iterates through the in-memory rows to compute counts dynamically.
- Exposes `GET /:column/histogram` which returns a JSON map of value -> count.

Design rationale: On-demand computation (vs. precomputing all histograms at startup) provides instant service availability and lower memory footprint, trading a small CPU cost per request. For this dataset size (~3000 rows), iteration takes <5ms per request. For larger datasets or higher request volume, precomputation with caching could be considered.

Run locally:

```
npm install
npm run build
npm run start
```

Run in Docker:

```
docker-compose up --build -d
```

Run tests:

```
npm run test
```

## Testing Strategy

The project includes comprehensive test coverage:

**Unit Tests** (`tests/histogram.test.ts`, `tests/csvRepository.test.ts`)
- Test service logic in isolation using mocked dependencies
- Verify histogram computation correctness
- Test CSV repository data loading

**End-to-End Tests** (`tests/histogram.e2e.test.ts`)
- Test complete request-response cycle through Express routes
- Validate HTTP status codes and response formats
- Test error handling for invalid columns
- Verify consistent behavior across multiple requests

Notes
- If a column is not found, the service returns HTTP 400 with an error message.
- The design uses a small separation of concerns: repository (CSV load), service (histogram logic), controller (HTTP), router (routes).
- On-demand computation approach: histograms are computed per-request by iterating through in-memory rows rather than precomputing at startup.


# Back-end Developer Interview

## Expectations:

1. Using Typescript with any framework(s) you enjoy
2. Feel free to be creative, but the result NEED NOT BE COMPLEX or excessively time-consuming
3. We will review your work together during the in-person interview
4. Send a link to the source, a repository URL or a zip file of your project the day before your interview day

## Exercise:

Start with the included `Projection2021.csv` file. Ignore `FeedGrains.csv` for now.

Create an API service that provides a GET histogram route for each column in the table. For example, the following URLs should be successfully resolved by the service:

* http://localhost/Commodity/histogram
* http://localhost/CommodityType/histogram
* Etc.

A GET request on any of these URLs should return JSON with the count of how many times each unique value appears in that column of the data. For example in the Commodity column, “Rice” appears 216 times, “Corn” 240, etc.

This service should be runnable using one of:
* AWS lambda
* In Docker using `docker-compose up` or `docker run` command you provide
* A simple readme describing how to start the service
* http://repl.it or similar

Be prepared to talk about one aspect of this exercise you found interesting, or feel free to add (or not) any optimization or feature you find interesting and would like to talk about. For example:
* Visualizations
* Testing strategies
* Persisting data
* Data modeling / analytics
* API structure / versioning
* ???

## Data source notes
1. `Projection2021.csv` - sourced from the "USDA Agricultural Baseline Database" for the current year projections https://www.ers.usda.gov/media/u55iwexw/projection2021.zip
2. `FeedGrains.csv` - sourced from the “USDA Feed Grains: Yearbook Tables” available at https://www.ers.usda.gov/data-products/feed-grains-database/feed-grains-yearbook-tables/



