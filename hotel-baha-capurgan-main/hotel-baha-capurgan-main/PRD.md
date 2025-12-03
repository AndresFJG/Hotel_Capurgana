# Planning Guide

A premium landing page for Hotel Bahía Capurganá, an eco-boutique hotel nestled between Caribbean beaches and the Darién jungle in Colombia, designed to inspire travelers and facilitate bookings through an immersive, elegant digital experience.

**Experience Qualities**: 
1. **Luxurious yet Authentic** - The interface should feel upscale and polished while maintaining warmth and connection to nature, avoiding sterile luxury in favor of organic sophistication
2. **Immersive and Transportive** - Users should feel virtually transported to Capurganá through rich imagery, smooth animations, and environmental storytelling that makes them dream of their stay
3. **Effortless and Inviting** - Every interaction should feel natural and welcoming, guiding users seamlessly from inspiration to booking without friction or confusion

**Complexity Level**: Light Application (multiple features with basic state)
  - The landing page includes interactive components (booking widget, gallery lightbox, carousels, form validation) and manages booking state, requiring coordination between multiple features while maintaining a content-focused experience.

## Essential Features

**Hero Section with Parallax**
- Functionality: Full-screen hero with background video/image, overlaid text, and CTAs that responds to scroll with subtle parallax depth
- Purpose: Immediately capture attention and establish the hotel's unique positioning at the intersection of Caribbean beach and tropical jungle
- Trigger: Page load, scroll interaction
- Progression: Page loads → Hero fades in with staggered text animation → User scrolls → Background moves slower than foreground (parallax) → Scroll indicator pulses → Click CTA → Smooth scroll to booking section
- Success criteria: Hero loads within 2s, parallax is smooth at 60fps, CTAs are clearly visible and clickable on all devices

**Sticky Navigation with Glassmorphism**
- Functionality: Navigation bar that becomes translucent with backdrop blur when scrolling, with smooth section anchoring and mobile hamburger menu
- Purpose: Provide persistent, elegant navigation that doesn't obstruct content while maintaining brand presence throughout the journey
- Trigger: Page scroll, menu item clicks, hamburger toggle on mobile
- Progression: User scrolls past hero → Navbar becomes sticky with glass effect → Click link → Smooth scroll to section → Mobile: Tap hamburger → Menu slides in → Select item → Menu closes and scrolls
- Success criteria: Navbar transitions smoothly, glass effect is visible, all links navigate correctly, mobile menu is fully functional

**Interactive Booking Widget**
- Functionality: Date picker, guest selector, room type dropdown with real-time price calculation and WhatsApp integration
- Purpose: Convert interest into bookings by making the reservation process intuitive and providing instant pricing transparency
- Trigger: Click "Reservar" button, interact with booking form fields
- Progression: User opens widget → Selects check-in date → Selects check-out date → Chooses guests (adults/children) → Selects room type → Price calculates automatically → Click "Reservar por WhatsApp" → Opens WhatsApp with pre-filled message
- Success criteria: Date validation works, price updates instantly, WhatsApp opens with correct booking details formatted in Spanish

**Room Gallery Cards with Hover Effects**
- Functionality: Grid of room cards showing images, amenities, pricing, and capacity with elevation on hover and expandable details
- Purpose: Showcase accommodations with clear differentiation between options, helping guests choose their ideal room based on needs and budget
- Trigger: Scroll to rooms section, hover over cards, click "Ver más"
- Progression: User scrolls to rooms → Cards fade in staggered → Hover card → Card elevates with smooth transition → Click "Ver más" → Modal/expand shows full details and additional images
- Success criteria: All room types display correctly with accurate pricing in COP, amenity icons are clear, hover animations are smooth

**Masonry Gallery with Lightbox**
- Functionality: Filterable image gallery with category tabs and full-screen lightbox viewer with navigation
- Purpose: Visually immerse potential guests in the hotel experience through curated photography of facilities, nature, and experiences
- Trigger: Scroll to gallery, click category filter, click image
- Progression: User scrolls to gallery → Images load in masonry layout → Click category (Hotel/Playas/Naturaleza/Gastronomía) → Gallery filters with fade transition → Click image → Lightbox opens fullscreen → Navigate with arrows/swipe → Press ESC/click close → Returns to gallery
- Success criteria: Images lazy load, filters work instantly, lightbox is keyboard accessible and mobile-friendly

