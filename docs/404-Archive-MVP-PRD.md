# 404 Archive: MVP PRD

**Version:** 2.0 (trimmed from 1.0)
**Date:** 27 December 2026
**Status:** Draft

> Curiosity deserves good design.

## 1. Product

404 Archive is a curated digital museum of unusual, creative and experimental websites. Visitors browse a gallery and read about each exhibit. Signed-in users suggest sites, and moderators decide what gets in.

**The MVP proves one loop:** submit → review → publish → discover.

## 2. Roles

| Role | Can do |
|---|---|
| Visitor | Browse, search, filter, sort, open random exhibits and original sites |
| User (email verified) | Submit websites, view and delete own pending submissions |
| Moderator / Admin | Approve, reject, edit and hide exhibits. Admin also creates categories |

Roles and account status are changed directly in the database for now.

## 3. Features

### 3.1 Gallery (homepage)
- Masonry grid of cards: screenshot, title, short description, website identity.
- The whole card is clickable and keyboard accessible. Nothing depends on hover.
- Load More, 20 at a time.
- Search by title, website name and domain (case-insensitive, partial, debounced).
- Category filter with multiple selection (OR logic).
- Sort by newest (default) or oldest.
- **Surprise Me** opens a random published exhibit.

### 3.2 Exhibit page
- Screenshot, title, website name and domain, description, categories.
- Original link opens in a new tab, with a warning for HTTP sites.

### 3.3 Submissions
- Fields: URL (required), why it's interesting (required), screenshot (required), title and categories (optional).
- Statuses: **Pending → Approved or Rejected**. A rejection includes a reason, and the user can submit again.
- Maximum five pending submissions per user.
- Only `http` and `https` URLs. Duplicates are blocked against exhibits (including hidden ones) and pending submissions, using the normalized URL and a unique index.
- Users can delete their own pending submissions.
- Moderators check that the site works by opening it. The server does not fetch submitted URLs.

### 3.4 Moderation
- Pending queue with approve and reject.
- Approval creates an independent Exhibit in the same transaction. The moderator sets the final title, description and up to three categories.
- Exhibits can be edited, published or hidden. No permanent deletion.

### 3.5 Accounts
- Register, verify email, log in, log out, reset password (built).
- A **My Submissions** page replaces the dashboard.

### 3.6 Takedowns and reports
A contact email in the footer and on exhibit pages. Moderators hide the exhibit if needed.

### 3.7 Email
Verification and password reset (built), plus one approve/reject email sent directly through Resend. A failed email must not undo the decision.

## 4. Data

| Collection | Key fields |
|---|---|
| User | As built |
| Category | name, slug, description |
| Submission | user, websiteURL, normalizedURL, suggestedTitle, reason, categories, previewImageKey, status, rejectionReason, reviewedBy |
| Exhibit | As built. Confirm it has `normalizedURL` |

Fields already built but unused in the MVP (`upvoteCount`, availability status) can stay.

## 5. API (`/api/v1`)

| Area | Endpoints |
|---|---|
| Auth | As built |
| Users | `GET /users/me` |
| Categories | `GET /categories`, `POST /categories` (admin) |
| Exhibits | `GET /exhibits`, `GET /exhibits/random`, `GET /exhibits/:id` |
| Exhibits (moderator) | `PATCH /exhibits/:id` |
| Submissions | `POST /submissions` (multipart, includes screenshot), `GET /submissions/me`, `DELETE /submissions/:id` |
| Review (moderator) | `GET /moderation/submissions`, `POST /moderation/submissions/:id/approve`, `POST /moderation/submissions/:id/reject` |

`GET /exhibits` accepts `search`, `category`, `sort`, `page` and `limit` (default 20, maximum 50). Public endpoints return published exhibits only. Moderators need a way to list hidden ones too.

## 6. Technical scope

- **Stack:** React, Vite, TypeScript, Tailwind, React Router, TanStack Query; Node, Express, MongoDB, Mongoose; Cloudflare R2; Resend.
- **Hosting:** Vercel, Render, MongoDB Atlas.
- **Uploads:** the screenshot travels with the submission. Delete it if the submission fails, is deleted or is rejected. No separate upload collection.
- **Security:** server-side authorization, input validation, CSRF protection, rate limiting, secure cookies, and file type, size and dimension checks based on actual content.
- **Design:** light theme, mobile-first, existing typography and palette, visible focus states, reduced-motion support, page titles and meta descriptions.
- **States:** loading, empty and error states for the gallery, exhibit and submission pages.

## 7. Cut from the MVP

| Cut | Instead for now |
|---|---|
| Upvotes and popularity sort | Newest and oldest sort |
| In-app reporting and report queue | Contact email |
| Needs Changes, editing and resubmission | Reject with reason, submit again |
| Availability monitoring and reachability checks | Moderator checks and hides manually |
| Workers, Queues, Cron | Send email directly |
| Upload cleanup and upload endpoints | Upload with the submission |
| Avatars and profile editing | None |
| Self-service account deletion | Handle requests by email |
| Dashboard overview and tabs | My Submissions page |
| User management, suspensions, bans, role management | Database edits |
| Moderation history | `reviewedBy` and moderator attribution |
| Category editing and deactivation | Database edits |
| Social sharing previews (Open Graph) | Add with prerendering or server rendering |

## 8. Build order

Status is taken from the progress report of 27 December 2026.

**Already built:** backend foundation, authentication, `GET /users/me`, category creation, exhibit creation and status-update logic.

1. **Finish Exhibits:** status-update endpoint and editing, category list, category validation, get one, list with pagination, search, filter and sort, random.
2. **Submissions:** model, R2 screenshot upload, create with duplicate check, list own, delete.
3. **Review:** queue, approve (connect to existing exhibit creation), reject, decision email.
4. **Frontend:** gallery, exhibit page, auth pages, submit form, My Submissions, moderator screens.
5. **Launch:** tests for auth, permissions, duplicates and approval; CSRF and rate-limit check; deploy.

## 9. Done when

- A visitor can browse, search, filter, sort and get a random exhibit.
- A verified user can submit a site and see its status.
- A moderator can approve it into the gallery, reject it or hide it, without touching the database.
- Permissions are enforced on the server and the core flows are tested.
- The site is deployed and works on mobile.
