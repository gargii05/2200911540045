import React from 'react';
import { Container, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, Box } from '@mui/material';


export default function StatsPage({ urls }) {
return (
<Container>
<Typography variant="h4" sx={{ mt: 3, mb: 2 }}>URL Statistics</Typography>


<Paper sx={{ overflowX: 'auto', p: 2 }}>
<Table>
<TableHead>
<TableRow>
<TableCell>Short URL</TableCell>
<TableCell>Original URL</TableCell>
<TableCell>Created</TableCell>
<TableCell>Expiry</TableCell>
<TableCell>Clicks</TableCell>
</TableRow>
</TableHead>
<TableBody>
{urls.map(u => (
<TableRow key={u.id}>
<TableCell><a href={`/short/${u.code}`}>{window.location.origin}/short/{u.code}</a></TableCell>
<TableCell><a href={u.longUrl} target="_blank" rel="noreferrer">{u.longUrl}</a></TableCell>
<TableCell>{new Date(u.createdAt).toLocaleString()}</TableCell>
<TableCell>{new Date(u.expiry).toLocaleString()}</TableCell>
<TableCell>
<Box>{u.clicks?.length || 0}</Box>
{u.clicks && u.clicks.length > 0 && (
<Box sx={{ mt: 1 }}>
{u.clicks.slice().reverse().slice(0,5).map((c,i) => (
<Box key={i} sx={{ fontSize: 12 }}>{new Date(c.timestamp).toLocaleString()} • {c.referrer} • {c.location}</Box>
))}
</Box>
)}
</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</Paper>


</Container>
);
}