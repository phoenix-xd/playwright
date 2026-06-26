import {test, expect, Locator} from "@playwright/test";


test("XPath demo in playwright", async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    //1. Absolute xpath - logo
    const absolutelogo:Locator =page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
    await expect(absolutelogo).toBeVisible();


    //2. Relative xpath - logo

    const relativelogo:Locator =page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(relativelogo).toBeVisible();


//3. contains()

    const products:Locator=page.locator("//h2/a[contains(@href,'computer')]");

   const productsCount: number= await products.count();
   console.log("No of Computer related products:",productsCount);  //4
   expect(productsCount).toBeGreaterThan(0);

  //console.log(await products.textContent());  //Error: strict mode violation: 

console.log("First computer related product:", await products.first().textContent());  
console.log("Last computer related product:", await products.last().textContent());
console.log("Nth computer related product:", await products.nth(2).textContent());  // Index is starting from 0 (Zero)

let productTitles:string[]=await products.allTextContents(); // getting all the matched products in to an array

console.log("All computer related products titles:",productTitles);

for(let pt of productTitles)
{
    console.log(pt);
}


//4. start-with()

const buildignProducts:Locator=page.locator("//h2/a[starts-with(@href,'/build')]"); // returns multiple elements

const count : number=await buildignProducts.count();
expect(count).toBeGreaterThan(0);


//5. text() . 

const reglink: Locator=page.locator("//a[text()='Register']");
await expect(reglink).toBeVisible();

//6. last()

const lastitem: Locator=page.locator("//div[@class='column follow-us']//li[last()]");
await expect(lastitem).toBeVisible();
console.log("Text content of last element: ", await lastitem.textContent());

//7. position()

const positionitem: Locator=page.locator("//div[@class='column follow-us']//li[position()=3]");
await expect(positionitem).toBeVisible();
console.log("Text content of positinal element: ",await positionitem.textContent());


})


// dynamic element handling using xpath


// using xpath
/*
test('Handle Dynamic Elements using XPath', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    
    // Loop to click the button 5 times
    for (let i = 1; i <= 5; i++) {
     
      let button:Locator = page.locator('//button[text()="STOP" or text()="START"]'); // Locate the button with either 'STOP' or 'START' text
      // let button = await page.locator('//button[@name="start"]');
      //let button = await page.locator('//button[@name="start" or @name="stop"]');
      // let button = await page.locator('//button[contains(@name,"st")]');
      // let button = await page.locator('//button[starts-with(@name,"st")]');
      
      // Click the button
      await button.click();
      
      // Wait for 2 seconds
      await page.waitForTimeout(2000);
    }
  });

*/


//Using css

/*
test('Handle Dynamic Elements using using CSS locator', async ({ page }) => {
  // Navigate to the target page
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Loop to click the button 5 times
  for (let i = 1; i <= 5; i++) {
    // Locate the button using a CSS attribute selector (name can be 'start' or 'stop')
    const button = page.locator('button[name="start"], button[name="stop"]');

    // Click the button
    await button.click();

    // Wait for 2 seconds
    await page.waitForTimeout(2000);
  }
});

*/

//Using playwright specific locators

test('Handle Dynamic Elements using PW Locators', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // Loop to click the button 5 times
  for (let i = 1; i <= 5; i++) {
    // Locate button by role and dynamic name
    const button = page.getByRole('button', { name: /START|STOP/ });

    // Click the button
    await button.click();

    // Wait for 2 seconds
    await page.waitForTimeout(2000);
  }
});
