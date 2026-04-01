'use client';

import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import UpdateIcon from '@mui/icons-material/Update';
import ArticleIcon from '@mui/icons-material/Article';
import StarIcon from '@mui/icons-material/Star';
import { TrendingItem } from '@/types/marketplace';

const typeConfig = {
  update: { icon: <UpdateIcon />, color: 'primary' as const, label: 'Update' },
  news: { icon: <ArticleIcon />, color: 'secondary' as const, label: 'News' },
  highlight: { icon: <StarIcon />, color: 'warning' as const, label: 'Highlight' },
};

interface TrendingSectionProps {
  items: TrendingItem[];
  onItemClick?: (itemId: string) => void;
}

export function TrendingSection({ items, onItemClick }: TrendingSectionProps) {
  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 3 }}>
        Trending
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
          },
          gap: 2,
        }}
      >
        {items.map((item) => {
          const config = typeConfig[item.type];
          return (
            <Card
              key={item.id}
              onClick={() => onItemClick?.(item.id)}
              sx={{
                borderRadius: 3,
                cursor: 'pointer',
                border: '1px solid',
                borderColor: 'divider',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.1)',
                },
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: `${config.color}.light`,
                      color: `${config.color}.main`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {config.icon}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {item.title}
                      </Typography>
                      <Chip
                        label={config.label}
                        size="small"
                        color={config.color}
                        sx={{ height: 20, fontSize: '0.7rem' }}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {item.description}
                    </Typography>
                    <Typography variant="caption" color="text.disabled">
                      {new Date(item.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}