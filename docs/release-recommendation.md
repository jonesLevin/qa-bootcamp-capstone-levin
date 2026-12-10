
# Release recommendation

**Recommendation: Hold the release. Do not ship**

## Evidence
3 tests run - 1 is expected to fail

| Criterion | Result | Notes |
|---|---|---|
| TC01: price sort, lowest to highest | Failed | product - Pliers $12.01 is listed before product - Long Nose Pliers $14.24 where $14.24 is higher than $12.01. |
| TC02: category filter | Not run - Tested manually| No result, so the criterion cannot be confirmed. |
| TC03: price range filter | Not run | No result, so the criterion cannot be confirmed. |


## Biggest remaining risk

Unverified filtering and API behaviour. Category filtering (TC02) and  price range filtering (TC03)have not been tested meaning wrong results from any of them could reach users unnoticed.  

## What would change my mind

I would change the recommendation to "release" if:

1. TC01 passes with `test.fail` removed and the test checking ascending order or the sorting defect is fixed and retested.
2. TC02 and TC03 are run and all pass.
3. A manual check confirms there are no wrong results in the category filter or price filter
4. The sorting defect is formally accepted as a known issue by the product owner. 
