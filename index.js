
require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3000;

const gitHubData={
   "name"   : "John Smith",
  "sku"    : "20223",
  "price"  : 23.95,
  "shipTo" : { "name" : "Jane Smith",
               "address" : "123 Maple Street",
               "city" : "Pretendville",
               "state" : "NY",
               "zip"   : "12345" },
  "billTo" : { "name" : "John Smith",
               "address" : "123 Maple Street",
               "city" : "Pretendville",
               "state" : "NY",
               "zip"   : "12345" }

}
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter',(req,res)=>{
    res.send('Hello Twitter!')
})
app.get('/youtube',(req,res)=>{
    res.send('<h1>Hello Youtube!</h1>')
})
app.get('/github',(req,res)=>{
    res.json(gitHubData)
})
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
