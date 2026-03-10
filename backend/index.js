import express from 'express';
import Queue from './queue/queue.js';
import Routes from './routes/routes.js';
const app = express();
app.use(express.json())

const queuee = new Queue("emailjobs")
await queuee.init();
app.use('/', Routes(queuee));

app.listen(3000, () => {
    console.log('srvr runningg');

})