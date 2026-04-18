# 🎨 Mediterranean Premium Boulangerie - Visual Summary

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER (React)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │   Hero.tsx   │  │SmartMenu.tsx │  │AIChatbot.tsx │           │
│  │   Component  │  │   Component  │  │  Component   │           │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘           │
│         │                  │                  │                   │
│  ┌──────┴──────────────────┴──────────────────┴────────┐         │
│  │              Home.tsx (Integrated)                  │         │
│  └──────────────────┬───────────────────────────────────┘         │
│                     │                                             │
│  ┌──────────────────┴──────────────────────────────┐             │
│  │              Tailwind CSS Theme                 │             │
│  │   (Mediterranean Colors + Typography)          │             │
│  └──────────────────┬───────────────────────────────┘             │
│                     │                                             │
└─────────────────────┼─────────────────────────────────────────────┘
                      │ tRPC Client
                      │
┌─────────────────────┼─────────────────────────────────────────────┐
│            SERVER LAYER (Node.js + tRPC)                          │
├─────────────────────┼─────────────────────────────────────────────┤
│                     │                                             │
│  ┌──────────────────┴──────────────────────────────┐             │
│  │         API Routers (routers.ts)                │             │
│  ├──────────────────────────────────────────────────┤             │
│  │  • menu.getAll()                                │             │
│  │  • menu.getByCategory(category)                 │             │
│  │  • menu.create(item)                            │             │
│  │  • ai.interact(message, sessionId)              │             │
│  │  • ai.getSessionHistory(sessionId)              │             │
│  └─────────────────┬────────────────────────────────┘             │
│                    │                                             │
│  ┌─────────────────┴────────────────────────────────┐             │
│  │     Database Functions (db.ts)                  │             │
│  ├──────────────────────────────────────────────────┤             │
│  │  • createMenuItem()                             │             │
│  │  • getAllMenuItems()                            │             │
│  │  • getMenuItemsByCategory()                     │             │
│  │  • createAiInteraction()                        │             │
│  │  • getAiInteractionsBySession()                 │             │
│  └─────────────────┬────────────────────────────────┘             │
│                    │                                             │
└────────────────────┼─────────────────────────────────────────────┘
                     │ SQL
                     │
┌────────────────────┼─────────────────────────────────────────────┐
│         DATABASE LAYER (MySQL + Drizzle)                         │
├────────────────────┼─────────────────────────────────────────────┤
│                    │                                             │
│  ┌─────────────────┴────────────────────────────────┐             │
│  │          menu_items Table                       │             │
│  ├──────────────────────────────────────────────────┤             │
│  │ id | name | price | category | tags | ...       │             │
│  │  1 │Croissant│3.50│pastries │["org"]│           │             │
│  │  2 │Pan au Ch│4.00│pastries │["org"]│           │             │
│  │  3 │Veggie  │8.50│lunch    │["veg"]│           │             │
│  └──────────────────────────────────────────────────┘             │
│                                                                   │
│  ┌──────────────────────────────────────────────────┐             │
│  │       ai_interactions Table                      │             │
│  ├──────────────────────────────────────────────────┤             │
│  │ id | userMsg | response | recommendations | ... │             │
│  │  1 │vegan    │"Try our..\"│[3,5,10]       │     │             │
│  │  2 │lunch    │"I suggest\"│[3,12]         │     │             │
│  └──────────────────────────────────────────────────┘             │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

---

## Color Palette Reference

```
╔═════════════════════════════════════════════════════════════════╗
║          Mediterranean Premium Color System                    ║
╠═════════════════════════════════════════════════════════════════╣
║                                                                 ║
║  PRIMARY (Terracotta) - oklch(0.57 0.17 30)                   ║
║  ████████████████████████████████ Brand accent, buttons        ║
║                                                                 ║
║  SECONDARY (Olive Green) - oklch(0.54 0.12 120)               ║
║  ████████████████████████████████ Nature elements, secondary   ║
║                                                                 ║
║  ACCENT (Gold) - oklch(0.68 0.15 60)                          ║
║  ████████████████████████████████ Highlights, luxury feel      ║
║                                                                 ║
║  BACKGROUND (Cream) - oklch(0.98 0.002 70)                    ║
║  ████████████████████████████████ Main background             ║
║                                                                 ║
║  FOREGROUND (Dark Brown) - oklch(0.20 0.05 30)                ║
║  ████████████████████████████████ Text, premium feel           ║
║                                                                 ║
║  SAND (Light Beige) - oklch(0.92 0.04 70)                     ║
║  ████████████████████████████████ Subtle backgrounds           ║
║                                                                 ║
╚═════════════════════════════════════════════════════════════════╝
```

---

## Component Hierarchy

