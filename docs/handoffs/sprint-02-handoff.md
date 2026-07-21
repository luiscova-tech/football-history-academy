# Sprint 02 Handoff

**Project:** Football History Academy

**Version:** v0.2.0-alpha

**Sprint:** 02

**Status:** Complete

**Date:** July 2026

---

# Executive Summary

Sprint 2 completed the first fully functional version of the Learning Engine.

At the end of this sprint the application is capable of:

- Automatically discovering competitions from the Content Library.
- Automatically discovering lessons inside a competition.
- Rendering competition pages.
- Rendering lesson pages.
- Reading lesson metadata from MDX frontmatter.
- Rendering lesson body content from MDX.
- Navigating between lessons.
- Supporting multilingual content through a localization helper.
- Maintaining a complete separation between engine and content.

The project has now reached the point where adding a new lesson primarily requires creating content files rather than modifying application logic.

This represents one of the most important architectural milestones of the project.

---

# Sprint Objective

The objective defined at the end of Sprint 1 was:

> Connect the Learning Engine to the Content Library so competitions, lessons and progress can be loaded dynamically.

Progress persistence was intentionally postponed because the engine architecture required further stabilization first.

All remaining objectives were achieved.

---

# Sprint Outcome

Completed:

- Dynamic competition discovery
- Dynamic lesson discovery
- Dynamic lesson loading
- MDX rendering
- Lesson layout
- Lesson navigation
- Localization helper
- Competition page redesign
- Lesson page redesign

Not completed:

- User progress persistence
- Lesson completion
- XP storage
- Achievement system

These items become Sprint 3 candidates.

---

# Repository Status

The repository now contains two clearly separated systems.

## Learning Engine

Responsible for:

- Navigation
- Lesson rendering
- Competition rendering
- Layouts
- MDX rendering
- Localization
- Future progress
- Future gamification

The Learning Engine contains no football history.

---

## Content Library

Responsible only for:

- Competitions
- Lessons
- Metadata
- MDX content
- Future media
- Future quizzes

The Content Library contains no application logic.

This separation remains one of the most important architectural principles of the project.

---

# Current Architecture

```
Football History Academy

├── Learning Engine
│
│   ├── Lesson navigation
│   ├── Lesson rendering
│   ├── Competition rendering
│   ├── Localization
│   ├── MDX rendering
│   ├── Layout components
│   └── Future gamification
│
├── Content Library
│
│   ├── Competitions
│   ├── Lessons
│   ├── Quizzes
│   ├── Media
│   └── Sources
│
└── User Data
    ├── Progress
    ├── XP
    ├── Achievements
    ├── Streaks
    └── Settings
```

Notice that User Data still exists conceptually but has not yet been implemented.

---

# Current User Flow

The application now supports the following navigation flow.

```
Home

↓

Competition

↓

Lesson

↓

Previous / Next Lesson
```

Every page is generated dynamically from the Content Library.

There are currently no hardcoded competitions or lessons remaining in the navigation flow.

---

# Functional Flow

The complete execution flow is now:

```
User

↓

Home Page

↓

Content Discovery

↓

competition.yaml

↓

Competition Page

↓

lesson.mdx

↓

Frontmatter

↓

Lesson Body

↓

MDX Renderer

↓

Lesson Layout

↓

Browser
```

This architecture ensures that:

- interface code never contains historical content
- historical content never contains interface code

Both systems evolve independently.

---

# Repository Structure

Current high-level repository:

```text
content/
docs/
public/
src/
```

Important folders:

```text
src/

app/
domains/
infrastructure/
shared/
config/
styles/
i18n/
```

Content:

```text
content/

world-cup/

competition.yaml

lessons/

introduction/
lesson.mdx

history/
lesson.mdx
```

Future competitions will follow this exact structure.

---

# Files Created During Sprint 2

Infrastructure

- discovery.ts
- mdx.ts

Learning Components

- LessonLayout.tsx
- LessonNavigation.tsx

Pages

- Competition page
- Lesson page

Utilities

- localize.ts

Documentation

- Sprint 02 handoff (this document)

---

# Files Modified

Home page

Purpose:

- load competitions dynamically

Competition page

Purpose:

- load lessons dynamically

Lesson page

Purpose:

- render MDX lessons

Discovery service

Purpose:

- centralize all content loading

Lesson layout

Purpose:

- reusable lesson presentation

---

# Architectural Decisions

Several architectural decisions were made during this sprint.

## 1. Learning Engine never owns historical content

All educational content remains inside Content Library.

No exceptions.

---

## 2. MDX became the lesson format

Reasons:

- markdown readability

- frontmatter metadata

- React compatibility

- future interactive components

- excellent scalability

---

## 3. YAML remains metadata format

Competition metadata

Media metadata

Quiz metadata

