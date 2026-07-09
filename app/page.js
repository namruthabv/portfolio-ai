import CareerChat from "./components/CareerChat";

const roles = [
  {
    company: "Oracle",
    title: "Senior Member of Technical Staff",
    years: "2023 - Present",
    theme: "Federal healthcare cloud, security architecture, platform reliability",
    points: [
      "Architected FedRAMP-grade segmented cloud environments across WAF, load balancers, firewalls, Kubernetes ingress, OKE clusters, and database layers.",
      "Led migration of 20+ EHR applications and services to Oracle Cloud Infrastructure, supporting 1,200+ daily transactional EHR messages.",
      "Built Python automated testing for HIE endpoints and FHIR resources, raising end-to-end coverage from ~40% to 85%+.",
      "Reduced incident MTTR from ~45 minutes to under 15 minutes through OCI logging, audit pipelines, and platform observability."
    ]
  },
  {
    company: "Upstart",
    title: "Senior Software Engineer",
    years: "2022 - 2023",
    theme: "Fintech event processing, security workflows, data pipelines",
    points: [
      "Built Kafka event-processing pipelines that improved application error detection and powered event-log collection across multiple services.",
      "Owned a document request-reason service with Ruby backend and React admin UI, improving downstream ML model efficiency and reducing manual review.",
      "Shipped jobs syncing 50K+ application records per day to Salesforce with 99.5%+ delivery reliability."
    ]
  },
  {
    company: "Highspot",
    title: "SDE2",
    years: "2020 - 2022",
    theme: "Enterprise SaaS engineering, product systems, full-stack delivery",
    points: [
      "Delivered production SaaS features across backend and frontend surfaces for high-scale customer workflows.",
      "Worked across product, design, and engineering to ship reliable functionality in a fast-moving enterprise environment."
    ]
  },
  {
    company: "Amazon Web Services",
    title: "Software Development Engineer",
    years: "2018 - 2020",
    theme: "Cloud networking, region build automation, infrastructure monitoring",
    points: [
      "Developed modules for link-failure detection in data center networks and owned operational on-call responsibilities.",
      "Reduced latency in new-region network builds with CloudFormation automation and infrastructure validation.",
      "Implemented monitoring solutions for network infrastructure reliability."
    ]
  },
  {
    company: "Techwave International",
    title: "Software Developer Intern",
    years: "2017 - 2018",
    theme: "Healthcare search, NLP metadata, AWS deployment",
    points: [
      "Built an Elasticsearch engine across five immunology databases with metadata, mapping schemas, NLP, and terminology-server integration.",
      "Developed Docker images and deployed microservices on AWS EC2."
    ]
  },
  {
    company: "Subex",
    title: "Software Engineer",
    years: "2013 - 2016",
    theme: "Telecom product engineering, subscription systems, performance tuning",
    points: [
      "Built Spring Boot and Java microservices for subscription management, plus modern UI components in Rails and React.",
      "Introduced Redis caching and SQL partitioning/indexes that improved large-table performance.",
      "Mentored interns, led reviews, and delivered test coverage with TDD, Jenkins, and agile delivery practices."
    ]
  }
];

const skillGroups = [
  ["Languages", "Ruby", "Java", "Python", "JavaScript / TypeScript", "Kotlin", "Shell"],
  ["Backend", "Rails", "Spring Boot", "Flask", "Kafka", "REST", "gRPC", "State machines"],
  ["Cloud & Infra", "OCI", "AWS", "Kubernetes", "Docker", "Terraform", "CloudFormation"],
  ["Data", "Oracle", "MySQL", "MongoDB", "Redis", "Solr", "Cassandra", "Elasticsearch"],
  ["Observability", "Prometheus", "Grafana", "Datadog", "Splunk", "EFK", "OCI Logging"],
  ["Leadership", "Architecture", "Mentoring", "Design reviews", "Incident response", "Security remediation"]
];

