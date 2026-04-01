'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import ImageIcon from '@mui/icons-material/Image';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import DescriptionIcon from '@mui/icons-material/Description';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import VideocamIcon from '@mui/icons-material/Videocam';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import TranslateIcon from '@mui/icons-material/Translate';
import { UseCase } from '@/types/marketplace';

const iconMap: Record<string, React.ReactElement> = {
  Code: <CodeIcon />,
  Image: <ImageIcon />,
  SmartToy: <SmartToyIcon />,
  Description: <DescriptionIcon />,
  Video: <VideocamIcon />,
  Audio: <GraphicEqIcon />,
  Translate: <TranslateIcon />,
  Analytics: <AnalyticsIcon />,
};

interface UseCasesGridProps {
  useCases: UseCase[];
  onUseCaseClick?: (useCaseId: string) => void;
}

export function UseCasesGrid({ useCases, onUseCaseClick }: UseCasesGridProps) {
  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 3 }}>
        Quick-Start by Use Case
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: 2,
        }}
      >
        {useCases.map((useCase) => (
          <Card
            key={useCase.id}
            onClick={() => onUseCaseClick?.(useCase.id)}
            sx={{
              borderRadius: 3,
              cursor: 'pointer',
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: 'primary.main',
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              },
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'primary.main',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2,
                }}
              >
                {iconMap[useCase.icon]}
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                {useCase.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {useCase.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}