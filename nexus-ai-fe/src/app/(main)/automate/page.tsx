'use client';

import { Box, Container, Typography, Paper } from '@mui/material';
import { AutoMode as AutoModeIcon } from '@mui/icons-material';
import { AppLayout } from '@/components/layout';

export default function AutomatePage() {
  return (
    <AppLayout>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
        <Container maxWidth="md" sx={{ flex: 1 }}>
          <Paper sx={{ p: 4, textAlign: 'center', mt: 4 }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
              <AutoModeIcon sx={{ fontSize: 64, color: '#f59e0b' }} />
            </Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              Automate Work
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Streamline your workflow with AI-powered automation.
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