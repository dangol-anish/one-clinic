# Locale Setup and Usage Guide

This project now supports internationalization (i18n) with locale-based routing. Here's how to use it:

## Supported Locales

The application supports the following locales:

- 🇺🇸 **English** (`en`) - Default
- 🇪🇸 **Spanish** (`es`)
- 🇫🇷 **French** (`fr`)
- 🇩🇪 **German** (`de`)
- 🇸🇦 **Arabic** (`ar`)

## How to Access Locale Pages

### 1. Start the Development Server

```bash
npm run dev
```

### 2. Access Different Locale Versions

Once the server is running, you can access the home page in different languages:

- **English**: http://localhost:3000/en/home
- **Spanish**: http://localhost:3000/es/home
- **French**: http://localhost:3000/fr/home
- **German**: http://localhost:3000/de/home
- **Arabic**: http://localhost:3000/ar/home

### 3. Automatic Locale Detection

The application automatically:

- Detects the user's preferred language from browser settings
- Redirects to the appropriate locale version
- Falls back to English if the preferred locale is not supported

### 4. Locale Switcher

A locale switcher is available in the navigation bar that allows users to:

- See the current locale with flag and name
- Switch between different locales
- Maintain the same page when switching locales

## URL Structure

The locale routing follows this pattern:

```
/[locale]/[page]
```

Examples:

- `/en/home` - English home page
- `/es/home` - Spanish home page
- `/fr/dashboard` - French dashboard
- `/de/login` - German login page

## Features

### ✅ Implemented

- [x] Locale-based routing with middleware
- [x] Automatic locale detection
- [x] Locale switcher component
- [x] RTL support for Arabic
- [x] Locale-specific content
- [x] Type-safe locale handling

### 🔄 Future Enhancements

- [ ] Translation files (JSON/YAML)
- [ ] Date and number formatting
- [ ] Currency formatting
- [ ] SEO optimization for each locale
- [ ] Locale-specific meta tags

## File Structure

```
app/
├── (routes)/
│   └── [locale]/
│       ├── layout.tsx          # Locale layout wrapper
│       └── (public)/
│           ├── page.tsx        # Locale root (redirects to home)
│           └── home/
│               └── page.tsx    # Locale-specific home page
├── lib/
│   └── locale.ts              # Locale utilities
├── components/
│   └── shared/
│       └── locale-switcher/
│           └── index.tsx      # Locale switcher component
└── middleware.ts              # Locale routing middleware
```

## Adding New Locales

To add a new locale:

1. **Update middleware.ts**:

   ```typescript
   export const locales = ["en", "es", "fr", "de", "ar", "new-locale"] as const;
   ```

2. **Update locale.ts**:

   ```typescript
   export const localeNames: Record<Locale, string> = {
     // ... existing locales
     "new-locale": "New Locale Name",
   };

   export const localeFlags: Record<Locale, string> = {
     // ... existing locales
     "new-locale": "🏳️",
   };
   ```

3. **Add locale-specific content** in the home page component

## Testing

To test the locale system:

1. Start the development server
2. Visit http://localhost:3000 (should redirect to /en/home)
3. Try different locale URLs manually
4. Use the locale switcher in the navigation
5. Test with different browser language settings

## Browser Language Detection

The application respects the browser's `Accept-Language` header and will automatically redirect users to their preferred locale if it's supported.

## Troubleshooting

### Common Issues

1. **404 errors for locale routes**: Make sure the middleware is properly configured
2. **Locale switcher not working**: Check that the component is properly imported
3. **RTL layout issues**: Verify Arabic locale is properly configured for RTL

### Debug Mode

To debug locale routing, check the browser's network tab and console for redirect information.



