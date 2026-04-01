'use client';

import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip } from '@mui/material';
import { ModelComparison as ModelComparisonType } from '@/types/marketplace';

interface ModelComparisonProps {
  models: ModelComparisonType[];
  onModelClick?: (modelName: string) => void;
}

export function ModelComparison({ models, onModelClick }: ModelComparisonProps) {
  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 3 }}>
        Flagship Model Comparison
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden',
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'action.hover' }}>
              <TableCell sx={{ fontWeight: 600 }}>Model</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Lab</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Context</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Input $/1M</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Output $/1M</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Multimodal</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Speed</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Best For</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {models.map((model, index) => (
              <TableRow
                key={model.model}
                onClick={() => onModelClick?.(model.model)}
                sx={{
                  cursor: 'pointer',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                  '&:last-child td': { borderBottom: 0 },
                }}
              >
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {model.model}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {model.lab}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{model.context}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {model.inputPrice === 0 ? 'Free' : `$${model.inputPrice}`}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {model.outputPrice === 0 ? 'Free' : `$${model.outputPrice}`}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={model.multimodal ? 'Yes' : 'No'}
                    size="small"
                    color={model.multimodal ? 'primary' : 'default'}
                    variant={model.multimodal ? 'filled' : 'outlined'}
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={model.speed}
                    size="small"
                    sx={{
                      bgcolor:
                        model.speed === 'Fast'
                          ? 'success.light'
                          : model.speed === 'Medium'
                          ? 'warning.light'
                          : 'grey.200',
                      color:
                        model.speed === 'Fast'
                          ? 'success.dark'
                          : model.speed === 'Medium'
                          ? 'warning.dark'
                          : 'grey.700',
                      fontWeight: 500,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {model.bestFor}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}