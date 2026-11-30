---
name: incident-postmortem
description: "Use when writing up an outage or a bad deploy. Produces a blameless postmortem: timeline, root cause, and action items with owners. Use the template, do not improvise the headings."
version: 1.0.0
author: DevSkills Community
license: MIT
---

# Incident Postmortem

## Overview

Write a postmortem people can act on. Blame the system, not the person who was on call.

## When to Use

- A production incident just ended and someone needs the write-up
- A bad deploy needs a record before the details are forgotten
- An action-item review is coming and the last write-up has no owners

## Instructions

1. Copy [template.md](template.md). Do not add or drop headings.
2. Fill the timeline only with events you can point at: a log line, a deploy SHA, a dashboard timestamp. If a time is a guess, mark it `(unconfirmed)`.
3. Write the root cause as a mechanism. "The cache key included the user id, so every request missed" is a cause. "Someone deployed carelessly" is not.
4. Every action item has an owner and a verb. "Improve monitoring" is not an action item.
5. If you do not have a fact, write `unknown` in that field. Do not invent impact numbers.

## Do not

- Do not name an individual as the cause.
- Do not skip the detection gap. How long it was broken before a human noticed is the most useful number.
- Do not list action items with no owner.
- Do not include customer data, tokens, or raw queries that contain personal data.
- Do not mark the incident resolved in the doc if the trigger can still fire.

## Example

See [examples/cache-outage.md](examples/cache-outage.md).
