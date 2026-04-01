'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

interface WelcomeCardProps {
  isGuest: boolean;
  userName?: string;
}

export function WelcomeCard({ isGuest, userName }: WelcomeCardProps) {
  return (
    <Card
      sx={{
        maxWidth: 600,
        mx: 'auto',
        mb: 4,
        borderRadius: 4,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)',
        overflow: 'visible',
        position: 'relative',
      }}
    >
      <CardContent sx={{ p: 5, textAlign: 'center' }}>
        {/* Icon */}
        <Box
          sx={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          }}
        >
          <AutoAwesomeIcon sx={{ fontSize: 36 }} />
        </Box>

        {/* Title */}
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 1.5,
            fontSize: { xs: '1.5rem', sm: '2rem' },
          }}
        >
          Welcome{userName ? `, ${userName}` : ''}! I&apos;m here to help you 👋
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="body1"
          sx={{
            opacity: 0.9,
            maxWidth: 450,
            mx: 'auto',
            lineHeight: 1.7,
            fontSize: '0.95rem',
          }}
        >
          {isGuest
            ? "No tech background needed — just describe what you need in your own words. I'll help you create, build, analyze, and more."
            : "Your personalized AI assistant is ready to help. Pick up where you left off or start something new."}
        </Typography>

        {/* Bottom decoration */}
        <Box
          sx={{
            position: 'absolute',
            bottom: -1,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60%',
            height: 4,
            background: 'rgba(255, 255, 255, 0.3)',
            borderRadius: '4px 4px 0 0',
          }}
        />
      </CardContent>
    </Card>
  );
}