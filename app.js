const express = require('express')
const bodyParser=require('body-parser')
const ejs=require('ejs')
const app=express()
app.use(bodyParser.urlencoded({extended:true}))
app.use(express.static('public'))
app.set('view engine','ejs')

let items=[]
let workItems=[]
let personalItems=[]
app.get('/',function(req,res){
var day=''
var today=new Date()
options={
    weekday:'long',
    day:'numeric',
    month:'long'
}
 day=today.toLocaleDateString('en-Us',options)

 res.render('home',{kindOfDay:day , newItems:items})
})

app.get('/personal',function(req,res){
    var day=''
var today=new Date()
options={
    weekday:'long',
    day:'numeric',
    month:'long'
}
 day=today.toLocaleDateString('en-Us',options)
 res.render('personal',{personalDay:day , newpersonalItems:personalItems})
})

app.get('/work',function(req,res){
var day=''
var today=new Date()
options={
    weekday:'long',
    day:'numeric',
    month:'long'
}
 day=today.toLocaleDateString('en-Us',options)
 res.render('work',{workDay:day,newworkItems:workItems})
})
app.post('/',function(req,res){
    const userInput= req.body.itemInput
    console.log(userInput) 

let post={name : userInput} 
let string=JSON.stringify(post.name)
console.log(string)

items.push(userInput)



res.redirect('/')
})
app.post('/work',function(req,res){
     const userInput1= req.body.itemInput1
    console.log(userInput1) 

let post1={name : userInput1} 
let string1=JSON.stringify(post1.name)
console.log(string1)

workItems.push(userInput1)



res.redirect('/work')
})
app.post('/personal',function(req,res){
     const userInput2= req.body.itemInput2
    console.log(userInput2) 

let post2={name : userInput2} 
let string2=JSON.stringify(post2.name)
console.log(string2)

personalItems.push(userInput2)



res.redirect('/personal')
})
app.listen(3000,function(req,res){
    console.log('SERVER STARTED ON PORT 3000!')
})

