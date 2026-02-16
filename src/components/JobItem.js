import React from 'react';
import { Card, CardContent, Typography, Box, Select, MenuItem, Button } from '@mui/material';

const JobItem = ({ job, deleteJob, updateJobStatus }) => {
    return (
        <Card sx={{ mb: 2 }}>
            <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="h6" component="div">
                        {job.position} @ {job.company}
                    </Typography>
                    <Button variant="outlined" color="error" onClick={() => deleteJob(job.id)}>
                        Delete
                    </Button>
                </Box>
                <Box display="flex" alignItems="center" mb={1}>
                    <Typography variant="body1" mr={2}>
                        Status:
                    </Typography>
                    <Select
                        value={job.status}
                        onChange={(e) => updateJobStatus(job.id, e.target.value)}
                        size="small"
                    >
                        <MenuItem value="Applied">Applied</MenuItem>
                        <MenuItem value="Interview">Interview</MenuItem>
                        <MenuItem value="Offer">Offer</MenuItem>
                        <MenuItem value="Rejected">Rejected</MenuItem>
                    </Select>
                </Box>
                <Typography variant="body2" color="text.secondary">
                    Date: {job.date}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default JobItem;