**Experiences Horizontal Scroller**
- Functionality: Touch-friendly scrollable cards showcasing activities with pricing, duration, and difficulty levels
- Purpose: Inspire guests to plan activities and understand the adventure opportunities available beyond accommodation
- Trigger: Scroll to experiences section, swipe/drag cards on mobile
- Progression: User scrolls to experiences → Cards scroll horizontally → Drag/swipe to browse → See activity details (price, duration, difficulty) → Click card for more info
- Success criteria: Scroll is smooth and intuitive, all activity details are visible, cards are touch-friendly on mobile

**Contact Form with Validation**
- Functionality: Multi-field form with real-time validation, error messages, and submission handling
- Purpose: Enable direct inquiries and provide a professional contact channel for questions beyond standard bookings
- Trigger: User fills form fields, clicks submit
- Progression: User enters name → Email validated in real-time → Adds phone and message → Selects tentative date → Clicks submit → Validation checks all fields → Success message displays → Form clears
- Success criteria: All fields validate correctly, error messages are clear in Spanish, successful submission shows confirmation

**Testimonials Carousel**
- Functionality: Auto-playing carousel of guest reviews with manual navigation controls
- Purpose: Build trust and credibility through social proof from previous guests' experiences
- Trigger: Auto-play on load, user clicks navigation arrows
- Progression: Page loads → First testimonial visible → Auto-advances every 5s → User clicks arrow → Pauses auto-play → Shows next review → Resumes auto-play after pause
- Success criteria: Carousel auto-plays smoothly, reviews are readable, rating displays clearly, manual controls work

## Edge Case Handling

- **Empty Form Submission**: Display friendly Spanish error messages indicating required fields before allowing submission
- **Invalid Date Selection**: Prevent check-out before check-in, show validation message, highlight conflicting dates
- **Mobile Menu Open on Resize**: Close hamburger menu automatically if user resizes from mobile to desktop viewport
- **Image Load Failures**: Show elegant placeholder or skeleton state for failed image loads in gallery
- **Zero Guests Selected**: Set minimum of 1 adult in booking widget, disable booking button if invalid
- **WhatsApp Not Installed**: On desktop without WhatsApp, open WhatsApp Web instead of failing silently
- **Slow Network**: Show loading states for images and booking calculation, implement skeleton screens

## Design Direction

The design should evoke serene luxury with organic warmth - imagine a sophisticated Caribbean escape that respects its natural environment. The interface should feel like a gentle ocean breeze: refreshing, smooth, and inviting rather than stark or corporate. A rich yet uncluttered interface serves the content better, allowing stunning photography and thoughtful details to shine without overwhelming the viewer.

## Color Selection

Complementary palette with Caribbean blues against warm earth tones

- **Primary Color**: Caribbean Turquoise (oklch(0.60 0.12 210)) - Main brand color representing the crystal-clear waters, used for primary CTAs and key interactive elements, communicating trust and tropical luxury
- **Secondary Colors**: 
  - Sandy Beige (oklch(0.95 0.02 85)) for backgrounds and soft sections, evoking beach sand
  - Jungle Green (oklch(0.40 0.10 150)) for accents and eco-friendly badges, representing the rainforest
- **Accent Color**: Coral Sunset (oklch(0.68 0.18 25)) for highlights, hover states, and important notices, capturing the warmth of Caribbean sunsets
- **Foreground/Background Pairings**:
  - Background White (oklch(1 0 0)): Dark Charcoal text (oklch(0.25 0 0)) - Ratio 12.8:1 ✓
  - Caribbean Turquoise (oklch(0.60 0.12 210)): White text (oklch(1 0 0)) - Ratio 4.9:1 ✓
  - Jungle Green (oklch(0.40 0.10 150)): White text (oklch(1 0 0)) - Ratio 7.2:1 ✓
  - Coral Sunset (oklch(0.68 0.18 25)): White text (oklch(1 0 0)) - Ratio 4.6:1 ✓
  - Sandy Beige (oklch(0.95 0.02 85)): Dark Charcoal text (oklch(0.25 0 0)) - Ratio 11.5:1 ✓

## Font Selection

Typography should balance elegance with readability - a serif for sophistication in headings paired with a clean sans-serif for comfortable reading of details and descriptions.

