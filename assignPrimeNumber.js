// print prime number 1 to 100
let primeNumber=1;
while(primeNumber<=100){
    if(primeNumber!=1){
        if(primeNumber>3)
            {
                if(primeNumber%2!=0&&primeNumber%3!=0)
                    console.log(primeNumber);


            } else
            { 
                console.log(primeNumber);

            }
     

    }
        

    
    primeNumber++;
}