import {test, expect, Locator} from "@playwright/test";

// single select drop down

test("Single Select Drop down",async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //1) select option from the drop down ( 4 ways)

    //await page.locator('#country').selectOption('India');   // visible text
    //await page.locator('#country').selectOption({value:'uk'});   // by using value attribute
    //await page.locator('#country').selectOption({label:'India'});   // by using label
    //await page.locator('#country').selectOption({index:3});   // by using index
    
    
    //2) check number of options in the dropdown(count)
    const dropdownOptions:Locator= page.locator('#country>option');
    await expect(dropdownOptions).toHaveCount(10);


    //3) check an option present in the dropdown

    const optionsText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());   
    console.log(optionsText)

    expect(optionsText).toContain('Japan'); // Check if the array contains "Japan"


    //4) printing options from the drop down
    for(const option of optionsText)
    {
        console.log(option)
    }


    await page.waitForTimeout(3000);
})

//Multi select drop down


test("Multi Select Drop down",async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //1) select option from the drop down ( 4 ways)
    //await page.locator("#colors").selectOption(['Red','Blue','Green']);   // using visible text
    //await page.locator("#colors").selectOption(['red','green','white']);   // using value attribute
    //await page.locator("#colors").selectOption([ {label:'Red'}, {label:'Green'}, {label:'Yellow'} ]);   // using label
    //await page.locator("#colors").selectOption([ {index:0},{index:2},{index:4} ]);   // using index
    
              
    //2) check number of options in the dropdown(count)
    const dropdownOptions:Locator= page.locator('#colors>option');
    await expect(dropdownOptions).toHaveCount(7);

    //3) check an option present in the dropdown
    const optionsText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());   
    console.log(optionsText)

    expect(optionsText).toContain('Green'); // Check if the array contains "Green"


    //4) printing options from the drop down

    for(const option of optionsText)
    {
        console.log(option);
    }


  

    await page.waitForTimeout(5000);
})

// verify if dropdown is sorted or not


test("Verify dropdown is Sorted",async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const dropDownOptions:Locator=page.locator('#animals>option');  // sorted
    //const dropDownOptions:Locator=page.locator('#colors>option');  // not sorted
    


    //console.log(await dropDownOptions.allTextContents());

    const optionsText:string[]=(await dropDownOptions.allTextContents()).map(text=>text.trim());

    const originalList:string[]=[...optionsText];
    const sortedList:string[]=[...optionsText].sort();

    console.log("Original list:",originalList);
    console.log("Sorted list:",sortedList);
    
    expect(originalList).toEqual(sortedList);

    //await page.waitForTimeout(5000);
})

// verify if drop down have duplicate options


test("Verify dropdown contains duplicates",async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //const dropDownOptions:Locator=page.locator('#colors>option');  // having duplicates
    const dropDownOptions:Locator=page.locator('#animals>option');  // not having duplicates
    
    const optionsText:string[]=(await dropDownOptions.allTextContents()).map(text=>text.trim());


    const myset=new Set<string>();   // Set - duplicates not allowed
    const duplicates:string[]=[];    // array  - duplicates allowed


    for(const text of optionsText)
    {
        if(myset.has(text))
        {
            duplicates.push(text);
        }
        else{
            myset.add(text);
        }
    }

    console.log("Duplicate options are:===>", duplicates);

    if(duplicates.length>0)
    {
        console.log("Duplicate options found.", duplicates)
    }
    else{
        console.log("No duplicate options found..")
    }


    expect(duplicates.length).toBe(0);


    //await page.waitForTimeout(5000);
})