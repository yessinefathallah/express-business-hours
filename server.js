const express = require('express');
const path = require('path');
const { workingHoursOnly } = require('./middleware/hours');

const app = express();
const page = (name) => path.join(__dirname, 'views', name);

/*app.use(express.static(path.join(__dirname,'/Public','/style.css')));*/
app.use(workingHoursOnly);


app.get('/', (req, res) => res.sendFile(page('home.html')));
app.get('/services' ,(req, res) => res.sendFile(page('services.html')));
app.get('/contact', (req, res) => res.sendFile(page('contact.html')));
app.get("/Public/style.css" , (req,res)=>res.sendFile(__dirname+'/Public/style.css'))
app.listen(3000, () => console.log('http://localhost:3000'));