# Photography by Ashley Davis

A clean, modern photography portfolio website built with vanilla HTML, CSS, and JavaScript. Designed for free hosting on GitHub Pages, Netlify, or Vercel.

## Features

- **Responsive Design** - Works beautifully on mobile, tablet, and desktop
- **Masonry Gallery Layout** - Pinterest-style grid for album images
- **Lightbox Viewer** - Full-screen image viewing with keyboard/touch navigation
- **Accessible** - Semantic HTML, ARIA labels, focus management, reduced motion support
- **Dark Mode** - Automatic via `prefers-color-scheme`
- **Fast & Lightweight** - No frameworks, minimal dependencies
- **Free Hosting Ready** - Static site, works on GitHub Pages/Netlify/Vercel

## Project Structure

```
photography-by-ashley/
├── index.html              # Homepage with gallery index
├── powell-wedding.html     # Powell Wedding album
├── portraits.html          # Portraits album
├── package.json            # NPM config for Vite
├── vite.config.js          # Vite configuration
├── public/
│   ├── styles/
│   │   ├── main.css        # Main stylesheet
│   │   └── album.css       # Album-specific styles
│   ├── scripts/
│   │   ├── main.js         # Homepage functionality
│   │   └── album.js        # Album gallery & lightbox
│   ├── images/             # Add your images here
│   └── favicon.svg         # Site favicon
└── dist/                   # Production build (generated)
```

## Getting Started

### Development

```bash
cd ~/Projects/photography-by-ashley
npm install
npm run dev
```

Opens at `http://localhost:3000` with hot reload.

### Adding Images

1. **Add image files** to `public/images/` organized by album:
   ```
   public/images/
   ├── powell-wedding/
   │   ├── 01-getting-ready.jpg
   │   ├── 02-ceremony.jpg
   │   └── ...
   └── portraits/
       ├── 01-portrait-1.jpg
       └── ...
   ```

2. **Update album data** in `public/scripts/album.js`:
   ```javascript
   const albumData = {
     'powell-wedding': {
       title: 'Powell Wedding',
       images: [
         { src: '/images/powell-wedding/01-getting-ready.jpg', alt: 'Getting ready', orientation: 'portrait' },
         { src: '/images/powell-wedding/02-ceremony.jpg', alt: 'Ceremony', orientation: 'landscape' },
         // ... more images
       ]
     },
     'portraits': {
       title: 'Portraits',
       images: [
         { src: '/images/portraits/01-portrait-1.jpg', alt: 'Portrait session', orientation: 'portrait' },
         // ... more images
       ]
     }
   };
   ```

   **Orientation options:** `portrait`, `landscape`, `square`, `wide` (spans 2 columns on desktop)

3. **Update cover images** on homepage (`index.html`):
   ```html
   <div class="gallery-cover" style="background-image: url('/images/powell-wedding/cover.jpg')">
   ```

### Production Build

```bash
npm run build
```

Outputs to `dist/` folder - ready for deployment.

## Deployment

### GitHub Pages (Free)

1. Push to GitHub repository
2. Go to Settings → Pages
3. Source: "Deploy from a branch" → `main` / `dist` folder
4. Or use GitHub Actions for automatic deployment

### Netlify (Free)

1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy!

### Vercel (Free)

1. Import repository
2. Framework: Vite (auto-detected)
3. Deploy!

## Customization

### Colors & Typography

Edit CSS custom properties in `public/styles/main.css`:

```css
:root {
  --color-bg: #faf9f7;
  --color-text: #1a1a1a;
  --color-accent: #2d2d2d;
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', sans-serif;
  /* ... more variables */
}
```

### Content

- Update text in `index.html`, `powell-wedding.html`, `portraits.html`
- Modify `package.json` with your info
- Replace placeholder content in About/Contact sections

## Image Optimization Tips

- **Resize** images to max 2000px on longest edge
- **Compress** with tools like ImageOptim, TinyPNG, or `sharp`
- **Use WebP** format for smaller files (add fallbacks)
- **Name files** descriptively for SEO

## License

MIT - Feel free to use for your own photography business!

## Credits

- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) & [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- Placeholder images: [Lorem Picsum](https://picsum.photos/)Updated
