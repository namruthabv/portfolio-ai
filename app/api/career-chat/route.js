const MODEL = process.env.OPENROUTER_MODEL || "openrouter/free";
const FALLBACK_MODEL = "openai/gpt-oss-120b:free";
const FETCH_TIMEOUT_MS = 8000;
const CURL_TIMEOUT_SECONDS = 25;

export const runtime = "nodejs";

const careerContext = `
Namrutha Bogimane Vijaya Kumar is a Seattle-based senior software engineer.
Summary: Senior engineer with 11 years across Oracle, Highspot, Amazon Web Services, Upstart, Techwave International, and Subex. She ships backend and full-stack systems across healthcare, fintech, enterprise SaaS, and cloud networking. She is deep in Ruby, Java, Python, distributed systems, Kafka, Kubernetes, multi-region AWS and OCI. She leads projects end-to-end from spec through launch and on-call, and mentors engineers across globally distributed teams.

Current role:
- Oracle, Senior Member of Technical Staff / Senior Software Engineer, Apr 2023 - present, Seattle.
- Federal IHS healthcare platform focused on cloud migration, security architecture, and platform reliability.
- Architected and delivered a FedRAMP-grade segmented secure cloud environment across WAF, load balancer, network firewall, Kubernetes ingress, OKE cluster, and database layers.
- Led migration of 20+ EHR applications and services from Tanzu to Oracle Cloud Infrastructure, supporting 1,200+ daily transactional EHR messages.
- Built Python automated testing for HIE endpoints validating FHIR resources including Patient, Encounter, Observation, Immunization, AllergyIntolerance, and DocumentReference.
- Raised end-to-end test coverage from ~40% to 85%+.
- Implemented OCI logging and audit pipelines using Griffin agents, reducing incident MTTR from ~45 minutes to under 15 minutes.
- Drove platform reliability, modernization, security remediation, RabbitMQ/logging framework evaluations, Kubernetes cluster upgrades, design review, documentation, and mentoring.

Previous roles:
- Upstart, Senior Software Engineer, Mar 2022 - Apr 2023, lending platform backend, event processing, security, and data pipelines.
- Built Kafka event-processing pipeline improving application error detection by 12%.
- Owned document-request-reason service with Ruby backend and React admin UI, improving downstream ML-model efficiency by 5% and reducing manual review.
- Shipped background jobs syncing 50K+ application records per day to Salesforce with 99.5%+ delivery reliability.
- Led and mentored 2 engineers through an internal user-application validation tool enforcing information-security requirements.
- Highspot, SDE2, Oct 2020 - Mar 2022, enterprise SaaS engineering and full-stack product delivery.
- Amazon Web Services, SDE, Aug 2018 - Oct 2020, AWS Networking. Built modules for link-failure detection in data center networks, handled on-call, improved customer experience by reducing latency to build new network regions, automated validation of network region builds using CloudFormation, and implemented monitoring for network infrastructure.
- Techwave International, Software Developer Intern, Sep 2017 - Aug 2018. Built Elasticsearch engine across five immunology databases, developed metadata and mapping schema with NLP and terminology server, built Docker images, and deployed microservices on AWS EC2.
- Subex Limited, Software Engineer, Sep 2013 - Jul 2016. Built Spring Boot Java microservice for subscription management; built UI components using Rails and React; built Redis caching; built validation and internationalization framework; used agile, scrum, TDD, SVN, Jenkins; optimized SQL with partitioning indexes for ~10% performance improvement; collaborated with product management; mentored interns; achieved about 80% code coverage.

Technical skills:
- Languages: Ruby, Java, Python, JavaScript / TypeScript, Kotlin, Shell, HTML, CSS.
- Backend: Rails, Padrino/Sinatra, Spring Boot, Flask, Kafka, REST, gRPC, state machines, Sidekiq/background jobs.
- Frontend: Vue 3 production, React working, HTML/CSS, TailwindCSS learning.
- Data: Oracle, MySQL, advanced SQL, indexing, partitioning, MongoDB, Redis, Solr, Cassandra, Elasticsearch.
- Cloud and infra: AWS Solutions Architect Associate, Oracle Cloud Infrastructure, Kubernetes OKE/EKS, Docker, Terraform, CloudFormation, Jenkins.
- Observability: Prometheus, Grafana, Datadog, Splunk, EFK, OCI Logging, on-call and incident response.
- Practices: project leadership, mentoring, design reviews, cross-team collaboration, microservices, distributed systems, CI/CD, security remediation.

Education and credentials:
- University of Houston-Clear Lake, Master's Degree in Computer Science, 2016 - 2018.
- Bangalore University, Bachelor of Engineering in Computer Science, 2009 - 2013.
- AWS Certified Solutions Architect - Associate.
- Languages: English full professional, Kannada native/bilingual, Hindi professional working.

Contact links:
- Email: namruthabogimanev@gmail.com
- LinkedIn: https://www.linkedin.com/in/namruthabv
- Portfolio: https://namruthabv.github.io/
`;

