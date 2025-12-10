import {test,expect} from '@playwright/test';

test('iframe drag and drop test',async({page})=>{

    await page.goto('https://jqueryui.com/droppable/')


    //drag element / drop element 

    const iframe= page.frameLocator(".demo-frame");

    const dragElement= iframe.locator("[id='draggable']");
    const dropElement= iframe.locator("[id='droppable']");

    await dragElement.dragTo(dropElement)
})