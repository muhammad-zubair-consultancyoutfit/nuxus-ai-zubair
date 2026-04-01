'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';
import { AILab } from '@/types/marketplace';

interface BrowseByLabProps {
  labs: AILab[];
  onLabClick?: (labId: string) => void;
}

export function BrowseByLab({ labs, onLabClick }: BrowseByLabProps) {
  return (
    <Box sx={{ mb: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
          Browse by AI Lab
        </Typography>
        <Typography variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
          See all labs →
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          overflowX: 'auto',
          pb: 2,
          '&::-webkit-scrollbar': {
            height: 6,
          },
          '&::-webkit-scrollbar-track': {
            bgcolor: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            bgcolor: 'divider',
            borderRadius: 3,
          },
        }}
      >
        {labs.map((lab) => (
          <Card
            key={lab.id}
            onClick={() => onLabClick?.(lab.id)}
            sx={{
              minWidth: 180,
              flexShrink: 0,
              borderRadius: 3,
              cursor: 'pointer',
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: lab.color,
                boxShadow: `0 4px 20px ${lab.color}20`,
              },
            }}
          >
            <CardContent sx={{ textAlign: 'center', py: 3 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  bgcolor: `${lab.color}15`,
                  color: lab.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 1.5,
                  fontWeight: 700,
                  fontSize: '1.1rem',
                }}
              >
                {lab.name.charAt(0)}
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                {lab.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {lab.modelCount} models
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}