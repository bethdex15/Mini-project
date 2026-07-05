
import express from'express';
import fs from 'fs/promises';
import path from 'path';

const app = express();
const PORT = 3000;
const DATA_FILE = path.join('data', 'data.json');

app.use (express.json());

app.get('/',(req, res) => { // this tells the server wen someone visit the base URL execute the specific function
    res.send ('welcome to my API! Go to /api/data to see the content,');
})

//route to get data
app.get('/api/data',async (req, res) => {
    try{
const data = await fs.readFile(DATA_FILE, 'utf-8');
res.json(JSON.parse(data));
    } catch (error){
        console.error(errror); // this will help you see the errors in the terminal
        res.status(500).json({ error: 'failed to read data'});
    }
});

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
});