'use client';

import { Box, Typography, Card, CardContent, CardActions, Button, Chip, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { AIModelCard } from '@/types/marketplace';

interface FeaturedModelsProps {
  models: AIModelCard[];
  onModelClick?: (modelId: string) => void;
}

export function FeaturedModels({ models, onModelClick }: FeaturedModelsProps) {
  return (
    <Box sx={{ mb: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
          Featured Models
        </Typography>
        <Typography variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
          Browse all 525 →
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: 2.5,
        }}
      >
        {models.map((model) => (
          <Card
            key={model.id}
            sx={{
              height: '100%',
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: 'primary.main',
                boxShadow: '0 4px 20px rgba(99, 102, 241, 0.1)',
              },
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              {/* Header */}
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {model.name}
                    {model.isNew && (
                      <Chip
                        label="New"
                        size="small"
                        sx={{ ml: 1, height: 20, fontSize: '0.7rem' }}
                        color="primary"
                      />
                    )}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {model.provider}
                  </Typography>
                </Box>
                {model.isFeatured && (
                  <Chip label="Featured" size="small" color="secondary" variant="outlined" />
                )}
              </Box>

              {/* Description */}
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2, lineHeight: 1.5 }}
              >
                {model.description}
              </Typography>

              {/* Tags */}
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                {model.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{
                      height: 24,
                      fontSize: '0.75rem',
                      bgcolor: 'action.hover',
                    }}
                  />
                ))}
              </Stack>

              {/* Pricing */}
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Pricing:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {model.pricing.input === 0 ? (
                    'Free'
                  ) : (
                    <>
                      ${model.pricing.input}/{model.pricing.unit} input
                      <Typography component="span" variant="body2" color="text.secondary" sx={{ mx: 0.5 }}>
                        •
                      </Typography>
                      ${model.pricing.output}/{model.pricing.unit} output
                    </>
                  )}
                </Typography>
              </Box>
            </CardContent>

            <CardActions sx={{ px: 2.5, pb: 2.5 }}>
              <Button
                size="small"
                variant="contained"
                fullWidth
                endIcon={<ArrowForwardIcon />}
                onClick={() => onModelClick?.(model.id)}
                sx={{ textTransform: 'none', borderRadius: 2 }}
              >
                Try Now
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
}