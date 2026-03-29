import {test, expect} from '@playwright/test'

//write a test
test ('Select the dropdown in web page', async({page})=>{

//go to url
await page.goto('https://practice.expandtesting.com/dropdown');

// 1. Wait for the dropdown to be ready
const dropdown = page.locator('select#dropdown');
await dropdown.waitFor({ state: 'visible' });

// 2. Select the option using the visible label
await dropdown.selectOption({ label: 'Option 1' });
await expect(dropdown).toHaveValue('1');
await expect(dropdown).toContainText('Option 1');

//Select dropdown using visible text
await page.locator("//select[@id='country']").selectOption('Afghanistan');

// 1. Locate all the option elements inside the specific dropdown
const options = page.locator("//select[@id='country']/option");

// 2. Extract the text from all of them at once
const allCountryNames = await options.allTextContents();

// 3. Compare with our expected list
const expectedCountries = ["Select country", "Afghanistan", "Aland Islands", "Albania"]; 
console.log('Found ${names.length} countries.');

})