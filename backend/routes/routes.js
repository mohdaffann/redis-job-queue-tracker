import express, { Router } from 'express'

const router = Router();

function Routes(queue) {
    router.post('/jobs', async (req, res) => {
        const jobIdFromPayload = await queue.add(req.body);

        res.json({
            message: 'jobadded',
            jobIdFromPayload
        })

    })
    router.get('/jobs/:id', async (req, res) => {
        const job = await queue.getJob(req?.params.id);
        if (!job) return res.status(404).json({ error: "job not found" });
        res.json(job);
    })
    return router;
}
export default Routes;