# THE7 FSE BUSINESS - DESIGN SPECIFICATION DOCUMENT

## Based on Analysis of https://the7.io/fse-business/

**Analysis Date**: 2026-12-02T08:35:00Z

---

## 1. COLOR PALETTE

### Primary Colors
- **Primary Dark**: #0F0F0F or #1a1a1a (Very dark navy/charcoal)
- **Primary Blue**: #0066FF or #0073E6 (Vibrant blue)
- **Secondary Gray**: #666666 or #757575 (Medium gray for text)
- **Light Gray**: #F5F5F5 or #FAFAFA (Off-white backgrounds)

### Status Colors (if present)
- **Success**: Green
- **Warning**: Orange
- **Error**: Red

### Text Colors
- **Headings**: #000000 or #1a1a1a (Very dark)
- **Body Text**: #333333 or #404040 (Dark gray)
- **Muted Text**: #666666 (Medium gray)
- **Light Text**: #999999 (Light gray for small text)

---

## 2. TYPOGRAPHY SYSTEM

### Font Family
- Primary: **Inter**, -apple-system, BlinkMacSystemFont, sans-serif (Modern sans-serif)
- Fallback: system fonts

### Font Sizes (Recommended Scale)
```
H1: 48px - 56px (desktop), 32px - 40px (mobile)
H2: 36px - 42px (desktop), 28px - 32px (mobile)
H3: 28px - 32px (desktop), 24px - 28px (mobile)
H4: 24px (desktop), 20px (mobile)
H5: 20px (desktop), 18px (mobile)
H6: 16px (desktop), 14px (mobile)
Body: 16px (desktop), 14px - 15px (mobile)
Small: 14px (desktop), 12px - 13px (mobile)
```

### Font Weights
- **Light**: 300 (rarely used)
- **Regular**: 400 (body text)
- **Medium**: 500 (labels, some headings)
- **Semibold**: 600 (subheadings)
- **Bold**: 700 (headings, strong emphasis)

### Line Heights
- **Tight**: 1.2 (headings)
- **Normal**: 1.5 (body)
- **Relaxed**: 1.6 (longer text blocks)

---

## 3. SPACING SYSTEM

### Base Unit: 8px grid

```
4px   = xs
8px   = sm
12px  = md
16px  = lg
24px  = xl
32px  = 2xl
48px  = 3xl
64px  = 4xl
80px  = 5xl
```

### Section Spacing
- **Top/Bottom**: 60px - 100px (desktop), 40px - 60px (mobile)
- **Between sections**: 40px - 60px
- **Component gaps**: 16px - 24px

### Container
- **Max-width**: 1200px - 1280px
- **Padding**: 20px - 40px (mobile), 60px - 80px (desktop)
- **Gutter**: 24px

---

## 4. BUTTON STYLES

### Primary Button
- **Background**: #0066FF or #0073E6
- **Text Color**: White
- **Padding**: 12px 24px - 14px 32px
- **Border Radius**: 4px - 6px (subtle, not fully rounded)
- **Font Weight**: 600
- **Hover State**: Darker blue or slight brightness increase
- **Transition**: 0.2s - 0.3s ease

### Secondary/Outline Button
- **Background**: Transparent
- **Border**: 1px or 2px solid #0066FF
- **Text Color**: #0066FF
- **Padding**: 12px 24px - 14px 32px
- **Border Radius**: 4px - 6px
- **Hover State**: Filled background or color change

### Ghost Button (Text only)
- **Background**: Transparent
- **Text Color**: #0066FF or #333333
- **Underline**: Optional on hover
- **Hover State**: Underline appears or color changes

---

## 5. CARD & COMPONENT STYLES

