'use client';

import { Box, Container, Typography, Paper } from '@mui/material';
import { Explore as ExploreIcon } from '@mui/icons-material';
import { AppLayout } from '@/components/layout';

export default function ExplorePage() {
  return (
    <AppLayout>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
        <Container maxWidth="md" sx={{ flex: 1 }}>
          <Paper sx={{ p: 4, textAlign: 'center', mt: 4 }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
              <ExploreIcon sx={{ fontSize: 64, color: '#8b5cf6' }} />
            </Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
              Just Exploring
            </Typography>
            <Typography variant="body1" color="text.secondary">
              See what AI can do for you. Discover new possibilities.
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