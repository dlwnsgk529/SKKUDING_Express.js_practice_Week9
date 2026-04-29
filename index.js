import express from 'express';
import restaurantRoutes from './src/routes/restaurantRoutes.js';

const app = express()
const port = 3000

app.get('/', (req,res) => {
    res.send('Hwllo world!');
})

app.use(express.json());
app.use('/restaurants', restaurantRoutes);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
