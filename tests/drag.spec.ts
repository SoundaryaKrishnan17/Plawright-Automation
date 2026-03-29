import {test, expect} from '@playwright/test'

//write a test
test ('Drag and drop the element in web page', async({page})=>{
    // 1. Navigate to the site
    await page.goto('https://testautomationpractice.blogspot.com/');

    // 2. Define the source and target
    const source = page.locator('#draggable');
    const target = page.locator('#droppable');

    // 3. Perform the drag and drop action
    await source.dragTo(target);

    // 4. ASSERTION: Verify the text changed to "Dropped!"
    await expect(target).toHaveText('Dropped!');

})