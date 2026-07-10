# Tutorial: How This Portfolio Website Works

This tutorial explains the portfolio website in this project from the perspective of a complete beginner in frontend coding.

The goal is not just to explain what each file does, but also to show how the pieces fit together:

- A professional portfolio homepage
- Responsive styling for desktop and mobile
- A career-focused AI "Digital Twin" chat
- A secure backend API route that talks to OpenRouter without exposing the API key in the browser

## 1. Technology Summary

This project is a **Next.js** website.

Next.js is a framework built on top of **React**. React lets you build a page from reusable pieces called **components**. Next.js adds routing, server-side features, API routes, build tooling, and deployment conventions.

The main technologies used here are:

| Technology | What it does in this project |
| --- | --- |
| Next.js | Runs the website, handles pages, builds the app, and provides the API route |
| React | Builds the user interface with components |
| JavaScript | The programming language used for the app |
| CSS | Controls layout, spacing, colors, typography, and responsive design |
| OpenRouter | Provides access to AI models for the career chat |
| Environment variables | Keep the OpenRouter API key out of the browser |

## 2. Project Structure

The important files are:

```text
portfolio-ai/
  app/
    api/
      career-chat/
        route.js
    components/
      CareerChat.js
    globals.css
    layout.js
    page.js
  public/
    documents/
      Namrutha-Bogimane-resume.pdf
      nammy-profile.pdf
    images/
      resume-preview.png
  .env
  .gitignore
  next.config.mjs
  package.json
  tutorial.md
```

The most important app files are:

- `app/page.js`: the homepage content and layout.
- `app/components/CareerChat.js`: the browser-side chat component.
- `app/api/career-chat/route.js`: the server-side AI endpoint.
- `app/globals.css`: the visual styling for the whole site.
- `app/layout.js`: app-wide metadata and HTML wrapper.

## 3. How to Run the Website

The scripts are defined in `package.json`:

```json
{
  "scripts": {
    "dev": "next dev --webpack",
    "build": "next build --webpack",
    "start": "next start",
    "lint": "next lint"
  }
}
```

For local development:

```bash
npm run dev
```

For a production build check:

```bash
npm run build
```

Important: the chat needs this key in `.env`:

```bash
OPENROUTER_API_KEY=your_key_here
```

That key is used only by the server route. It is not sent to the browser.

## 4. High-Level Walkthrough

At a high level, the site does this:

1. `app/layout.js` creates the base HTML page and imports global CSS.
2. `app/page.js` renders the portfolio homepage.
3. The homepage includes a `CareerChat` component near the top.
4. The visitor types a question into the chat.
5. `CareerChat.js` sends that question to `/api/career-chat`.
6. `app/api/career-chat/route.js` receives the question on the server.
7. The server route adds Namrutha's career context and sends the request to OpenRouter.
8. OpenRouter returns an AI answer.
9. The server route sends the answer back to the browser.
10. The chat component displays the answer.

The important security idea is this:

The browser never calls OpenRouter directly. The browser calls your own API route, and your API route calls OpenRouter.

## 5. The Root Layout

File: `app/layout.js`

