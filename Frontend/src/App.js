import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ShortenerPage from './pages/ShortenerPage';
import StatsPage from './pages/StatsPage';
import RedirectHandler from './components/RedirectHandler';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import log  from './middleware/logger';


const STORAGE_KEY = 'shortener_urls_v1';


export default function App() {
const [urls, setUrls] = useState(() => {
try {
const raw = localStorage.getItem(STORAGE_KEY);
return raw ? JSON.parse(raw) : [];
} catch (e) {
return [];
}
});


useEffect(() => {
// persist whenever urls change
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
} catch (e) {
console.error('Failed to persist urls', e);
}
}, [urls]);


// setUrls with persistence + optional logging
const setAndPersist = (newUrls, meta = {}) => {
setUrls(newUrls);
log('PERSIST_URLS', { count: newUrls.length, meta });
};


return (
<Router>
<AppBar position="static">
<Toolbar>
<Typography variant="h6" sx={{ flexGrow: 1 }}>React URL Shortener</Typography>
<Button color="inherit" href="/">Shorten</Button>
<Button color="inherit" href="/stats">Statistics</Button>
</Toolbar>
</AppBar>


<Box sx={{ mt: 3 }}>
<Routes>
<Route path="/" element={<ShortenerPage urls={urls} setUrls={setAndPersist} log={log} />} />
<Route path="/stats" element={<StatsPage urls={urls} setUrls={setAndPersist} log={log} />} />
<Route path="/short/:code" element={<RedirectHandler urls={urls} setUrls={setAndPersist} log={log} />} />
<Route path="*" element={<Navigate to="/" />} />
</Routes>
</Box>
</Router>
);
}