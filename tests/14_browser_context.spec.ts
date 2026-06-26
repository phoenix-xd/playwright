import { test, expect, chromium } from '@playwright/test';


// Browser ---> Context ----> pages

//Browser ---> chromium, firefox, webkit

//Contexts ---> we can have multiple contexts for multiple users/apps for the same browser 
               // provide a way to operate multiple independent browser sessions.
//page ---> New Tab, Window, Popup


test('browser settings', async()=>{

const browser=await chromium.launch({headless:false});  // runs in headed mode - we can see UI
//const browser=await chromium.launch({headless:true});  // runs in headedless mode - we can't see UI
    
const context=await browser.newContext(
    {
        viewport:{width:1200, height:800},
        locale:'en-US',
        //proxy:{server:'http://myproxy.com:3245'}
        ignoreHTTPSErrors:true

    }
);


const page=await context.newPage();

 //  Simulate maximize the page: set large viewport size
  await page.setViewportSize({ width: 1920, height: 1080 });// maximize the page by setting size

  //Minimize the page : (Not Directly Supported)
 // Simulate minimize
//await page.setViewportSize({ width: 1, height: 1 });



await page.goto("https://www.google.com/");
//await page.goto("https://expired.badssl.com/");

console.log("title of the page:", await page.title());


await page.waitForTimeout(7000);

})


test("handle tabs",async()=>{

     const browser=await chromium.launch();  // Create browser
    const context=await browser.newContext();  // create context
   
    // creating 1 page
    const parentPage=await context.newPage();

    await parentPage.goto("https://testautomationpractice.blogspot.com/")
    
    // 2 statements should go parallely
   //context.waitForEvent('page'); // pending, fulfilled, rejected
   // parentPage.locator("button:has-text('New Tab')").click(); // opens new tab/new page

    const [childPage]=await Promise.all([context.waitForEvent('page'),parentPage.locator("button:has-text('New Tab')").click()]);


   //Appraoch 1: switch between pages and get titles ( using context)
    const pages=context.pages();  // returns an array
    console.log("Number of pages created:",pages.length)

    console.log("Title of the Parent page:", await pages[0].title());
    console.log("Title of the Child page:", await pages[1].title());

    //Appraoch 2: alternate

    console.log("Title of the Parent page:", await parentPage.title());
    console.log("Title of the Child page:", await childPage.title());

})


test('browser settings', async()=>{

const browser=await chromium.launch({headless:false});  // runs in headed mode - we can see UI
const context=await browser.newContext();
const page=await context.newPage();


context.addCookies( [ 
                        {name:'mycookie', value:'123456', url:'http://www.automationpractice.pl/index.php'}
                    ]
                );
console.log("Cookie added....")



await page.goto("http://www.automationpractice.pl/index.php");

// 1) Get the details of cookie by name
const allthecookiesadded=await context.cookies();

const retrievedcookie=allthecookiesadded.find( (i) => i.name==='mycookie');

console.log("Printing cokie details:", retrievedcookie);
expect(retrievedcookie?.value).toBe('123456');
expect(retrievedcookie).toBeDefined();


//2) Get all the cookies
console.log("Total number of cookies created:", allthecookiesadded.length); //2
expect(allthecookiesadded.length).toBeGreaterThan(0);


console.log("Printing all the cookies:")

for(const cookie of allthecookiesadded)
{
    console.log(`${cookie.name}: ${cookie.value}`);
}

//3) clear all the cookies from browser
await context.clearCookies();


//verify the number of cookies - 0
const allcookies=await context.cookies();
console.log("Number of cookies after clearing:", allcookies.length);

expect(allcookies.length).toBe(0);


await page.waitForTimeout(5000);

})