```js
import "./globals.css";

export const metadata = {
  title: "Namrutha Bogimane | Senior Software Engineer",
  description:
    "Senior software engineer building reliable cloud, healthcare, fintech, and distributed systems across Oracle, AWS, Upstart, and Highspot."
};

export const viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

This file defines the outer shell of every page.

Beginner notes:

- `import "./globals.css"` loads the site-wide CSS.
- `metadata` controls the browser title and page description.
- `viewport` makes the website behave correctly on mobile screens.
- `children` means "whatever page content Next.js wants to render here."

## 6. The Homepage

File: `app/page.js`

The homepage is a React component. React components are JavaScript functions that return HTML-like markup called JSX.

At the top, the page imports the chat component:

```js
import CareerChat from "./components/CareerChat";
```

Then it defines data arrays:

```js
const roles = [
  {
    company: "Oracle",
    title: "Senior Member of Technical Staff",
    years: "2023 - Present",
    theme: "Federal healthcare cloud, security architecture, platform reliability",
    points: [
      "Architected FedRAMP-grade segmented secure cloud environments...",
      "Led migration of 20+ EHR applications and services..."
    ]
  }
];
```

This is a useful frontend pattern: put repeated content in data arrays, then render it with `.map()`.

For example:

```js
{roles.map((role) => (
  <article className="role" key={`${role.company}-${role.years}`}>
    <div className="roleMeta">
      <span>{role.years}</span>
      <strong>{role.company}</strong>
      <em>{role.title}</em>
    </div>
  </article>
))}
```

This means:

- For each item in `roles`
- Create one `<article>`
- Fill it with that role's company, title, dates, and bullets

This is cleaner than manually writing six separate role sections.

## 7. The Page Sections

The page is split into sections:

```jsx
<main>
  <nav className="nav">...</nav>
  <section id="top" className="hero">...</section>
  <section id="about" className="section twoColumn">...</section>
  <section id="work" className="section skillSection">...</section>
  <section id="journey" className="section">...</section>
  <section className="section resumeStrip">...</section>
  <section id="portfolio" className="section portfolioCallout">...</section>
</main>
```

Each section has a clear purpose:

- `nav`: top navigation.
- `hero`: first impression, intro, buttons, and chat.
- `about`: short personal summary.
- `work`: technical skills.
- `journey`: career history.
- `resumeStrip`: resume preview and link.
- `portfolio`: placeholder for future project archive.

## 8. Why the Digital Twin Is Now Visible

The chat is included directly inside the hero:

```jsx
<div className="heroGrid">
  <div className="heroCopy">
    ...
  </div>
  <CareerChat compact />
</div>
```

This means the first screen has two columns on desktop:

- Left: intro text and buttons
- Right: AI career chat

On mobile, CSS turns the two columns into one column, so the chat appears right below the intro buttons.

The `compact` prop tells the chat component to use the smaller hero version:

```jsx
<CareerChat compact />
```

In React, a **prop** is an input passed into a component.

## 9. The Career Chat Component

File: `app/components/CareerChat.js`

The first line is important:

```js
"use client";
```

Next.js supports both server components and client components.

This chat needs browser interactivity:

- typing in an input
- clicking buttons
- updating messages
- showing loading state

So it must be a **client component**.

The component stores state:

```js
const [messages, setMessages] = useState([
  {
    role: "assistant",
    content:
      "Ask me about Namrutha's experience, strengths, projects, technical skills, or role fit."
  }
]);
const [input, setInput] = useState("");
const [isSending, setIsSending] = useState(false);
const [error, setError] = useState("");
```

Beginner explanation:

- `messages`: all chat messages shown in the UI.
- `input`: what the user has typed.
- `isSending`: whether the app is waiting for the AI.
- `error`: message shown if something goes wrong.

### Sending a Message

The main function is:

```js
async function sendMessage(messageText) {
  const text = messageText.trim();
  if (!text || isSending) {
    return;
  }

  const nextMessages = [...messages, { role: "user", content: text }];
  setMessages(nextMessages);
  setInput("");
  setError("");
  setIsSending(true);

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);
    const response = await fetch("/api/career-chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ messages: nextMessages }),
      signal: controller.signal
    }).finally(() => clearTimeout(timeout));

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "The career chat is unavailable right now.");
    }

    setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
  } catch (chatError) {
    setError(
      chatError.name === "AbortError"
        ? "The AI request timed out. Please try again in a moment."
        : chatError.message
    );
    setMessages(messages);
  } finally {
    setIsSending(false);
  }
}
```

This function does several things:

1. Ignores empty messages.
2. Adds the user's message to the screen immediately.
3. Clears the input box.
4. Shows loading state.
5. Calls `/api/career-chat`.
6. Adds the AI answer when it returns.
7. Shows an error if the request fails.
8. Always turns off loading state at the end.

### Why There Is a Timeout

This code prevents the chat from getting stuck forever:

```js
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);
```

If the API takes too long, the browser cancels the request and shows:

```text
The AI request timed out. Please try again in a moment.
```

This was added because the chat previously got stuck on:

```text
Reading the career context...
```

## 10. The Chat UI

The component returns this structure:

```jsx
<section id="digital-twin" className={compact ? "chatSection chatSectionCompact" : "section chatSection"}>
  <div className="chatShell">
    <div className="chatHeader">...</div>
    <div className="messageList">...</div>
    {error && <p className="chatError">{error}</p>}
    {chatForm}
    {compact && promptButtons}
  </div>
