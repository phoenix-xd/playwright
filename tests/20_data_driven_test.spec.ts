import { test, expect } from '@playwright/test';
import {parse} from 'csv-parse/sync';
import fs from 'fs';
import * as XLSX from 'xlsx';

//testdata
const searchItems:string[]=['laptop', 'Gift card', 'smartphone', 'monitor'];

//using for-of loop
/*for(const item of searchItems)
{
test(`search test for ${item}`,async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
        await page.locator("input[value='Search']").click();      // click on the button
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
    });
}
*/


//using forEach function
/*searchItems.forEach((item)=>{
    test(`search test for ${item}`,async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');
            await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
            await page.locator("input[value='Search']").click();      // click on the button
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
        });

})
*/


//describe
    test.describe("searching items",async()=>{
        searchItems.forEach((item)=>{
            test(`search test for ${item}`,async ({ page }) => {
                    await page.goto('https://demowebshop.tricentis.com/');
                    await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
                    await page.locator("input[value='Search']").click();      // click on the button
                    await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
                });

    })


})



const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"],
];


for (const [email, password, validity] of loginTestData) {

    test.describe('Login data driven test', async () => {

        test(`Login test for ${email} and ${password}`, async ({ page }) => {

            await page.goto('https://demowebshop.tricentis.com/login');

            // Fill login form
            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator('input[value="Log in"]').click();

            if (validity.toLowerCase() === 'valid') {
                // Assert logout link is visible - indicates successful login
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });

            } else {
                // Assert error message is visible
                const errorMessage = page.locator('.validation-summary-errors');
                await expect(errorMessage).toBeVisible({ timeout: 5000 });

                // Assert user is still on the login page
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }

        })
    })

}


// reading json data from external file

const jsonPath="testdata/data.json";
const loginData:any=JSON.parse(fs.readFileSync(jsonPath,'utf-8'));

//main test
test.describe('Login data driven test', async()=> {

    for (const { email, password, validity } of loginData) {
            test(`Login test with email: "${email}" and password: "${password}"`, async ({ page }) => {
                await page.goto('https://demowebshop.tricentis.com/login');

                // Fill login form
                await page.locator('#Email').fill(email);
                await page.locator('#Password').fill(password);
                await page.locator('input[value="Log in"]').click();

                if (validity.toLowerCase() === 'valid') {
                    // Assert logout link is visible - indicates successful login
                    const logoutLink = page.locator('a[href="/logout"]');
                    await expect(logoutLink).toBeVisible({ timeout: 5000 });
                } else {
                    // Assert error message is visible
                    const errorMessage = page.locator('.validation-summary-errors');
                    await expect(errorMessage).toBeVisible({ timeout: 5000 });

                    // Assert user is still on the login page
                    await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
                }
            });
        }

});

/*
Pre-requisite:
Install the csv-parse module to read CSV files:
    npm install csv-parse
	

*/


//Reading data from csv
const csvPath='testdata/data.csv';
const fileContent=fs.readFileSync(csvPath,'utf-8');

interface LoginRecord { email: string; password: string; validity: string; }

const records: LoginRecord[] = parse(fileContent,
                        {
                            columns: true,
                            skip_empty_lines: true
                        }
                    ) as LoginRecord[];

//main test
test.describe('Login data driven test', async()=> {

    for (const data of records) {
            test(`Login test 2 with email: "${data.email}" and password: "${data.password}"`, async ({ page }) => {
                await page.goto('https://demowebshop.tricentis.com/login');

                // Fill login form
                await page.locator('#Email').fill(data.email);
                await page.locator('#Password').fill(data.password);
                await page.locator('input[value="Log in"]').click();

                if (data.validity.toLowerCase() === 'valid') {
                    // Assert logout link is visible - indicates successful login
                    const logoutLink = page.locator('a[href="/logout"]');
                    await expect(logoutLink).toBeVisible({ timeout: 5000 });
                } else {
                    // Assert error message is visible
                    const errorMessage = page.locator('.validation-summary-errors');
                    await expect(errorMessage).toBeVisible({ timeout: 5000 });

                    // Assert user is still on the login page
                    await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
                }
            });
        }
});


// xlsx file reading

/*

Pre-requisite:  Install the xlsx Library
    npm install xlsx
	

*/

//Loaded excel file
//file--> workbook---sheets--rows & columns

const excelPath="testdata/data.xlsx";
const workbook=XLSX.readFile(excelPath);
const sheetNames=workbook.SheetNames[0];
const worksheet=workbook.Sheets[sheetNames];

//convert sheet into json

const loginData1 :any=XLSX.utils.sheet_to_json(worksheet);
console.log(loginData);

//main test
test.describe('Login data driven test', async()=> {

    for (const { email, password, validity } of loginData1) {
            test(`Login test 3 with email: "${email}" and password: "${password}"`, async ({ page }) => {
                await page.goto('https://demowebshop.tricentis.com/login');

                // Fill login form
                await page.locator('#Email').fill(email);
                await page.locator('#Password').fill(password);
                await page.locator('input[value="Log in"]').click();

                if (validity.toLowerCase() === 'valid') {
                    // Assert logout link is visible - indicates successful login
                    const logoutLink = page.locator('a[href="/logout"]');
                    await expect(logoutLink).toBeVisible({ timeout: 5000 });
                } else {
                    // Assert error message is visible
                    const errorMessage = page.locator('.validation-summary-errors');
                    await expect(errorMessage).toBeVisible({ timeout: 5000 });

                    // Assert user is still on the login page
                    await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
                }
            });
        }

});