- **Typographic Hierarchy**:
  - H1 (Hero Title): Playfair Display Bold/56px/tight leading (-0.02em) - Luxurious and memorable
  - H2 (Section Headers): Playfair Display SemiBold/40px/normal leading - Elegant division markers
  - H3 (Card Titles): Playfair Display SemiBold/28px/normal - Distinct subsections
  - Body Text: Inter Regular/16px/relaxed leading (1.6em) - Comfortable extended reading
  - Small Text (Prices, Labels): Inter Medium/14px/normal - Clear hierarchy without losing legibility
  - Buttons/CTAs: Inter SemiBold/16px/0.5px letter spacing - Strong, actionable

## Animations

Animations should feel organic and fluid like ocean waves - purposeful movements that guide attention and enhance understanding without feeling mechanical or distracting, creating a premium feel through subtle polish.

- **Purposeful Meaning**: Motion reinforces the hotel's connection to nature through smooth, flowing transitions that mirror water and wind rather than sharp, mechanical movements
- **Hierarchy of Movement**: Hero elements animate first (title, subtitle, CTAs in sequence), section content fades in on scroll intersection, interactive elements (cards, buttons) respond immediately to hover with micro-elevations, carousels and galleries use smooth easing

## Component Selection

- **Components**: 
  - Hero: Custom full-viewport section with background video/image, framer-motion for parallax and staggered text reveals
  - Navigation: Shadcn Sheet for mobile menu, custom sticky header with Tailwind backdrop-blur for glassmorphism
  - Buttons: Shadcn Button with variants (default for primary CTAs in turquoise, outline for secondary actions, ghost for navigation)
  - Room Cards: Shadcn Card with custom hover states, Badge for amenities, Dialog for expanded room details
  - Gallery: Custom masonry grid with CSS Grid, Shadcn Dialog for lightbox viewer
  - Booking Widget: Shadcn Calendar for date picker, Select for room types, Popover for guest selector
  - Forms: Shadcn Form with react-hook-form, Input, Textarea, and inline validation using zod
  - Carousel: Embla Carousel (already installed) for testimonials with autoplay
  - Tabs: Shadcn Tabs for restaurant menu sections and gallery filters
  - Icons: Phosphor Icons for all interface icons (users, bed, wifi, sun, waves, etc.)

- **Customizations**: 
  - Parallax scroll effect for hero using framer-motion useScroll and useTransform
  - Horizontal scroll container for experiences with touch-friendly drag
  - Animated counter component for statistics using intersection observer
  - WhatsApp integration button with pre-filled message generator

- **States**: 
  - Buttons: Default → Hover (slight scale 1.02 + shadow) → Active (scale 0.98) → Disabled (opacity 50%)
  - Cards: Rest → Hover (translateY -4px + shadow-xl) → Active state for selected filters
  - Inputs: Default border-input → Focus (ring-2 ring-primary) → Error (border-destructive) → Success (border-green)
  - Navigation: Transparent → Scrolled (backdrop-blur + shadow)

- **Icon Selection**: 
  - Bed/house for rooms, Users for capacity, Wifi/Sun for amenities, MapPin for location
  - Calendar for booking, Clock for duration, TrendingUp for difficulty level
  - Star (filled) for ratings, Heart for favorites, Phone/Mail/MessageCircle for contact
  - InstagramLogo/FacebookLogo for social, CaretDown for dropdowns, X for close

- **Spacing**: 
  - Section padding: py-20 (mobile) → py-32 (desktop) for breathing room
  - Container max-width: max-w-7xl mx-auto px-4 for consistent content width
  - Card gaps: gap-6 (mobile) → gap-8 (desktop) in grids
  - Text spacing: space-y-4 for body paragraphs, space-y-6 for sections

- **Mobile**: 
  - Hero: Reduce title size to text-4xl, stack CTAs vertically, ensure background image focal point remains centered
  - Navigation: Hamburger menu with Sheet overlay, full-screen menu links
  - Rooms: Single column card layout on mobile, 2 columns on tablet, 3-4 on desktop
  - Gallery: 2 columns on mobile, 3-4 on desktop, maintain aspect ratios
  - Booking Widget: Full-width modal on mobile instead of floating sidebar
  - Experiences: Horizontal scroll with snap points on mobile, maintain on tablet for easy browsing
  - Forms: Single column, full-width inputs, larger touch targets (min-h-12)