</section>
```

Important parts:

- `chatHeader`: label and status.
- `messageList`: chat messages.
- `chatError`: only appears when there is an error.
- `chatForm`: input and Send button.
- `promptButtons`: suggested questions.

This line is a conditional render:

```jsx
{error && <p className="chatError">{error}</p>}
```

It means:

If `error` has text, show the error paragraph. Otherwise show nothing.

## 11. The API Route

File: `app/api/career-chat/route.js`

This is the server-side code that talks to OpenRouter.

The browser calls:

```text
/api/career-chat
```

Next.js maps that URL to:

```text
app/api/career-chat/route.js
```

The route exports a `POST` function:

```js
export async function POST(request) {
  ...
}
```

This means the route handles HTTP POST requests.

### Why the API Key Is Safe

The API route checks:

```js
if (!process.env.OPENROUTER_API_KEY) {
  return Response.json(
    { error: "OPENROUTER_API_KEY is missing from the project .env file." },
    { status: 500 }
  );
}
```

`process.env.OPENROUTER_API_KEY` reads from `.env`.

This code runs on the server, not in the browser. That means visitors do not see the API key.

### The Career Context

The route contains a long text block:

```js
const careerContext = `
Namrutha Bogimane Vijaya Kumar is a Seattle-based senior software engineer.
Summary: Senior engineer with 11 years across Oracle, Highspot, Amazon Web Services...
...
`;
```

This acts like the source material for the AI assistant.

The assistant is instructed to answer only from this context:

```js
content: `You are Namrutha Bogimane's career digital twin on her portfolio website.
Answer in first person when appropriate, as Namrutha would in a professional conversation.
Use only the career context below. Do not invent employers, dates, metrics, education, certifications, immigration status, personal details, compensation, or private information.
...
Career context:
${careerContext}`
```

This is called a **system prompt**.

It tells the AI how to behave.

## 12. OpenRouter Integration

The route uses this model by default:

```js
const MODEL = process.env.OPENROUTER_MODEL || "openrouter/free";
const FALLBACK_MODEL = "openai/gpt-oss-120b:free";
```

This means:

- If `.env` has `OPENROUTER_MODEL`, use that.
- Otherwise use `openrouter/free`.
- If needed, there is a fallback model.

The request body looks like this:

```js
function buildOpenRouterRequest(model, messages) {
  return {
    model,
    messages,
    max_tokens: 420,
    temperature: 0.45
  };
}
```

Beginner explanation:

- `model`: which AI model to use.
- `messages`: the prompt and user question.
- `max_tokens`: roughly limits answer length.
- `temperature`: controls creativity. Lower values are more focused.

## 13. Why There Are Two OpenRouter Request Methods

The route has:

```js
requestOpenRouterWithFetch(...)
requestOpenRouterWithCurl(...)
```

Normally, JavaScript uses `fetch` to call APIs:

```js
const response = await fetch("https://openrouter.ai/api/v1/chat/completions", ...)
```

But on this machine, Node's built-in `fetch` had trouble with the local network/proxy setup. The command-line `curl` worked. So the route tries `fetch` first, then falls back to `curl` if `fetch` fails or times out.

That logic is here:

```js
async function requestOpenRouter(model, messages) {
  try {
    return await requestOpenRouterWithFetch(model, messages);
  } catch (error) {
    if (error.message !== "fetch failed" && error.name !== "AbortError") {
      throw error;
    }

    return requestOpenRouterWithCurl(model, messages);
  }
}
```

This is defensive coding. It makes the chat more likely to work in the current local environment.

## 14. Server-Side Timeout

The API route also has timeouts:

```js
const FETCH_TIMEOUT_MS = 8000;
const CURL_TIMEOUT_SECONDS = 25;
```

These prevent the server from waiting forever.

The `fetch` timeout uses `AbortController`:

```js
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
```

The `curl` timeout uses:

```js
"--max-time",
String(CURL_TIMEOUT_SECONDS),
```

This matters because a bad API request should fail clearly instead of leaving the UI stuck.

## 15. Styling With CSS

File: `app/globals.css`

The CSS controls the visual design.

At the top are CSS variables:

```css
:root {
  --ink: #101114;
  --muted: #60646f;
  --paper: #f6f4ee;
  --white: #fffdf8;
  --line: rgba(16, 17, 20, 0.14);
  --acid: #c7ff2e;
  --red: #ff4b3e;
  --black: #08090b;
}
```

Variables let us reuse colors:

```css
.button.primary {
  background: var(--black);
  color: var(--white);
}
```

This is easier to maintain than hardcoding colors everywhere.

### Hero Layout

The hero uses CSS Grid:

```css
.heroGrid {
  align-items: center;
  display: grid;
  gap: clamp(22px, 4vw, 54px);
  grid-template-columns: minmax(0, 0.88fr) minmax(360px, 0.78fr);
}
```

This creates two columns on desktop:

- Intro column
- Chat column

On smaller screens, this changes to one column:

```css
@media (max-width: 900px) {
  .heroGrid {
    grid-template-columns: 1fr;
  }
}
```

This is called **responsive design**.

### Smaller Typography

The headline was made intentionally smaller:

```css
h1 {
  font-size: clamp(2rem, 3.2vw, 3.45rem);
  line-height: 1.08;
  max-width: 590px;
}
```

`clamp()` means:

```text
minimum size, preferred responsive size, maximum size
```

So:

```css
font-size: clamp(2rem, 3.2vw, 3.45rem);
```

means:

- never smaller than `2rem`
- scale with viewport width using `3.2vw`
- never bigger than `3.45rem`

## 16. The Resume Assets

The resume PDF is served from:

```text
public/documents/Namrutha-Bogimane-resume.pdf
```

The homepage links to it:

```jsx
<a className="button" href="/documents/Namrutha-Bogimane-resume.pdf">
  Resume
