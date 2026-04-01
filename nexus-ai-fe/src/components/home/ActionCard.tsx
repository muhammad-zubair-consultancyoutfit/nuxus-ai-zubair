'use client';

import { ReactNode } from 'react';
import { Card, CardActionArea, CardContent, Typography, Box } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import ImageIcon from '@mui/icons-material/Image';
import CodeIcon from '@mui/icons-material/Code';
import AutoModeIcon from '@mui/icons-material/AutoMode';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import ExploreIcon from '@mui/icons-material/Explore';
import NextLink from 'next/link';
import { ActionCard as ActionCardType } from '@/types';

interface ActionCardProps {
  card: ActionCardType;
  onClick?: () => void;
}

const iconMap: Record<string, ReactNode> = {
  Edit: <EditIcon sx={{ fontSize: 32 }} />,
  Image: <ImageIcon sx={{ fontSize: 32 }} />,
  Code: <CodeIcon sx={{ fontSize: 32 }} />,
  AutoMode: <AutoModeIcon sx={{ fontSize: 32 }} />,
  Analytics: <AnalyticsIcon sx={{ fontSize: 32 }} />,
  Explore: <ExploreIcon sx={{ fontSize: 32 }} />,
};

export function ActionCard({ card, onClick }: ActionCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: 2,
        transition: 'all 0.3s ease',
        border: '1px solid',
        borderColor: 'divider',
        '&:hover': {
          borderColor: card.color,
          boxShadow: `0 4px 20px ${card.color}20`,
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardActionArea
        component={NextLink}
        href={card.href}
        onClick={onClick}
        sx={{ height: '100%' }}
      >
        <CardContent sx={{ p: 3, textAlign: 'center' }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              backgroundColor: `${card.color}15`,
              color: card.color,
              transition: 'all 0.3s ease',
            }}
          >
            {iconMap[card.icon]}
          </Box>
          <Typography
            variant="h6"
            component="h3"
            sx={{ fontWeight: 600, mb: 1 }}
          >
            {card.title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.5 }}
          >
            {card.description}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}