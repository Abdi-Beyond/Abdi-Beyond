// The one place to edit skills. After a change, run `node build.mjs` to refresh
// README.md and skills.svg. The page (index.html) reads this file directly.
//
// branch: links renames the "Code" heading for that branch's links.
// skill: { id, name, note, with: [ids it is used alongside], code: [[label, url]] }
const kit = "https://github.com/Abdi-Beyond/go-kit/tree/HEAD/";
const repo = "https://github.com/Abdi-Beyond/";
const certs = "https://cert-3nyl.onrender.com";

globalThis.PROFILE = {
  name: "Abdi",
  stack: [
    ["go", "golang", "Go", "go test -race ./..."],
    ["rust", "tokio", "Rust", "cargo test --workspace"],
    ["docker", "docker", "Docker", "docker build -t payments ."],
    ["kubernetes", "kubernetes", "Kubernetes", "kubectl get pods"],
    ["amazonwebservices", "ec2", "AWS", "aws ec2 describe-instances"],
    ["postgresql", "sql", "PostgreSQL", "SELECT count(*) FROM payments;"],
    ["apachekafka", "kafka", "Kafka", "kafka-topics.sh --list --bootstrap-server broker:9092"],
    ["nginx", "nginx", "NGINX", "nginx -t"],
    ["githubactions", "actions", "GitHub Actions", "gh run list"],
    ["grafana", "prometheus", "Grafana", "rate(http_requests_total[5m])"],
    ["python", "python", "Python", "python -m unittest"],
    ["typescript", "typescript", "TypeScript", "tsc --noEmit"],
  ],
  title: "Backend & DevOps Engineer",
  about: "I build payment systems and APIs in Go and Rust, automate deployments, and scale services on AWS and Kubernetes.",
  place: "Addis Ababa",
  email: "ethioafri2@gmail.com",
  github: "https://github.com/Abdi-Beyond",
  page: "https://abdi-beyond.github.io/Abdi-Beyond/",
};

