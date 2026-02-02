# Onco Clinics - Figma Setup Guide

## Frame Sizes
| Breakpoint | Width | Use |
|------------|-------|-----|
| Desktop | 1440px | Primary design |
| Tablet | 768px | Tablet layout |
| Mobile | 375px | Mobile layout |

## Grid System (Desktop 1440px)
- Columns: 12
- Gutter: 24px
- Margin: 120px (each side)
- Content max-width: 1200px

## Color Styles to Create in Figma
Create these as **Local Styles** in your Figma file:

### Primary
| Name | Hex | Usage |
|------|-----|-------|
| Primary/Teal | #2ABFBF | CTAs, active states |
| Primary/Teal Light | #7DD8D8 | Hover, light fills |

### Secondary (Purple family)
| Name | Hex | Usage |
|------|-----|-------|
| Secondary/Purple Deep | #6B3FA0 | Headings, nav, primary buttons |
| Secondary/Purple Medium | #9B7EC8 | Subheadings, secondary UI |
| Secondary/Purple Light | #C4B0DC | Borders, dividers |
| Secondary/Purple Wash | #E8DCEF | Card backgrounds, section fills |

### Accent (Indigo family)
| Name | Hex | Usage |
|------|-----|-------|
| Accent/Indigo | #6B6EA8 | Icons, tags, badges |
| Accent/Indigo Light | #9A9DC8 | Light accent fills |
| Accent/Indigo Wash | #D4D5E8 | Subtle backgrounds |

### Neutral
| Name | Hex | Usage |
|------|-----|-------|
| Neutral/Dark | #4A4F5A | Body text |
| Neutral/Mid | #7A7F8A | Placeholders, captions |
| Neutral/Light | #B8BCC6 | Borders, disabled |
| Neutral/Lightest | #E8E8E8 | Dividers |

### Backgrounds
| Name | Hex | Usage |
|------|-----|-------|
| BG/White | #FFFFFF | Default |
| BG/Off White | #F7F5FA | Alternating sections |
| BG/Cream | #FAFAFA | Subtle variation |

### Semantic
| Name | Hex |
|------|-----|
| Semantic/Success | #2ABFBF |
| Semantic/Error | #D94B4B |
| Semantic/Warning | #E8A838 |
| Semantic/Info | #6B6EA8 |

## Text Styles to Create in Figma
Font: **Lato** (Google Fonts)

| Style Name | Weight | Size | Line Height | Letter Spacing |
|------------|--------|------|-------------|----------------|
| Type/Display | Black (900) | 64px | 72px | -1.5px |
| Type/H1 | Black (900) | 48px | 56px | -1px |
| Type/H2 | Bold (700) | 36px | 44px | -0.5px |
| Type/H3 | Bold (700) | 24px | 32px | 0 |
| Type/H4 | Bold (700) | 20px | 28px | 0 |
| Type/Body Large | Regular (400) | 18px | 28px | 0 |
| Type/Body | Regular (400) | 16px | 24px | 0 |
| Type/Body Small | Regular (400) | 14px | 20px | 0.1px |
| Type/Caption | Regular (400) | 12px | 16px | 0.2px |
| Type/Button | Bold (700) | 16px | 24px | 0.5px |
| Type/Overline | Bold (700) | 12px | 16px | 2px, UPPERCASE |

## Effect Styles
| Name | Value |
|------|-------|
| Shadow/Small | 0, 1, 3, rgba(107,63,160,0.08) |
| Shadow/Medium | 0, 4, 12, rgba(107,63,160,0.10) |
| Shadow/Large | 0, 8, 24, rgba(107,63,160,0.12) |
| Shadow/XL | 0, 16, 48, rgba(107,63,160,0.15) |

## Border Radius Tokens
| Name | Value |
|------|-------|
| Radius/SM | 4px |
| Radius/MD | 8px |
| Radius/LG | 12px |
| Radius/XL | 16px |
| Radius/2XL | 24px |
| Radius/Full | 9999px |

## Spacing Scale (8px base)
4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128

## Section Vertical Rhythm
- Section padding: 96px top/bottom
- Section title margin-bottom: 48px
- Card gap: 24px

## Component Specs

### Navbar
- Height: 72px
- Background: White + Shadow/Small
- Logo on left, nav links center, CTA button right

### Primary Button
- Padding: 12px 24px
- Radius: 8px
- BG: Purple Deep, Text: White
- Hover: #5A3488

### CTA Button
- Padding: 16px 32px
- Radius: 8px
- BG: Teal, Text: White
- Hover: #22A8A8

### Card
- Padding: 24px
- Radius: 12px
- Border: 1px Purple Wash
- Shadow: Shadow/Medium

### Form Input
- Padding: 12px 16px
- Radius: 8px
- Border: 1px Neutral/Light
- Focus border: Purple Deep

## Page Sections (top to bottom)
1. Navbar (sticky)
2. Hero Section
3. Comprehensive Oncology Services
4. Expert Care for Your Oncology Journey
5. Our Team
6. Schedule Your Consultation
7. Patient Support & Resources
8. Contact Form
9. Newsletter Subscription
10. Footer
