// Method : the function which Declared in the object and Work as key value Act
const Calculater = {
    add : function (a,b) {
        return a+b;
    },
    
    Sub : function (a,b) {
        return a-b;
    },

    Mul : function (a,b) {
        return a*b;
    }
}
console.log(Calculater.add(2,2)) // 4
console.log(Calculater.Sub(2,2)) // 0
console.log(Calculater.Mul(2,2)) // 4


