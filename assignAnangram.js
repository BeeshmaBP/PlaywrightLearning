//Home Assignment: String
//Given a string s consisting of words and spaces, return the length of the last word in the string.
let text='Hello World'
let word=text.split(' ')
let lastword=word[word.length-1]
console.log('Length of last word is ',lastword.length);

// Example 2 Input: s = " fly me to the moon "
let text2=' fly me to the moon '
let word2=text2.trim().split(' ')
let lastword2=word2[word2.length-1]
console.log('Length of last word is ',lastword2.length);
//Example-Write a function to check if two strings are anagrams
function isAnagram(txt1,text2){
    let wrd1=txt1.trim().toLowerCase().split('').sort().join('')
   // wrd1.sort()
    let wrd2=text2.trim().toLowerCase().split('').sort().join('')
    //wrd2.sort()
    if(wrd1===wrd2){
        return 'true'
    }
    else{
         return 'false'
    }

}

console.log(isAnagram('silent','listen'));
console.log(isAnagram('hello','listen'));