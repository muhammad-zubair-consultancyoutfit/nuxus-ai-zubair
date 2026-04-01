'use client';

import { Box, Container, Typography, Paper } from '@mui/material';
import { Image as ImageIcon } from '@mui/icons-material';
import { AppLayout } from '@/components/layout';

export default function ImagesPage() {
  return (
    <AppLayout>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
        <Container maxWidth="md" sx={{ flex: 1 }}>
          <Paper sx={{ p: 4, textAlign: 'center', mt: 4 }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
              <ImageIcon sx={{ fontSize: 64, color: '#ec4899' }} />
            </Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              Create Images
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Generate and edit images with AI-powered tools.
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