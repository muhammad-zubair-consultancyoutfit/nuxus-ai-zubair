'use client';

import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import { AIModel } from '@/types/navigation';
import { AI_MODELS } from '@/types/models';

interface SidebarLeftProps {
  selectedModelId?: string;
  onModelSelect?: (model: AIModel) => void;
}

export function SidebarLeft({ selectedModelId, onModelSelect }: SidebarLeftProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(selectedModelId || 'gpt-5');

  const filteredModels = AI_MODELS.filter(
    (model) =>
      model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleModelClick = (model: AIModel) => {
    setSelectedId(model.id);
    onModelSelect?.(model);
  };

  // Group models by provider
  const groupedModels = filteredModels.reduce((acc, model) => {
    if (!acc[model.provider]) {
      acc[model.provider] = [];
    }
    acc[model.provider].push(model);
    return acc;
  }, {} as Record<string, AIModel[]>);

  return (
    <Box
      sx={{
        width: 280,
        height: '100vh',
        bgcolor: '#fafafa',
        borderRight: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
      }}
    >
      {/* Header */}
      <Box sx={{ p: 2, pb: 1 }}>
        <Typography
          variant="overline"
          sx={{
            color: 'text.secondary',
            fontWeight: 600,
            letterSpacing: 1,
          }}
        >
          Models
        </Typography>
        <TextField
          fullWidth
          size="small"
          placeholder="Search 525 models..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
          sx={{
            mt: 1,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              bgcolor: '#ffffff',
              '& fieldset': {
                borderColor: '#e5e5e5',
              },
              '&:hover fieldset': {
                borderColor: '#d4d4d4',
              },
            },
          }}
        />
      </Box>

      <Divider />

      {/* Model List */}
      <Box sx={{ flex: 1, overflow: 'auto', py: 1 }}>
        {Object.entries(groupedModels).map(([provider, models]) => (
          <Box key={provider}>
            <Typography
              variant="caption"
              sx={{
                px: 2,
                py: 1,
                display: 'block',
                color: 'text.secondary',
                fontWeight: 500,
              }}
            >
              {provider}
            </Typography>
            <List disablePadding>
              {models.map((model) => (
                <ListItemButton
                  key={model.id}
                  selected={selectedId === model.id}
                  onClick={() => handleModelClick(model)}
                  sx={{
                    mx: 1,
                    borderRadius: 2,
                    mb: 0.5,
                    '&.Mui-selected': {
                      bgcolor: 'primary.50',
                      '&:hover': {
                        bgcolor: 'primary.100',
                      },
                      '& .MuiListItemText-primary': {
                        color: 'primary.main',
                        fontWeight: 600,
                      },
                    },
                    '&:hover': {
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        bgcolor: `${model.color}20`,
                        color: model.color,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                    >
                      {model.name.charAt(0)}
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText
                    primary={model.name}
                    secondary={model.provider}
                    primaryTypographyProps={{
                      variant: 'body2',
                      fontWeight: selectedId === model.id ? 600 : 500,
                    }}
                    secondaryTypographyProps={{
                      variant: 'caption',
                      color: 'text.secondary',
                    }}
                  />
                </ListItemButton>
              ))}
            </List>
          </Box>
        ))}

        {filteredModels.length === 0 && (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <SmartToyIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
            <Typography variant="body2" color="text.secondary">
              No models found
            </Typography>
          </Box>
        )}
      </Box>

      {/* Footer */}
      <Box
        sx={{
          p: 2,
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: '#ffffff',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          {filteredModels.length} models available
        </Typography>
      </Box>
    </Box>
  );
}