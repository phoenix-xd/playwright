import {test,expect,Locator } from "@playwright/test"

test("Autosuggest dropdown", async({page})=>{

    await page.goto("https://www.flipkart.com/");

    await page.locator("input[name='q']").fill("smart");  // Search text
    await page.waitForTimeout(5000);

    // Get all the suggested options --> Ctrl+Shift+P  on DOM -->emulate focused page
    const options:Locator=page.locator("ul>li");

    const count=await options.count();
    console.log("Number of suggested options:", count);  //8

    // printing all the suggested options in the console

    console.log("5 th option:", await options.nth(5).innerText());

    console.log("Printing all the auto suggestions.....")
    for(let i=0;i<count;i++)
    {
        //console.log(await options.nth(i).innerText());
        console.log(await options.nth(i).textContent());
    }
    

    //select/click on the smartphone option

    for(let i=0;i<count;i++)
        {
           const text=await options.nth(i).innerText();
           if(text==='smartphone')
           {
            options.nth(i).click();
            break;
           }
           
        }
        

await page.waitForTimeout(3000);

})



test("Bootsrtap hidden dropdown", async ({page})=>{


    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //Login steps
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
  
    //click on the PIM
      await page.getByText('PIM').click();

      //click on Job TiTLE Dropdown
    await page.locator('form i').nth(2).click();
    await page.waitForTimeout(3000);


    // capture all the options from dropdown and count

    const options:Locator=page.locator("div[role='listbox'] span");

    const count:number =await options.count();
    console.log("Number of options in a dropdown:", count);

    // Print all the options

    console.log("All the text contenst:" ,await options.allTextContents());

    console.log("Pring all the options.....")
    for(let i=0;i<count;i++)
    {
      //console.log(await options.nth(i).innerText());
      console.log(await options.nth(i).textContent());
    }

    //Select/click on option
    for(let i=0;i<count;i++)
      {
        const text=await options.nth(i).innerText();
        if(text==='Automaton Tester')
        {
          await options.nth(i).click();
          break;
        }

      }
  
      await page.waitForTimeout(5000);


})