KINDORA

AI-Powered Community Assistance & Winter Support Platform

<p align="center">
  <strong>Turning Community Needs into Coordinated Acts of Kindness.</strong>
</p><p align="center">
  Built for <strong>Winter Hacks 2026</strong> · WeMakeDevs × AWS Builder Center
</p><p align="center">
  <img src="https://img.shields.io/badge/Event-Winter%20Hacks%202026-blue" alt="Winter Hacks 2026" />
  <img src="https://img.shields.io/badge/Domain-Community%20Impact-green" alt="Community Impact" />
  <img src="https://img.shields.io/badge/AI-Amazon%20Bedrock-orange" alt="Amazon Bedrock" />
  <img src="https://img.shields.io/badge/Status-Hackathon%20Project-purple" alt="Hackathon Project" />
</p>

#  KINDORA

### AI-Powered Community Assistance & Winter Support Platform

**Turning Community Needs into Coordinated Acts of Kindness.**

Built for **Winter Hacks 2026** · WeMakeDevs × AWS Builder Center

---

## 1. Project Overview

Winter brings increased demand for essential supplies, particularly blankets, warm clothing, food and community assistance. At the same time, individuals, restaurants, local organisations and volunteers may have resources they are willing to contribute but lack a coordinated way to identify needs and organise support.

**KINDORA** is a community assistance platform designed to connect people who need help with people who can provide it.

The platform explores how natural-language request processing, mission generation and contributor matching can help organise community assistance through a unified workflow.

Rather than depending on a single donor or volunteer to fulfil an entire request, KINDORA enables multiple contributors to participate in smaller activities.

Its central concept is the **Kindness Chain: One community need, multiple coordinated contributions, one collective outcome.**

## 2. Problem Statement

Community assistance is often fragmented across informal groups, individual donations and disconnected volunteer networks.

This creates several challenges:

- People in need may not know where to find assistance.
- Donors may struggle to discover relevant community requests.
- Large community requirements can be difficult for one contributor to fulfil.
- Surplus food and unused winter essentials may go unshared.
- Volunteers and local service providers may lack a coordinated way to participate.
- Coordinating collection, distribution and transportation can require additional effort.

KINDORA explores a unified approach to request creation, contribution matching and community mission coordination.

## 3. Our Solution

KINDORA introduces a community-support workflow in which a user can describe a requirement and organise it into smaller helping activities.

The current frontend prototype uses a rule-based request parser to identify supported items, quantities, urgency and location information.

The identified requirements can be organised into different community-support categories:

- **Donations:** Blankets, jackets, food and other essentials.
- **Food sharing:** Connecting surplus food providers with community meal requirements.
- **Volunteering:** Collection, sorting and distribution assistance.
- **Paid tasks:** Local transportation and delivery opportunities.

The platform also includes a contributor-matching mechanism that ranks suitable sample providers based on predefined matching factors.

## 4. Core Innovation – The Kindness Chain

The Kindness Chain is the central concept behind KINDORA.

Consider a community centre requesting:

- 50 blankets
- 80 meals
- Volunteers for distribution
- Transportation assistance

Instead of treating this as one large requirement, the platform demonstrates how it can be divided into smaller activities.

| Community requirement | Potential contributor |
|---|---|
| Blanket collection | Individual donors |
| Meal contribution | Restaurants and food providers |
| Collection and sorting | Volunteers |
| Transportation | Local paid-task providers |

Each activity represents a different opportunity to contribute towards the original community requirement.

This approach encourages collective participation instead of depending on one individual to fulfil an entire request.

## 5. Key Features

### 5.1 Make a Wish – Need-to-Mission Processing

Provides an interface for describing community requirements in natural language.

The current frontend implementation uses predefined keyword-based rules to identify supported information, including:

- Request summary
- Urgency level
- Location information
- Required items and quantities
- Mission categories
- Individual actionable missions

The repository also contains a separate AI service layer with mock and Amazon Bedrock processing implementations.

### 5.2 Smart Kindness Matching

A weighted matching algorithm ranks potential contributors for community missions.

The matching model considers four factors:

| Factor | Weight |
|---|---:|
| Category compatibility | 40% |
| Geographic proximity | 30% |
| Availability | 20% |
| Reliability and capacity | 10% |

The matching score is calculated using:

\[
\begin{aligned}
S={}&(C\times0.40)+(D\times0.30)\\
&+(A\times0.20)+(R\times0.10)
\end{aligned}
\]

