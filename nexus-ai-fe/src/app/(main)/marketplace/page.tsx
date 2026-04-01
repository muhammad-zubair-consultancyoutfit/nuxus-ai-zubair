'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import { AppLayout } from '@/components/layout';
import {
  MarketplaceHero,
  FeaturedModels,
  BrowseByLab,
  UseCasesGrid,
  BudgetCategories,
  TrendingSection,
  ModelComparison,
  BuiltForBuilders,
} from '@/components/marketplace';
import {
  FEATURED_MODELS,
  AI_LABS,
  USE_CASES,
  BUDGET_CATEGORIES,
  TRENDING_ITEMS,
  MODEL_COMPARISON,
} from '@/types/marketplaceData';
import { useGuestSession } from '@/hooks';

export default function MarketplacePage() {
  const { addAction } = useGuestSession();

  const handleSearch = (query: string) => {
    addAction?.(`search:${query}`);
    console.log('Search:', query);
  };

  const handleSuggestionClick = (suggestion: string) => {
    addAction?.(`suggestion:${suggestion}`);
    console.log('Suggestion:', suggestion);
  };

  const handleModelClick = (modelId: string) => {
    addAction?.(`model:${modelId}`);
    console.log('Model:', modelId);
  };

  const handleLabClick = (labId: string) => {
    addAction?.(`lab:${labId}`);
    console.log('Lab:', labId);
  };

  const handleUseCaseClick = (useCaseId: string) => {
    addAction?.(`usecase:${useCaseId}`);
    console.log('Use case:', useCaseId);
  };

  const handleCategoryClick = (categoryId: string) => {
    addAction?.(`category:${categoryId}`);
    console.log('Category:', categoryId);
  };

  const handleTrendingClick = (itemId: string) => {
    addAction?.(`trending:${itemId}`);
    console.log('Trending:', itemId);
  };

  return (
    <AppLayout>
      <Box sx={{ flex: 1, py: 4, px: { xs: 2, sm: 3 } }}>
        <Container maxWidth="lg">
          {/* Hero Section */}
          <MarketplaceHero
            onSearch={handleSearch}
            onSuggestionClick={handleSuggestionClick}
          />

          <Box
            sx={{
              mb: 5,
              p: 2,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(4,1fr)' },
              gap: 2,
              textAlign: 'center',
            }}
          >
            <Typography variant="body2"><strong>525+</strong> AI Models</Typography>
            <Typography variant="body2"><strong>82K</strong> Builders</Typography>
            <Typography variant="body2"><strong>28</strong> AI Labs</Typography>
            <Typography variant="body2"><strong>4.8</strong> Avg Rating</Typography>
          </Box>

          {/* Featured Models */}
          <FeaturedModels
            models={FEATURED_MODELS}
            onModelClick={handleModelClick}
          />

          {/* Built for Every Builder */}
          <BuiltForBuilders />

          {/* Browse by AI Lab */}
          <BrowseByLab labs={AI_LABS} onLabClick={handleLabClick} />

          {/* Quick Start Use Cases */}
          <UseCasesGrid useCases={USE_CASES} onUseCaseClick={handleUseCaseClick} />

          {/* Model Comparison Table */}
          <ModelComparison models={MODEL_COMPARISON} onModelClick={handleModelClick} />

          {/* Find by Budget */}
          <BudgetCategories
            categories={BUDGET_CATEGORIES}
            onCategoryClick={handleCategoryClick}
          />

          {/* Trending */}
          <TrendingSection items={TRENDING_ITEMS} onItemClick={handleTrendingClick} />

          <Box
            sx={{
              mt: 8,
              p: { xs: 3, md: 5 },
              borderRadius: 4,
              textAlign: 'center',
              background: 'linear-gradient(135deg, #f5f3ff 0%, #eef2ff 100%)',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1.5 }}>
              Stay ahead of the curve
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2.5 }}>
              New models drop every week. Get a curated digest of releases, benchmark shifts, and pricing changes.
            </Typography>
            <Button variant="contained" sx={{ textTransform: 'none' }}>
              Subscribe free
            </Button>
          </Box>

          <Box
            sx={{
              mt: 4,
              pb: 2,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 1.5,
              color: 'text.secondary',
            }}
          >
            <Typography variant="body2">NexusAI Model Marketplace</Typography>
            <Typography variant="body2">Models • Research • API • Privacy • Terms</Typography>
          </Box>
        </Container>
      </Box>
    </AppLayout>
  );
}