```
App.tsx
├── Header
├── Home.tsx (Redesigned)
│   ├── Hero.tsx (NEW)
│   │   ├── Badge (Feature highlight)
│   │   ├── Heading (Gradient text)
│   │   ├── Button (CTA)
│   │   └── Features (3-column grid)
│   │
│   ├── SmartMenu.tsx (NEW)
│   │   ├── Recommendations Section
│   │   │   └── Card (Popular items)
│   │   │
│   │   ├── Search Input
│   │   ├── Category Tabs
│   │   └── Menu Items Grid
│   │       └── Card
│   │           ├── Title
│   │           ├── Description
│   │           ├── Tags (Badges)
│   │           └── Ingredients
│   │
│   ├── Why Us Section (4-column grid)
│   ├── CTA Section
│   └── Quick Info Footer
│
├── AIChatbot.tsx (ENHANCED)
│   ├── Floating Button
│   └── Chat Window
│       ├── Header (Gradient)
│       ├── Messages
│       │   ├── User Message
│       │   ├── AI Response
│       │   └── Recommendations (Badges)
│       ├── Quick Suggestions (Optional)
│       └── Input Form
│
├── Footer
└── CookieConsent
```

---

## Data Flow Diagram

```
User Interaction
       │
       └─→ SmartMenu Component
           ├─→ Filter/Search
           ├─→ Request: trpc.menu.getAll()
           │    │
           │    └─→ API Router
           │         │
           │         └─→ Database
           │              │
           │              └─→ MenuItem[]
           │
           └─→ Display Results
               ├─→ Recommendations Section
               └─→ Items Grid


User Chat Message
       │
       └─→ AIChatbot Component
           ├─→ Send: trpc.ai.interact()
           │    │
           │    └─→ API Router
           │         ├─→ Parse Message
           │         ├─→ Generate Response
           │         ├─→ Suggest Menu Items
           │         │
           │         └─→ Save: createAiInteraction()
           │              │
           │              └─→ Database
           │
           ├─→ Display Response
           └─→ Display Recommendations
               └─→ Link to Menu Items
```

---

## Menu Item Data Structure

```json
{
  "id": 1,
  "name": "Croissant Beurre",
  "description": "Traditional French butter croissant with layers of laminated pastry",
  "price": "3.50",
  "category": "pastries",
  "tags": ["organic", "vegetarian"],
  "ingredients": ["flour", "butter", "salt", "yeast"],
  "popularity": 95,
  "imageUrl": null,
  "isAvailable": 1,
  "createdAt": "2026-04-17T10:00:00.000Z",
  "updatedAt": "2026-04-17T10:00:00.000Z"
}
```

**Field Explanations:**
- `id`: Unique identifier (auto-increment)
- `name`: Product name (max 255 chars)
- `description`: Detailed description (text)
- `price`: Price in CHF (string for precision)
- `category`: Type of item (8 options)
- `tags`: Dietary/attribute labels (["vegan", "gluten-free", etc.])
- `ingredients`: Main components (string array)
- `popularity`: Customer preference score (0-100)
- `imageUrl`: Optional product image
- `isAvailable`: Availability flag (1=available)
- `timestamps`: Creation/update tracking

---

## Tag System Reference

```
┌─────────────────────────────────────────────────────────┐
│               Dietary & Attribute Tags                 │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  🌿 vegan          - No animal products                │
│  🥔 gluten-free    - Suitable for gluten sensitivity  │
│  🔥 spicy          - Contains hot peppers/spices      │
│  ♻️  organic        - Certified organic ingredients    │
│  🥛 vegetarian     - No meat (dairy/eggs allowed)     │
│                                                         │
│  Color-coded in UI:                                    │
│  • vegan: Green accent with leaf icon                │
│  • gluten-free: Gold accent with wheat icon          │
│  • spicy: Red/primary accent with flame icon         │
│  • organic: Green with leaf icon                      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## AI Sommelier Capabilities

```
┌──────────────────────────────────────────────────────┐
│      AI Sommelier de Boulangerie Features           │
├──────────────────────────────────────────────────────┤
│                                                      │
│  Understands:                                       │
│  ✓ Dietary preferences (vegan, gluten-free)       │
│  ✓ Meal types (breakfast, lunch, dessert)         │
│  ✓ Flavor preferences (spicy, sweet, savory)      │
│  ✓ Ingredients/allergies                          │
│                                                      │
│  Recommends:                                        │
│  ✓ Specific menu items with IDs                    │
│  ✓ Based on customer preferences                   │
│  ✓ Contextual suggestions                          │
│  ✓ Popular items (popularity > 70%)                │
│                                                      │
│  Learns:                                            │
│  ✓ Saves each interaction                          │
│  ✓ Groups by session ID                            │
│  ✓ Tracks feedback ratings                         │
│  ✓ Improves over time                              │
│                                                      │
│  Quick Suggestions:                                 │
│  • 🌿 Vegan options                                │
│  • 🥐 Fresh pastries                               │
│  • ⚡ Lunch ideas                                   │
│  • 🔥 Spicy dishes                                 │
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## Category Menu Structure

