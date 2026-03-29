
import {test, expect} from '@playwright/test'

//write a test
test ('Capture the screenshots in web page', async({page})=>{

// go to URL
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

// Enter username and password
await page.getByRole('textbox', { name: 'Username' }).click();
await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
await page.getByRole('textbox', { name: 'Password' }).click();
await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

// Click on Login
await page.getByRole('button', { name: 'Login' }).click();

//Validate the title
await expect(page.getByRole('heading')).toContainText('Dashboard');

//Validate the brand name
await expect(page.getByRole('link', { name: 'client brand banner' })).toBeVisible();

//Element Screenshot
await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div/div[2]').screenshot({path :'./Screenshots/ElementScreenshot.png'});

//Page Screenshot
await page.screenshot({path :'./Screenshots/PageScreenshot.png'});

//Full page screenshot
await page.screenshot({path :'./Screenshots/PageScreenshot.png', fullPage:true});

})