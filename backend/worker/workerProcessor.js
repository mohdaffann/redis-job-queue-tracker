import Queue from "./Queue.js";

const queue = new Queue("jobs");

queue.process(async (job) => {

    console.log("processing the job with id:", job.id)
    await new Promise(res => setTimeout(res, 3000));
    console.log("the job is  finished");

});