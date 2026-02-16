import React from 'react';
import Box from '@mui/material/Box';
import JobItem from "./JobItem";

function JobList({ jobs = [], setJobs, updateJobStatus }) {
    const deleteJob = (id) => {
        setJobs(jobs.filter(job => job.id !== id));
    };

    if (jobs.length === 0) {
        return <p>No jobs added yet</p>;
    }

    return (
        <Box display="flex" flexDirection="column" gap={2}>
            {jobs.map(job => (
                <JobItem
                    key={job.id}
                    job={job}
                    deleteJob={deleteJob}
                    updateJobStatus={updateJobStatus}
                />
            ))}
        </Box>
    );
}

export default JobList;