</a>
```

In Next.js, files under `public/` are available from the site root.

So:

```text
public/documents/Namrutha-Bogimane-resume.pdf
```

becomes:

```text
/documents/Namrutha-Bogimane-resume.pdf
```

## 17. How the Chat Data Flows

Here is the full flow:

```text
User types a question
        |
        v
CareerChat.js handles form submit
        |
        v
fetch("/api/career-chat")
        |
        v
route.js receives the request
        |
        v
route.js adds career context
        |
        v
route.js calls OpenRouter
        |
        v
OpenRouter returns answer
        |
        v
route.js returns JSON to browser
        |
        v
CareerChat.js displays the assistant answer
```

The browser receives JSON like:

```json
{
  "reply": "My strongest skill is architecting and delivering distributed backend systems...",
  "model": "openrouter/free"
}
```

Then the component adds the answer:

```js
setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
```

## 18. Important Beginner Concepts Used Here

### Component

A reusable UI function.

Example:

```js
export default function CareerChat() {
  return <section>...</section>;
}
```

### Props

Inputs passed to a component.

Example:

```jsx
<CareerChat compact />
```

Inside the component:

```js
export default function CareerChat({ compact = false }) {
  ...
}
```

### State

Data that changes while the user interacts with the page.

Example:

```js
const [input, setInput] = useState("");
```

### API Route

A backend endpoint inside the Next.js app.

Example:

```text
app/api/career-chat/route.js
```

### Environment Variable

A secret or config value stored outside the code.

Example:

```js
process.env.OPENROUTER_API_KEY
```

### Responsive Design

CSS that adapts to screen size.

Example:

```css
@media (max-width: 900px) {
  .heroGrid {
    grid-template-columns: 1fr;
  }
}
```

## 19. Detailed Code Review

### What Is Good

The site has a clean separation of responsibilities:

- `page.js` owns content and page structure.
- `CareerChat.js` owns interactive chat UI.
- `route.js` owns the server-side OpenRouter call.
- `globals.css` owns visual styling.

That separation is important. It keeps each file easier to understand.

### Good Pattern: Rendering From Data

The career journey uses data arrays:

```js
const roles = [
  {
    company: "Oracle",
    title: "Senior Member of Technical Staff",
    years: "2023 - Present",
    points: [...]
  }
];
```

Then renders with:

```jsx
{roles.map((role) => (
  <article className="role" key={`${role.company}-${role.years}`}>
    ...
  </article>
))}
```

This is scalable. Adding a new role means adding one object to the array.

### Good Pattern: Server-Side API Key

The OpenRouter key stays here:

```js
process.env.OPENROUTER_API_KEY
```

It is not in `CareerChat.js`, which is important because `CareerChat.js` runs in the browser.

### Good Pattern: Timeouts

Both client and server now have timeouts.

Client:

```js
const timeout = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);
```

Server:

```js
const FETCH_TIMEOUT_MS = 8000;
const CURL_TIMEOUT_SECONDS = 25;
```

This prevents the site from appearing broken forever.

### Tradeoff: Curl Fallback

The `curl` fallback is practical for this machine because Node `fetch` had trouble with networking. But it is not the most elegant long-term architecture.

This code:

```js
return requestOpenRouterWithCurl(model, messages);
```

is useful locally, but for deployment it would be cleaner to rely on `fetch` or a proper proxy-aware HTTP client.

### Tradeoff: Career Context Stored in Code

The AI context is currently hardcoded:

```js
const careerContext = `...`;
```

This is simple and works well for a portfolio. But as the site grows, it may be better to move this to a separate file, JSON object, or CMS-style data source.

## 20. How to Modify the Site

### Change the Main Headline

Edit `app/page.js`:

```jsx
<h1>Senior engineer for cloud, healthcare, and product systems.</h1>
```

### Change the Chat Opening Message

Edit `app/components/CareerChat.js`:

```js
content:
  "Ask me about Namrutha's experience, strengths, projects, technical skills, or role fit."
