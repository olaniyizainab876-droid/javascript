let firstName ="ajanlekoko_"
let secondName="micheal"
let randomNumber=1000

let userName=(firstName+secondName+randomNumber).toLowerCase()
console.log(userName);

//2
function word(sentence){
     let word=sentence.trim().split("")
     return word.length
}
console.log(word("I like javascript but it is stressful"));

//3
function check(string, value){
     if(string.includes (value)){
          return "seen"
     }else{
          return "unseen"
     }
     
}
console.log(check("I like javascript"," like"));

//4
     
let name = "micheal";
let city= "lagos";
let sentence =  `welcome ${name} to DLT africa aw was ${city} and ur familly `;
console.log(sentence);

//5

function hidemail(mail) {
  let first = "a";
  let last = "@gmail.com";
  let hidden = "*".repeat(mail.length - 0);

  let result = first.concat(hidden, last);
  return result;
}
console.log(hidemail("ajanlekokomicheal"));









 

