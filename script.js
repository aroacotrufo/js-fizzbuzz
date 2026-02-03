for(let i=1; i<=100; i++){                      //creo un ciclo che mi conta da 1 a 100

     if(i%3 ==0 && i%5 ==0){                       // inizio una condizione dei multipli di 3 e 5 
        console.log("FizzBuzz");                // che stampa FizzBuzz

    }else if(i%3==0){                          // inizio una condizione dei multipli di
        console.log("Fizz");                    // che stampa Fizz

    }else if(i%5 ==0){                         // inizio una condizione dei multipli di 5
       console.log("Buzz");                     // che stampa Buzz

    }else{                              
        console.log(i);                         //stampo il resto dei numeri
    }
}