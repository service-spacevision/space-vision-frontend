# Space Vision Color System

This document explains how to use the new blue color palette throughout the Space Vision application.

## Color Palette

The application now uses a consistent blue color palette:

- **Deepest**: `#001A3D` - Very dark navy (for headers, text)
- **Base**: `#002C5E` - Main primary color (buttons, links)
- **Medium**: `#004080` - Deep royal blue (hover states)
- **Lighter**: `#336699` - Muted medium blue (secondary elements)
- **Light**: `#6699CC` - Soft sky blue (backgrounds, borders)
- **Lightest**: `#B3CCE6` - Pale pastel blue (subtle backgrounds)

## Usage Methods

### 1. Import and Use Color Constants

```typescript
import { BLUE_PALETTE, COLOR_PALETTE } from '@/constants/colors.constant';

// Use in component styles
const buttonStyle = {
  backgroundColor: BLUE_PALETTE.BASE,
  color: 'white'
};
```

### 2. Tailwind CSS Classes

```jsx
// Primary button
<button className="bg-primary text-white hover:bg-primary-deep">
  Click Me
</button>

// Different blue variations
<div className="bg-blue-base">Base Blue</div>
<div className="bg-blue-medium">Medium Blue</div>
<div className="bg-blue-light">Light Blue</div>
```

### 3. CSS Variables

```css
.my-component {
  background-color: var(--primary);
  border-color: var(--primary-light);
}

.my-component:hover {
  background-color: var(--primary-deep);
}
```

### 4. Dynamic Colors with Opacity

```typescript
import { getColorWithOpacity } from '@/constants/colors.constant';

// Create semi-transparent backgrounds
const subtleBackground = getColorWithOpacity(BLUE_PALETTE.BASE, 0.1);
```

## Available Tailwind Classes

### Primary Colors (CSS Variables)
- `bg-primary` / `text-primary`
- `bg-primary-deepest` / `text-primary-deepest`
- `bg-primary-deep` / `text-primary-deep`
- `bg-primary-mild` / `text-primary-mild`
- `bg-primary-light` / `text-primary-light`
- `bg-primary-lightest` / `text-primary-lightest`
- `bg-primary-subtle` / `text-primary-subtle`

### Direct Blue Colors
- `bg-blue-deepest` / `text-blue-deepest`
- `bg-blue-base` / `text-blue-base`
- `bg-blue-medium` / `text-blue-medium`
- `bg-blue-lighter` / `text-blue-lighter`
- `bg-blue-light` / `text-blue-light`
- `bg-blue-lightest` / `text-blue-lightest`

## Color Usage Guidelines

### Primary Actions
- Use `BLUE_PALETTE.BASE` or `bg-primary` for main buttons and primary actions
- Use `BLUE_PALETTE.MEDIUM` or `bg-primary-deep` for hover states

### Secondary Elements
- Use `BLUE_PALETTE.LIGHTER` or `bg-blue-lighter` for secondary buttons
- Use `BLUE_PALETTE.LIGHT` or `bg-blue-light` for borders and dividers

### Backgrounds
- Use `BLUE_PALETTE.LIGHTEST` or `bg-blue-lightest` for subtle backgrounds
- Use opacity variations for overlays and subtle highlights

### Navigation
- Use `BLUE_PALETTE.DEEPEST` or `bg-blue-deepest` for dark navigation headers
- Use `BLUE_PALETTE.BASE` for active navigation items

## Dark Mode Considerations

The color system automatically adapts for dark mode:
- Primary colors become lighter for better contrast
- Background relationships are maintained
- Text remains readable with proper contrast ratios

## File Locations

- **Color Constants**: `src/constants/colors.constant.ts`
- **CSS Variables**: `src/assets/styles/tailwind/index.css`
- **Tailwind Config**: `tailwind.config.ts`
- **Usage Examples**: `src/examples/color-usage.examples.tsx`

## Examples

### Button Component
```tsx
import { BLUE_PALETTE } from '@/constants/colors.constant';

const Button = ({ variant = 'primary', children }) => {
  const getButtonStyle = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary hover:bg-primary-deep text-white';
      case 'secondary':
        return 'bg-blue-light hover:bg-blue-lighter text-blue-deepest';
      case 'outline':
        return 'border-2 border-primary text-primary hover:bg-primary hover:text-white';
      default:
        return 'bg-primary text-white';
    }
  };

  return (
    <button className={`px-4 py-2 rounded transition-colors ${getButtonStyle()}`}>
      {children}
    </button>
  );
};
```

### Card Component
```tsx
const Card = ({ children }) => (
  <div className="bg-white border border-blue-lightest rounded-lg shadow-sm">
    <div className="bg-blue-base text-white px-4 py-2 rounded-t-lg">
      Header
    </div>
    <div className="p-4">
      {children}
    </div>
  </div>
);
```

This color system provides consistency across your application while maintaining flexibility for different use cases and themes.