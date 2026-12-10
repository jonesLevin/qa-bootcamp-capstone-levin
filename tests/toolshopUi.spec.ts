
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/sort_and_search.page';

test('TC01', async ({ page }) => {
    test.fail(true, 'Known bug: prices not sorted high to low after search');

    const home = new HomePage(page);
    await home.goto();
    await home.sortBy('price,desc');
    await home.search('pliers');
    await home.waitForResults();

    const names = await home.getProductNames();
    const prices = await home.getProductPrices();

    // Make sure we got some results
    expect(names.length).toBeGreaterThan(0);

    // Collect any names that don't contain "pliers"
    const badNames = [];
    for (let i = 0; i < names.length; i++) {
    if (!names[i].toLowerCase().includes('pliers')) {
        badNames.push(names[i]);
    }
    }
    expect(badNames).toEqual([]);

    // Collect any place where a price is higher than the one before it
    const outOfOrder = [];
    for (let i = 1; i < prices.length; i++) {
    if (prices[i] > prices[i - 1]) {
        outOfOrder.push(
        names[i - 1] + ' ($' + prices[i - 1] + ') is listed before ' +
        names[i] + ' ($' + prices[i] + ')'
        );
    }
    }
    expect(outOfOrder).toEqual([]);
});

// Partial search: "ham" returns products with "ham" in the name
test('TC05', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.search('ham');
  await home.waitForResults();

  const names = await home.getProductNames();

  expect(names.length).toBeGreaterThan(0);

  const badNames = [];
  for (let i = 0; i < names.length; i++) {
    if (!names[i].toLowerCase().includes('ham')) {
      badNames.push(names[i]);
    }
  }
  expect(badNames).toEqual([]);
});


// Case search: "Pliers" (capitalised) returns pliers products
test('TC06', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.search('Pliers');
  await home.waitForResults();

  const names = await home.getProductNames();

  expect(names.length).toBeGreaterThan(0);

  const badNames = [];
  for (let i = 0; i < names.length; i++) {
    if (!names[i].toLowerCase().includes('pliers')) {
      badNames.push(names[i]);
    }
  }
  expect(badNames).toEqual([]);
});