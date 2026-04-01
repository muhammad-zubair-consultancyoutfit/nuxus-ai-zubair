'use client';

import { useState } from 'react';
import { Box, Typography, TextField, InputAdornment, Button, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { HERO_SUGGESTIONS } from '@/types/marketplaceData';

interface MarketplaceHeroProps {
  onSearch?: (query: string) => void;
  onSuggestionClick?: (suggestion: string) => void;
}

export function MarketplaceHero({ onSearch, onSuggestionClick }: MarketplaceHeroProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch?.(searchQuery.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 6,
        px: 2,
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        borderRadius: 4,
        mb: 4,
      }}
    >
      <Typography
        variant="h3"
        component="h1"
        sx={{
          fontWeight: 700,
          mb: 2,
          background: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        Find your perfect AI model
        <Box component="span" sx={{ display: 'block' }}>
          with guided discovery
        </Box>
      </Typography>

      <Typography
        variant="h6"
        color="text.secondary"
        sx={{ mb: 4, maxWidth: 600, mx: 'auto', fontWeight: 400 }}
      >
        Compare models, explore pricing, and find the best AI for your needs
      </Typography>

      {/* Search Bar */}
      <Box sx={{ maxWidth: 600, mx: 'auto', mb: 3 }}>
        <TextField
          fullWidth
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search models, providers, or use cases..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <Button
                  variant="contained"
                  onClick={handleSearch}
                  disabled={!searchQuery.trim()}
                  sx={{ borderRadius: 2, textTransform: 'none' }}
                >
                  Search
                </Button>
              </InputAdornment>
            ),
            sx: {
              borderRadius: 3,
              bgcolor: '#ffffff',
              '& fieldset': { border: '1px solid', borderColor: 'divider' },
            },
          }}
        />
      </Box>

      {/* Suggestion Chips */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
        {HERO_SUGGESTIONS.map((suggestion) => (
          <Chip
            key={suggestion}
            label={suggestion}
            onClick={() => onSuggestionClick?.(suggestion)}
            sx={{
              borderRadius: 2,
              px: 1,
              bgcolor: '#ffffff',
              border: '1px solid',
              borderColor: 'divider',
              '&:hover': {
                bgcolor: 'primary.50',
                borderColor: 'primary.main',
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}