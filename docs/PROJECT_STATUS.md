# Football History Academy — Project Status

> This document is the primary source of truth for the project.
>
> Every new development chat should read this document before implementation.
>
> If this document conflicts with an older sprint handoff, this document takes precedence.

---

# Project Overview

Project: Football History Academy

Status: Active Development

Current Version: v0.3.0-alpha

Current Completed Sprint: Sprint 3

Primary Language: Spanish

Architecture: Modular

UI Strategy: Mobile First

Framework: Next.js

Language: TypeScript

---

# Project Vision

Football History Academy is an educational platform designed to teach football history through interactive lessons instead of static reading.

The platform is designed to scale for many years while supporting:

- New competitions
- Multiple languages
- Games
- Trivia
- Timelines
- Podcasts
- Videos
- XP
- Achievements
- Progress tracking

The long-term objective is to build the world's best platform for learning football history.

---

# Development Environment

## Workspace Root

/Users/lcova/Documents/Projects/football-history-academy

## Development Server

npm run dev

## Browser

http://localhost:3000

## Package Manager

npm

## Framework

Next.js

## Language

TypeScript

---

# Repository Structure

High level

docs/
content/
public/
src/

Current important folders

src/

app/
design-system/
domains/
infrastructure/
shared/
styles/
config/
i18n/

---

# Current Architecture

Football History Academy

Learning Engine

↓

Content Discovery

↓

Content Library

↓

Design System

↓

Presentation

Future

↓

User Progress

↓

XP

↓

Achievements

↓

Gamification

---

# Learning Engine

Responsibilities

- Competition discovery
- Lesson discovery
- Lesson rendering
- MDX rendering
- Localization
- Navigation

Future

- Progress
- XP
- Achievements
- Adaptive learning
- Bookmarks
- Search

---

# Content Library

Responsibilities

- Competitions
- Lessons
- Media
- Quiz
- Timeline
- Sources

Current formats

Competition metadata

YAML

Lessons

MDX

---

# Design System

Current components

- Button
- Card
- LinkCard
- Container
- Section
- Heading
- Text

Current infrastructure

- Tokens
- Theme
- Central exports

Current philosophy

Presentation belongs inside the Design System.

Pages should primarily assemble reusable components.

---

# Current Features

Working

- Home page
- Competition page
- Lesson page
- Dynamic competition discovery
- Dynamic lesson discovery
- MDX rendering
- Localization helper
- Previous / Next navigation
- Responsive layout
- Design System integration

Not yet implemented

- Progress
- XP
- Achievements
- User profiles
- Streaks
- Search
- Offline support

---

# Development Workflow

## Workspace

Always begin development using:

cd "/Users/lcova/Documents/Projects/football-history-academy"

Never assume a repository path from another project.

---

## Terminal Instructions

Always provide:

- complete terminal commands
- copy/paste command blocks
- commands to open files before requesting their contents

---

## Editing

Prefer complete file replacements.

Avoid nested partial edits.

Inspect existing files before modifying them.

Do not guess repository structure.

---

## Testing

Always provide:

Development command

npm run dev

Browser

http://localhost:3000

Explicit pass criteria.

---

## Communication Preferences

Always:

- Give one implementation step at a time.
- Ask at most one follow-up question at a time.
- Include exact terminal commands.
- Include commands to open files before requesting contents.
- Include exact commands to test.
- Include browser URL.
- Include success criteria.
- Prefer complete file replacements.
- Test after logical milestones rather than every file.
- Keep explanations concise during implementation.

---

# Architectural Principles

- Architecture before implementation
- Mobile first
- Low coupling
- Reusable components
- Engine independent from content
- Language independent content
- Modular growth
- Scalability over shortcuts

---

# Architectural Decisions

Current Design System

Reusable components

Central theme

Reusable layout primitives

Content remains independent from UI.

Learning Engine contains no football history.

---

# Lessons Learned

- Complete file replacements reduce editing errors.
- Inspect files before modifying them.
- Keep workspace information documented.
- Avoid architectural refactors at the end of a sprint.
- Test after logical milestones.
- Build reusable infrastructure before feature-specific implementations.

---

# Technical Debt

Planned

- Progress Engine
- XP persistence
- Achievement system
- Search
- Accessibility review
- Dark mode
- Folder-per-component Design System architecture
- Analytics

---

# Recommended Next Sprint

Sprint 4

Objective

Build the Progress Engine.

Includes

- Lesson completion
- Progress persistence
- XP
- Progress architecture

---

# Current TODO

High Priority

- Progress Engine
- XP
- Lesson completion

Medium Priority

- Achievements
- Search
- Accessibility improvements

Lower Priority

- Dark mode
- Folder-per-component Design System migration
- Analytics

---

# Reading Order For New Chats

Every new sprint should begin by reading:

1. docs/DEVELOPMENT_GUIDE.md
2. docs/PROJECT_STATUS.md
3. Latest sprint handoff

These documents are the source of truth.