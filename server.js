const express = require('express'); // import the express framewokr
const app = express(); //initialize the express app
const port = process.env.PORT || 3000; // let cloud provider dynamically assing a port OR use 3000

//Helper function to find GCD
const getGCD = (a,b) => {
    while (b !== 0n){
        let temp = b;
        b = a%b;
        a = temp;
    }
    return a;
};

app.listen(port, ()=>{
    console.log(`Server Running on http://localhost:${port}`);
})

app.get('/captainkark_gmail_com', (req,res)=>{
    const {x,y} = req.query; //pulls out values of x & y from the request query
    
    const isNatural = (val) => /^[1-9]\d*$/.test(val); //check if a val is Natural Number

    // if x is missing OR y is missing OR x is not natural OR y is not natural
    if (!x || !y || !isNatural(x) || !isNatural(y)){
        res.set('Content-Type', 'text/plain'); //respond in plain text ONLY
        return res.send('NaN');
    }

    //To allow JS work with very Big Integers
    const bigX  = BigInt(x);
    const bigY  = BigInt(y);

    //get the GCD
    const gcd = getGCD(bigX, bigY);
    const lcm = (bigX*bigY)/gcd

    //set respond type
    res.set('Content-Type', 'text/plain');

    //take the BigInt math ans, and convert to string to send back to the window
    res.send(lcm.toString());
});


