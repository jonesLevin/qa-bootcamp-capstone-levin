import { test, expect } from '@playwright/test';

const API_URL = 'https://api.practicesoftwaretesting.com';
const SEARCH_TERM = 'pliers';

test('TC04', async ({ request }) => {

    // Send a request to the endpoint https://api.practicesoftwaretesting.com/products/search
    const response = await request.get(`${API_URL}/products/search`, {
    params: { q: SEARCH_TERM },
    });

    // Check the status code
    expect(response.status()).toBe(200);

    // Read the body and get the list of products
    const body = await response.json();
    const products = body.data;

    // Make sure we got at least one product 
    expect(products.length).toBeGreaterThan(0);

    // Collect any product names that don't contain the search term
    const badNames = [];
    for (let i = 0; i < products.length; i++) {
        const name = products[i].name.toLowerCase();
        if (!name.includes(SEARCH_TERM)) {
            badNames.push(products[i].name);
        }
    }

    // The list of bad names should be empty
    expect(badNames).toEqual([]);
});