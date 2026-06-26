import { test, expect } from '@playwright/test';


// ---- Groups ------
// to run a specific group use the command : npx playwright test --grep @group1


test.describe('Group1',async()=>{
    
    test('Test1', async () => {
        console.log(" this is Test1 ......")
    });


    test('Test2', async () => {
        console.log(" this is Test2 ......")
    });

})


test.describe('Group2',async()=>{
  
    test('Test3', async () => {
        console.log(" this is Test3 ......")
    });


    test('Test4', async () => {
        console.log(" this is Test4 ......")
    });

})

// ---- Hooks ------
// beforeAll, afterAll, beforeEach, afterEach

test.describe('Hooks',async()=>{

    test.beforeAll(async()=>{
        console.log("This is before all hook")
    })

    test.afterAll(async()=>{
        console.log("This is after all hook")
    })

    test.beforeEach(async()=>{
        console.log("This is before each hook")
    })

    test.afterEach(async()=>{
        console.log("This is after each hook")
    })

    test('Test5', async () => {
        console.log(" this is Test5 ......")
    });

    test('Test6', async () => {
        console.log(" this is Test6 ......")
    });

})


