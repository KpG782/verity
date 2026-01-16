# Verity Design System

## Philosophy

Verity follows a **minimalist, professional design approach** that prioritizes clarity and functionality over decorative elements. The UI is designed for business professionals and technical users who need reliable results without visual distractions.

## Design Principles

### 1. **Clarity First**
- Large, readable typography (minimum 14px)
- High contrast text for accessibility
- Clear visual hierarchy
- Obvious interactive elements

### 2. **Professional Aesthetics**
- Neutral color palette (grays, blacks, whites)
- Subtle use of color for semantic meaning
- Soft shadows and rounded corners
- Business-appropriate styling

### 3. **Minimal Icons**
- Icons only where they add meaning
- No decorative icons
- Clear labels always accompany icons
- Icon size proportional to importance

### 4. **Purposeful Animation**
- Smooth transitions for state changes
- Loading indicators for async operations
- Fade-in effects for new content
- No gratuitous animations

### 5. **Whitespace Mastery**
- Generous padding and margins
- Content breathing room
- Visual grouping through spacing
- Not cramped or cluttered

## Typography

### Font Family
- **Primary**: Inter (Clean, modern, professional)
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

### Type Scale
```css
text-xs:   12px  /* Helper text */
text-sm:   14px  /* Secondary text */
text-base: 16px  /* Body text */
text-lg:   18px  /* Large body */
text-xl:   20px  /* Subheadings */
text-2xl:  24px  /* Section titles */
text-3xl:  30px  /* Page titles */
text-4xl:  36px  /* Hero text */
text-5xl:  48px  /* Large hero */
```

### Usage Guidelines
- **Headlines**: Bold (700), large size, short lines
- **Body Text**: Regular (400), comfortable line-height (1.6)
- **Labels**: Medium (500), slightly smaller
- **Captions**: Regular (400), text-sm, muted color

## Color System

### Neutral Scale (Primary)
```css
neutral-50:  #fafafa  /* Backgrounds */
neutral-100: #f5f5f5  /* Subtle backgrounds */
neutral-200: #e5e5e5  /* Borders */
neutral-300: #d4d4d4  /* Disabled */
neutral-400: #a3a3a3  /* Placeholder */
neutral-500: #737373  /* Secondary text */
neutral-600: #525252  /* Body text */
neutral-700: #404040  /* Emphasis */
neutral-800: #262626  /* Strong emphasis */
neutral-900: #171717  /* Headlines, primary */
```

### Semantic Colors
```css
Green (Success/Real):
- bg: #f0fdf4 (light) / #064e3b (dark)
- text: #16a34a
- Used for: Authentic content indicators

Red (Error/Fake):
- bg: #fef2f2 (light) / #7f1d1d (dark)
- text: #dc2626
- Used for: Deepfake detection, errors

Yellow (Warning/Uncertain):
- bg: #fefce8 (light) / #713f12 (dark)
- text: #ca8a04
- Used for: Uncertain results, warnings

Blue (Info):
- bg: #eff6ff (light) / #1e3a8a (dark)
- text: #2563eb
- Used for: Processing states, information
```

### Color Usage Rules
1. **Neutral for structure**: UI chrome, text, borders
2. **Semantic for meaning**: Only use color to convey state
3. **Consistent mapping**: Green = good, Red = bad, Yellow = caution
4. **Sufficient contrast**: Minimum WCAG AA (4.5:1)

## Spacing System

Based on 4px grid:

```css
0.5 → 2px   /* Tight spacing */
1   → 4px   /* Minimal spacing */
2   → 8px   /* Compact spacing */
3   → 12px  /* Base spacing */
4   → 16px  /* Comfortable spacing */
6   → 24px  /* Generous spacing */
8   → 32px  /* Section spacing */
12  → 48px  /* Large section spacing */
16  → 64px  /* Hero spacing */
```

### Spacing Guidelines
- **Card padding**: p-6 (24px) or p-8 (32px)
- **Section gaps**: gap-6 (24px) between cards
- **Button padding**: px-6 py-2 (24px × 8px)
- **Content margins**: mb-12 (48px) between sections

## Border Radius

```css
rounded-lg:  8px   /* Small elements */
rounded-xl:  12px  /* Buttons, inputs */
rounded-2xl: 16px  /* Cards, containers */
rounded-full: 50%  /* Avatars, badges */
```

### Usage
- **Buttons**: rounded-xl
- **Cards**: rounded-2xl
- **Inputs**: rounded-xl
- **Badges**: rounded-full
- **Icons containers**: rounded-xl

## Shadows

```css
shadow-sm:  0 1px 2px rgba(0,0,0,0.05)     /* Subtle depth */
shadow:     0 1px 3px rgba(0,0,0,0.1)      /* Default cards */
shadow-md:  0 4px 6px rgba(0,0,0,0.1)      /* Elevated cards */
shadow-lg:  0 10px 15px rgba(0,0,0,0.1)    /* Modals */
```

### Shadow Guidelines
- Use sparingly for depth perception
- Hover states can increase shadow
- Don't stack multiple shadows
- Darker shadows in light mode