Where:

- C = Category compatibility
- D = Distance score
- A = Availability score
- R = Reliability and capacity score

The distance calculation uses the Haversine formula when location coordinates are available.

The current demonstration uses predefined sample contributor information rather than live contributor discovery.

### 5.3 Community Wish Board

A shared interface where users can explore community requirements and view available requests.

### 5.4 Warmth Exchange

A winter-essential sharing concept connecting people with additional winter supplies to individuals or communities requiring them.

Examples include:

- Blankets
- Jackets
- Sweaters
- Warm clothing
- Shoes

### 5.5 Leftover Legends

A community food-sharing concept focused on connecting surplus food providers with people requiring meals.

### 5.6 FestiveHands

Introduces the concept of local paid assistance tasks, including transportation, collection and delivery.

It distinguishes paid assistance from voluntary contributions.

### 5.7 Volunteer Connect

Provides opportunities for individuals to participate in community activities involving collection, sorting and distribution.

### 5.8 Donation and Mission Tracking

The frontend demonstration includes contribution and mission-related workflows that allow users to explore and update the progress of community activities.

## 6. System Architecture

KINDORA's repository contains two separate implementation paths: a self-contained frontend demonstration and a modular AI integration layer.

### A. Frontend Demonstration

```text
             COMMUNITY USER
                    |
                    v
            KINDORA WEB UI
                    |
                    v
           REQUEST PROCESSING
                    |
                    v
           RULE-BASED PARSER
                    |
                    v
          STRUCTURED REQUIREMENTS
                    |
                    v
            MISSION GENERATION
                    |
                    v
           MATCHING ALGORITHM
                    |
                    v
          RANKED SAMPLE HELPERS
                    |
                    v
          COMMUNITY WORKFLOWS
                    |
                    v
          BROWSER LOCALSTORAGE
```

The frontend contains its own demonstration logic and uses browser LocalStorage for demo data persistence.

### B. Separate AI Integration Layer

```text
              AI SERVICE
                  |
          +-------+-------+
          |               |
          v               v
       MOCK AI       BEDROCK AI
          |               |
          v               v
    RULE-BASED       AMAZON
     PROCESSING      BEDROCK
          |               |
          +-------+-------+
                  |
                  v
          STRUCTURED OUTPUT
```

The AI service layer provides a common request-processing interface with separate mock and Bedrock implementations.

**Implementation note:** The AI integration modules are present separately in the repository. They are not currently connected to the frontend's request-processing workflow.

### C. Separate Backend

The repository also contains a Node.js and Express backend with REST API routes for users, requests, donations and missions.

Its current data stores use in-memory Maps. The backend is separate from the frontend demonstration and does not currently provide its storage layer.

## 7. Technology Stack

| Category | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Frontend storage | Browser LocalStorage |
| Backend | Node.js, Express.js |
| API validation | Express Validator |
| Authentication | JWT, bcryptjs |
| Security middleware | Helmet, CORS |
| AI service layer | JavaScript |
| AI integration | Amazon Bedrock adapter |
| AWS SDK | AWS SDK for JavaScript |
| AI fallback | Rule-based parser |
| Matching algorithm | JavaScript |
| Geographic calculation | Haversine formula |
| Version control | Git and GitHub |

## 8. Amazon Bedrock Integration

Amazon Bedrock is the cloud AI integration target included in KINDORA.

The repository contains a separate Bedrock adapter implemented using the AWS SDK for JavaScript and the Bedrock Runtime Converse API.

The adapter is configured for the Claude 3 Haiku model:

`anthropic.claude-3-haiku-20240307-v1:0`

The AI service layer is designed to support two processing modes:

**Mock Mode**

Uses local rule-based request processing for development and demonstration.

**Bedrock Mode**

Uses the Amazon Bedrock adapter to send natural-language requests to the configured model and process its response.

This modular design separates request-processing logic from the selected AI provider.

**Current implementation status:** The Bedrock adapter and configuration are present in the repository. A successful live AWS connection and end-to-end integration with the frontend have not been established in this submitted version.

## 9. AI Implementation

The repository separates AI request-processing responsibilities into individual JavaScript modules.

### Request Processing Design

1. A user provides a community requirement.
2. The selected AI service receives the request.
3. The configured parser processes the input.
4. The processing layer produces structured request information.
5. Required items, quantities and mission information are identified.
6. Contributor matching can be applied to the resulting missions.

