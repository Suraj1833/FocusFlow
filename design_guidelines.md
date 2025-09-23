# FocusFlow Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from **Linear** and **Notion** for their clean, productivity-focused interfaces with excellent micro-interactions and motivational feedback systems.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- JIRA Blue: 217 91% 59% (for ticket links and JIRA branding)
- Focus Green: 142 71% 45% (for completed tasks and positive feedback)
- Warning Red: 0 84% 60% (for bug tickets and alerts)

**Dark Mode:**
- Background: 220 13% 9%
- Surface: 220 13% 14%
- Text Primary: 220 9% 96%
- Text Secondary: 220 9% 78%

**Light Mode:**
- Background: 0 0% 100%
- Surface: 220 14% 96%
- Text Primary: 220 9% 9%
- Text Secondary: 220 9% 46%

### B. Typography
- **Primary Font**: Inter (Google Fonts)
- **Accent Font**: JetBrains Mono (for ticket numbers)
- **Hierarchy**: text-3xl/2xl/xl/lg/base/sm with font weights 400-600

### C. Layout System
**Tailwind Spacing**: Primary units of 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, m-2
- Component spacing: p-4, m-4, gap-4
- Section spacing: p-6, m-6, gap-6
- Page spacing: p-8, m-8

### D. Component Library

**Core UI Elements:**
- **Focus Card**: Large card with subtle shadow, rounded-lg borders, containing ticket info and microtask breakdown
- **Progress Bar**: Animated fill with smooth transitions, showing completion percentage
- **Streak Counter**: Badge-style component with celebration animations
- **JIRA Ticket Links**: Blue underlined text with JIRA logo, red styling for bugs

**Navigation:**
- Clean tab-style navigation
- Breadcrumbs for ticket hierarchy
- Modal overlays for confirmations

**Forms & Inputs:**
- Consistent with dark/light mode
- Subtle focus states with blue accent
- Clean checkbox styling for microtasks

**Motivational Elements:**
- **Completion Nudges**: Slide-in notifications with checkmark animations
- **Appreciation Tags**: Colorful badges with celebratory micro-animations
- **Progress Celebrations**: Confetti-style animations for major milestones

**Data Displays:**
- Ticket list with clear hierarchy
- Priority indicators using color coding
- Time estimates with clock icons

### E. Animations
**Strategic Micro-Interactions:**
- Checkbox completion: Scale + checkmark draw animation
- Progress bar: Smooth fill animation with easing
- Task completion: Gentle slide-out with celebration micro-animation
- Modal entrances: Subtle scale + fade
- Streak increment: Number count-up with celebration burst

**Performance Focus**: CSS transforms only, 60fps animations, reduced motion respect

## JIRA-Inspired Elements

**Visual Consistency:**
- Ticket numbers in blue monospace font with underlines
- Bug tickets styled in red with bug icon
- JIRA logo placement in connection states
- Priority indicators matching JIRA's color system
- Clean, minimal cards resembling JIRA's modern interface

**Interaction Patterns:**
- Hover states for ticket selection
- Clear visual hierarchy for parent/child relationships
- Status indicators similar to JIRA workflow states

## Key Design Principles
1. **Clarity First**: Information hierarchy that guides focus to daily tasks
2. **Motivational Design**: Positive reinforcement through animations and progress visualization
3. **JIRA Familiarity**: Visual cues that feel native to JIRA users
4. **Minimal Cognitive Load**: One focus task, clear next actions, simple navigation
5. **Celebration of Progress**: Every completed microtask feels rewarding

This design creates a productivity-focused experience that feels familiar to JIRA users while adding motivational elements that encourage consistent daily progress.