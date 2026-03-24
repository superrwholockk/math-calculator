// დავალება 2: მათემატიკური კალკულატორი
// მიზანი: დინამიური პარამეტრების ( req.params ) გამოყენება.
// 1. შექმენით სერვერი.
// 2. შექმენით მარშრუტი /calc/:op/:num1/:num2 .
//     op არის ოპერაცია (მაგ: add , minus , multi ).
// num1 და num2 არის რიცხვები.
// 3. ლოგიკა:
//     თუ შევალთ /calc/add/10/5 ზე, სერვერმა უნდა დააბრუნოს ტექსტი: "შედეგი
// არის 15".
// თუ შევალთ /calc/minus/10/5 ზე -> "შედეგი არის 5".
//     თუ შევალთ /calc/multi/10/5 ზე -> "შედეგი არის 50".


const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;


app.get('/calc/:op/:num1/:num2', (req, res) => {
    const op = req.params.op;
    const num1 = +req.params.num1;
    const num2 = +req.params.num2;

    let result = 0;

    if (op === 'add') {
        result = num1 + num2;
    } else if (op === 'minus') {
        result = num1 - num2;
    } else if (op === 'multi') {
        result = num1 * num2;
    } else {
        return res.send("არასწორი ოპერაცია");
    }


    res.send(`შედეგი არის ${result}`)
})

app.listen(3000, function () {
    console.log('Express server listening on port 3000');
});