### Illustrative Structured Output

The following is an example of the intended structured request format:

```json
{
  "summary": "Winter support required for a community centre",
  "urgency": "high",
  "items": [
    {
      "name": "Blankets",
      "category": "warmth",
      "quantity": 50
    }
  ],
  "missions": [
    {
      "type": "donation",
      "module": "Warmth Exchange",
      "title": "Collect winter blankets",
      "needs": "Blankets",
      "quantity": 50
    }
  ]
}
```

*Illustrative example of structured request data, not a claim of a live Bedrock response.*

### AI Module Responsibilities

| File | Responsibility |
|---|---|
| `aiService.js` | Unified AI request-processing interface |
| `mockAI.js` | Local rule-based request parser |
| `bedrockAI.js` | Amazon Bedrock integration adapter |
| `config.js` | AI mode, model and AWS region configuration |
| `matching.js` | Contributor scoring and matching |

## 10. Matching Algorithm

KINDORA uses a weighted scoring approach to rank potential contributors.

The overall score is calculated as:

\[
\begin{aligned}
\text{Match Score}={}&(C\times0.40)\\
&+(D\times0.30)\\
&+(A\times0.20)\\
&+(R\times0.10)
\end{aligned}
\]

Where each factor is normalised before calculating the final score.

The distance calculation uses the Haversine formula:

\[
a=\sin^2\left(\frac{\Delta lat}{2}\right)
\]

\[
+\cos(lat_1)\cos(lat_2)
\sin^2\left(\frac{\Delta lng}{2}\right)
\]

\[
d=2R\arcsin(\sqrt a)
\]

Where:

- \(lat_1, lat_2\) represent the latitudes.
- \(\Delta lat\) represents the latitude difference.
- \(\Delta lng\) represents the longitude difference.
- \(R\) represents the Earth's radius.
- \(d\) represents the calculated distance.

The matching implementation evaluates available contributor information and ranks suitable candidates.

## 11. Getting Started

### Prerequisites

- Git
- Node.js
- npm
- A modern web browser

### Clone the Repository

```bash
git clone https://github.com/khushi1911/Amazon_Winter_Hack.git
```

Navigate into the project:

```bash
cd Amazon_Winter_Hack
```

### Run the Frontend Demonstration

Open the following file in a modern browser:

```text
Kindora.html
```

The frontend demonstration can be explored without connecting to a live AWS service or starting the separate Express backend.

### Run the Separate Express Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure the required environment variables according to the backend configuration.

Example:

