//Import playwright module
import {test, expect} from '@playwright/test'

//write a test
test ('My first Playwright TypeScript Test', async({page})=>{

// go to URL
await page.goto('https://www.myntra.com/');

//search with keywords
await page.getByRole('textbox', { name: 'Search for products, brands' }).click();
await page.getByRole('textbox', { name: 'Search for products, brands' }).fill('earings women');
await page.getByRole('textbox', { name: 'Search for products, brands' }).press('Enter')

//click on women and mouser over on kurti
await page.getByRole('link', { name: 'Kurtas & Suits' }).click();

//validate the tile

await expect(page).toHaveTitle('Kurtis For Women');


})







