//Classroom Assignment: Conditional Statements

function launchBrowser(browserName){
  
 if(browserName==='chrome')
        console.log("Test case should be executed in chrome browser");
        else
        console.log("Invalid Browser");

}

function runTests(testType){
    switch(testType){

        case 'smoke':
            console.log("Smoke cases should be executed");
            break;
        case 'sanity':
            console.log("Sanity cases should be executed");
            break;
        case 'regression':
            console.log("Regression cases should be executed");
            break;
        default:
            console.log("Defect Retest cases should be executed");
    }
   


}

let browserName='chrome'
let testType='defect'
launchBrowser(browserName)
runTests(testType)
