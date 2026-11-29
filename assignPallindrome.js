// Pallindrome Program
function ispalindrome(text){
    let reverseWord=""
    for(i=text.length-1;i>=0;i--){
        reverseWord+=text.charAt(i)
    }
    if(reverseWord===text){
        console.log("Given word is pallindrome");
    }
    else{
        console.log("Given word is not pallindrome");
    }

}
ispalindrome('civic')
ispalindrome('civil')