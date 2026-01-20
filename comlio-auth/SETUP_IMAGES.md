# Auth App Setup - Image Requirements

## Images to Add to `/public` folder:

1. **comlio-logo.png**
   - Size: ~100x40px or similar
   - Used for: Logo in the top-left of signup page
   - Replace the path in `app/components/SignUp.tsx` if you have a different filename

2. **signup-banner.png**
   - Size: ~500x600px (or your preferred size)
   - Used for: Large image on the right side of signup page
   - This is the blue design image from your reference

## Current Setup:

✅ **Created Files:**
- `/app/components/SignUp.tsx` - Sign up form component
- `/app/styles/signup.css` - Complete vanilla CSS styling
- Updated `/app/page.tsx` - Now displays signup page at localhost:3001
- Updated `/app/globals.css` - Base styles and resets

## To Run:

```bash
npm run dev
```

Then open `http://localhost:3000` (or your configured port)

The signup page will be displayed as the home page. You can add routes for:
- `/confirm-email` - Email confirmation page
- `/sign-in` - Sign in page
- etc.

## Features Included:

✅ Responsive design (mobile, tablet, desktop)
✅ Password visibility toggle
✅ Form validation
✅ Hover effects and transitions
✅ Fully vanilla CSS (no frameworks)
✅ Clean, modern UI matching your reference design
