# University Application Assistant

An app concept for helping international students discover technology-focused universities in the UK and Germany, check application fit, prepare required documents, draft emails, and assist with admissions workflows.

## Core Product Goal

Help a student answer:

- Which UK and German universities offer tech-related programs I can apply to?
- What are the entry, English, fee, deadline, and document requirements?
- Which universities match my profile?
- What should I email admissions?
- Which documents do I need to upload for each application?

## Important Boundary

The app should not silently submit applications, upload documents, or send emails without explicit user review and approval.

Recommended rule:

- The system may collect data, fill drafts, prepare upload packages, and generate emails.
- The user must approve every outgoing email, form submission, document upload, or payment step.

This protects the student and keeps the app safer legally and ethically.

## MVP Features

### 1. Student Profile

Collect structured profile data:

- Name, nationality, current country
- Highest qualification
- Grades/GPA
- Preferred degree level
- Preferred subjects
- English test score
- Budget
- Intake preference
- Work experience
- Documents available

### 2. University And Program Search

Start with a curated database rather than scraping every website immediately.

Useful fields:

- Country
- University name
- Program name
- Degree level
- Tuition fee
- Application deadline
- Intake
- English requirement
- Academic requirement
- Required documents
- Application portal URL
- Admissions email
- Source URL
- Last verified date

### 3. Eligibility Matching

Score each program against the student profile:

- Academic fit
- English language fit
- Budget fit
- Deadline fit
- Subject fit
- Document readiness

Suggested output:

- Strong match
- Possible match
- Risky match
- Not eligible

### 4. Document Checklist

For each university/program:

- Show required documents
- Compare with uploaded student documents
- Mark missing or expired items
- Generate a university-specific checklist

### 5. Email Assistant

Generate draft emails for:

- Asking about eligibility
- Asking about deadlines
- Requesting fee waiver information
- Asking about missing documents
- Following up after application

The user should review and approve before sending.

### 6. Application Portal Assistant

For the first version, avoid automatic submission. Instead:

- Open the university application portal
- Show the user a step-by-step checklist
- Prepare answers and documents
- Let the user manually confirm each action

Later, browser automation can help fill forms, but only with user approval.

## Suggested Architecture

### Frontend

- Next.js or React
- Student dashboard
- Program search and filters
- Match results
- Document manager
- Email draft review screen

### Backend

- Node.js/NestJS or Python/FastAPI
- PostgreSQL database
- Background jobs for university data refresh
- File storage for documents
- Email provider integration
- Audit log for user-approved actions

### AI Layer

Use AI for:

- Summarizing requirements from university pages
- Explaining why a student is or is not eligible
- Drafting emails
- Extracting document requirements
- Creating application checklists

Do not rely only on AI for final eligibility decisions. Store the original source URL and show the relevant requirement text to the user.

## Data Model Draft

### Student

- id
- name
- email
- nationality
- education_level
- gpa
- grading_system
- english_test_type
- english_test_score
- target_country
- target_degree_level
- preferred_subjects
- budget

### University

- id
- name
- country
- city
- website_url
- admissions_email

### Program

- id
- university_id
- name
- degree_level
- subject_area
- tuition_fee
- currency
- deadline
- intake
- duration
- application_url
- source_url
- last_verified_at

### Requirement

- id
- program_id
- requirement_type
- description
- minimum_value
- source_url

### StudentDocument

- id
- student_id
- document_type
- file_url
- status
- uploaded_at

### MatchResult

- id
- student_id
- program_id
- score
- category
- reasons
- risks
- missing_documents

## Compliance And Safety Notes

- Get explicit user consent before sending emails.
- Get explicit user consent before uploading documents.
- Keep an audit log of all user-approved actions.
- Encrypt uploaded documents.
- Let users delete their documents and account.
- Avoid storing portal passwords unless absolutely necessary.
- Respect university website terms of use.
- Do not bypass CAPTCHAs or anti-bot protections.

## Recommended Build Order

1. Build the student profile form.
2. Create a small seed database of UK and German tech programs.
3. Build matching logic and result explanations.
4. Add document checklist support.
5. Add email draft generation.
6. Add manual application workflow guidance.
7. Add verified data refresh from official university pages.
8. Add carefully approved browser automation later.

## First Technical Milestone

Build a working prototype where a student enters their profile and receives a ranked list of matching UK/Germany technology programs from a small curated dataset.