```

### Add a Skill

Edit `skillGroups` in `app/page.js`:

```js
["Cloud & Infra", "OCI", "AWS", "Kubernetes", "Docker", "Terraform", "CloudFormation"]
```

### Add a Suggested Chat Question

Edit `starterQuestions` in `app/components/CareerChat.js`:

```js
const starterQuestions = [
  "What is Namrutha's strongest engineering profile?",
  "Summarize her cloud and platform experience."
];
```

### Change the AI Model

Add this to `.env`:

```bash
OPENROUTER_MODEL=some/model-name
```

If that is not set, the code uses:

```js
openrouter/free
```

## 21. Five Suggestions for Future Improvements

Based on a self-review, here are five ways the code could be improved:

1. Move portfolio data into separate files.

   Right now, `roles`, `skillGroups`, `metrics`, and `careerContext` are embedded directly in code. Moving them to `data/profile.js` or JSON files would make the site easier to maintain.

2. Replace the curl fallback with a cleaner HTTP client.

   The curl fallback solves the local proxy problem, but a production-quality version should use a proxy-aware Node HTTP client or deployment environment where `fetch` works reliably.

3. Add automated tests for the chat route.

   The API route has important logic: timeouts, fallback behavior, model selection, and error handling. A few tests would make future changes safer.

4. Add streaming responses.

   Instead of waiting for the full AI answer, the chat could stream tokens as they arrive. This would feel faster and more polished.

5. Improve content editing workflow.

   A beginner-friendly next step would be to create one central profile data file for all resume facts. Then both the page and the AI context could be generated from the same source, reducing duplication and avoiding outdated content.

## 22. Final Mental Model

Think of the site as three layers:

```text
Visual layer:
  app/page.js
  app/globals.css

Interactive layer:
  app/components/CareerChat.js

Server/AI layer:
  app/api/career-chat/route.js
  .env
```

The visual layer shows the portfolio.

The interactive layer lets a visitor ask a question.

The server/AI layer protects the API key, adds career context, calls OpenRouter, and returns the answer.

That is the core architecture of this portfolio website.
