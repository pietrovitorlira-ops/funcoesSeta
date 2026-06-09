const numeros = [10, 15, 20, 25 , 30]

const numerosMaiorQueVinte = numeros.filter(function(num){
    return num > 20
})
console.log(numerosMaiorQueVinte)

const numerosMaiorQueVinte02=numeros.filter(num =>num > 20)
console.log(numerosMaiorQueVinte02)