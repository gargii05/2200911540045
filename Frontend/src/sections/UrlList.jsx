import React from 'react';
import { List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Typography, Chip, Box, Tooltip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';


export default function UrlList({ urls, onDelete }) {
if (!urls || urls.length === 0) return <Typography>No short links yet.</Typography>;


const copyToClipboard = async (text) => {
try {
await navigator.clipboard.writeText(text);
} catch (e) {
console.warn('Clipboard write failed', e);
}
};


return (
<List>
{urls.map(u => {
const expired = Date.now() > u.expiry;
const shortUrl = `${window.location.origin}/short/${u.code}`;


return (
<ListItem key={u.id} sx={{ mb: 1, border: '1px solid #eee', borderRadius: 1 }}>
<ListItemText
primary={<>
<a href={shortUrl} target="_self" rel="noreferrer">{shortUrl}</a>
{expired && <Chip label="Expired" size="small" sx={{ ml: 1 }} />}
</>}
secondary={<>
<Box>Original: <a href={u.longUrl} target="_blank" rel="noreferrer">{u.longUrl}</a></Box>
<div>Created: {new Date(u.createdAt).toLocaleString()}</div>
<div>Expires: {new Date(u.expiry).toLocaleString()}</div>
<div>Clicks: {u.clicks?.length || 0}</div>
</>}
/>


<ListItemSecondaryAction>
<Tooltip title="Copy short link">
<IconButton edge="end" aria-label="copy" onClick={() => copyToClipboard(shortUrl)}>
<ContentCopyIcon />
</IconButton>
</Tooltip>
<IconButton edge="end" aria-label="delete" onClick={() => onDelete(u.code)}>
<DeleteIcon />
</IconButton>
</ListItemSecondaryAction>
</ListItem>
);
})}
</List>
);
}