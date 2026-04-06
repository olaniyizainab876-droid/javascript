class color{
     constructor(name,year){
          this.name=name
          this.year=year
     }
     hello(){
         return `my${this.name},created in the ${this.year}`
     }
} 
const mycolor =new color("green",2014)
console.log(mycolor);
console.log(mycolor.hello());


