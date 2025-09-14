/**
 * Color Usage Examples
 * 
 * This file demonstrates different ways to use the new blue color palette
 * across your Space Vision application.
 */

import { BLUE_PALETTE, COLOR_PALETTE, getColorWithOpacity } from '@/constants/colors.constant';

// 1. Using colors in React components (inline styles)
export const ColorExampleInlineStyles = () => {
  return (
    <div>
      {/* Using direct color values */}
      <div style={{ backgroundColor: BLUE_PALETTE.BASE, color: 'white' }}>
        Primary Button (Base Blue)
      </div>
      
      {/* Using color with opacity */}
      <div style={{ backgroundColor: getColorWithOpacity(BLUE_PALETTE.BASE, 0.1) }}>
        Subtle Background
      </div>
      
      {/* Different blue variations */}
      <div style={{ backgroundColor: BLUE_PALETTE.DEEPEST }}>Deepest Blue</div>
      <div style={{ backgroundColor: BLUE_PALETTE.MEDIUM }}>Medium Blue</div>
      <div style={{ backgroundColor: BLUE_PALETTE.LIGHTER }}>Lighter Blue</div>
      <div style={{ backgroundColor: BLUE_PALETTE.LIGHT }}>Light Blue</div>
      <div style={{ backgroundColor: BLUE_PALETTE.LIGHTEST }}>Lightest Blue</div>
    </div>
  );
};

// 2. Using colors with Tailwind CSS classes
export const ColorExampleTailwindClasses = () => {
  return (
    <div>
      {/* Using the new Tailwind color classes */}
      <button className="bg-primary text-white px-4 py-2 rounded">
        Primary Button
      </button>
      
      <button className="bg-primary-deep text-white px-4 py-2 rounded">
        Deep Primary Button
      </button>
      
      <button className="bg-primary-mild text-white px-4 py-2 rounded">
        Mild Primary Button
      </button>
      
      <div className="bg-primary-subtle p-4 rounded">
        Subtle Primary Background
      </div>
      
      {/* Direct blue palette classes */}
      <div className="bg-blue-deepest text-white p-2">Deepest</div>
      <div className="bg-blue-base text-white p-2">Base</div>
      <div className="bg-blue-medium text-white p-2">Medium</div>
      <div className="bg-blue-lighter text-white p-2">Lighter</div>
      <div className="bg-blue-light text-blue-deepest p-2">Light</div>
      <div className="bg-blue-lightest text-blue-deepest p-2">Lightest</div>
    </div>
  );
};

// 3. Creating theme variants using the color palette
export const createButtonVariants = () => ({
  primary: {
    backgroundColor: BLUE_PALETTE.BASE,
    color: 'white',
    '&:hover': {
      backgroundColor: BLUE_PALETTE.MEDIUM,
    },
    '&:active': {
      backgroundColor: BLUE_PALETTE.DEEPEST,
    }
  },
  secondary: {
    backgroundColor: BLUE_PALETTE.LIGHT,
    color: BLUE_PALETTE.DEEPEST,
    '&:hover': {
      backgroundColor: BLUE_PALETTE.LIGHTER,
    }
  },
  subtle: {
    backgroundColor: getColorWithOpacity(BLUE_PALETTE.BASE, 0.1),
    color: BLUE_PALETTE.BASE,
    '&:hover': {
      backgroundColor: getColorWithOpacity(BLUE_PALETTE.BASE, 0.2),
    }
  }
});

// 4. Chart/Data visualization color schemes
export const createChartColorScheme = () => ({
  // Primary data series
  primary: [
    BLUE_PALETTE.BASE,
    BLUE_PALETTE.MEDIUM,
    BLUE_PALETTE.LIGHTER,
    BLUE_PALETTE.LIGHT,
    BLUE_PALETTE.LIGHTEST,
  ],
  
  // Gradient for areas/backgrounds
  gradient: {
    start: BLUE_PALETTE.BASE,
    middle: BLUE_PALETTE.LIGHTER,
    end: BLUE_PALETTE.LIGHTEST,
  },
  
  // Status indicators
  status: {
    active: BLUE_PALETTE.BASE,
    inactive: BLUE_PALETTE.LIGHT,
    warning: COLOR_PALETTE.WARNING,
    error: COLOR_PALETTE.ERROR,
    success: COLOR_PALETTE.SUCCESS,
  }
});

