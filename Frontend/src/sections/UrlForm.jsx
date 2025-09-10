import React, { useState } from 'react';
import { Box, TextField, Button, IconButton, Tooltip, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';


// Form supports up to 5 concurrent inputs
export default function UrlForm({ onSubmit }) {
const emptyRow = { longUrl: '', validity: '', shortcode: '' };
const [rows, setRows] = useState([ { ...emptyRow } ]);


const updateRow = (idx, key, value) => {
const copy = [...rows];
copy[idx][key] = value;
setRows(copy);
};


const addRow = () => {
if (rows.length >= 5) return;
setRows([...rows, { ...emptyRow }]);
};


const removeRow = (idx) => {
if (rows.length === 1) return;
const copy = rows.filter((_, i) => i !== idx);
setRows(copy);
};


const handleSubmit = (e) => {
e.preventDefault();
onSubmit(rows);
setRows([ { ...emptyRow } ]);
};


return (
<Box component="form" onSubmit={handleSubmit}>
<Typography variant="subtitle1" sx={{ mb: 1 }}>Enter up to 5 URLs</Typography>
{rows.map((r, i) => (
<Box key={i} sx={{ mb: 2, display: 'grid', gap: 1 }}>
<TextField label="Long URL (include http:// or https://)" value={r.longUrl}
onChange={(e) => updateRow(i, 'longUrl', e.target.value)} required />
<Box sx={{ display: 'flex', gap: 1 }}>
<TextField label="Validity (minutes)" type="number" value={r.validity}
onChange={(e) => updateRow(i, 'validity', e.target.value)} sx={{ flex: 1 }} />
<TextField label="Preferred shortcode (optional)" value={r.shortcode}
onChange={(e) => updateRow(i, 'shortcode', e.target.value)} sx={{ flex: 1 }} />
<Tooltip title="Remove row">
<IconButton onClick={() => removeRow(i)} aria-label="remove-row"><RemoveIcon /></IconButton>
</Tooltip>
</Box>
</Box>
))}


<Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
<Button type="submit" variant="contained">Shorten</Button>
<Button variant="outlined" onClick={addRow} startIcon={<AddIcon />} disabled={rows.length >= 5}>Add Row</Button>
</Box>
</Box>
);
}