### Service Card
- **Background**: White or #FAFAFA
- **Border**: None or 1px light gray (#E0E0E0)
- **Border Radius**: 8px - 12px
- **Padding**: 24px - 32px
- **Shadow**: Light (0 2px 8px rgba(0,0,0,0.1)) or none
- **Hover Effect**: Slight lift (transform: translateY(-4px)), shadow increase
- **Image**: 100% width, aspect ratio 16:9 or 4:3

### Case Study Card / Portfolio Item
- **Image Container**: 
  - Aspect ratio: 16:9 or 4:3
  - Border radius: 8px - 12px
  - Overflow: hidden
  - Hover: Slight zoom on image (scale: 1.05)
- **Content Area**:
  - Padding: 20px - 24px
  - Title: 20px - 24px, bold
  - Description: 14px - 16px, medium gray

### Testimonial Card
- **Background**: White or light gray
- **Border/Shadow**: Minimal
- **Quote styling**: Italic or quotation mark
- **Avatar**: 48px - 56px circle
- **Text color**: #333333

---

## 6. HEADER & NAVIGATION

### Header Structure
- **Height**: 60px - 80px
- **Background**: White, light gray, or transparent
- **Border-bottom**: Optional 1px light gray
- **Position**: Static or sticky (depends on design)
- **Layout**: Logo | Navigation | CTA

### Logo
- **Width**: 40px - 60px (height auto)
- **Position**: Left side
- **Margin**: 0 20px - 40px

### Navigation Menu
- **Style**: Horizontal (desktop), hamburger (mobile)
- **Link styling**: 
  - Color: #333333 or #666666
  - Font size: 14px - 16px
  - Font weight: 500
  - Hover: Color change to #0066FF or underline
  - Active: Bold or color highlight
- **Spacing**: 24px - 32px between links

### Mobile Menu
- **Style**: Full-screen overlay or slide-out drawer
- **Background**: White or dark overlay
- **Links**: Stacked vertically
- **Close button**: Top-right icon

---

## 7. HERO SECTION

### Layout
- **Text Side**: Left or center (60% - 70% width)
- **Image Side**: Right (30% - 40% width) or full background
- **Alignment**: Vertically centered

### Text Content
- **Headline**: H1, 48px - 56px, bold, dark color
- **Subheading**: 18px - 20px, gray, medium weight
- **Description**: 16px, gray, line-height 1.6
- **CTA Buttons**: 1-2 buttons, primary + secondary style
- **Spacing**: 24px between elements

### Image
- **Aspect ratio**: 4:3, 16:9, or square
- **Border radius**: 8px - 12px
- **Shadow**: Medium (0 10px 30px rgba(0,0,0,0.15))
- **Position**: Absolutely positioned or floated right

---

## 8. FOOTER

### Layout (Desktop)
- **Columns**: 4 - 5 columns
- **Column 1**: Company info + logo
- **Column 2**: Quick links
- **Column 3**: Services list
- **Column 4**: Contact info
- **Column 5**: Newsletter or CTA

### Footer Content
- **Background**: Dark (#1a1a1a, #0F0F0F) or light
- **Text color**: White (if dark) or dark gray (if light)
- **Font size**: 14px
- **Link hover**: Color change to #0066FF
- **Social icons**: 24px - 32px
- **Bottom bar**: Copyright, year, links

---

## 9. RESPONSIVE BREAKPOINTS

```
Mobile:   < 640px   (sm)
Tablet:   640px - 1024px (md, lg)
Desktop:  > 1024px (xl, 2xl)
```

### Mobile Adaptations
- **Font sizes**: Reduce by 10% - 20%
- **Spacing**: Reduce by 20% - 30%
- **Columns**: 1 column (stack vertically)
- **Images**: Full width
- **Navigation**: Hamburger menu
- **Buttons**: Full-width or flexible
- **Cards**: Stack vertically

---

## 10. SHADOW SYSTEM

```
Small:   0 2px 4px rgba(0,0,0,0.1)
Medium:  0 4px 12px rgba(0,0,0,0.12)
Large:   0 10px 30px rgba(0,0,0,0.15)
XL:      0 20px 50px rgba(0,0,0,0.2)
Hover:   Increase shadow by one level
```

---

## 11. BORDER RADIUS SCALE

```
xs: 2px - 4px     (inputs, small elements)
sm: 4px - 6px     (buttons, cards)
md: 8px           (medium cards)
lg: 12px          (large cards)
xl: 16px          (containers)
full: 9999px      (circles, pills)
```

---

## 12. TRANSITIONS & ANIMATIONS

### Standard Transition
- **Duration**: 0.2s - 0.3s
- **Easing**: ease-in-out, cubic-bezier(0.4, 0, 0.2, 1)

### Hover Effects
- **Button**: 0.2s background-color, shadow
- **Card**: 0.3s transform (translateY), box-shadow
- **Link**: 0.2s color, text-decoration
- **Image**: 0.3s transform (scale)

### Page Transitions
- **Fade**: 0.3s opacity
- **Slide**: 0.3s transform

---

## 13. FORM ELEMENTS

### Input Fields
- **Height**: 40px - 48px
- **Padding**: 10px - 12px horizontal, 8px - 10px vertical
- **Border**: 1px solid #DDD or #E0E0E0
- **Border Radius**: 4px - 6px
- **Font Size**: 14px - 16px
- **Focus**: Border color to #0066FF, outline: none
- **Placeholder**: #999999

### Labels
- **Font size**: 14px
- **Font weight**: 500
- **Color**: #333333
- **Margin bottom**: 8px

### Textarea
- **Same as input but taller**
- **Resize**: Vertical only or disabled
- **Min-height**: 120px - 150px

---

## 14. GRADIENTS (If used)

- **Primary gradient**: #0066FF → lighter shade
- **Background gradient**: Subtle (if any)
- **Avoid**: Complex multi-color gradients

---

## 15. IMAGE ASPECT RATIOS

```
Hero/Banner:     16:9
Card image:      4:3
Square content:  1:1
Portrait:        3:4
Thumbnail:       1:1
Feature image:   16:9
```

---

## HOMEPAGE STRUCTURE (TYPICAL ORDER)

1. **Header** - Navigation, logo, CTA
2. **Hero** - Headline, description, images, CTA
3. **Trust Section** - Brief value propositions
4. **Services** - 6 services in grid
5. **About** - Company intro with image
6. **Target Segments** - Client types
7. **Benefits** - 4 key benefits
8. **Testimonial** - Highlight/quote
9. **Stats** - Trust & numbers
10. **Case Studies** - 3-6 featured projects
11. **CTA Section** - Call-to-action
12. **Clients** - Logo grid
13. **Blog/News** - Latest articles
14. **Footer** - Contact, links, copyright

---

## PAGES TO BUILD

1. **Homepage** - Full featured
2. **About** - Company story, team, values
3. **Services** - Service listing + detail pages
4. **Portfolio/Case Studies** - Projects + detail pages
5. **Blog** - Articles listing + detail pages
6. **Contact** - Form + contact info

---

**This specification will guide the redesign implementation.**

**Next Step**: Begin Stage 1 - Design System Update in Tailwind & CSS