const metrics = [
  ["11+", "years engineering distributed systems"],
  ["50K+", "records/day in reliable data pipelines"],
  ["85%+", "end-to-end platform test coverage"],
  ["<15m", "incident MTTR after observability work"]
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Namrutha Bogimane home">
          <span>NB</span>
          <strong>Namrutha Bogimane</strong>
        </a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#work">Proof</a>
          <a href="#digital-twin">AI Twin</a>
          <a href="#portfolio">Portfolio</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">Seattle-based senior software engineer</p>
            <h1>Cloud architecture with production nerve.</h1>
            <p className="lede">
              I build secure, observable, high-throughput platforms for healthcare,
              fintech, enterprise SaaS, and cloud networking. My lane is the hard
              middle: architecture, delivery, reliability, and the engineering
              judgment to keep systems moving after launch.
            </p>
            <div className="heroActions" aria-label="Primary links">
              <a className="button primary" href="mailto:namruthabogimanev@gmail.com">
                Contact
              </a>
              <a className="button" href="https://www.linkedin.com/in/namruthabv">
                LinkedIn
              </a>
              <a className="button" href="/documents/Namrutha-Bogimane-resume.pdf">
                Resume
              </a>
            </div>
          </div>

          <div className="architecturePanel" aria-label="Cloud platform architecture visual">
            <div className="panelTop">
              <span>Production Platform</span>
              <small>Secure delivery map</small>
            </div>
            <div className="architectureMap">
              <div className="mapLine horizontal" />
              <div className="mapLine vertical" />
              <div className="mapLine diagonalOne" />
              <div className="mapLine diagonalTwo" />
              <div className="archNode primaryNode">
                <strong>Reliability</strong>
                <span>MTTR &lt; 15m</span>
              </div>
              <div className="archNode nodeCloud">Cloud</div>
              <div className="archNode nodeData">Data</div>
              <div className="archNode nodeSecurity">Security</div>
              <div className="archNode nodeDelivery">Delivery</div>
            </div>
            <div className="panelStats">
              <div>
                <strong>85%+</strong>
                <span>coverage</span>
              </div>
              <div>
                <strong>50K+</strong>
                <span>records/day</span>
              </div>
              <div>
                <strong>FedRAMP</strong>
                <span>grade cloud</span>
              </div>
            </div>
          </div>
        </div>
        <div className="metrics">
          {metrics.map(([value, label]) => (
            <div className="metric" key={value}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section twoColumn">
        <div>
          <p className="eyebrow">About</p>
          <h2>Enterprise rigor, builder energy.</h2>
        </div>
        <div className="bodyCopy">
          <p>
            I am a self-motivated engineer who likes learning fast, applying new
            technology carefully, and turning ambiguous platform problems into
            working systems. My work spans federal healthcare cloud migration,
            AWS networking, fintech data pipelines, enterprise SaaS, and product
            engineering.
          </p>
          <p>
            I lead projects end-to-end from spec through launch and on-call,
            with a bias toward clear architecture, measurable reliability, and
            strong cross-team execution.
          </p>
        </div>
      </section>

      <section id="work" className="section proofBand">
        <div className="proofCopy">
          <p className="eyebrow">Technical profile</p>
          <h2>Backend depth with cloud, data, and observability range.</h2>
          <p>
            The through-line is systems ownership: design the path, ship the
            service, instrument the failure modes, and leave the team with a
            platform that is easier to run.
          </p>
        </div>
        <div className="skillMatrix">
          {skillGroups.map(([group, ...items]) => (
            <div className="skillRow" key={group}>
              <strong>{group}</strong>
              <div>
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="journey" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Career journey</p>
          <h2>From product foundations to regulated cloud platforms.</h2>
        </div>
        <div className="timeline">
          {roles.map((role) => (
            <article className="role" key={`${role.company}-${role.years}`}>
              <div className="roleMeta">
                <span>{role.years}</span>
                <strong>{role.company}</strong>
                <em>{role.title}</em>
              </div>
              <div className="roleBody">
                <h3>{role.theme}</h3>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CareerChat />

      <section className="section resumeStrip">
        <div>
          <p className="eyebrow">Resume snapshot</p>
          <h2>Current positioning, in one page.</h2>
          <p>
            Senior engineer with production experience across Oracle, Highspot,
            AWS, and Upstart, focused on backend platforms, cloud infrastructure,
            distributed systems, and reliability.
          </p>
        </div>
        <a className="resumePreview" href="/documents/Namrutha-Bogimane-resume.pdf">
          <img src="/images/resume-preview.png" alt="Resume preview" />
        </a>
      </section>

      <section id="portfolio" className="section portfolioCallout">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2>Project archive coming next.</h2>
          <p>
            This site is ready for deeper case studies: healthcare cloud
            migration, observability programs, event pipelines, network
            automation, and product systems.
          </p>
        </div>
        <div className="portfolioLinks">
          <a className="button primary" href="https://namruthabv.github.io/">
            Existing portfolio
          </a>
          <a className="button" href="mailto:namruthabogimanev@gmail.com">
            Start a conversation
          </a>
        </div>
      </section>
    </main>
  );
}