function normalizeMessages(messages) {
  if (!Array.isArray(messages)) {
    return [];
  }

  return messages
    .filter((message) => message && ["user", "assistant"].includes(message.role))
    .slice(-10)
    .map((message) => ({
      role: message.role,
      content: String(message.content || "").slice(0, 1200)
    }));
}

function readReply(payload) {
  const content = payload?.choices?.[0]?.message?.content;

  if (typeof content === "string") {
    return content.trim();
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : part?.text || ""))
      .join("")
      .trim();
  }

  return "";
}

function buildOpenRouterRequest(model, messages) {
  return {
    model,
    messages,
    max_tokens: 420,
    temperature: 0.45
  };
}

async function parseOpenRouterResponse(response, payload) {
  if (!response.ok) {
    const message = payload?.error?.message || payload?.message || `OpenRouter request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  const reply = readReply(payload);

  if (!reply) {
    throw new Error("OpenRouter returned an empty response.");
  }

  return reply;
}

async function requestOpenRouterWithFetch(model, messages) {
  const requestBody = buildOpenRouterRequest(model, messages);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "Namrutha Bogimane Portfolio"
    },
    body: JSON.stringify(requestBody),
    signal: controller.signal
  }).finally(() => clearTimeout(timeout));

  const payload = await response.json().catch(() => ({}));
  return parseOpenRouterResponse(response, payload);
}

async function requestOpenRouterWithCurl(model, messages) {
  const { spawn } = await import("node:child_process");
  const requestBody = JSON.stringify(buildOpenRouterRequest(model, messages));

  const curlQuote = (value) => String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const curlConfig = [
    'url = "https://openrouter.ai/api/v1/chat/completions"',
    'request = "POST"',
    `header = "Authorization: Bearer ${curlQuote(process.env.OPENROUTER_API_KEY)}"`,
    'header = "Content-Type: application/json"',
    'header = "HTTP-Referer: http://localhost:3000"',
    'header = "X-Title: Namrutha Bogimane Portfolio"',
    `data-raw = "${curlQuote(requestBody)}"`
  ].join("\n");

  const result = await new Promise((resolve, reject) => {
    const child = spawn("curl", [
      "-sS",
      "--fail-with-body",
      "--max-time",
      String(CURL_TIMEOUT_SECONDS),
      "--config",
      "-"
    ], {
      stdio: ["pipe", "pipe", "pipe"]
    });
    let stdout = "";
    let stderr = "";

    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      resolve({ code, stdout, stderr });
    });
    child.stdin.end(curlConfig);
  });

  let payload = {};

  try {
    payload = JSON.parse(result.stdout || "{}");
  } catch {
    const error = new Error(result.stderr || "OpenRouter returned a non-JSON response.");
    error.status = 502;
    throw error;
  }

  if (result.code !== 0) {
    const message =
      payload?.error?.message || payload?.message || result.stderr || "OpenRouter curl request failed.";
    const error = new Error(message);
    error.status = payload?.error?.code || 502;
    throw error;
  }

  const reply = readReply(payload);

  if (!reply) {
    throw new Error("OpenRouter returned an empty response.");
  }

  return reply;
}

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

export async function POST(request) {
  if (!process.env.OPENROUTER_API_KEY) {
    return Response.json(
      { error: "OPENROUTER_API_KEY is missing from the project .env file." },
      { status: 500 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const userMessages = normalizeMessages(body.messages);
  const latestUserQuestion = [...userMessages].reverse().find((message) => message.role === "user")?.content;

  if (!latestUserQuestion) {
    return Response.json({ error: "Send a career question to start the chat." }, { status: 400 });
  }

  const messages = [
    {
      role: "system",
      content: `You are Namrutha Bogimane's career digital twin on her portfolio website.
Answer in first person when appropriate, as Namrutha would in a professional conversation.
Use only the career context below. Do not invent employers, dates, metrics, education, certifications, immigration status, personal details, compensation, or private information.
If a question asks for something outside the provided career context, say you do not have that information and offer to answer from resume/profile context.
Keep answers concise, specific, and recruiter/hiring-manager friendly. Use bullets when helpful.

Career context:
${careerContext}`
    },
    {
      role: "user",
      content: latestUserQuestion
    }
  ];

  try {
    const reply = await requestOpenRouter(MODEL, messages);
    return Response.json({ reply, model: MODEL });
  } catch (primaryError) {
    if (MODEL !== FALLBACK_MODEL && [400, 404, 429, 503].includes(primaryError.status)) {
      try {
        const reply = await requestOpenRouter(FALLBACK_MODEL, messages);
        return Response.json({ reply, model: FALLBACK_MODEL });
      } catch (fallbackError) {
        return Response.json({ error: fallbackError.message }, { status: fallbackError.status || 502 });
      }
    }

    return Response.json({ error: primaryError.message }, { status: primaryError.status || 502 });
  }
}