globalThis.BRANCHES = [
  {
    id: "go",
    name: "Backend in Go",
    light: "#007a99",
    dark: "#4cc3e0",
    skills: [
      { id: "golang", name: "Go", note: "My main language, for services and shared libraries.", with: ["rest", "docker", "dynamodb"], code: [["go-kit", kit]] },
      { id: "rest", name: "REST APIs and microservices", note: "Services with a clean repository pattern between handlers and storage.", with: ["golang", "kong", "nginx"], code: [["HTTP client and responses", kit + "core"]] },
      { id: "gin", name: "Gin", note: "The web framework behind most of my Go APIs, with JWT auth and rate limiting middleware.", with: ["golang", "rest", "iam"], code: [["Middleware", kit + "platform/middleware"]] },
      { id: "grpc", name: "gRPC and Protocol Buffers", note: "Typed calls between internal services, on both the server and client side.", with: ["golang", "rest"] },
      { id: "stripe", name: "Stripe payments", note: "Wallets, recurring billing and webhooks.", with: ["golang", "webhooks", "dynamodb"] },
      { id: "webhooks", name: "Webhooks", note: "Receiving events from other systems and processing them in the background.", with: ["stripe", "sqs"] },
      { id: "kafka", name: "Kafka", note: "Go consumers that process messages from topics.", with: ["golang", "sqs"] },
      { id: "bleve", name: "Bleve search", note: "Full-text search and indexing inside Go services.", with: ["golang", "rest"] },
      { id: "banking", name: "Bank integrations", note: "Connecting to banking and other third-party APIs, with VPN links, gateways and middleware.", with: ["golang", "kong", "rest"] },
    ],
  },
  {
    id: "rust",
    name: "Rust services",
    light: "#b03f12",
    dark: "#f0885a",
    skills: [
      { id: "tokio", name: "Rust and Tokio", note: "Async services and command-line tools.", with: ["axum", "reqwest"] },
      { id: "axum", name: "Axum", note: "Web services in Rust.", with: ["reqwest", "rust-auth"] },
      { id: "reqwest", name: "Reqwest", note: "API integrations with shared connection pooling and timeouts.", with: ["axum"] },
      { id: "rust-auth", name: "Auth middleware", note: "Middleware for authentication and access tokens.", with: ["axum"] },
    ],
  },
  {
    id: "aws",
    name: "AWS",
    light: "#946200",
    dark: "#e8b04a",
    skills: [
      { id: "dynamodb", name: "DynamoDB", note: "Single-table design and transactions.", with: ["golang", "lambda"], code: [["DynamoDB client", kit + "infrastructure/aws/dynamo"]] },
      { id: "sqs", name: "SQS and SNS", note: "Queues and notifications between services, with background workers.", with: ["eventbridge", "lambda", "webhooks"], code: [["SQS client", kit + "infrastructure/aws/sqs"]] },
      { id: "eventbridge", name: "EventBridge", note: "Routing events in event-driven systems.", with: ["sqs", "lambda"] },
      { id: "lambda", name: "Lambda", note: "Serverless functions triggered by HTTP requests, queues and events.", with: ["apigateway", "eventbridge", "sqs", "dynamodb"] },
      { id: "apigateway", name: "API Gateway", note: "HTTP endpoints in front of Lambda functions and services.", with: ["lambda", "iam"] },
      { id: "s3", name: "S3", note: "File storage, with presigned URLs for direct access.", with: ["golang", "iam"], code: [["S3 and presigned URLs", kit + "infrastructure/aws/s3"]] },
      { id: "iam", name: "Cognito and IAM", note: "User sign-in and access control.", with: ["lambda", "s3"], code: [["Cognito client", kit + "infrastructure/aws/cognito"]] },
      { id: "ses", name: "SES", note: "Sending email from background workers.", with: ["sqs", "golang"] },
      { id: "rds", name: "RDS", note: "Managed relational databases.", with: ["sql", "ec2", "dbt"] },
      { id: "ec2", name: "EC2", note: "Servers for backend services and gateways.", with: ["cloudwatch", "rds", "docker"] },
      { id: "amplify", name: "Amplify", note: "Hosting and deploying front ends on AWS.", with: ["react", "iam"] },
      { id: "cloudwatch", name: "CloudWatch", note: "Logs and metrics for AWS workloads.", with: ["ec2", "lambda", "prometheus"] },
    ],
  },
  {
    id: "devops",
    name: "DevOps and monitoring",
    light: "#28713a",
    dark: "#6fce86",
    skills: [
      { id: "docker", name: "Docker", note: "Container images for services, built in stages to keep them small.", with: ["kubernetes", "jenkins", "golang"] },
      { id: "kubernetes", name: "Kubernetes", note: "Running and scaling containers.", with: ["docker", "nginx"] },
      { id: "jenkins", name: "Jenkins", note: "Build and deployment pipelines.", with: ["docker"] },
      { id: "actions", name: "GitHub Actions", note: "Deployment workflows for development and production.", with: ["docker", "jenkins"] },
      { id: "kong", name: "Kong API Gateway", note: "Routing and access control in front of APIs.", with: ["lua", "nginx", "rest", "banking"] },
      { id: "lua", name: "Lua", note: "Custom Kong plugins, including role-based access control.", with: ["kong"] },
      { id: "nginx", name: "NGINX", note: "Reverse proxy and load balancing.", with: ["kong", "kubernetes"] },
      { id: "prometheus", name: "Prometheus, Grafana and Loki", note: "Metrics, logs and dashboards in one place.", with: ["fluentbit", "kubernetes"] },
      { id: "fluentbit", name: "Fluent Bit", note: "Collecting logs and shipping them to CloudWatch.", with: ["prometheus", "cloudwatch"] },
    ],
  },
  {
    id: "data",
    name: "Data, AI and scripting",
    light: "#6d48b0",
    dark: "#b79af0",
    skills: [
      { id: "sql", name: "SQL", note: "Relational databases behind services, including PostgreSQL.", with: ["rds", "dbt"] },
      { id: "airbyte", name: "Airbyte", note: "ETL pipelines that move data between systems.", with: ["sling", "dbt", "sql"] },
      { id: "sling", name: "Sling CLI", note: "Moving data between databases and files from the command line.", with: ["airbyte", "sql"] },
      { id: "dbt", name: "dbt", note: "Transforming data in the database with versioned SQL models.", with: ["sql", "airbyte", "sling"] },
      { id: "llm", name: "LLM integrations", note: "Calling AI models from Go services, with the provider kept behind an adapter.", with: ["golang", "rest"] },
      { id: "python", name: "Python and Bash", note: "Scripts and automation.", with: ["sql", "jenkins"] },
    ],
  },
  {
    id: "web",
    name: "TypeScript and JavaScript",
    light: "#b02f6b",
    dark: "#f088b6",
    skills: [
      { id: "typescript", name: "TypeScript", note: "Node.js APIs and front-end projects, from the Udacity Full Stack JavaScript program.", with: ["javascript", "rest"], code: [["Storefront backend", repo + "Build-A-Storefront-Backend"], ["MyStore", repo + "MyStore-Udacity_Project_3"]] },
      { id: "react", name: "React and Tailwind CSS", note: "Front ends for my own projects.", with: ["typescript", "javascript"] },
      { id: "javascript", name: "JavaScript", note: "Browser interfaces, including this page.", with: ["typescript"], code: [["This page", repo + "Abdi-Beyond"]] },
    ],
  },
  {
    id: "certs",
    name: "Certifications",
    links: "Certificate",
    light: "#3f5bb8",
    dark: "#93abf7",
    skills: [
      { id: "saa", name: "AWS Solutions Architect, Associate", note: "AWS certification, earned February 2024 and valid until February 2027.", with: ["dynamodb", "ec2", "iam"], code: [["View certificates", certs]] },
      { id: "practitioner", name: "AWS Cloud Practitioner", note: "AWS certification, earned October 2023.", with: ["ec2", "s3"], code: [["View certificates", certs]] },
      { id: "alx", name: "ALX programs", note: "Software Engineering, 12 months with a back-end specialization, and Cloud Computing, 6 months.", with: ["python", "ec2"], code: [["View certificates", certs]] },
      { id: "helsinki", name: "DevOps with Docker", note: "University of Helsinki course, 3 ECTS credits.", with: ["docker"], code: [["View certificates", certs]] },
      { id: "udacity", name: "Full Stack JavaScript Developer", note: "Udacity Nanodegree, completed February 2023.", with: ["typescript", "javascript"], code: [["View certificates", certs]] },
    ],
  },
];