continue using YAML.

Lessons continue using MDX.

---

## 4. Localization helper

Instead of:

```
data.title.es
```

the engine now uses

```
localize(data.title)
```

This removes language-specific assumptions from the engine.

The current default language remains Spanish.

Future languages require little or no engine modification.

---

# Learning Engine

Sprint 2 established the first production-ready version of the Learning Engine.

The engine is intentionally designed without any knowledge of football history.

Its responsibilities are exclusively technical.

Current responsibilities include:

- Competition discovery
- Lesson discovery
- Lesson loading
- MDX rendering
- Localization
- Page generation
- Layout rendering
- Lesson navigation

Future responsibilities will include:

- Progress tracking
- XP calculation
- Achievement management
- Daily streaks
- Lesson completion
- User profiles
- Adaptive learning
- Search
- Bookmarks
- Offline support

The Learning Engine should remain reusable regardless of the competition being displayed.

A future Copa Libertadores implementation should require almost no engine modifications.

---

# Content Library

The Content Library continues to be completely independent from the application.

Its only responsibility is storing educational content.

Current structure:

Competition

↓

Lessons

↓

Lesson Metadata

↓

Lesson Content

Future additions:

Media

Quiz

Timeline

Trivia

Videos

Podcasts

References

Historical sources

Interactive activities

Every future competition must follow the exact same structure.

The Learning Engine should never require changes simply because a new competition is added.

---

# Lesson Structure

Current lesson structure:

lesson.mdx

contains

Frontmatter

and

Markdown content

Current frontmatter fields

id

title

description

difficulty

estimatedMinutes

xpReward

sources

order

Current lesson body

Markdown

Future lesson body

Markdown

+

React Components

+

Interactive widgets

+

Media

+

Timeline

+

Quiz blocks

The architecture intentionally allows lessons to evolve without redesigning the engine.

---

# Competition Structure

Current competition folder

competition.yaml

lessons/

Future additions

media/

timeline/

teams/

players/

records/

matches/

quiz/

assets/

translations/

Every competition should remain self-contained.

---

# Discovery Service

Sprint 2 introduced the Content Discovery Service.

Responsibilities

Automatically discover competitions.

Automatically discover lessons.

Load lesson metadata.

Load lesson content.

Determine lesson order.

Provide previous lesson.

Provide next lesson.

The Discovery Service is now the single entry point for reading educational content.

Future improvements

Content validation.

Caching.

Search indexing.

Automatic slug validation.

Duplicate detection.

Schema validation.

Content versioning.

---

# Localization

Localization was intentionally implemented before additional content is created.

Reason

Changing localization later would require touching every content-loading function.

Instead a helper now abstracts language selection.

Current implementation

localize()

Current default language

Spanish

Future implementation

Locale from routing

Locale from user settings

Automatic fallback chain

Example

Requested language

↓

English

↓

If unavailable

↓

Spanish

↓

If unavailable

↓

First available translation

This design prevents engine changes when additional languages are introduced.

---

# MDX Rendering

Sprint 2 established MDX as the lesson rendering format.

Pipeline

lesson.mdx

↓

gray-matter

↓

frontmatter

↓

body

↓

compileMDX()

↓

React

↓

Lesson Layout

Advantages

Readable by non-developers.

Supports Markdown.

Supports future React components.

Allows rich educational experiences.

Keeps metadata separated.

Supports future multimedia.

---

# Lesson Layout

LessonLayout became the reusable presentation component.

Current responsibilities

Back navigation.

Title.

Description.

Content container.

Lesson navigation.

Future responsibilities

Progress indicator.

Estimated time.

XP reward.

Completion button.

Bookmark.

Share.

Media player.

Audio narration.

Lesson statistics.

Responsive spacing.

Theme integration.

---

# Lesson Navigation

LessonNavigation is intentionally isolated.

Current responsibilities

Previous lesson.

Next lesson.

Future responsibilities

Lesson completion.

Locked lessons.

Recommended lessons.

Progress indicators.

Breadcrumbs.

Completion percentage.

Keeping navigation isolated minimizes future changes.

---

# Problems Encountered

Several issues were discovered during Sprint 2.

Issue

js-yaml default import

Cause

Library export behavior changed.

Resolution

Use namespace import.

---

Issue

next-mdx-remote missing

Cause

Dependency not installed.

Resolution

Installed package.

---

Issue

Empty lesson.mdx

Cause

history lesson contained zero bytes.

Result

gray-matter returned empty metadata.

Resolution

Create valid frontmatter.

Future recommendation

Content validation before loading.

---

Issue

Editing nested code blocks

Cause

Indentation became difficult when copying partial replacements.

Resolution

Adopt complete file replacement whenever practical.

This significantly reduced editing errors.

---

Issue

Assuming content structure

