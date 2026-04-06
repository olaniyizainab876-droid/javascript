let cart=["rice","beans","oil"];
cart.push("salt");
console.log(cart);

cart.pop()
console.log(cart);
//it a mutating array because pop removed the last element

     let queue =["john","mary","ahmed","grace"]
     queue.shift()
     console.log(queue);
     queue.unshift("daniel")
     console.log(queue);
     //it mutating because shift removed the first element
     
     let students=["tola","aisha","david","musa","bola"]
     students.splice(2,1)
     console.log(students);
     //it a mutating element because the original arraay changes
     students.splice(2,0,"ruth","samuel")
     console.log(students);
  
     let scores =[45,80,67,92,50]
     scores.sort((a,b)=>a-b)
     console.log(scores);
     scores.reverse()
     console.log(scores);
       //it a mutating method because the original array changed

     let attendance =["1","2","3","4","5"]
     attendance.fill("absent")
     console.log(attendance);
     //it a mutating method because  the original array changes

     let teamA =["alice","ben"]
     let teamB =["chris","diana"]
     let allplayer = teamA.concat(teamB)
     console.log(allplayer);

     //it is non mutating method because the original array does not  changes
     
     let numbers =[10,20,30,40,50,60]
      let good =numbers.slice(2,4)
     console.log(good);
     let selected = good.slice()
     console.log(selected);
     
     //it is non mutating method because the original array does not  changes

     let prices =[100,200,300,400];
     let price = prices.map(function(prices) {
          return prices *0.9;
     })
     console.log(price);
     
     //it is non mutating method because the original array does not  changes

     let expenses =[150,200,350,100];
      let total=expenses.reduce(function(sum,num){
           return  sum+num
      },0);
      console.log(total);

      
     //it is non mutating method because the original array does not  changes

     let fruits = ["Apple","Mango","Orange", "Mango","Banana"];

     console.log(fruits.includes("Mango"));
      console.log(fruits.indexOf("Mango"));
     console.log(fruits.lastIndexOf("Mango"));
      console.log(fruits.at(4));
      
     //it is non mutating method because the original array does not  changes


     


   
     
     