## Components

### Button
**Variants:**
- `default`: Filled, primary actions
- `outline`: Secondary actions
- `ghost`: Tertiary actions
- `destructive`: Dangerous actions

**Sizes:**
- `sm`: 36px height, compact
- `default`: 44px height, standard
- `lg`: 48px height, prominent

**States:**
- Hover: Slight color change
- Active: Slightly darker
- Disabled: 50% opacity
- Focus: Ring outline

### Card
**Structure:**
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Main content */}
  </CardContent>
  <CardFooter>
    {/* Actions */}
  </CardFooter>
</Card>
```

**Features:**
- Border on all sides
- Subtle shadow
- Hover effect (optional)
- Rounded corners (2xl)

### Input
**Features:**
- 44px height for touch targets
- 2px border thickness
- Focus ring on interaction
- Placeholder text in neutral-400
- Error state with red border

### Badge
**Variants:**
- `default`: Neutral information
- `success`: Positive indicator
- `warning`: Attention needed
- `error`: Critical state

**Sizes:**
- Small text (12px)
- Rounded-full shape
- Minimal padding (px-3 py-1)

## Layout Patterns

### Page Structure
```tsx
<div className="min-h-screen bg-gradient">
  <header>Sticky navigation</header>
  <main className="max-w-7xl mx-auto px-6 py-12">
    {/* Content */}
  </main>
  <footer>Footer content</footer>
</div>
```

### Content Width
- **Max width**: 1280px (max-w-7xl)
- **Padding**: 24px (px-6) on mobile, maintained on desktop
- **Centered**: mx-auto

### Grid System
```tsx
// Stats cards
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

// Two column layout
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
```

## Animation

### Transitions
```css
transition-all      /* For combined properties */
transition-colors   /* For color changes only */
transition-shadow   /* For shadow changes only */
```

**Duration**: 150-300ms (fast but noticeable)

### Framer Motion Patterns
```tsx
// Fade in
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.3 }}

// Slide up
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}

// Scale in
initial={{ scale: 0.95, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}
```

## Responsive Design

### Breakpoints
```css
sm:  640px   /* Small tablets */
md:  768px   /* Tablets */
lg:  1024px  /* Small laptops */
xl:  1280px  /* Desktops */
2xl: 1536px  /* Large screens */
```

### Mobile-First Approach
1. Design for mobile first
2. Add complexity at larger breakpoints
3. Stack cards on mobile, grid on desktop
4. Hide secondary content on mobile

## Accessibility

### Focus States
- Visible focus ring on all interactive elements
- Keyboard navigation fully supported
- Skip links for screen readers

### Color Contrast
- Text: Minimum 4.5:1 contrast ratio
- Large text: Minimum 3:1 contrast ratio
- Test with tools: WebAIM Contrast Checker

### ARIA Labels
- Descriptive labels for screen readers
- Proper heading hierarchy
- Semantic HTML elements

## Dark Mode

### Implementation
- Automatic based on system preference
- `dark:` prefix for dark mode styles
- Inverted neutral colors
- Semantic colors adjusted for contrast

### Dark Mode Colors
```css
Background: neutral-950
Cards: neutral-900
Text: neutral-50
Borders: neutral-800
```

## Best Practices

### DO ✅
- Use consistent spacing (4px grid)
- Maintain visual hierarchy
- Test on mobile devices
- Provide feedback for actions
- Keep layouts simple
- Use whitespace generously

### DON'T ❌
- Mix different design styles
- Use too many colors
- Create tiny clickable areas (<44px)
- Animate everything
- Use decorative icons
- Make text too small (<14px)

## Component Checklist

When creating new components:
- [ ] Uses design tokens (colors, spacing)
- [ ] Responsive on all screen sizes
- [ ] Accessible (keyboard, screen reader)
- [ ] Has hover/focus states
- [ ] Follows naming conventions
- [ ] TypeScript types defined
- [ ] Dark mode considered

## Examples

### Good Design ✅
```tsx
<Card>
  <CardHeader>
    <CardTitle>Detection Complete</CardTitle>
    <CardDescription>Analysis took 1.2 seconds</CardDescription>
  </CardHeader>
  <CardContent>
    <Badge variant="success">Real Content</Badge>
    <div className="mt-4">
      <p className="text-2xl font-bold">92.5% Confidence</p>
    </div>
  </CardContent>
</Card>
```

**Why it's good:**
- Clear hierarchy
- Appropriate spacing
- Semantic color usage
- Easy to scan

### Bad Design ❌
```tsx
<div style={{ background: 'linear-gradient(45deg, #ff0000, #00ff00)' }}>
  <p style={{ fontSize: '10px', color: 'yellow' }}>
    🎉 AMAZING RESULT!!! 🎉
  </p>
</div>
```

**Why it's bad:**
- Garish colors
- Text too small
- Too many emojis
- Inline styles
- Not professional

---

This design system ensures **Verity remains professional, clean, and user-focused** without falling into the trap of AI-generated UI patterns with excessive icons and cluttered layouts.