```env
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Start the development server:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

The backend runs locally on:

```text
http://localhost:5000
```

### Amazon Bedrock Configuration

The separate Bedrock adapter requires:

- An AWS account.
- Appropriate AWS credentials and IAM permissions.
- Access to the configured Bedrock model.
- The AWS region in which the model is available.

Example configuration:

```env
AI_MODE=mock
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=anthropic.claude-3-haiku-20240307-v1:0
```

For the Bedrock integration, the required SDK dependency is:

```bash
npm install @aws-sdk/client-bedrock-runtime
```

The Bedrock adapter can be configured using:

```env
AI_MODE=bedrock
```

Valid AWS credentials and model access are required for an actual Bedrock request.

Never commit AWS credentials, access keys or other secrets to the public repository.

## 12. Project Structure

```text
Amazon_Winter_Hack/
│
├── Kindora.html
│
├── aiService.js
├── mockAI.js
├── bedrockAI.js
├── config.js
├── matching.js
│
├── backend/
│   ├── package.json
│   └── src/
│       ├── server.js
│       │
│       ├── controllers/
│       │   ├── donationController.js
│       │   ├── missionController.js
│       │   ├── requestController.js
│       │   └── userController.js
│       │
│       ├── routes/
│       │   ├── donationRoutes.js
│       │   ├── missionRoutes.js
│       │   ├── requestRoutes.js
│       │   └── userRoutes.js
│       │
│       ├── middleware/
│       │   └── authMiddleware.js
│       │
│       └── data/
│           ├── donationStore.js
│           ├── missionStore.js
│           ├── requestStore.js
│           └── userStore.js
│
└── README.md
```

## 13. Current Implementation and Limitations

KINDORA is a hackathon prototype demonstrating a community-support workflow.

The current implementation has the following scope:

- The frontend uses rule-based request processing.
- Contributor matching uses predefined sample provider information.
- The frontend uses browser LocalStorage for demo data.
- The separate Express backend uses in-memory Maps.
- The backend and frontend demonstration are not currently connected.
- The Amazon Bedrock adapter exists as a separate integration module and has not been verified as a live end-to-end frontend integration.
- AWS cloud deployment and persistent AWS infrastructure are not included in the submitted implementation.

These limitations provide opportunities for further development and integration.

## 14. Expected Community Impact

KINDORA aims to encourage community participation through coordinated assistance.

| Area | Intended contribution |
|---|---|
| Winter assistance | Better coordination of blanket and warm clothing contributions |
| Food sharing | Coordination of surplus food contributions |
| Volunteering | Easier organisation of community-help activities |
| Local opportunities | Visibility of temporary paid assistance tasks |
| Resource utilisation | More effective coordination of available donations |
| Community coordination | Multiple contributors working towards one requirement |

Potential evaluation metrics include:

- Number of requests created and fulfilled.
- Number of donations pledged.
- Number of missions completed.
- Volunteer participation.
- Food contributions coordinated.

These metrics can be used to assess actual platform activity as the implementation develops.

## 15. Security and Responsible Use

KINDORA considers responsible community participation an important part of its design.

Key considerations include:

- Avoid exposing personal information unnecessarily.
- Do not publish sensitive information about people requesting assistance.
- Keep AWS credentials outside source control.
- Use appropriate IAM permissions for cloud integrations.
- Clearly distinguish paid tasks from voluntary work.
- Obtain consent before publishing photographs or personal stories.
- Treat contributor matching as recommendations rather than guaranteed verification of trustworthiness.

## 16. Future Scope

Potential improvements include:

- Connecting the frontend with the separate Express backend.
- Completing and testing the live Amazon Bedrock integration.
- AWS Lambda for serverless request processing.
- Amazon API Gateway for managed API endpoints.
- Amazon DynamoDB for persistent request and contribution records.
- Amazon S3 for consent-based media storage.
- Amazon Cognito for authentication and user management.
- Amazon SNS for notifications.
- Location-aware contributor discovery.
- Verified community organisations.
- Analytics for request fulfilment and contribution trends.
- Expansion into summer, monsoon and other seasonal community-support initiatives.

These are proposed extensions and are not claimed as implemented services in the current prototype.

## 17. Hackathon Submission

**Event:** Winter Hacks 2026

**Organised by:** WeMakeDevs

**In collaboration with:** AWS Builder Center

**Project:** KINDORA – AI-Powered Community Assistance & Winter Support Platform

**GitHub Repository:**  
https://github.com/khushi1911/Amazon_Winter_Hack

**Demo Video:** [(https://youtu.be/gMo07VwaFfk?si=Nbfy3b79w5DfXbBe)]

## 18. Team

**Team Name:** [frostbytes]

| Team Member | Contribution |
|---|---|
| Bibi Khudaijatul Kubra | Frontend/UI|
| Janvi Sharma | Backend/database |
| Hansika Sinha | Al and smart matching |
| Khushi Kumari | Maps, integrations and testing |

## 19. Tools and Acknowledgements

**AI-assisted development tools:**   
⁠•⁠  Language: Python, html
•⁠  ⁠Data Processing: Pandas, NumPy
•⁠  ⁠Machine Learning: XGBoost, Scikit-learn (Isolation Forest)
•⁠  ⁠Backend: FastAPI
•⁠  ⁠Database: SQLite
•⁠  ⁠Frontend & Dashboard: Streamlit, Plotly
•⁠  ⁠Cloud Platform: AWS (credits redeemed; deployment planned)
•⁠  ⁠Version Control: Git, GitHub
•⁠  ⁠Development Environment: VS Code / Jupyter Notebook
•⁠  Maps and Integration: Leaflet, OpenStreetMap, Nominatim,
•  Claude

Third-party libraries, frameworks, assets and external resources are used in accordance with their respective licences.

---

## Our Vision

We believe meaningful community support does not have to come from one person.

One person can donate a blanket. Another can provide a meal. Someone else can volunteer their time, while a local worker helps with transportation.

Individually, these contributions may seem small. Together, they can fulfil a much larger need.

KINDORA turns individual acts of kindness into a coordinated community effort.

**One need. Many helping hands. One stronger community.**
