# OnboardAI Design Guidelines

## Design Approach

**System Foundation:** Material Design with modern SaaS refinements
**References:** Linear (clean UI patterns), Notion (content hierarchy), enterprise LMS platforms (Coursera, Udemy dashboards)

**Rationale:** This utility-focused, data-intensive training platform requires robust component patterns for dashboards, analytics, and interactive features. Material Design provides the necessary foundation while modern SaaS aesthetics ensure a polished, professional experience.

## Typography

**Font Family:**
- Primary: Inter (via Google Fonts) - interface text, data displays
- Monospace: JetBrains Mono - code snippets, technical content

**Scale:**
- Page Titles: text-3xl font-bold (30px)
- Section Headers: text-2xl font-semibold (24px)
- Card Titles: text-lg font-semibold (18px)
- Body Text: text-base (16px)
- Secondary Text: text-sm text-gray-600 (14px)
- Captions/Labels: text-xs text-gray-500 (12px)

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, gap-2 (buttons, chips, badges)
- Standard spacing: p-4, gap-4 (cards, form fields)
- Section spacing: p-6, gap-6 (card interiors)
- Page sections: p-8, py-12 (major layout sections)
- Page margins: px-16 desktop, px-4 mobile

**Container Structure:**
- Max-width: max-w-7xl for main content area
- Side navigation: w-64 (256px) desktop, collapsible on mobile
- Top navigation: h-16 (64px) fixed
- Main content area: ml-64 pt-16 (offset for nav bars)

**Grid Patterns:**
- Dashboard cards: grid-cols-1 md:grid-cols-2 xl:grid-cols-3
- Analytics panels: grid-cols-1 lg:grid-cols-2
- Resource library: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Achievement badges: grid-cols-2 sm:grid-cols-3 md:grid-cols-4

## Component Library

### Navigation
**Top Navigation:**
- Fixed header with backdrop blur effect
- Logo (left), search bar (center-left), notification bell icon, profile avatar (right)
- Search: w-96 with rounded-full border and subtle shadow
- Icons: 24px size from Heroicons

**Side Navigation:**
- 256px width with section groupings
- Icons: 20px with 8px right margin
- Active state: subtle background fill with accent border-left-4
- Hover: light background tint
- Section headers: text-xs uppercase tracking-wide text-gray-500 px-4 py-2

### Dashboard Components
**Metric Cards:**
- Rounded-lg with border and subtle shadow
- p-6 internal spacing
- Large number (text-3xl font-bold) with label below (text-sm text-gray-600)
- Optional trend indicator (percentage change with up/down arrow)

**Chart Containers:**
- Rounded-lg border with white background
- p-6 padding, min-h-80 for chart area
- Title (text-lg font-semibold) with optional time range selector (tabs)
- Chart.js integration with Material Design color palette

**Progress Indicators:**
- Linear progress bars: h-2 rounded-full with animated width transitions
- Circular progress: use for completion percentages (96px diameter)
- Step indicators: numbered circles connected with lines for multi-stage progress

### Interactive Elements
**Training Sandbox:**
- Full-height container with split layout (scenario description left, interactive area right)
- Scenario card: border-2 rounded-lg with p-8
- Task checklist: checkbox items with strikethrough on completion
- AI feedback panel: border-l-4 with accent color, italic text

**Scenario Builder:**
- Form-based layout with clear section divisions
- Drag handles: 6-dot grid pattern icon
- Input fields: border rounded-md p-3 with focus:ring-2
- Preview panel: fixed right sidebar showing live preview

**Chat Interface:**
- Sticky bottom input (h-16)
- Message bubbles: max-w-md rounded-2xl p-4
- User messages: align-right with accent background
- AI messages: align-left with neutral background
- Typing indicator: animated dots

### Data Display
**Tables:**
- Striped rows with hover state
- Header: sticky top-0 with font-semibold text-left
- Cells: p-4 with text-sm
- Actions column: right-aligned with icon buttons

**Badges:**
- Achievement badges: rounded-full p-4 with centered icon and text-xs label below
- Status badges: inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
- Role badges: border-2 with transparent background

**Resource Cards:**
- Aspect ratio 16:9 thumbnail
- Content: p-4 with title, description, metadata row
- Hover: shadow-lg transition with subtle scale transform
- AI-suggested indicator: corner badge with sparkle icon

### Forms & Settings
**Form Layout:**
- Single column max-w-2xl for optimal readability
- Label: text-sm font-medium mb-2 block
- Input: w-full border rounded-md p-3 with focus:ring-2
- Helper text: text-xs text-gray-500 mt-1
- Section spacing: space-y-6

**Toggle Controls:**
- Dark/light mode: switch component with sun/moon icons
- Notification preferences: checkbox groups with clear labels
- Role selector: radio button cards with descriptions

### Admin Console
**User Management Table:**
- Search and filter bar at top
- Columns: Avatar, Name, Role, Last Active, Status, Actions
- Bulk action toolbar appears when rows selected
- Inline edit for role assignment

**Analytics Dashboard:**
- Time range selector (tabs: 7D, 30D, 90D, All)
- Export button (CSV/PDF) top-right
- Multi-metric comparison with color-coded lines
- Data table below charts for detailed view

## Animations

**Minimal Motion:**
- Page transitions: fade-in only (no slides)
- Card hover: shadow transition (duration-200)
- Button press: scale-95 active state
- Chart rendering: subtle fade-in with 300ms stagger
- Progress bars: smooth width transitions (duration-500)
- NO scroll-triggered animations
- NO parallax effects

## Images

**Hero Section:** None required - this is a utility application, not marketing
**Placeholder Images:**
- User avatars: colorful initials on gradient backgrounds
- Resource thumbnails: Use placeholder service or icon-based representations
- Achievement badges: Icon-based designs with background patterns
- Scenario illustrations: Abstract geometric patterns or simple iconography

**Icon Library:** Heroicons (via CDN) for all UI icons - outline style for navigation, solid for emphasis

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px - single column, hamburger menu
- Tablet: 768px-1024px - collapsible sidebar, 2-column grids
- Desktop: > 1024px - full sidebar, 3-column grids

**Mobile Adaptations:**
- Side nav becomes bottom sheet drawer
- Top search collapses to icon (expands on tap)
- Dashboard cards stack vertically
- Charts adjust to full width with increased height
- Tables scroll horizontally with sticky first column

This design system prioritizes clarity, efficiency, and scalability while maintaining a modern, professional aesthetic appropriate for an enterprise training platform.