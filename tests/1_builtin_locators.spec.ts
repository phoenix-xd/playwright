/*

Locator - Identifies the element on the page.
DOM - Document Object Model
DOM  is an API Interface provided by browser.

1) page.getByAltText() to locate an element, usually image, by its text alternative.
2) page.getByText() to locate by text content.(Non interactive elements)
3) page.getByRole() to locate by explicit and implicit accessibility attributes.
4) page.getByLabel() to locate a form control by associated label's text.
5) page.getByPlaceholder() to locate an input by placeholder.

6) page.getByTitle() to locate an element by its title attribute.
7) page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

*/
//const { test, expect } = require('@playwright/test');
import {test, expect,Locator} from "@playwright/test"
        

test("Verify Playwright Locators",async ({page})=>{


    await page.goto("https://sauce-demo.myshopify.com/");

    // 1. page.getByAltText() - identifies images (and similar elements) based on the alt attribute.
   // Use this locator when your element supports alt text such as img and area elements.

    const logo:Locator= page.getByAltText("Sauce Demo");
    await expect(logo).toBeVisible();


  // 2. page.getByText() - Find an element by the text it contains. You can match by a substring, exact string, or a regular expression
  // Locate by visible text
  // Use this locator to find non interactive elements like div, span, p, etc. 
  // For interactive elements like button, a, input, etc. use role locators.
 /*
  <p>welcome</p>
  <div>hellow</div>
  
*/
    //const text:Locator=page.getByText("Shopify site");
    //await expect(text).toBeVisible();
 
    //await expect(page.getByText("Shopify site")).toBeVisible();   // full string/full text
    //await expect(page.getByText("Shopify")).toBeVisible();   // provided substring/partial text
    await expect(page.getByText(/Shopify\s+Site/i)).toBeVisible();   //regular expression


     // 3. page.getByRole() - Locating by Role   ( role is not an attribute)
  /* Role locators include buttons, checkboxes, headings, links, lists, tables, 
     and many more and follow W3C specifications for ARIA role.
     Prefer for interactive elements like buttons, checkboxes, links, lists, headings, tables, etc.
*/
  await page.goto("https://www.amazon.com/ap/signin?openid.return_to=https%3A%2F%2Fwww.amazon.com%2F%3Fref_%3Dnav_signin&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=usflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0");
   //await page.getByRole("link",{name:'Register'}).click();
   await expect(page.getByRole("heading",{name:'Create Account'})).toBeVisible();
   
   
     
   //Throws error since Text matching with 3 elements. We cant perform any action.
   //await expect(page.getByText('Register')).toBeVisible(); //  Error: strict mode violation


 // 4. page.getByLabel() - Locate form control by label's text
  // When to use: Ideal for form fields with visible labels.

  //page.getByLabel('First name:').type("John");  // type is deprecated
  await page.getByLabel('Enter mobile number or email').fill("34567890");  
//   await page.getByLabel('last_name').fill("Kenedy");
//   await page.getByLabel('email').fill("abc@gmail.com");
   

  
  // 5. page.getByPlaceholder() - Finds element with a given placeholder text.
  // Best for inputs without a label but having a placeholder

    await page.goto("https://sauce-demo.myshopify.com/");
    await page.getByPlaceholder("Search").fill('jacket');

// 6. page.getByTitle() to locate an element by its title attribute.
  // When to use: When your element has a meaningful title attribute.

//await page.goto("file:///C:/Users/pavan/OneDrive/Desktop/playwrightlocators.html")
// await page.goto("http://127.0.0.1:5500/tests/app.html");

    const link:Locator=page.getByTitle("Search")
    expect(link).toHaveText("Search");

    // await expect(page.getByTitle("Home page link")).toHaveText("Home");
    // await expect(page.getByTitle("HyperText Markup Language")).toHaveText("HTML");



// 7. page.getByTestId() : Locate an element based on its data-testid attribute (other attributes can be configured)
  // When to use: When text or role-based locators are unstable or not suitable.
 

//   await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");
//   await expect(page.getByTestId("profile-name")).toHaveText("John Doe");

})