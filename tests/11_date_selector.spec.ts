import {test, expect, Locator,Page} from "@playwright/test"

async function selectDate(targetYear:string, targetMonth:string,targetDate:string,page:Page,isFuture:boolean)
{

    while(true)
    {
        const currentMonth=await page.locator('.ui-datepicker-month').textContent();
        const currentYear=await page.locator('.ui-datepicker-year').textContent();

        if(currentMonth===targetMonth && currentYear===targetYear)
        {
            break;
        }

        if(isFuture)
        {
        await page.locator('.ui-datepicker-next').click(); //Future 
        }
        else{
        await page.locator('.ui-datepicker-prev').click(); //Past 
        }
        //await page.waitForTimeout(2000);
    }


    const allDates=await page.locator(".ui-datepicker-calendar td").all();

    for(let dt of allDates)
    {
        const dateText=await dt.innerText();
        if(dateText === targetDate)
        {
            await dt.click()
            break;
        }

    }
}



test("JQuery datepicker", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInput:Locator=page.locator('#datepicker');
    expect(dateInput).toBeVisible();

//Appraoch 1: using fill() method
//dateInput.fill("06/20/2025");   //mm/dd/yyyy

//Appraoch 2: using date picker

await dateInput.click(); //opens the date picker

//future target date
/*const year='2026';
const month='June';
const date='15';
*/
//past target date

const year='2024';
const month='June';
const date='15';


selectDate(year,month,date,page,false); // futuredate-true  pastdate-false

const expectedDate='06/15/2024';  //mm//dd//yyyy
await expect(dateInput).toHaveValue(expectedDate);


await page.waitForTimeout(5000);

})

test('Booking.com Date Picker Test - Check-in and Check-out', async ({ page }) => {
  await page.goto('https://www.booking.com/');

  // Click on the date picker field to open calendar
  await page.getByTestId('searchbox-dates-container').click();

  // ==== Check-in Date Selection ====
  let checkinYear: string = "2026";
  let checkinMonth: string = "June";
  let checkinDay: string = "20";

  // Navigate through the calendar to find the desired check-in month and year
  while (true) {
    const checkInMonthYear = await page.locator("h3[aria-live='polite']").nth(0).innerText();
    const currentMonth = checkInMonthYear.split(" ")[0];    //February 2026
    const currentYear = checkInMonthYear.split(" ")[1];

    if (currentMonth === checkinMonth && currentYear === checkinYear) {
       break;
    } 
    else {
      await page.locator('button[aria-label="Next month"]').click();
    }
  }

  // Select the specific check-in date
  let allDates = await page.locator('table.b8fcb0c66a tbody').nth(0).locator('td').all();
  let checkinDateSelected = false;

  for (let date of allDates) {
    const dateText = await date.innerText();
    if (dateText === checkinDay) {
      await date.click();
      checkinDateSelected = true;
      break;
    }
  }

  // Assertion to confirm check-in date was selected
  expect(checkinDateSelected).toBeTruthy();


  // ==== Check-out Date Selection ====
  let checkoutYear: string = "2026";
  let checkoutMonth: string = "July";
  let checkoutDay: string = "25";

  // Navigate to the required check-out month and year
  while (true) {
    const checkOutMonthYear = await page.locator("h3[aria-live='polite']").nth(1).innerText();
    const currentMonth = checkOutMonthYear.split(" ")[0];
    const currentYear = checkOutMonthYear.split(" ")[1];

    if (currentMonth === checkoutMonth && currentYear === checkoutYear) {
      break;
    } else {
      await page.locator('button[aria-label="Next month"]').click();
    }
  }

  // Select the specific check-out date
  allDates = await page.locator('table.b8fcb0c66a tbody').nth(1).locator('td').all();
  let checkoutDateSelected = false;

  for (let date of allDates) {
    const dateText = await date.innerText();
    if (dateText === checkoutDay) {
      await date.click();
      checkoutDateSelected = true;
      break;
    }
  }

  // Assertion to confirm check-out date was selected
  expect(checkoutDateSelected).toBeTruthy();

  await page.waitForTimeout(5000); // just to visually observe the result during test run (optional)
});