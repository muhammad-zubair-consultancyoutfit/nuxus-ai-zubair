'use client';

import { Box, Container, Typography, Paper } from '@mui/material';
import { Edit as EditIcon } from '@mui/icons-material';
import { AppLayout } from '@/components/layout';

export default function WritePage() {
  return (
    <AppLayout>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
        <Container maxWidth="md" sx={{ flex: 1 }}>
          <Paper sx={{ p: 4, textAlign: 'center', mt: 4 }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
              <EditIcon sx={{ fontSize: 64, color: 'primary.main' }} />
            </Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              Write Content
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Generate articles, blogs, copy, and more with AI assistance.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              This feature is coming soon. Stay tuned!
            </Typography>
          </Paper>
        </Container>
      </Box>
    </AppLayout>
  );
}