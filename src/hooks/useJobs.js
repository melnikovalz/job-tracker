import {useState} from "react";

export function useJobs(){
    const [jobs, setJobs] = useState([]);

    return {jobs, setJobs}
}