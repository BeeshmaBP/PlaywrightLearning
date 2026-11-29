// Create a JavaScript function that determines if a number is positive, negative, or zero and returns a corresponding string indicating the type.
function numberType(number){
if(number>0)
    return ' Given number is positive number'
else if(number==0)
    return 'Given number is zero'
else
    return 'Given number is negative'

}
let number=-25
console.log(numberType(number));