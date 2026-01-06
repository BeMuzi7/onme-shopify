# ONME Shopify Theme

A dark, editorial luxury fashion theme built for Shopify.

## Installation

1. **Create a new GitHub repository** with only the contents of the `shopify-theme` folder (not the parent React project)

2. **Connect to Shopify**:
   - Go to your Shopify Admin → Online Store → Themes
   - Click "Add theme" → "Connect from GitHub"
   - Select your repository

3. **Upload your assets**:
   - Upload your videos and images through Shopify's file manager
   - Update section settings to use your uploaded media

## Theme Structure

```
shopify-theme/
├── assets/           # CSS and JS files
├── config/           # Theme settings
├── layout/           # Main theme layout
├── locales/          # Translations
├── sections/         # Page sections
├── snippets/         # Reusable components
└── templates/        # Page templates
```

## Sections Included

- **Hero Video** - Full-screen video hero with overlay text
- **Marquee** - Scrolling text banner
- **Lookbook** - Image grid with hover effects
- **About** - Image + text layout
- **Featured Collection** - Product grid
- **Video Feature** - Video section with CTA
- **Header** - Navigation with mobile menu
- **Footer** - Links and social media

## Customization

1. Go to **Online Store → Themes → Customize**
2. Adjust colors, fonts, and layout in theme settings
3. Configure each section's content

## Design Specs

See `ONME-SHOPIFY-DESIGN-SPECS.md` for detailed design tokens.

### Colors
- Background: `#0A0A0A`
- Foreground: `#F5F3F0`
- Primary (Gold): `#D9B88F`
- Accent (Orange): `#D97940`

### Fonts
- Headings: Cormorant Garamond (Light 300)
- Body: Outfit (Light 300)

## Notes

- All corners are sharp (0 border radius) for editorial feel
- Animations are slow and smooth (0.5s - 1s)
- Typography uses light weights with generous letter-spacing
