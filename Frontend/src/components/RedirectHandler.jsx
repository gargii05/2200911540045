import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography } from '@mui/material';


export default function RedirectHandler({ urls, setUrls, log }) {
const { code } = useParams();


useEffect(() => {
const record = urls.find(u => u.code === code);
if (!record) {
log('REDIRECT_NOT_FOUND', { code });
return;
}


const now = Date.now();
if (now > record.expiry) {
log('REDIRECT_EXPIRED', { code });
return;
}


const click = {
timestamp: new Date().toISOString(),
referrer: document.referrer || 'direct',
location: 'Unknown (client-side)',
};


const updated = urls.map(u => (u.code === code ? { ...u, clicks: [...(u.clicks || []), click] } : u));
setUrls(updated, { reason: 'redirect_click' });


log('REDIRECT', { code, to: record.longUrl, click });


window.location.href = record.longUrl;
}, [code, urls, setUrls, log]);


return (
<Container sx={{ mt: 6 }}>
<Typography variant="h6">Redirecting...</Typography>
</Container>
);
}