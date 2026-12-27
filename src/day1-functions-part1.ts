// Void Functions
function printBug(bugId: number, title: string): void {
    console.log(`Bug #${bugId}: ${title}`);
}
printBug(101, "Login button broken");

// Default Parameters
function runSuite(suiteName: string, browser: string = "chromium"): void {
    console.log(`Running ${suiteName} on ${browser}`);
}

runSuite("Smoke");
runSuite("Regression", "firefox");

// Arrow Functions
const isPassed = (statusCode: number): boolean => statusCode === 200;
console.log(isPassed(200));
console.log(isPassed(500));