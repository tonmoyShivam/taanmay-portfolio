# **PRD — Personal Portfolio Website**

## **1\. Product Overview**

### **Product Name**

**Taanmay Shivam — Developer Portfolio**

### **Product Type**

Personal portfolio / developer identity website

### **Primary Goal**

Create a highly polished, minimal, modern portfolio that presents:

* Who I am  
* What I build  
* My technical skills  
* Projects  
* Education  
* Experience  
* Certifications  
* Achievements  
* Contact information

The website should feel more like a **personal digital identity** than a conventional resume website.

### **Design Inspiration**

Primary visual inspiration:

[Vishal Junak Das Portfolio](https://www.vishaljunakdas.in/?utm_source=chatgpt.com)

The reference site uses a deliberately minimal interface with a large typographic hero, lots of whitespace, a short personal statement, and simple navigation into deeper content.

---

# **2\. Design Philosophy**

The portfolio should communicate:

> **Minimal. Intelligent. Technical. Personal.**

Avoid the typical developer portfolio look containing:

* Excessive gradients  
* Huge skill-logo grids  
* Overuse of cards  
* Animated backgrounds  
* Stock illustrations  
* Generic “I'm a passionate developer” text  
* Too many colors

Instead, use:

**Typography \+ whitespace \+ subtle motion \+ strong copy.**

The website should look good even if all animations are disabled.

---

# **3\. Target Audience**

Primary:

* Recruiters  
* Hiring managers  
* Software companies  
* Internship recruiters  
* Technical interviewers  
* University faculty  
* Potential collaborators

Secondary:

* Developers  
* Students  
* Open-source contributors  
* People viewing the portfolio through GitHub/LinkedIn

---

# **4\. Website Structure**

HOME  
 │  
 ├── HERO  
 │  
 ├── ABOUT  
 │  
 ├── EXPERIENCE  
 │  
 ├── EDUCATION  
 │  
 ├── SKILLS  
 │  
 ├── PROJECTS  
 │  
 ├── CERTIFICATIONS  
 │  
 ├── ACHIEVEMENTS  
 │  
 └── CONTACT

However, the visual experience should **not feel like separate disconnected webpages**.

The sections should flow naturally like a personal story.

---

# **5\. Homepage**

## **5.1 Hero Section**

The homepage should be extremely minimal.

Example structure:

Hello नमस्ते হ্যালো Hola Bonjour こんにちは

● Available for opportunities

Taanmay Shivam

Cloud Computing & Blockchain  
Developer

I build scalable cloud applications,  
decentralized systems and software  
that solve real-world problems.

                    More about me →

### **Visual hierarchy**

**Greeting**

Small typography.

**Availability**

Small green indicator \+ text.

**Name**

Very large typography.

**Role**

Medium-sized supporting text.

**Description**

Short 1–2 line statement.

**CTA**

Simple text link rather than a giant button.

---

# **6\. Hero Animation**

The greeting should have a subtle animated transition.

Example:

Hello  
↓  
नमस्ते  
↓  
Bonjour  
↓  
Hola  
↓  
こんにちは  
↓  
Hello

Animation:

* Fade  
* Slight vertical movement  
* 1.5–2.5 sec interval  
* No aggressive animation

The reference site uses multiple-language greetings at the top of the landing page.

### **Important**

Animations should respect:

prefers-reduced-motion  
---

# **7\. Navigation**

Desktop:

Taanmay                         About   Work   Skills   Contact

Navigation should remain extremely subtle.

Possible behavior:

### **Initial state**

No visible heavy navbar.

### **On scroll**

A compact floating/sticky navigation appears.

Example:

┌─────────────────────────────────────────────┐  
│ TS              About  Work  Skills Contact │  
└─────────────────────────────────────────────┘

Use:

* `backdrop-filter`  
* subtle border  
* slight blur  
* rounded corners

---

# **8\. About Section**

The About page/section should follow the reference site's conversational style rather than becoming a resume paragraph.

Example:

Hi, I'm Taanmay.

I'm a Cloud Computing and Blockchain student  
interested in building reliable software,  
distributed systems and intelligent applications.

I enjoy understanding how systems work,  
experimenting with new technologies and  
turning ideas into practical projects.

My interests include cloud computing,  
blockchain, DevOps, backend development  
and emerging technologies.

I'm currently focused on becoming a developer  
who can build systems that are not only functional,  
but scalable and useful.

The reference About page uses exactly this type of conversational first-person narrative.

---

# **9\. Experience Section**

Use a vertical timeline rather than cards.

2026  
│  
├── Software Engineering / Internship  
│   Company Name  
│   Description...  
│  
2025  
│  
├── Project / Internship  
│   Organization  
│   Description...  
│  
2024  
│  
└── ...

Each entry contains:

**Year**

**Role**

**Organization**

**2–3 line description**

**Technologies**

Example:

2026

Software Engineering Intern  
Company Name

Worked on backend services and cloud infrastructure  
while improving application reliability and deployment  
automation.

Python · Docker · AWS · Git  
---

# **10\. Education**

Keep this minimal.

Education

B.Tech — Cloud Computing with Blockchain  
SRM Institute of Science and Technology

2024 — 2028

Then optionally:

Relevant areas

Cloud Computing  
Blockchain  
Distributed Systems  
Data Structures  
Database Systems  
DevOps  
Computer Networks  
---

# **11\. Skills**

Do **not** create a huge logo wall.

Instead, categorize skills using clean typography.

### **Languages**

Python  
Java  
JavaScript  
C++  
SQL

### **Cloud & DevOps**

AWS  
Docker  
Kubernetes  
Linux  
Git  
GitHub  
CI/CD

### **Blockchain**

Blockchain  
Ethereum  
Smart Contracts  
Solidity  
Web3  
Distributed Ledger Technology

### **Development**

React  
Node.js  
REST APIs  
MongoDB  
MySQL

The skills section should feel like a **technical index**, not a collection of colorful badges.

---

# **12\. Projects — Most Important Section**

Projects should be the visual centerpiece after the hero.

Instead of:

┌────────┐ ┌────────┐ ┌────────┐  
│ Card 1 │ │ Card 2 │ │ Card 3 │  
└────────┘ └────────┘ └────────┘

Use large editorial project rows.

Example:

01

Blockchain Supply Chain

A blockchain-based system for improving  
transparency and traceability in supply chains.

Blockchain · Solidity · React · Node.js

View project →  
GitHub →

Then:

02

Cloud Deployment Platform

A containerized application deployed using  
Kubernetes and cloud infrastructure.

Docker · Kubernetes · AWS · Python

View project →  
GitHub →  
---

# **13\. Project Interaction**

When hovering over a project:

Project Name  
──────────────

Description

Technologies

                    →

The arrow should subtly move toward the right.

Possible interaction:

cursor enters  
      ↓  
project title moves 4–8px  
      ↓  
arrow translates  
      ↓  
background subtly changes

No excessive animations.

---

# **14\. Featured Project**

One project should be marked:

FEATURED PROJECT

This can be your strongest project.

For example, if you build the blockchain supply-chain project we've previously discussed, it could become the flagship project.

Structure:

FEATURED

Blockchain Supply Chain  
Transparency Platform

01

Problem  
...

Solution  
...

Architecture  
...

Technology  
...

Results  
...

GitHub →       Live Demo →  
---

# **15\. Project Detail Page**

Each project should have its own route.

Example:

/projects/blockchain-supply-chain

Structure:

← Back to work

Blockchain Supply Chain

01 — Overview

02 — Problem

03 — Solution

04 — Architecture

05 — Technology

06 — Implementation

07 — Results

08 — Future Improvements

GitHub  
Live Demo  
---

# **16\. Architecture Diagram**

For technically significant projects, include a visual architecture diagram.

Example:

                 USER  
                   │  
                   ▼  
              React App  
                   │  
                   ▼  
              API Gateway  
                   │  
          ┌────────┴────────┐  
          ▼                 ▼  
      Backend API       Blockchain  
          │                 │  
          ▼                 ▼  
       Database        Smart Contract  
          │                 │  
          └────────┬────────┘  
                   ▼  
                Cloud

This gives recruiters a quick understanding of your engineering ability.

---

# **17\. Certifications**

Keep them compact.

Certifications

AWS Certified Cloud Practitioner  
Amazon Web Services · 2026

Kubernetes Certification  
Organization · 2026

Blockchain Certification  
Organization · 2025

Each certification can have:

View credential →  
---

# **18\. Achievements**

Use a simple list.

Achievements

01   Hackathon Finalist  
     XYZ Hackathon · 2026

02   Open Source Contributor  
     Project Name · 2026

03   Technical Competition  
     University · 2025  
---

# **19\. Contact Section**

The final section should be extremely simple.

Example:

Let's build something.

Have an idea, opportunity or project  
you'd like to discuss?

Get in touch →

email@example.com

Then:

GitHub  
LinkedIn  
Email  
Resume  
---

# **20\. Footer**

Minimal:

Taanmay Shivam

Cloud Computing · Blockchain · Software

GitHub    LinkedIn    Email

© 2026 Taanmay Shivam  
---

# **21\. UI/UX Specification**

## **Typography**

Use a modern sans-serif.

Recommended:

### **Primary**

**Inter**

or

**Geist**

or

**Manrope**

My recommendation:

**Geist**

because it gives the portfolio a modern developer/product feel.

Typography hierarchy:

Hero name  
64–96px desktop

Section headings  
48–64px

Project titles  
32–48px

Body  
17–20px

Metadata  
13–15px

Mobile:

Hero  
44–56px

Headings  
36–44px

Body  
16–18px  
---

# **22\. Color System**

Keep it almost monochromatic.

### **Light Mode**

Background  
\#FAFAF8

Primary text  
\#111111

Secondary text  
\#666666

Borders  
\#E5E5E5

Accent  
\#111111

### **Dark Mode**

Background  
\#0B0B0B

Primary text  
\#F5F5F5

Secondary text  
\#999999

Borders  
\#262626

Use **one accent color maximum**.

---

# **23\. Spacing**

Whitespace is extremely important.

Desktop:

Page horizontal padding:  
6–10vw

Section spacing:  
120–180px

Hero:  
min-height: 85–100vh

Mobile:

Horizontal padding:  
20–24px

Section spacing:  
80–110px

The site should never feel crowded.

---

# **24\. Animation System**

Use animation sparingly.

### **Page entrance**

opacity: 0  
transform: translateY(15px)

↓

opacity: 1  
transform: translateY(0)

Duration:

500–800ms

### **Hover**

200–300ms

### **Scroll reveal**

Elements appear as they enter the viewport.

Use:

**Framer Motion**

or native Intersection Observer.

---

# **25\. Cursor Interaction**

Desktop-only.

Optional custom cursor:

Normal:  
•

Hover project:  
VIEW →

Hover link:  
↗

But this should be subtle.

Don't sacrifice usability for aesthetics.

---

# **26\. Responsive Design**

### **Desktop**

1440px+

Large typography and generous whitespace.

### **Laptop**

1024–1439px

Reduce hero typography and spacing.

### **Tablet**

768–1023px

Two-column layouts become one column where necessary.

### **Mobile**

320–767px

Navigation:

TS                         ☰

Projects become vertical.

No custom cursor.

Animations reduced.

---

# **27\. Tech Stack**

I recommend the following stack:

## **Frontend**

**Next.js 15+**

Why:

* Excellent performance  
* SEO  
* Routing  
* Server-side rendering  
* Easy deployment  
* Great portfolio ecosystem

## **Language**

**TypeScript**

For:

* Type safety  
* Better maintainability  
* Professional development practices

## **Styling**

**Tailwind CSS**

Use it for:

* Responsive design  
* Layout  
* Typography  
* Spacing  
* Dark mode

## **Animation**

**Framer Motion**

For:

* Page transitions  
* Scroll animations  
* Hover interactions  
* Text animations

## **Icons**

**Lucide React**

Avoid huge icon libraries.

## **Fonts**

**Geist / Inter**

Use `next/font`.

---

# **28\. Backend**

For the initial portfolio:

**No traditional backend is required.**

Most content can be static.

Architecture:

Next.js  
   │  
   ├── Static content  
   │  
   ├── Project pages  
   │  
   └── Contact

For contact:

Option 1:

**Formspree**

Option 2:

**Resend**

Option 3:

Next.js API route \+ email provider.

I recommend **Resend** if you want to demonstrate backend/API skills.

---

# **29\. Database**

Initially:

**No database.**

Store portfolio content in:

/data  
   projects.ts  
   experience.ts  
   skills.ts  
   certifications.ts

If you later want a CMS:

Next.js  
   │  
   ├── Sanity  
   │  
   └── PostgreSQL

But don't over-engineer a portfolio.

---

# **30\. Deployment**

Recommended:

**Vercel**

Architecture:

GitHub  
   │  
   ▼  
Vercel  
   │  
   ▼  
Next.js Application

Domain:

tonmoyshivam.dev

or

tonmoyshivam.in

if available.

---

# **31\. SEO**

Implement:

### **Metadata**

Title:  
Taanmay Shivam — Cloud & Blockchain Developer

Description:  
Cloud Computing and Blockchain developer building  
scalable software, cloud applications and decentralized systems.

### **Additional**

* OpenGraph image  
* Twitter/X metadata  
* Sitemap  
* Robots.txt  
* Canonical URL  
* JSON-LD Person schema  
* Project structured data where appropriate

---

# **32\. Performance Requirements**

Target:

Lighthouse Performance  
90+

Accessibility  
95+

Best Practices  
95+

SEO  
95+

Optimize:

* Images  
* Fonts  
* JavaScript  
* Animations  
* Third-party scripts

Avoid unnecessary libraries.

---

# **33\. Accessibility**

Must support:

* Keyboard navigation  
* Screen readers  
* Proper heading hierarchy  
* Alt text  
* Focus states  
* Reduced motion  
* Sufficient contrast  
* Semantic HTML

Example:

\<header\>  
\<nav\>  
\<main\>  
\<section\>  
\<article\>  
\<footer\>

instead of building everything with `<div>`.

---

# **34\. Project Folder Structure**

portfolio/  
│  
├── app/  
│   ├── page.tsx  
│   ├── about/  
│   │   └── page.tsx  
│   ├── work/  
│   │   ├── page.tsx  
│   │   └── \[slug\]/  
│   │       └── page.tsx  
│   └── contact/  
│       └── page.tsx  
│  
├── components/  
│   ├── Navbar.tsx  
│   ├── Hero.tsx  
│   ├── About.tsx  
│   ├── Experience.tsx  
│   ├── Education.tsx  
│   ├── Skills.tsx  
│   ├── Projects.tsx  
│   ├── Certifications.tsx  
│   ├── Contact.tsx  
│   └── Footer.tsx  
│  
├── data/  
│   ├── projects.ts  
│   ├── experience.ts  
│   ├── education.ts  
│   └── certifications.ts  
│  
├── public/  
│   ├── images/  
│   └── resume.pdf  
│  
├── lib/  
│   └── utils.ts  
│  
├── styles/  
│   └── globals.css  
│  
├── package.json  
└── README.md  
---

# **35\. Core User Journey**

User lands on website  
        │  
        ▼  
Sees identity \+ role  
        │  
        ▼  
Reads short introduction  
        │  
        ▼  
Explores About  
        │  
        ▼  
Views Projects  
        │  
        ▼  
Opens strongest project  
        │  
        ▼  
Understands technical capability  
        │  
        ▼  
Checks Experience / Skills  
        │  
        ▼  
Views Resume  
        │  
        ▼  
Contacts Taanmay

The key objective is:

> **A recruiter should understand who you are and what you can build within 30–45 seconds.**

---

# **36\. MVP**

### **Phase 1**

Build:

* Hero  
* About  
* Skills  
* Projects  
* Education  
* Experience  
* Contact  
* Resume  
* Responsive design  
* Dark/light mode  
* Basic animations  
* SEO

---

# **37\. Phase 2**

Add:

* Individual project pages  
* Project architecture diagrams  
* GitHub integration  
* Blog  
* Certifications  
* Achievements  
* Advanced page transitions

---

# **38\. Phase 3**

Optional advanced features:

GitHub contribution visualization  
        \+  
Live GitHub repositories  
        \+  
Blog  
        \+  
Visitor analytics  
        \+  
Interactive project demos

But these should come **after** the core portfolio is polished.

---

# **39\. Visual Direction**

The final website should feel approximately like:

                 Hello नमस्ते Hola

                 ● Available for work

                  Taanmay Shivam

          Cloud Computing · Blockchain

       I build software, cloud systems and  
       decentralized applications that solve  
              meaningful problems.

                    ↓ Explore

Then large whitespace.

Then:

01 — ABOUT

Hi, I'm Taanmay.

\[personal narrative\]

Then:

02 — WORK

01  Blockchain Supply Chain              →

02  Cloud Deployment Platform             →

03  AI / ML Application                   →

04  Full Stack Application                →

Then:

03 — SKILLS

Cloud       AWS · Docker · Kubernetes  
Blockchain  Solidity · Ethereum · Web3  
Languages   Python · Java · C++ · JS  
Backend     Node · APIs · Databases

And finally:

Let's build something.

email  
github  
linkedin  
resume  
---

# **40\. Recommended Final Stack**

| Layer | Technology |
| ----- | ----- |
| Framework | **Next.js** |
| Language | **TypeScript** |
| UI | **React** |
| Styling | **Tailwind CSS** |
| Animation | **Framer Motion** |
| Icons | **Lucide React** |
| Fonts | **Geist** |
| Forms | **React Hook Form** |
| Email | **Resend** |
| Hosting | **Vercel** |
| Repository | **GitHub** |
| Analytics | **Vercel Analytics** |
| Version Control | **Git** |

### **Overall architecture**

                   ┌───────────────┐  
                    │    GitHub     │  
                    └───────┬───────┘  
                            │  
                            ▼  
                    ┌───────────────┐  
                    │    Vercel     │  
                    └───────┬───────┘  
                            │  
                            ▼  
                 ┌─────────────────────┐  
                 │      Next.js        │  
                 │     TypeScript      │  
                 └─────────┬───────────┘  
                           │  
          ┌────────────────┼────────────────┐  
          ▼                ▼                ▼  
      Tailwind         Framer Motion     Static Data  
          │                │                │  
          └────────────────┼────────────────┘  
                           ▼  
                    Portfolio Website  
                           │  
                           ▼  
                      Contact Form  
                           │  
                           ▼  
                         Resend

## **Final Design Goal**

The most important part of this PRD is **not the technology**.

The website should communicate:

> **“This person understands technology, but also knows how to communicate.”**

So I'd deliberately keep the site **80% typography/content and 20% visual effects**, rather than turning it into another flashy developer portfolio.

