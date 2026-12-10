
# Test Plan

## Scope

The purpose of this test plan is to verify that shoppers can search for products by name, sort products by price and filter products by price range and category.

The following functionalities will be tested:

1. Product search accuracy: Verify that searching for a product using a given search term returns products whose names contain that term.

2. Sorting by price: Verify that products are correctly sorted by price in ascending and descending order.

3. Price filtering: Verify that the products displayed fall within the selected minimum and maximum price range.

4. Category filtering: Verify that selecting a category displays only products belonging to that category.

## Exclusions

The following areas will not be included in the initial testing scope:

1. Page response time: I will not perform dedicated performance testing to measure how quickly search, filtering and sorting return results. This is because I consider performance testing not a core functionality but remains a known risk as it affects users' experience.

2. Completeness of product information: I will not verify every detail displayed in the product results such a correct names, prices. My focus is on the accuracy of the search, filtering and sorting functionality rather than validating all product information.

## Assumptions

The following assumptions will guide my testing:

1. Price range boundaries - Products whose prices are exactly equal to the minimum or maximum of the price range should be included.

## Risks

| Risk | Likelihood | Impact | Why | A test Idea |
| :----| :----------| :------| :---| :-----------|
| Search returns irrelevant products that do not match the shopper's search term. |	Medium | High |	Shoppers may struggle to find the products they want and untimately lose confidence in the site. | Search for a specific product name and verify that all returned products match the search term. |
| Sort by price and performing a search produces an incorrect order. | Medium |	High | Shoppers may have difficulty comparing products and identifying the cheapest options. | Sort products by price ascending and descending, then verify the order.|
| The price filter displays products outside the selected minimum and maximum price range. | Medium | High | Shoppers may see products they cannot afford. | Apply a price range and verify that every returned product falls within the selected range. |
| Applying category filtering displays products belonging to other categories. | Medium | High | Shoppers can struggle to locate relevant products. | Select a category and verify that all displayed products belong to that category. |
| Search, filtering or sorting takes too long to return results. |	Medium	| Medium | Shoppers may become frustrated and abandon the website or opt for one from a competitor.	| Perform a search while trying ot overload the systems e.g Querying a very large database. |
| The search results display incomplete or incorrect product information e.g. the product name	| Low	High | Shoppers may make purchasing decisions based on misleading information. | Compare the product details displayed in search results against the actual records in the iventory. |

## Scenarios

| ID | Scenario | Steps | Expected Result |	Source of expected result |	Type | 	Automate? |
| :--| :--------| :-----| :---------------| :-------------------------| :----| :----------|
| TC01	| Sort by price then perform a search |  1. Navigate to the url: Practice Software Testing - Toolshop - v5.0 2. Apply the sort Price (High-Low) 3. Enter the product name pliers and hit the search button |	Displayed products should have the term pliers in their names and are arranged from the one with the highest price to the lowest | Brief | UI |	Yes |
| TC02 | Filter products by category.| 1. Navigate to the url: Practice Software Testing - Toolshop - v5.0 2. Locate the by category section on the left and check the hammer box under handtools |	Only products that contain the term hammer on their names and related products are displayed | Brief | UI | No - Fails|
| T03 | Filter by price	|  1. Navigate to the url: Practice Software Testing - Toolshop - v5.0 2. Locate the price filter on the left adjust the bar to be from 50-100 3. Observe what happens to the products | Products displayed should have their prices values lying from 50 to 100 | Brief | UI | No - Tested by hand|
| TCO4 | Search for products | 1. Send a GET request to /products/search?q=pliers. 2. Inspect the response body. 3. Verify the names of the returned products. | The API returns a 200 ok response status and every returned product has "pliers" in its name. | API Documentation | API | Yes |
| TC05 | Partial search | 1. Navigate to the url: Practice Software Testing - Toolshop - v5.0 2. 2. Locate the search bar and enter the term "plie" 3. Click on the search button | Products displayed should have the partial term | Product owner's answers | UI | YES |
| TC06 | Perform case search | 1. Navigate to the url: Practice Software Testing - Toolshop - v5.0 2. 2. Locate the search bar and enter the term "pLIErs" 3. Click on the search button | Search ignores case and displays products of pliers irregardless of the case | Product owner's answers | UI | YES |
| TC07 | Search for non existent | 1. Navigate to the url: Practice Software Testing - Toolshop - v5.0 2. 2. Locate the search bar and enter the term "xyzDoesNotExist" 3. Click on the search button | Page displays the correct message on the screen | Product owner's answers | UI | NO - Skipped|


## Test data and environment

Test data:
1. Existing product names like pliers and hammer
2. Category names: Hand tools and subcategory hammer
3. Minimum and maximum price values 50, 100
4. API endpoint /products/search?q=pliers.

Test enviromnent:
1. Website URL: https://practicesoftwaretesting.com/
2. API URL: https://api.practicesoftwaretesting.com/
3. Broswer

## Release criteria

The application can be considered suitable for release when:
1. TC01 displays relevant search results in ascending order of price (lowest to highest).

2. TC02 displays only products belonging to the selected category.

3. TC03 displays products whose prices fall within the selected minimum and maximum price range.

4. TC04 returns a successful API response containing products whose names match the search term.

Release should be put on hold if any of the following occurs:
1. Incorrect sorting: Products are not arranged in the requested price order.

2. Incorrect category filtering: Products outside the selected category are displayed or valid products belonging to the selected category are excluded.

3. Incorrect price filtering: Products priced below the minimum or above the maximum selected price are displayed.

4. API search failure: The product search API returns an unsuccessful response, an invalid response structure or unrelated products.

## How to run the tests

- Clone the repo into a new folder
- Follow install and setup instructions in the README.md
- - Run the command npx playwright test in terminal
 
## What the suit covers 

- Suit covers both API and UI tests for search, sort and filtering functionalities.
- It does not cover signing in tests and account associated functionalities, cart and checkout

## Known defects

- Performing sort Price (High - Low) and viceversa and then searching for a product fails and is marked as an fail in the tests