Lesson debugging showed that assumptions slow development.

Future rule

Inspect actual content before modifying the engine.

---

# Technical Debt

Current technical debt is intentionally low.

Known future improvements

Content validation.

Caching.

Content indexing.

Route localization.

Theme system.

Progress persistence.

XP persistence.

Achievement persistence.

Analytics.

Accessibility review.

Dark mode.

Search.

Content authoring tools.

None of these items block current development.

They were intentionally postponed to preserve architectural quality.

---

# Development Workflow Preferences

During Sprint 2 the development workflow was significantly refined.

These preferences are now considered part of the project itself.

Future development should continue following them unless an explicit decision is made to change them.

---

## 1. Architecture before implementation

Every major feature should begin with an architectural decision.

Implementation is secondary.

Questions to answer first:

- Where does this responsibility belong?
- Can it become reusable?
- Can it be isolated?
- Will this scale to hundreds of lessons?
- Will this support multiple competitions?

---

## 2. One logical step at a time

Development should proceed incrementally.

Each step should accomplish one clear objective.

Avoid mixing:

- UI
- Architecture
- Persistence
- Styling
- Business logic

inside the same development step whenever possible.

---

## 3. Minimal recommendation mode

During active development the assistant should only recommend the next logical step.

Avoid discussing future ideas unless they directly affect the current implementation.

The goal is maintaining development momentum.

---

## 4. Full file replacement

Preferred workflow:

Create new file

or

Replace entire file

Avoid editing deeply nested blocks.

This dramatically reduces copy/paste errors.

Large files should eventually be split into smaller modules instead of receiving increasingly complex edits.

---

## 5. Terminal instructions

Whenever terminal interaction is required:

Provide a single terminal block.

Avoid multiple terminal snippets.

Example

Open file

Run project

Test

should appear in one logical sequence.

---

## 6. Testing

Every implementation step must finish with testing instructions.

Testing should always include:

Run application

Open localhost

Expected behavior

Success criteria

Compilation alone is never sufficient.

Behavior must also be verified.

---

## 7. Local development

Current workflow assumes:

VS Code

GitHub

Next.js

npm

Development server

localhost:3000

The assistant should explicitly indicate when the browser should be refreshed.

---

## 8. Repository assumptions

The committed repository is considered the source of truth.

Avoid requesting existing files unless required to diagnose an unexpected problem.

---

## 9. Modular architecture

Large responsibilities should become separate modules before they become difficult to maintain.

Prefer

lesson-loader

lesson-navigation

competition-loader

instead of one increasingly large file.

---

## 10. Documentation

Documentation is considered part of the codebase.

Architecture decisions should always be documented.

Large sprints should always end with a detailed handoff.

---

# Lessons Learned

Sprint 2 produced several important lessons.

Content problems are inevitable.

The engine should become resilient rather than assuming perfect content.

Localization should be implemented early.

Retrofitting multilingual support later becomes expensive.

Small reusable components reduce maintenance.

Architecture decisions made early simplify future development.

Replacing complete files is significantly more reliable than editing deeply nested code.

The Learning Engine should remain completely independent from football knowledge.

Historical information belongs only inside the Content Library.

---

# Sprint 2 Verification Checklist

A fresh clone of the repository should satisfy the following.

Application builds.

Home page loads.

Competition list loads dynamically.

Competition page loads dynamically.

Lessons load dynamically.

Lesson navigation works.

MDX renders correctly.

Localization helper functions correctly.

Lesson layout renders correctly.

Previous/Next navigation works.

No football history exists inside the Learning Engine.

All educational content resides in the Content Library.

---

# Proposed Sprint 3

Primary Goal

Build the reusable application design system.

Major objectives

Create reusable Button component.

Create reusable Card component.

Create reusable Container component.

Create reusable Section component.

Create reusable Typography components.

Create application color palette.

Improve mobile-first layout.

Improve responsive spacing.

Improve lesson visual design.

Improve competition visual design.

Create application shell.

Create navigation header.

Create footer.

Introduce consistent iconography.

Prepare progress UI.

No gamification logic should be implemented yet.

Sprint 3 should focus primarily on visual consistency and reusable UI components.

---

# Long-Term Vision

The long-term objective remains unchanged.

The goal is not to build a website about football history.

The goal is to build the best platform for learning football history.

The platform should eventually support:

Multiple competitions.

Multiple languages.

Interactive lessons.

Gamification.

Videos.

Podcasts.

Audio narration.

Adaptive learning.

Achievements.

Offline learning.

Accessibility.

Future AI-assisted educational experiences.

Every architectural decision should continue supporting that vision.

---

# End of Sprint 2

Sprint Status

Complete

Repository Status

Stable

Recommended Next Action

Begin Sprint 3 using this handoff as the primary technical reference.

