'use client';

import { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
} from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import SendIcon from '@mui/icons-material/Send';
import { useGuestSession } from '@/hooks';

interface ChatInputProps {
  onSendMessage?: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function ChatInput({
  onSendMessage,
  placeholder = "Describe your project, ask a question, or just say hi...",
  disabled = false,
}: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { addAction } = useGuestSession();

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage?.(message.trim());
      addAction?.('send_message');
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box
      sx={{
        position: 'sticky',
        bottom: 0,
        bgcolor: 'background.default',
        py: 2,
        px: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          maxWidth: 800,
          mx: 'auto',
          borderRadius: 3,
          border: '1px solid',
          borderColor: isFocused ? 'primary.main' : 'divider',
          transition: 'border-color 0.2s ease',
          overflow: 'hidden',
        }}
      >
        <TextField
          fullWidth
          multiline
          maxRows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end" sx={{ alignItems: 'flex-end', gap: 0.5 }}>
                <Tooltip title="Upload file">
                  <IconButton
                    size="small"
                    sx={{ color: 'text.secondary' }}
                  >
                    <CloudUploadIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Attach file">
                  <IconButton
                    size="small"
                    sx={{ color: 'text.secondary' }}
                  >
                    <AttachFileIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Voice input">
                  <IconButton
                    size="small"
                    sx={{ color: 'text.secondary' }}
                  >
                    <MicIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Send message">
                  <IconButton
                    size="small"
                    onClick={handleSend}
                    disabled={!message.trim() || disabled}
                    sx={{
                      bgcolor: message.trim() ? 'primary.main' : 'action.disabled',
                      color: 'white',
                      '&:hover': {
                        bgcolor: message.trim() ? 'primary.dark' : 'action.disabled',
                      },
                      '&.Mui-disabled': {
                        bgcolor: 'action.disabled',
                        color: 'white',
                      },
                    }}
                  >
                    <SendIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </InputAdornment>
            ),
            sx: {
              py: 1.5,
              px: 2,
              fontSize: '0.95rem',
              '& textarea': {
                resize: 'none',
              },
            },
          }}
          sx={{
            '& .MuiOutlinedInput-notchedOutline': {
              border: 'none',
            },
          }}
        />
      </Paper>
    </Box>
  );
}