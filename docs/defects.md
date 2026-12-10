## Defect: Search results not sorted by price (high to low) when sorting is applied before searching
- **Where:** Home page product list (https://practicesoftwaretesting.com/), sort dropdown and search box
- **Environment:** Chromium, https://practicesoftwaretesting.com/
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com/
  2. In the sort dropdown, select the "price (High-Low)" option (`price,desc`)
  3. Type "pliers" in the search box and click the search button
  4. Read the prices of the products in the results list from top to bottom
- **Expected:** All displayed products have "pliers" in their name and they are arranged from the highest price to the lowest (source: test case "Sort by price then perform a search")
- **Actual:** The products all contain "pliers", but the prices are not in descending order. For example, product - Pliers $12.01 is listed before product - Long Nose Pliers $14.24  where $14.24 is higher than $12.01. The sort drop down still shows Price (High - Low)
- **Evidence:** <img src="./screenshots/product-search.png" alt="Product Search Screenshot" width="600">
- **Severity:** Medium. Sorting is a core browsing feature and wrong ordering misleads users who rely on it to find the most or least expensive item. It doesn't block searching or purchasing and users can still read the prices and compare them manually.