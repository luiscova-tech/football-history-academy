# Football History Academy — Project Status

> **Primary Source of Truth**
>
> Every new development chat must read this document before implementation.
>
> If this document conflicts with an older sprint handoff, this document takes precedence.

---

# Project Overview

**Project:** Football History Academy

**Status:** Active Development

**Current Version:** v0.4.0-alpha

**Current Completed Sprint:** Sprint 4

**Current Sprint:** Sprint 5 (Planned)

**Primary Language:** Spanish

**Architecture:** Modular

**UI Strategy:** Mobile First

**Framework:** Next.js (App Router)

**Language:** TypeScript

---

# Project Vision

Football History Academy is an interactive platform for learning football history.

The objective is **not** to build a football history website.

The objective is to build the world's best platform for learning football history through interaction.

Long-term support includes:

- FIFA World Cup
- Champions League
- Copa Libertadores
- Copa América
- Euro
- Domestic leagues
- Multiple languages
- Interactive lessons
- Videos
- Podcasts
- Games
- Trivia
- Timelines
- XP
- Achievements
- Progress
- Collections

---

# Product Experience Philosophy

The application should feel like a combination of:

- A museum exhibit
- A documentary
- A premium educational platform

Learning should prioritize:

- curiosity
- discovery
- interaction

instead of long uninterrupted reading.

Users should feel motivated to continue to the next lesson.

---

# Non-Negotiable Product Principles

- Mobile-first.
- Engine separated from content.
- Content separated from presentation.
- Reusable systems over one-off implementations.
- Build platforms, not pages.
- Lessons are experiences, not articles.
- Use desktop width intelligently.
- Reading remains comfortable while media can expand.
- Every screen should feel polished.
- The application should have its own visual identity.

---

# Development Environment

## Workspace Root

```text
/Users/lcova/Documents/Projects/football-history-academy
```

## Development Server

```bash
npm run dev
```

## Browser

```text
http://localhost:3000
```

---

# Repository Structure

```text
docs/
content/
public/
src/
```

Important folders:

```text
src/

app/
design-system/
domains/
infrastructure/
shared/
styles/
config/
i18n/
```

---

# Current Architecture

```text
Learning Engine
        │
Content Discovery
        │
Content Library
        │
Design System
        │
Presentation
        │
Future
├── Progress
├── Achievements
├── Personalization
└── Analytics
```

---

# Learning Engine

Current responsibilities

- Competition discovery
- Lesson discovery
- MDX rendering
- YAML loading
- Lesson navigation
- Lesson media
- Quiz loading
- Lesson experience

Future

- Adaptive learning
- Bookmarks
- Search
- Recommendations

---

# Content Library

Current formats

Competition

- YAML

Lessons

- MDX

Lesson Media

- YAML

Quiz

- YAML

Future

- Timeline
- Audio
- Interactive maps
- Galleries

---

# Design System

Current reusable components include

- Button
- Card
- Container
- Heading
- LinkCard
- Section
- Text

The Design System is responsible for presentation.

Pages should primarily compose reusable components.

---

# Current Features

Implemented

- Home page
- Competition discovery
- Competition page
- Lesson page
- Lesson navigation
- Lesson experience
- Mission section
- Reading section
- Lesson media
- Featured lesson image
- Fact cards
- Video support
- Quiz system
- Lesson completion
- Responsive layouts
- MDX rendering
- YAML content loading
- Localization helper

Planned

- Progress persistence
- Achievements
- User profiles
- Search
- Offline support
- Audio
- Interactive timelines
- Interactive maps

---

# Current Product Status

The technical architecture is now considered stable.

The primary focus has shifted from infrastructure to user experience.

Future development should primarily improve:

- visual identity
- immersion
- interaction
- navigation
- polish

rather than adding infrastructure.

---

# Development Workflow

Always begin with

```bash
cd "/Users/lcova/Documents/Projects/football-history-academy"
```

Always provide

- Complete terminal commands
- Browser URL
- Test steps
- Pass criteria

Prefer

- Complete file replacements
- Larger implementation milestones
- Testing after logical milestones

---

# Communication Preferences

Development should be implementation-focused.

Assistant should:

- Make reasonable implementation decisions.
- Only interrupt for major product or architectural decisions.
- Keep explanations short.
- Work one implementation step at a time.
- Build complete experiences instead of isolated components.
- Continue implementation without repeatedly requesting confirmation.

---

# Architectural Principles

- Mobile first
- Low coupling
- Modular growth
- Reusable components
- Content independent from engine
- Engine independent from presentation
- Scalability over shortcuts

---

# Technical Debt

Future work

- Achievement system
- Progress persistence
- User accounts
- Search
- Accessibility review
- Dark mode
- Analytics

No major architectural debt is currently blocking development.

---

# Sprint History

## Sprint 1

- Project architecture
- Content architecture
- Repository structure

## Sprint 2

- Design System
- Dynamic content loading
- Competition pages

## Sprint 3

- Learning engine
- Lesson rendering
- Navigation
- Project documentation

## Sprint 4

- Lesson experience
- Lesson media
- Quiz integration
- Lesson completion
- Competition improvements
- Product direction refinement

## Sprint 5

Primary objective:

Redesign the application experience.

---

# Current Priority

Highest priority

- Competition experience redesign
- Lesson experience polish
- Responsive layout redesign
- Premium visual identity

---

# Reading Order For New Chats

Every new sprint should begin by reading:

1. `docs/PROJECT_STATUS.md`
2. `docs/SPRINT_04_SUMMARY.md`
3. `docs/SPRINT_05_PLAN.md`

These documents are the source of truth.