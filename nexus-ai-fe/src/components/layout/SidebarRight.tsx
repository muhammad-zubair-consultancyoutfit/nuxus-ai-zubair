'use client';

import { Box, Typography, Button, Divider } from '@mui/material';
import StoreIcon from '@mui/icons-material/Store';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import PaymentsIcon from '@mui/icons-material/Payments';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import ImageIcon from '@mui/icons-material/Image';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import VideocamIcon from '@mui/icons-material/Videocam';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import BarChartIcon from '@mui/icons-material/BarChart';
import QuizIcon from '@mui/icons-material/Quiz';
import StyleIcon from '@mui/icons-material/Style';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import AssessmentIcon from '@mui/icons-material/Assessment';
import EditIcon from '@mui/icons-material/Edit';
import CodeIcon from '@mui/icons-material/Code';
import DescriptionIcon from '@mui/icons-material/Description';
import TranslateIcon from '@mui/icons-material/Translate';
import { QuickAction } from '@/types/navigation';
import { QUICK_ACTION_SECTIONS } from '@/types/quickActions';

const iconMap: Record<string, React.ReactElement> = {
  Store: <StoreIcon fontSize="small" />,
  SmartToy: <SmartToyIcon fontSize="small" />,
  MenuBook: <MenuBookIcon fontSize="small" />,
  AutoFixHigh: <AutoFixHighIcon fontSize="small" />,
  Payments: <PaymentsIcon fontSize="small" />,
  Analytics: <AnalyticsIcon fontSize="small" />,
  Image: <ImageIcon fontSize="small" />,
  GraphicEq: <GraphicEqIcon fontSize="small" />,
  Videocam: <VideocamIcon fontSize="small" />,
  Slideshow: <SlideshowIcon fontSize="small" />,
  BarChart: <BarChartIcon fontSize="small" />,
  Quiz: <QuizIcon fontSize="small" />,
  Style: <StyleIcon fontSize="small" />,
  AccountTree: <AccountTreeIcon fontSize="small" />,
  Assessment: <AssessmentIcon fontSize="small" />,
  Edit: <EditIcon fontSize="small" />,
  Code: <CodeIcon fontSize="small" />,
  Description: <DescriptionIcon fontSize="small" />,
  Translate: <TranslateIcon fontSize="small" />,
};

interface SidebarRightProps {
  onActionClick?: (action: QuickAction) => void;
}

export function SidebarRight({ onActionClick }: SidebarRightProps) {
  return (
    <Box
      sx={{
        width: 280,
        height: '100vh',
        bgcolor: '#fafafa',
        borderLeft: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        overflow: 'auto',
      }}
    >
      {QUICK_ACTION_SECTIONS.map((section, sectionIndex) => (
        <Box key={section.title}>
          <Box sx={{ p: 2, pb: 1 }}>
            <Typography
              variant="overline"
              sx={{
                color: 'text.secondary',
                fontWeight: 600,
                letterSpacing: 1,
              }}
            >
              {section.title}
            </Typography>
          </Box>

          <Box sx={{ px: 1.5, pb: 1 }}>
            {section.actions.map((action) => (
              <Button
                key={action.id}
                fullWidth
                onClick={() => onActionClick?.(action)}
                sx={{
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  textTransform: 'none',
                  py: 1.25,
                  px: 1.5,
                  mb: 0.5,
                  borderRadius: 2,
                  color: 'text.primary',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
                startIcon={
                  <Box sx={{ color: 'primary.main', display: 'flex' }}>
                    {iconMap[action.icon]}
                  </Box>
                }
              >
                {action.label}
              </Button>
            ))}
          </Box>

          {sectionIndex < QUICK_ACTION_SECTIONS.length - 1 && (
            <Divider sx={{ my: 1 }} />
          )}
        </Box>
      ))}
    </Box>
  );
}