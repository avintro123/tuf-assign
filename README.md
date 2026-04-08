# 📅 Interactive Wall Calendar Component

A production-ready, highly interactive React/Next.js calendar component designed with a "skeuomorphic" physical wall calendar aesthetic. This project demonstrates advanced state management, fluid animations using Framer Motion, and a responsive architecture that adapts from desktop segmented panels to mobile touch-friendly stacks.

---

## 🚀 Features

- **Wall Calendar Aesthetic**: A visual-first UI featuring a prominent hero image that serves as the anchor for the monthly grid.
- **Day Range Selector**: A custom-built range selection engine that handles start dates, end dates, and distinct visual states for the days in between.
- **Integrated Notes Section**: A context-aware memo area that allows users to jot down general monthly memos or attach specific notes to a selected date range.
- **Motion Design**: 3D "page-flip" animations and staggered grid entries to mimic the physicality of a real calendar.
- **Client-Side Persistence**: Fully functional persistence using `localStorage`, ensuring data survives page refreshes without a backend.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS (Utility-first, responsive design)
- **Date Math**: `date-fns` (Industry standard for immutable date logic)
- **Animations**: Framer Motion (Orchestrated staggered transitions and shared layout IDs)
- **Icons**: Lucide React

## 🏗️ Architectural Choices

### 1. State Management (Context API)

To avoid prop-drilling across the header, grid, and notes sections, I implemented a `CalendarProvider`. This centralizes the `viewDate`, `range`, and `notes` state, allowing any sub-component to trigger a range update or a notes save seamlessly.

### 2. Range Selection Engine

Instead of using a heavy third-party library, I engineered the selection logic from scratch to ensure the UI honors the exact visual hierarchy of the reference image. The system uses a "Half-Cell" connector logic to ensure the light-blue range bar merges perfectly with the dark-blue start/end anchors without 1px gaps.

### 3. Responsive Strategy

The component uses a "Column-to-Stack" approach:

- **Desktop**: A 5/12 to 7/12 split honoring the spatial arrangement of the inspiration image.
- **Mobile**: A vertical stack where the Hero Image and Header provide immediate context, followed by a touch-optimized grid.

## 🏃 Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/calendar-challenge.git](https://github.com/your-username/calendar-challenge.git)
   ```
2. **Live Link:**
   ```bash
   https://tuf-assign-rouge.vercel.app/
   ```
