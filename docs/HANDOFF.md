# Handoff: 28 December 2026

The site is live at https://e4chess.academy with real payments on. Nothing is half-built.
This repository is public: keep private details (students, bank, keys) out of this file.

## Pending: Master
Most important first. Tick an item off when it is done.

- [ ] **Lesson dates, times and places.** The student portal shows placeholders. For each course: start date, weekday, time, and place or "online". Goes in `netlify/curriculum/schedule.ts`.
- [ ] **Trial Lesson bought on 27 December 2026.** Arrange the lesson if that purchase counts as a real one.
- [ ] **Lesson texts.** Elena to review all 72 (`netlify/curriculum`).
- [ ] **Accountant.** Does Article 11 cover online lessons to students in other EU countries? Is Stripe's product tax category right for live lessons? Ask before selling outside Malta.
- [ ] **Events page.** Name, date, venue, format, who can enter, fee and deadline of each event. Goes in `src/data/events.ts`, with `detailsAnnounced: true` per event.
- [ ] **Existing students.** Send the email and course of anyone who should get portal access without paying online.
- [ ] **Own sign-in.** Sign in once on the live site and open all three courses.

## Pending: check when it happens
- [ ] First real sale: the "New sale" email arrives at the support mailbox (tested only in test mode).
- [ ] First real course purchase: the course opens for the student (tested only in test mode).
- [ ] First weekly payout from Stripe reaches the bank.

## Routine
- Check the support mailbox every day.
- "New sale" marked "Action needed": reply to the student and arrange the lesson time.
- Withdrawal request: refund in Stripe within 14 days, then remove the course role in Netlify. Steps in `payments.md`.

## For the next developer session
- A push to `master` publishes the site. Get Master's explicit OK first.
- Previews are built only for pull requests. Stripe's test webhook points to `deploy-preview-5`; change it to test payments on another preview.
- Payments, settings and how to switch payments off: `payments.md`.
- Ask the lawyer again before changing the meaning of the terms, refund policy or purchase email.
- Last published change: pull request #5, "New sale" email (merge `4f89e05`).