```
BREAKFAST
  ├─ Fresh Croissants
  ├─ Pain au Chocolat
  └─ Specialty Pastries

LUNCH
  ├─ Mediterranean Bowls
  ├─ Fresh Salads
  └─ Organic Plates

SNACKS
  ├─ Focaccia Variations
  ├─ Breadsticks
  └─ Small Bites

PASTRIES
  ├─ Laminated Pastries
  ├─ Filled Pastries
  └─ Specialty Items

SANDWICHES
  ├─ Vegetarian
  ├─ Meat-based
  └─ Specialty

DESSERTS
  ├─ Chocolate Creations
  ├─ Macarons
  └─ Traditional Favorites

BEVERAGES
  ├─ Coffee Selections
  ├─ Tea Options
  └─ Specialty Drinks

OTHER
  └─ Miscellaneous Items
```

---

## UI/UX Features

```
┌──────────────────────────────────────────────────────────┐
│              Premium UX Elements                        │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ✨ Gradient Backgrounds                               │
│    - Hero section: Cream → Terracotta gradient         │
│    - CTA section: Primary → Accent gradient            │
│                                                          │
│  🎨 Decorative Shapes                                  │
│    - Blurred circles in background                     │
│    - Mediterranean color accents                       │
│                                                          │
│  ⚡ Smooth Animations                                  │
│    - Button hover effects                              │
│    - Fade-in on scroll                                 │
│    - Smooth transitions                                │
│                                                          │
│  📱 Responsive Grid                                    │
│    - Mobile: 1 column                                  │
│    - Tablet: 2 columns                                 │
│    - Desktop: 3+ columns                               │
│                                                          │
│  🎯 Clear Hierarchy                                    │
│    - Large headings (Playfair Display)                │
│    - Readable body text (Montserrat)                  │
│    - Consistent spacing & padding                      │
│                                                          │
│  ♿ Accessibility                                      │
│    - High contrast colors (WCAG AA)                    │
│    - Keyboard navigation                               │
│    - ARIA labels on buttons                            │
│    - Semantic HTML                                     │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

## Responsive Breakpoints

```
Mobile (< 640px)
├─ Single column layouts
├─ Touch-optimized buttons (min 44px)
└─ Simplified navigation

Tablet (640px - 1024px)
├─ 2-column grids
├─ Balanced spacing
└─ Medium font sizes

Desktop (> 1024px)
├─ 3-4 column grids
├─ Optimal line length (50-75 chars)
└─ Enhanced spacing
```

---

## Performance Metrics

```
Target Metrics:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Lighthouse Score:     95+
  First Contentful Paint:  < 1.5s
  Largest Contentful Paint: < 2.5s
  Cumulative Layout Shift: < 0.1
  Time to Interactive:    < 3.5s

Database Query Times:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Get All Menu Items:     < 100ms
  Filter by Category:     < 50ms
  AI Interaction:         < 200ms
  Session History:        < 100ms
```

---

## File Structure

```
boulangerie-oasis-web/
├── client/
│   └── src/
│       ├── components/
│       │   ├── Hero.tsx (NEW)
│       │   ├── SmartMenu.tsx (NEW)
│       │   ├── AIChatbot.tsx (ENHANCED)
│       │   └── ... (other components)
│       ├── pages/
│       │   ├── Home.tsx (UPDATED)
│       │   └── ... (other pages)
│       ├── index.css (UPDATED - color palette)
│       └── ... (other client files)
│
├── server/
│   ├── db.ts (UPDATED - new functions)
│   ├── routers.ts (UPDATED - new endpoints)
│   ├── menuSeed.ts (NEW - menu data)
│   └── ... (other server files)
│
├── drizzle/
│   ├── schema.ts (UPDATED - new tables)
│   └── ... (migrations)
│
├── IMPLEMENTATION_GUIDE.md (NEW)
├── MIGRATION_GUIDE.md (NEW)
└── ... (other files)
```

---

## Quick Reference Guide

| Task | File | Key Function |
|------|------|--------------|
| View Hero | `Hero.tsx` | Display premium welcome section |
| Browse Menu | `SmartMenu.tsx` | Filter & display items |
| Chat with AI | `AIChatbot.tsx` | Get recommendations |
| Get Menu Items | `routers.ts` | `menu.getAll()` |
| Search Menu | `routers.ts` | `menu.getByCategory()` |
| AI Interaction | `routers.ts` | `ai.interact()` |
| Add Menu Item | `db.ts` | `createMenuItem()` |
| Save AI Chat | `db.ts` | `createAiInteraction()` |
| Update Colors | `index.css` | CSS variables |
| Add Tags | `SmartMenu.tsx` | `TAG_COLORS` object |

---

**Created:** April 17, 2026  
**Version:** 1.0  
**Status:** Complete

