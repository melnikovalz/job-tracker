import React, {useState} from 'react';
import {
    TextField,
    Button,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Box
} from "@mui/material";

const JobForm = ({ addJob }) => {

    const [form, setForm] = useState({
        company: '',
        position: '',
        status: 'Applied',
    });

    const [error, setError] = useState("");


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError(""); // clear error when user starts typing
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Prevent adding empty company or position
       if(!form.company.trim() || !form.position.trim()){
           setError('Please enter company and your position');
           return;
       }

        const newJob = {
            id: Date.now(),
            company: form.company,
            position: form.position,
            status: form.status || "Applied",
            date: new Date().toLocaleDateString(),
        };

        addJob(newJob); // убедись, что newJob — объект
        setError(""); // clear error after successful submit

        setForm({
            company: "",
            position: "",
            status: "Applied"
        });


    };


    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                maxWidth: 500,
                margin: "40px auto",
                padding: 3,
                boxShadow: 3,
                borderRadius: 2,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                backgroundColor: "white"
            }}
        >

            <TextField
                label="Company"
                name="company"
                value={form.company}
                onChange={handleChange}
                fullWidth
            />

            <TextField
                label="Position"
                name="position"
                value={form.position}
                onChange={handleChange}
                fullWidth
            />

            <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    label="Status"
                >
                    <MenuItem value="Applied">Applied</MenuItem>
                    <MenuItem value="Interview">Interview</MenuItem>
                    <MenuItem value="Offer">Offer</MenuItem>
                    <MenuItem value="Rejected">Rejected</MenuItem>
                </Select>
            </FormControl>

            <Button type="submit" variant="contained" size="large">
                Add Job
            </Button>

            {error && (
                <Box sx={{ color: "red", fontSize: 14 }}>
                    {error}
                </Box>
            )}

        </Box>
    );
};

export default JobForm;