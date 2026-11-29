//Home Assignment: String Manipulation

function reverseString(text){
let reverseWord=''
for(i=text.length-1;i>=0;i--){
reverseWord+=text.charAt(i);
    
}
return reverseWord
}
let text='Testleaf'

console.log(reverseString(text));