// 5. CSS-in-JS styled components example
export const StyledButton = {
  // Base button styles
  base: `
    padding: 0.5rem 1rem;
    border-radius: 0.375rem;
    font-weight: 500;
    transition: all 0.2s;
    border: none;
    cursor: pointer;
  `,
  
  // Variants
  primary: `
    background-color: ${BLUE_PALETTE.BASE};
    color: white;
    &:hover {
      background-color: ${BLUE_PALETTE.MEDIUM};
    }
    &:focus {
      box-shadow: 0 0 0 3px ${getColorWithOpacity(BLUE_PALETTE.BASE, 0.3)};
    }
  `,
  
  outline: `
    background-color: transparent;
    color: ${BLUE_PALETTE.BASE};
    border: 2px solid ${BLUE_PALETTE.BASE};
    &:hover {
      background-color: ${BLUE_PALETTE.BASE};
      color: white;
    }
  `,
  
  ghost: `
    background-color: transparent;
    color: ${BLUE_PALETTE.BASE};
    &:hover {
      background-color: ${getColorWithOpacity(BLUE_PALETTE.BASE, 0.1)};
    }
  `
};

// 6. Accessibility considerations
export const AccessibilityUtils = {
  // Ensure good contrast ratios
  getContrastSafeText: (backgroundColor: string) => {
    // For dark backgrounds, use white or light text
    const darkBackgrounds: string[] = [BLUE_PALETTE.DEEPEST, BLUE_PALETTE.BASE, BLUE_PALETTE.MEDIUM];
    if (darkBackgrounds.includes(backgroundColor)) {
      return 'white';
    }
    // For light backgrounds, use dark text
    return BLUE_PALETTE.DEEPEST;
  },
  
  // Focus ring colors
  focusRing: {
    color: BLUE_PALETTE.BASE,
    opacity: 0.3,
    width: '3px'
  }
};

// 7. Usage in component props/interfaces
export interface ColorProps {
  color?: keyof typeof BLUE_PALETTE;
  size?: 'sm' | 'md' | 'lg';
}

// Example component using the color props
export const ExampleColorComponent = ({ color = 'BASE' }: ColorProps) => {
  const backgroundColor = BLUE_PALETTE[color];
  const textColor = AccessibilityUtils.getContrastSafeText(backgroundColor);
  
  return (
    <div 
      style={{ 
        backgroundColor, 
        color: textColor,
        padding: '1rem',
        borderRadius: '0.5rem'
      }}
    >
      Example Component with {color} color
    </div>
  );
};

// 8. Export commonly used color combinations
export const COLOR_COMBINATIONS = {
  // Navigation/Header
  navigation: {
    background: BLUE_PALETTE.DEEPEST,
    text: 'white',
    accent: BLUE_PALETTE.LIGHT,
  },
  
  // Cards/Panels
  card: {
    background: 'white',
    border: BLUE_PALETTE.LIGHTEST,
    header: BLUE_PALETTE.BASE,
    text: COLOR_PALETTE.GRAY_700,
  },
  
  // Forms
  form: {
    label: BLUE_PALETTE.DEEPEST,
    input: {
      border: BLUE_PALETTE.LIGHT,
      focus: BLUE_PALETTE.BASE,
      background: 'white',
    }
  },
  
  // Status states
  states: {
    hover: getColorWithOpacity(BLUE_PALETTE.BASE, 0.1),
    active: getColorWithOpacity(BLUE_PALETTE.BASE, 0.2),
    disabled: COLOR_PALETTE.GRAY_300,
    focus: getColorWithOpacity(BLUE_PALETTE.BASE, 0.3),
  }
} as const;