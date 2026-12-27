// Rest Parameters (...args)
function countErrors(...errors: string[]):number{
    return errors.length;
}

console.log(countErrors("404 Not Found", "500 Internal Server Error"));
console.log(countErrors());

// Callback Functions
function executeStep(stepName: string, action:()=> void): void{
    console.log(`START: ${stepName}`);
    action();
    console.log(`END: ${stepName}`);
}

executeStep("Click Login",()=>{
    console.log("Clicking the login button...");
})

// Callback Functions - Example 2
function runTest(testName: string, testBody:()=> void): void{
    console.log(`Running test: ${testName}`);
    testBody();
}

runTest("Search Product", ()=>{
    console.log("Searching for laptop...");
})

// Scope and Closures
function createRetryTracker():() => number{
    let attempts: number=0;

    return () =>{
        attempts++;
        return attempts;
    }
}

const trackRetry=createRetryTracker();
console.log(trackRetry());
console.log(trackRetry());