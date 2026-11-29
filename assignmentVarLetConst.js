//Week1 Day 2 Assignments
const browserVersion='Chrome'
function getBrowserVersion(){
    
    if(browserVersion==='Chrome'){
        var browserVersionVar='Let FireFox'
        let browserVersionLet='Let Safari'
        console.log("Trying to access global browser Version is ",browserVersion);
        console.log("Trying to access browser Version using let identifier is ",browserVersionLet );

    }
    console.log("Trying to access global browser Version outside the if condition is ",browserVersion)
    console.log("Trying to access browser version using var identifier is ",browserVersionVar);
    

}
getBrowserVersion()