import {FormControl, InputLabel, MenuItem, Select} from "@mui/material";

const Filter = ({ filter, setFilter }) => (
    <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
        <FormControl
            size="small"
            sx={{ width: '100%', maxWidth: 500 }}
        >
            <InputLabel id="demo-simple-select-label">Filter by status</InputLabel>
            <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={filter}
                label="Filter by status"
                onChange={(e) => setFilter(e.target.value)}
            >
                <MenuItem value="Applied">Applied</MenuItem>
                <MenuItem value="Interview">Interview</MenuItem>
                <MenuItem value="Offer">Offer</MenuItem>
                <MenuItem value="Rejected">Rejected</MenuItem>
            </Select>
        </FormControl>
    </div>
);

export default Filter;