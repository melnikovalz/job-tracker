import './App.css';
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import {useState, useEffect} from "react";
import Filter from "./components/Filter";
import {Box, Container, Typography} from "@mui/material"

function App() {

    const [jobs, setJobs] = useState(() =>{
        const savedJobs = localStorage.getItem("jobs");
        return savedJobs ? JSON.parse(savedJobs) : [];
    });

    const addJob = (job) => {
        setJobs([...jobs, job]);
    };

    useEffect(() => {
        localStorage.setItem("jobs", JSON.stringify(jobs))
    }, [jobs]);


    const [filter, setFilter] = useState("All");
    const filteredJobs = Array.isArray(jobs)
        ? (filter === "All" ? jobs : jobs.filter(job => job.status === filter))
        : [];

    const updateJobStatus = (id, newStatus) => {
      setJobs(jobs.map(job =>
        job.id === id ? {...job, status: newStatus} : job
      ));
    };

  return (
      <Container maxWidth="md" sx={{ marginTop: 4 }}>
          <Box
              sx={{
                  width: "100%",
                  padding: 4
              }}
          >
          <Typography variant="h4" align="center" gutterBottom>
              Job Tracker
          </Typography>

       <Filter
           filter={filter}
           setFilter={setFilter}
       />
       <JobForm
           addJob={addJob}
       />

       <JobList
       jobs={filteredJobs}
       setJobs={setJobs}
       updateJobStatus={updateJobStatus}
       />
          </Box>
      </Container>
  );
}

export default App;
