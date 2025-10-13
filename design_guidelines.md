# Water Delivery Application Design Guidelines

## Design Approach
**Reference-Based Approach**: Inspired by Swiggy and Dunzo's hyperlocal delivery interfaces, known for their intuitive ordering flow, clean product presentation, and mobile-first design patterns.

## Core Design Principles
- **Mobile-First**: Prioritize mobile experience with touch-friendly interfaces
- **Intuitive Flow**: Seamless progression from browsing to ordering to tracking
- **Visual Clarity**: Clear product presentation with prominent CTAs
- **Trust & Transparency**: Visible delivery tracking and order status updates

## Color Palette

### Primary Colors
- **Primary Blue**: #0066CC (water blue) - Primary actions, headers, key CTAs
- **Secondary Aqua**: #00B8D4 - Secondary buttons, highlights, active states
- **Background Ice Blue**: #F8FDFF - Main background, card backgrounds
- **Text Charcoal**: #1A1A1A - Primary text content

### Functional Colors
- **Success Green**: #4CAF50 - Order confirmations, delivery completed status
- **Accent Orange**: #FF6B35 - Promotional badges, special offers, urgent CTAs
- **Supporting Grays**: 
  - Light Gray #F5F5F5 for disabled states
  - Medium Gray #757575 for secondary text
  - Border Gray #E0E0E0 for card outlines

## Typography

### Font Families
- **Primary**: Poppins (600/500 weights) - Headers, buttons, key information
- **Secondary**: Inter (400/500 weights) - Body text, form inputs, descriptions

### Type Scale
- **Hero Headings**: 32px/bold - Main section titles
- **Section Headers**: 24px/semibold - Category titles, screen headers
- **Product Names**: 18px/medium - Product cards, order items
- **Body Text**: 16px/regular - Descriptions, form labels
- **Small Text**: 14px/regular - Secondary info, timestamps
- **Micro Text**: 12px/regular - Helper text, disclaimers

## Layout System

### Spacing Units
Use Tailwind spacing: **2, 3, 4, 6, 8, 12, 16, 20** units
- Compact spacing: p-2, p-3, p-4 (cards, buttons)
- Standard spacing: p-6, p-8 (sections, containers)
- Generous spacing: p-12, p-16, p-20 (major sections)

### Container Strategy
- **Mobile**: Full-width with px-4 padding
- **Tablet**: max-w-2xl with px-6
- **Desktop**: max-w-7xl with px-8

### Grid Patterns
- **Product Grid**: 1 column mobile → 2 columns tablet → 3-4 columns desktop
- **Order Cards**: 1 column throughout with horizontal scroll for status timeline
- **Category Pills**: Horizontal scrollable row

## Component Library

### Navigation
- **Bottom Navigation Bar** (Mobile): Fixed 5-tab bar - Home, Products, Subscriptions, Cart (with badge), Profile
- **Top Header**: Logo left, location selector center, notification bell right
- **Sticky Search Bar**: Below header with category filters

### Cards
- **Product Card**: Image top, product name, size options, price, add-to-cart button
- **Order Card**: Order number, date, items summary, status badge, total, action buttons
- **Address Card**: Label (Home/Office), full address, edit/delete icons
- **Subscription Card**: Plan name, frequency, next delivery, manage button

### Forms
- **OTP Input**: Large 4-6 digit boxes with auto-focus progression
- **Phone Input**: Country code dropdown + number field with validation
- **Address Form**: Multi-line with autocomplete suggestions
- **Time Slot Selector**: Grid of time blocks with radio selection

### Buttons & CTAs
- **Primary CTA**: Filled with primary blue, white text, shadow-md, rounded-lg
- **Secondary**: Outline with primary blue border, blue text
- **Floating Action Button**: Fixed bottom-right, primary blue, white icon, shadow-lg
- **Add to Cart**: Compact stepper (- count +) or single Add button

### Data Display
- **Order Status Timeline**: Horizontal stepper with icons and timestamps
- **Product Quantity Selector**: Inline stepper with - and + buttons
- **Price Display**: Large bold price with original price struck through if discounted
- **Delivery Slot**: Calendar date picker + time slot grid

### Overlays
- **Bottom Sheet Modals**: Slide up for filters, product details, time slot selection
- **Full Screen Modals**: OTP verification, address management
- **Toast Notifications**: Top center for success/error messages with icons

## Screen-Specific Guidelines

### Authentication Screens
- Centered content with generous whitespace
- Large water droplet illustration or abstract water imagery
- Phone input with clear format example (+91 XXXXX XXXXX)
- OTP screen with auto-submit on completion

### Home Screen
- Hero banner with promotional offers (carousel if multiple)
- Quick reorder section showing last 3 orders
- Category navigation (horizontal scroll pills)
- Popular products grid
- Subscription CTA card

### Product Listing
- Category header with filter/sort options
- Product grid with consistent card heights
- Floating filter button (mobile)
- Sticky cart summary bar at bottom

### Product Detail
- Full-width product image
- Product name and rating
- Size/quantity selector with radio buttons
- Price breakdown (price per unit)
- Add to Cart sticky button at bottom
- Product details accordion

### Cart Screen
- Cart items list with quantity adjusters
- Delivery address selector (add/change)
- Time slot picker
- Order summary with itemized costs
- Prominent Place Order button

### Order Tracking
- Large status icon/illustration
- Progress timeline (horizontal on mobile, vertical on desktop)
- Estimated delivery time with countdown
- Delivery person details (name, photo, rating, call button)
- Live location map integration

### Profile Section
- User info card at top with edit option
- Saved addresses list
- Order history with filter tabs (All, Pending, Delivered)
- Subscription management
- Help & Support options

## Visual Enhancements

### Illustrations & Icons
- Use Heroicons or Feather icons via CDN
- Water-themed custom illustrations for empty states
- Product photography with clean white backgrounds
- Delivery person avatars for order tracking

### Micro-interactions
- Ripple effect on button taps
- Smooth slide transitions between screens
- Cart badge bounce animation on add
- Pull-to-refresh on order history
- Skeleton loaders for data fetching

### Imagery Strategy
- **Product Images**: High-quality water bottle photos with consistent lighting
- **Banner Images**: Lifestyle shots showing water delivery scenarios
- **Empty States**: Friendly illustrations (empty cart, no orders yet)
- **Profile Avatars**: User initials in colored circles if no photo

## Accessibility & Responsiveness

### Mobile Optimizations
- Touch targets minimum 44x44px
- Bottom sheet modals for better reachability
- Swipeable carousels and lists
- Thumb-zone optimization for primary actions

### Breakpoints
- Mobile: < 768px (single column, bottom nav)
- Tablet: 768px - 1024px (2 column grids)
- Desktop: > 1024px (3-4 column grids, side navigation possible)

### Dark Mode
Not required for initial version - focus on light theme optimization

This design system creates a cohesive, user-friendly water delivery experience that balances visual appeal with functional efficiency, following proven patterns from successful hyperlocal delivery apps.