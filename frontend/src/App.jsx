import axios from 'axios';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
function App() {
  const [jobId, setJobId] = useState('');

  const createJob = async () => {
    try {
      const res = axios.post('http://localhost:3000/jobs', {
        task: demoSimulation
      })
      setJobId(res.data.jobId);
    } catch (error) {
      console.log(error);

    }
  }
  const { data } = useQuery({
    queryKey: ['job', jobId],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/jobs/${jobId}`)
      return res.data
    },
    refetchInterval: 2000 // polling of 2 seconds for statuses traking of job
  })
  return (
    <div className='flex items-center justify-center flex-col gap-3'>
      <h1 className='text-center text-4xl font-bold'>Redis Job Tracker</h1>
      <button onClick={createJob} className='bg-blue-300 px-2 py-2 text-gray-600 hover:bg-blue-200 transition-all duration-200 cursor-pointer'>
        Create a job
      </button>
      {jobId && (
        <div key={jobId}>
          <p>Job Id : {jobId}</p>
          <p>Status : {data?.status}</p>
          <p>Retries : {data?.retries}</p>
        </div>
      )}
    </div>
  )
}

export default App
