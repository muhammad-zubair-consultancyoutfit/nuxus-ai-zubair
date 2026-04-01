'use client';

import { Grid, Box, Typography } from '@mui/material';
import { ActionCard } from './ActionCard';
import { ACTION_CARDS } from '@/types/actions';

interface ActionGridProps {
  onActionClick?: (cardId: string) => void;
}

export function ActionGrid({ onActionClick }: ActionGridProps) {
  return (
    <Box sx={{ width: '100%', maxWidth: 900, mx: 'auto' }}>
      <Typography
        variant="h6"
        component="h2"
        sx={{
          fontWeight: 600,
          mb: 3,
          textAlign: 'center',
          color: 'text.primary',
        }}
      >
        What would you like to do today?
      </Typography>

      <Grid container spacing={2.5}>
        {ACTION_CARDS.map((card) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={card.id}>
            <ActionCard
              card={card}
              onClick={() => onActionClick?.(card.id)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}