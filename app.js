const { log } = require('console');
const express = require('express');

const port = 8001;

const app = express();
const path = require('path');
const db = require('./config/db')

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

app.use(express.urlencoded());

var expences = require('./model/expencemodel');
var budget = require('./model/BudgetModel');

app.post('/addBudget', (req,res)=>{
    // console.log(req.body);
    budget.create(req.body)
    return res.redirect('/')
})

app.get('/', async function (req, res) {
    let expdata = await expences.find();
    let budgetData = await budget.find();

    let totalBudget = 0;
    if (budgetData.length > 0) {
        totalBudget = budgetData[budgetData.length - 1].budget; 
    }
     let totalExpenses = expdata.reduce((acc, exp) => acc + Number(exp.amount), 0);
      let budgetLeft = totalBudget - totalExpenses;

    return res.render('home', {
        record: expdata,
        budgrecord: totalBudget, 
        totalExpenses,
        budgetLeft
    });
});


app.post('/addexpences',(req,res)=>{
    console.log(req.body);
    expences.create(req.body)
    return res.redirect('/')
    
})

app.get("/deleteexpence/:expencepos",async (req,res)=>{
    let expid =  (req.params.expencepos);
    await expences.findByIdAndDelete(expid)
    return res.redirect('/')
    
});

app.get("/updateexpence",async(req,res)=>{
    let index = req.query.exppos
    let singleexpence = await expences.findById(index);
    return res.render('edit',{
        singleexpence,index
    })
})



app.post("/editexpence", async (req, res) => {
    const id = req.body.expenceIndex;

    await expences.findByIdAndUpdate(id, {
        name: req.body.name,
        amount: req.body.amount
    });

    return res.redirect("/");
});



app.listen(port,function(err){
    if(err){
        console.log(err);
        return false;
    }
    console.log('server is running on port : ',port);
    
})