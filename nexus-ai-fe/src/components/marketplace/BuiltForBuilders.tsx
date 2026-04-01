'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BuildIcon from '@mui/icons-material/Build';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import RateReviewIcon from '@mui/icons-material/RateReview';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import ScienceIcon from '@mui/icons-material/Science';

const features = [
  {
    id: 'discovery',
    title: 'Guided Discovery Chat',
    description: "A simple conversation to recommend models without overwhelming lists.",
    icon: 'Search',
    color: '#6366f1',
  },
  {
    id: 'prompts',
    title: 'Prompt Engineering Guide',
    description: 'Templates and best practices to get stronger outputs from day one.',
    icon: 'AutoFixHigh',
    color: '#ec4899',
  },
  {
    id: 'agents',
    title: 'Agent Builder',
    description: 'Step-by-step agent setup with prompts, tools, memory, and deployment.',
    icon: 'SmartToy',
    color: '#10b981',
  },
  {
    id: 'pricing',
    title: 'Flexible Pricing',
    description: 'Free tiers, usage-based, and enterprise plans with transparent pricing.',
    icon: 'AttachMoney',
    color: '#f59e0b',
  },
  {
    id: 'reviews',
    title: 'User Reviews & Ratings',
    description: 'Verified reviews and benchmark signals to help you choose confidently.',
    icon: 'RateReview',
    color: '#3b82f6',
  },
  {
    id: 'research',
    title: 'Research Feed',
    description: 'Stay updated with curated model launches and weekly AI breakthroughs.',
    icon: 'Science',
    color: '#8b5cf6',
  },
];

const iconMap: Record<string, React.ReactElement> = {
  Search: <AutoAwesomeIcon />,
  AutoFixHigh: <AutoAwesomeIcon />,
  SmartToy: <SmartToyIcon />,
  AttachMoney: <AttachMoneyIcon />,
  RateReview: <RateReviewIcon />,
  Science: <ScienceIcon />,
};

export function BuiltForBuilders() {
  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 3 }}>
        Built for every builder
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(3, 1fr)',
          },
          gap: 2,
        }}
      >
        {features.map((feature) => (
          <Card
            key={feature.id}
            sx={{
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: feature.color,
                boxShadow: `0 4px 20px ${feature.color}15`,
              },
            }}
          >
            <CardContent sx={{ p: 2.5, textAlign: 'center' }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: `${feature.color}15`,
                  color: feature.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 1.5,
                }}
              >
                {iconMap[feature.icon]}
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                {feature.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {feature.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}