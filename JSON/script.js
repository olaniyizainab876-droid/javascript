//Introduction to JSON
//JSON->Javascript object notation

//JSON->is a lightweight  standard format used to store and exchange structured data,especially between a web server and a web application.


const person ={
     name:"zainab",
     age:10
}
const jsondata=JSON.stringify(person)
console.log(jsondata);

const parseData=JSON.parse(jsondata)
console.log(parseData);

const  cohort={
     cohort:"cohort 8",
     names:["chi chi","edwin","bola"],
     total:3
}
const  cohortJSON=JSON.stringify(cohort)
console.log(cohortJSON);

const parsecohort=JSON.parse(cohortJSON)
console.log(parsecohort);

