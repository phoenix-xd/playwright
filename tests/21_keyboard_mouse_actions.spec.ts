/*
Keyboard methods:
insertText
down
press
type
up

await page.keyboard
*/

import { test, expect } from '@playwright/test';

test('keyboard actions', async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

const input1=page.locator('#input1');

//1) fous on input1
await input1.focus(); //await input1.click();

//2) provide the text input1
await page.keyboard.insertText("welcome");

//3) Ctrl + A - select the text from input1
await page.keyboard.down('Control');
await page.keyboard.press('A');
await page.keyboard.up('Control');

//4) Ctrl +C - copy the text from input 1
await page.keyboard.down('Control');
await page.keyboard.press('C');
await page.keyboard.up('Control');


//5 Press TAB - 2 times
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');


//6) Ctrl + V  - past the text in input2
await page.keyboard.down('Control');
await page.keyboard.press('V');
await page.keyboard.up('Control');


//7) Press TAB - 2 times
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');


//8) Ctrl+V - past the text in input 3
await page.keyboard.down('Control');
await page.keyboard.press('V');
await page.keyboard.up('Control');

await page.waitForTimeout(5000);

})


test.only('keyboard actions - simple way', async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

const input1=page.locator('#input1');

//1) fous on input1
await input1.focus(); //await input1.click();

//2) provide the text input1
await page.keyboard.insertText("welcome");

//3) Ctrl + A - select the text from input1
await page.keyboard.press('Control+A');

//4) Ctrl +C - copy the text from input 1
await page.keyboard.press('Control+C');

//5 Press TAB - 2 times
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');


//6) Ctrl + V  - past the text in input2
await page.keyboard.press('Control+V');


//7) Press TAB - 2 times
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');


//8) Ctrl+V - past the text in input 3
await page.keyboard.press('Control+V');

await page.waitForTimeout(5000);

})


// Mouse Actions



test('Mouse hover',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const pointme=page.locator('.dropbtn');
    await pointme.hover();

    const laptops=page.locator('.dropdown-content a:nth-child(2)');
    await laptops.hover();

    await page.waitForTimeout(5000);

})


test('Right click',async ({page})=>{

    await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html');

    const button=page.locator('span.context-menu-one');
    await button.click({button:'right'});  // this will perform the right click action
  await page.waitForTimeout(5000);

})

test('Double click',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const btncopy=page.locator("button[ondblclick='myFunction1()']");
    await btncopy.dblclick();  // performs teh double click action

    const field2=page.locator('#field2');
    expect(field2).toHaveValue('Hello World!');

    await page.waitForTimeout(5000);

})


test.only('Drag and drop',async ({page})=>{

    await page.goto('http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html#google_vignette');

    const rome=page.locator("#box6");
    const italy=page.locator("#box106");

    //Appraoch 1:  mouse hover and drag manually

    await rome.hover();
    await page.mouse.down();
    await italy.hover();
    await page.mouse.up();

    //Appraoch 2:  mouse hover and drag manually

    const washington=page.locator('#box3');
    const usa=page.locator('#box103');

    await washington.dragTo(usa); // this wil perform drag and drop action

    await page.waitForTimeout(5000);

})