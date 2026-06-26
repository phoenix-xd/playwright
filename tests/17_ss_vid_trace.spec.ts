import {test,expect} from '@playwright/test'


test('screenshots demo',async ({page})=>{

await page.goto("https://demowebshop.tricentis.com/")

const timestamp=Date.now();

//page screenshot
//await page.screenshot({path:'screenshots/'+'homepage'+timestamp+'.png'})

//full page screenshot
//await page.screenshot({path:'screenshots/'+'fullpage'+timestamp+'.png', fullPage:true})

//element screenshot
//const logo=page.locator("img[alt='Tricentis Demo Web Shop']");
//logo.screenshot({path:'screenshots/'+'logo'+timestamp+'.png'})

//await page.locator("img[alt='Tricentis Demo Web Shop']").screenshot({path:'screenshots/'+'logo'+timestamp+'.png'})

await page.locator('.product-grid.home-page-product-grid').screenshot({path:'screenshots/'+'featuredproducts'+timestamp+'.png'})

})

// screenshot from config file
// off
// on 
// only-on-failure
// on-first-failure

test.only('screenshots from config',async ({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123X'); //password incorrect
  await page.getByRole('button', { name: 'Log in' }).click();
   await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
  
})

// vid from config file

// off
// on
// on-first-retry
// on-all-retries
// retain-on-failure
// retain-on-first-failure
// retain-on-failure-and-retries
// retry-with-video

/*
3 ways to create trace file(.zip)
------------------------------
1) using playwright.config.ts
2) using command
             npx playwright test mytest.spec.ts --trace on
3) code(programmitically)

     context.tracing.start({screenshots:true,snapshots:true});
     //statements
      context.tracing.stop({path:'trace.zip'});

To view trace file ( 3 ways)
---------------------------
1) from html file--> click on trace.zip
2) through command  - npx plawright show-trace trace.zip
3) utility  -- > https://trace.playwright.dev/    ( drag and drop/upload trace.zip file)

*/

// trace config file options
// 'on-first-retry' - Record a trace only when retrying a test for the first time.
// 'on-all-retries' - Record traces for all test retries.
// 'off' - Do not record a trace.
// 'on' - Record a trace for each test. (not recommended as it's performance heavy)
// 'retain-on-failure' - Record a trace for each test, but remove it from successful test runs.

test.only('tracing test', async ({page,context}) => {


 context.tracing.start({screenshots:true,snapshots:true});

 await page.goto('https://www.demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123'); 
  await page.getByRole('button', { name: 'Log in' }).click();
   await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');

  context.tracing.stop({path:'trace.zip'});
    
});
