'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';
import { BudgetCategory } from '@/types/marketplace';

interface BudgetCategoriesProps {
  categories: BudgetCategory[];
  onCategoryClick?: (categoryId: string) => void;
}

export function BudgetCategories({ categories, onCategoryClick }: BudgetCategoriesProps) {
  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 3 }}>
        Find by Budget
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: 2,
        }}
      >
        {categories.map((category) => (
          <Card
            key={category.id}
            onClick={() => onCategoryClick?.(category.id)}
            sx={{
              borderRadius: 3,
              cursor: 'pointer',
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: 'primary.main',
                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.15)',
              },
            }}
          >
            <CardContent sx={{ p: 2.5, textAlign: 'center' }}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  mb: 0.5,
                }}
              >
                {category.priceRange}
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                {category.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                {category.description}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {category.models.slice(0, 3).join(' • ')}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}