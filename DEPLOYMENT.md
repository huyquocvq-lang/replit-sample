# SeniorTalk AI Companion - Deployment Guide

## Quick Start

### Option 1: Direct File Access
1. Open `index.html` directly in your web browser
2. Allow microphone access when prompted
3. Start chatting with AI personas!

### Option 2: Local Server (Recommended)
```bash
# Using Python (if available)
python3 server.py

# Or using Node.js http-server
npx http-server -p 8000

# Or using PHP
php -S localhost:8000
```

### Option 3: Replit Deployment
1. Upload all files to Replit
2. Run the project
3. Access via Replit's provided URL

## Features Demo

### 1. Persona Selection
- Click on any persona card to select an AI companion
- Each persona has unique personality and interests
- Visual feedback shows selected persona

### 2. Chat Interface
- Type messages in the text area
- Press Enter to send
- Voice input available (click microphone button)
- Voice output available (click speaker button)

### 3. Multilingual Support
- Click the globe icon to cycle through languages
- Voice recognition adapts to selected language
- Responses maintain persona personality

### 4. Safety Features
- Scam detection automatically flags suspicious messages
- Warning messages appear for potential scams
- Non-judgmental support environment

### 5. Accessibility
- Large, readable fonts
- High contrast support
- Keyboard navigation
- Screen reader compatible

## Testing Checklist

- [ ] All personas load and respond appropriately
- [ ] Voice input works (microphone permission)
- [ ] Voice output works (text-to-speech)
- [ ] Language switching functions
- [ ] Scam detection triggers correctly
- [ ] Responsive design works on mobile
- [ ] Chat history persists between sessions
- [ ] Trial form submission works
- [ ] All buttons and interactions function

## Browser Requirements

- **Chrome/Edge**: Full voice features supported
- **Firefox**: Basic voice features supported
- **Safari**: Limited voice features
- **Mobile**: Touch-friendly interface

## Troubleshooting

### Voice Not Working
- Check microphone permissions
- Ensure HTTPS connection (required for voice)
- Try different browser
- Check browser console for errors

### Styling Issues
- Clear browser cache
- Check CSS file is loading
- Verify font loading (Inter font)

### JavaScript Errors
- Check browser console
- Ensure all files are in same directory
- Verify JavaScript is enabled

## Production Considerations

For a production deployment, consider:

1. **HTTPS**: Required for voice features
2. **CDN**: For faster font and icon loading
3. **Server**: For AI model integration
4. **Database**: For user accounts and chat history
5. **Analytics**: For usage monitoring
6. **Security**: Enhanced scam detection
7. **Backup**: Chat history backup system

## Support

For technical issues or questions:
- Check browser console for errors
- Verify all files are present
- Test in different browsers
- Contact: info@senior-talk.com
