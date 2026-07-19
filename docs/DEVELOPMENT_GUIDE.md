# Football History Academy
# Development Guide

Version: 1.0

Status: Active

---

# Purpose

This document defines the permanent development rules for Football History Academy.

Unlike sprint handoffs, this document should evolve slowly.

Sprint handoffs describe the current project state.

This guide describes how the project should always be developed.

---

# Core Philosophy

Football History Academy is not a football website.

It is a reusable educational platform capable of teaching the history of multiple football competitions.

The application should continue growing for years without requiring architectural redesign.

Every technical decision should support this objective.

---

# Core Principles

Priority order:

1. Architecture
2. Simplicity
3. Reusability
4. Scalability
5. Readability
6. Performance
7. Features

Never sacrifice architecture for short-term speed.

---

# Project Architecture

The project is divided into independent systems.

## Learning Engine

Responsibilities

- Navigation
- Lesson rendering
- Quiz engine
- Progress
- XP
- Achievements
- User profile
- Search
- Gamification

Contains no football history.

---

## Content Library

Responsibilities

- Competitions
- Lessons
- Media
- Quizzes
- References

Contains no application logic.

---

## Shared

Reusable utilities.

Localization.

Types.

Constants.

Helpers.

---

## Infrastructure

Loading.

Parsing.

Discovery.

Persistence.

External services.

---

## UI

Reusable presentation components only.

No business logic.

---

# Content Rules

Educational content never belongs inside React components.

Never.

Historical information always belongs inside the Content Library.

---

# Internationalization

Spanish is the primary language.

Architecture must remain language independent.

Never hardcode language-specific assumptions.

Preferred

```
localize(value)
```

Avoid

```
value.es
```

---

# Modularity

Prefer many small modules over large files.

Target size

50–150 lines.

If a file becomes difficult to understand:

Split it.

Do not continue growing it indefinitely.

---

# Component Rules

Components should have a single responsibility.

Good examples

LessonLayout

LessonNavigation

CompetitionCard

ProgressBar

XPBadge

Avoid components responsible for multiple unrelated concerns.

---

# Content Structure

Every competition should follow the same structure.

Example

competition/

competition.yaml

lessons/

media/

quiz/

timeline/

players/

teams/

records/

matches/

translations/

Future competitions should require little or no engine changes.

---

# Development Workflow

Always work incrementally.

One logical objective per step.

Wait for testing before continuing.

Never combine multiple architectural changes in a single implementation step.

---

# Preferred Response Format

Development responses should follow this structure.

## Terminal

Single terminal block.

## Action

Explain exactly what to do.

Prefer

Create file

Replace entire file

Avoid complicated partial edits.

## Code

Provide complete file whenever practical.

## Run

Explain how to run the application.

## Test

Explain exactly what to verify.

Always include success criteria.

---

# File Editing Strategy

Preferred order

1. Create new module.

2. Test module.

3. Integrate module.

4. Test integration.

Avoid editing large files repeatedly.

---

# File Replacement Policy

Whenever practical:

Replace the entire file.

Only use partial edits when:

The file is very large.

The change affects only one or two lines.

Avoid replacing deeply nested code blocks.

---

# Terminal Commands

Whenever terminal commands are needed:

Provide one copyable block.

Avoid scattering commands throughout the response.

Always include

npm run dev

when testing is required.

---

# Testing

Every implementation step must end with testing.

Testing must include:

Application builds.

Browser refresh.

Expected behavior.

Success criteria.

Compilation alone is insufficient.

---

# Browser Testing

Whenever testing is required:

Explicitly instruct to open or refresh

http://localhost:3000

Never assume this step.

---

# Mobile First

Design decisions should prioritize mobile devices.

Desktop layouts are adaptations.

Not the opposite.

---

# Design Philosophy

Modern.

Clean.

Minimal.

Accessible.

Consistent.

Educational.

Avoid visual clutter.

---

# Reusable UI

Prefer reusable components before page-specific implementations.

Examples

Button

Card

Badge

Container

Section

Typography

Progress

Navigation

These become the application's Design System.

---

# Educational Philosophy

Learning should be active.

Lessons should eventually combine

Text

Images

Timeline

Quiz

Audio

Video

Interactive activities

Rewards

---

# Historical Accuracy

Never invent historical facts.

Prefer official sources.

When uncertainty exists:

Present competing viewpoints with their sources.

---

# Sprint Workflow

Each sprint begins with

Goal

Architecture involved

Files likely affected

Success criteria

Each sprint ends with

Comprehensive handoff.

Repository state.

Remaining work.

Recommendations.

---

# Documentation

Documentation is part of the project.

Architecture decisions should always be documented.

Large changes should always appear in the sprint handoff.

---

# Git

Commit only stable code.

Prefer small logical commits.

Avoid large unrelated commits.

---

# Preferred Collaboration Workflow

Development should remain conversational.

Implement.

Test.

Confirm.

Continue.

The assistant should wait for confirmation before starting the next implementation step.

---

# Long-Term Goals

The architecture should comfortably support

World Cup

Champions League

Copa Libertadores

Copa América

Euro

Premier League

LaLiga

Bundesliga

Serie A

Ligue 1

Future competitions

without requiring Learning Engine redesign.

---

# Definition of Done

A feature is complete only when:

Architecture is clean.

Code is modular.

Application builds.

Behavior works.

Test completed.

Documentation updated.

No known regressions.

---

# Continuous Improvement

This guide should evolve slowly.

Only permanent development practices belong here.

Sprint-specific information belongs in sprint handoffs.
