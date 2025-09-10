import React, { useState } from 'react';
import { Container, Typography, Grid, Paper, Snackbar, Alert } from '@mui/material';
import UrlForm from '../sections/UrlForm';
import UrlList from '../sections/UrlList';
import { generateCode } from '../utils/shortcode';
import log from '../middleware/logger';

const ShortenerPage = ({ urls, setUrls }) => {
  const [snack, setSnack] = useState(null);

  const handleShortenBatch = (items) => {
    const existingCodes = new Set(urls.map(u => u.code));
    const created = [];

    for (const it of items) {
      let codeToUse;
      const validity = parseInt(it.validity, 10) || 30; // default 30 mins

      // If user provided shortcode
      if (it.shortcode) {
        if (existingCodes.has(it.shortcode) || created.some(c => c.code === it.shortcode)) {
          setSnack({ severity: 'error', message: `Shortcode already in use: ${it.shortcode}` });
          return;
        }
        codeToUse = it.shortcode;
      } else {
        // Auto-generate shortcode
        codeToUse = generateCode(new Set([...existingCodes, ...created.map(c => c.code)]));
      }

      const now = Date.now();
      const newRec = {
        id: `${now}_${codeToUse}`,
        code: codeToUse,
        longUrl: it.longUrl,
        createdAt: new Date().toISOString(),
        expiry: now + validity * 60 * 1000,
        validity,
        clicks: [],
      };

      created.push(newRec);
      log('CREATE_SHORT', { code: codeToUse, longUrl: it.longUrl, validity });
    }

    const newAll = [...urls, ...created];
    setUrls(newAll, { reason: 'create' });
    setSnack({ severity: 'success', message: 'Short URLs created' });
  };

  const handleDelete = (code) => {
    const filtered = urls.filter(u => u.code !== code);
    setUrls(filtered, { reason: 'delete' });
    log('DELETE_SHORT', { code });
    setSnack({ severity: 'info', message: 'Short URL deleted' });
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 3, mb: 2 }}>
        Create Short URLs
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <UrlForm onSubmit={handleShortenBatch} />
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <UrlList urls={urls} onDelete={handleDelete} />
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={!!snack}
        autoHideDuration={4000}
        onClose={() => setSnack(null)}
      >
        {snack && <Alert severity={snack.severity}>{snack.message}</Alert>}
      </Snackbar>
    </Container>
  );
};

export default ShortenerPage;
