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
</p>---

1. Project Overview

Winter brings increased demand for essential supplies, particularly blankets, warm clothing, food and community assistance. At the same time, individuals, restaurants, local organisations and volunteers often have resources they are willing to contribute but lack a coordinated way to identify needs and deliver support.

KINDORA is an AI-powered community assistance platform that connects people who need help with people who can provide it.

The platform transforms natural-language community requests into smaller, actionable missions, identifies suitable contributors and coordinates multiple forms of assistance through a unified workflow.

Rather than depending on a single donor or volunteer to fulfil an entire request, KINDORA enables several contributors to work together.

Its central concept is the Kindness Chain: one community need, multiple coordinated contributions, one collective outcome.

2. Problem Statement

Community assistance is often fragmented across informal groups, individual donations and disconnected volunteer networks.

This creates several challenges:

- People in need may not know where to find nearby assistance.
- Donors struggle to discover relevant and actionable requests.
- Large community requirements can be difficult for one contributor to fulfil.
- Surplus food and unused winter essentials may go to waste.
- Volunteers and local service providers lack a coordinated way to participate.
- Contributors may have limited visibility into the progress of a request.

KINDORA addresses these challenges by bringing request creation, intelligent mission generation, contributor matching and progress tracking into one platform.

3. Our Solution

KINDORA introduces an AI-assisted workflow for community support.

A user describes a requirement in natural language. The system processes the request, identifies the essential requirements and divides the larger need into smaller missions.

These missions can involve:

- Donations: Blankets, jackets, food and other essentials.
- Food rescue: Connecting surplus food providers with community requirements.
- Volunteering: Collection, sorting and distribution assistance.
- Paid tasks: Local transport and delivery opportunities.

Suitable contributors can then be identified for each mission, allowing multiple people to participate in fulfilling one larger request.

4. Core Innovation — The Kindness Chain

The Kindness Chain is the central workflow that differentiates KINDORA from a conventional donation listing platform.

Consider a community centre requesting:

- 50 blankets
- 80 meals
- Volunteers for distribution
- Transportation assistance

Instead of treating this as one large request, KINDORA breaks it into individual missions.

Mission| Potential contributor
Blanket collection| Individual donors
Meal contribution| Restaurants and food providers
Collection and sorting| Volunteers
Transportation| Local paid-task providers

Each mission can be matched and tracked independently while contributing towards the original community request.

This creates a coordinated assistance workflow in which multiple contributors can collectively fulfil a larger need.

5. Key Features

5.1 Need-to-Mission AI

Converts natural-language requests into structured community requirements.

The processing workflow identifies:

- Request summary
- Urgency level
- Location
- Required items and quantities
- Mission categories
- Individual actionable missions

The AI processing layer supports a rule-based implementation for local development and an Amazon Bedrock integration for AI-powered parsing.

5.2 Smart Kindness Matching

A weighted matching algorithm ranks suitable contributors for each generated mission.

The matching model considers four factors:

Factor| Weight
Category compatibility| 40%
Geographic proximity| 30%
Availability| 20%
Reliability and capacity| 10%

Distance is calculated using the Haversine formula when location coordinates are available.

The system returns ranked contributors along with matching reasons, helping users understand why a particular contributor is recommended.

5.3 Community Wish Board

A shared space where users can discover community requirements, view available requests and contribute towards fulfilling them.

5.4 Warmth Exchange

Connects people who have additional winter essentials with individuals or communities requiring them.

Examples include blankets, jackets, sweaters and other cold-weather necessities.

5.5 Leftover Legends

Provides a community-focused approach to surplus food redistribution by connecting food providers with nearby meal requirements.

5.6 FestiveHands

Creates opportunities for local paid tasks such as transportation, collection and delivery.

It distinguishes paid assistance from voluntary contributions.

5.7 Volunteer Connect

Enables individuals to participate in community missions involving collection, sorting and distribution.

5.8 Donation and Mission Tracking

Provides visibility into contribution and mission progress, helping users follow the journey from an initial pledge to fulfilment.

6. System Architecture

KINDORA follows a modular architecture that separates request processing, AI integration, contributor matching and the user interface.

                 COMMUNITY USER
                       |
                       v
              KINDORA WEB INTERFACE
                       |
                       v
               REQUEST PROCESSING
                       |
                       v
               AI SERVICE LAYER
                  /        \
                 /          \
          MOCK AI          AMAZON BEDROCK
                 \          /
                  \        /
                       |
                       v
              STRUCTURED REQUEST
                       |
                       v
              MISSION GENERATION
                       |
                       v
             SMART MATCHING ENGINE
                       |
                       v
              RANKED CONTRIBUTORS
                       |
                       v
              KINDNESS CHAIN
                       |
                       v
             CONTRIBUTION TRACKING
                       |
                       v
               COMMUNITY IMPACT

Architecture Components

Component| Responsibility
Web Interface| Request creation, wish board, gifts and missions
AI Service Layer| Provides a unified interface for request parsing
Mock AI| Rule-based parsing for local development
Amazon Bedrock Adapter| AI-powered natural-language request processing
Mission Generator| Converts structured requests into actionable missions
Matching Engine| Scores and ranks suitable contributors
Contribution Workflow| Supports pledges and mission progress

7. Technology Stack

Category| Technology
Frontend| HTML, CSS, JavaScript
AI Integration| Amazon Bedrock
AI SDK| AWS SDK for JavaScript
AI Fallback| Custom rule-based parser
Matching Algorithm| JavaScript
Geographic Calculation| Haversine distance formula
Development| Node.js, npm
Version Control| Git and GitHub

AWS Integration

Amazon Bedrock is used as the cloud AI integration target for natural-language request processing.

The Bedrock adapter uses the AWS SDK for JavaScript and the Converse API to process community requests.

The AI layer is designed to switch between two modes:

- Mock mode: Uses the local rule-based parser.
- Bedrock mode: Uses Amazon Bedrock for AI-based request interpretation.

This separation allows the application to remain testable during local development without making its core request-processing logic dependent on a cloud connection.

AWS implementation status: The repository contains the Bedrock integration code. A live AWS connection must be configured and verified separately. Only services actually connected and demonstrated should be described as deployed AWS infrastructure.

8. AI Implementation

The AI architecture is modular and designed to support different request-processing providers.

Request Processing Flow

1. A user enters a community requirement.
2. The AI service receives the input.
3. The selected parser processes the request.
4. The request is converted into structured JSON.
5. Required items, urgency and mission types are extracted.
6. The matching engine evaluates available contributors.
7. Ranked matches are returned for each mission.

Structured Output

The request-processing layer is designed to return data in a consistent format:

{
  "summary": "Winter support required for a community centre",
  "urgency": "high",
  "location": {
    "name": "Community Centre"
  },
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
    },
    {
      "type": "volunteer",
      "module": "Volunteer Connect",
      "title": "Assist with distribution",
      "needs": "Distribution volunteers",
      "quantity": 5
    }
  ]
}

Illustrative example of the expected request structure.

AI Module Design

File| Responsibility
"aiService.js"| Unified AI request-processing interface
"mockAI.js"| Rule-based request parser
"bedrockAI.js"| Amazon Bedrock request-processing adapter
"config.js"| AI mode, model and AWS region configuration
"matching.js"| Contributor scoring and mission matching

9. Matching Algorithm

KINDORA uses a weighted scoring approach to rank potential contributors.

The overall score is calculated as:

Match Score =
    (Category Compatibility × 0.40)
  + (Distance Score × 0.30)
  + (Availability Score × 0.20)
  + (Reliability Score × 0.10)

Each factor is normalised before calculating the final score.

The distance calculation uses the Haversine formula:

a = sin²(Δlat / 2)
  + cos(lat1) × cos(lat2) × sin²(Δlng / 2)

distance = 2R × asin(√a)

Where "R" represents the Earth's radius.

The matching engine filters unsuitable contributors, calculates scores, ranks the remaining candidates and returns the top matches for each mission.

10. Getting Started

Prerequisites

- Git
- Node.js
- npm
- A modern web browser

For live Amazon Bedrock integration:

- An AWS account with access to Amazon Bedrock
- Appropriate IAM permissions
- Access to the configured model in the selected AWS Region

Clone the Repository

git clone https://github.com/khushi1911/Amazon_Winter_Hack.git

cd Amazon_Winter_Hack

Run the Web Application

Open "Kindora.html" in a modern browser.

The frontend includes a local demonstration workflow and can be explored without connecting to a live cloud service.

Configure the AI Layer

The project uses environment-based configuration.

Example configuration:

AI_MODE=mock
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=anthropic.claude-3-haiku-20240307-v1:0

For the Bedrock adapter, install its SDK dependency:

npm install @aws-sdk/client-bedrock-runtime

To select the Bedrock implementation:

AI_MODE=bedrock

The Bedrock integration requires valid AWS credentials and model access. Use an authorised AWS identity and never commit credentials or secret keys to the repository.

11. Project Structure

Amazon_Winter_Hack/
│
├── backend/
│
├── Kindora.html
│
├── aiService.js
├── mockAI.js
├── bedrockAI.js
├── config.js
├── matching.js
│
└── README.md

Code Responsibilities

- "Kindora.html" — Main web application and user interface.
- "aiService.js" — Selects the configured AI implementation.
- "mockAI.js" — Provides local rule-based request processing.
- "bedrockAI.js" — Implements Amazon Bedrock request processing.
- "config.js" — Stores AI mode and model configuration.
- "matching.js" — Implements contributor ranking and geographic distance calculations.
- "backend/" — Backend project files.

12. Expected Community Impact

KINDORA is designed to create impact through coordinated local participation.

Area| Intended impact
Winter assistance| Better access to blankets and warm clothing
Food redistribution| Better coordination of surplus food contributions
Volunteering| Easier discovery of community missions
Local opportunities| Access to temporary paid assistance tasks
Resource utilisation| More effective use of available donations
Community coordination| Multiple contributors working towards one requirement

The platform's impact can be evaluated through metrics such as requests fulfilled, items pledged, missions completed, volunteer participation and food contributions.

These metrics should reflect actual recorded activity rather than estimated or fabricated outcomes.

13. Security and Responsible Use

KINDORA is designed around responsible community participation.

Key considerations include:

- Avoid exposing personal information unnecessarily.
- Do not publish sensitive information about people requesting assistance.
- Keep AWS credentials outside source control.
- Use appropriate IAM permissions for cloud integrations.
- Distinguish paid tasks from voluntary work.
- Obtain consent before publishing photographs or personal stories.
- Treat contributor matching as recommendations rather than guaranteed verification of trustworthiness.

14. Future Scope

Potential extensions include:

- AWS Lambda-based serverless request processing.
- API Gateway for managed application endpoints.
- DynamoDB for persistent request and contribution records.
- Amazon S3 for consent-based media storage.
- Amazon Cognito for authentication and user management.
- Amazon SNS for mission notifications.
- Location-aware contributor discovery.
- Verified community organisations.
- Consent-based community impact stories.
- Analytics for request fulfilment and contribution trends.

These are planned extensions unless implemented and demonstrated in the submitted version.

15. Hackathon Submission

Event: Winter Hacks 2026

Organised by: WeMakeDevs

In collaboration with: AWS Builder Center

Theme: Winter and the festive season

Project: KINDORA — AI-Powered Community Assistance Platform

Repository: https://github.com/khushi1911/Amazon_Winter_Hack

Demo Video: [ADD YOUTUBE DEMO LINK]

16. Team

Team Name: [ADD TEAM NAME]

Team Member| Contribution
[Member 1]| [Contribution]
[Member 2]| [Contribution]
[Member 3]| [Contribution]
[Member 4]| [Contribution]

17. Tools and Acknowledgements

AI-assisted development tools: [LIST THE AI CODING TOOLS ACTUALLY USED]

Third-party libraries, frameworks, assets and external resources are used in accordance with their respective licences. Relevant attributions should be included with the corresponding resources.

---

Our Vision

We believe meaningful community support does not have to come from one person.

One person can donate a blanket. Another can provide a meal. Someone else can volunteer their time, while a local worker helps with transportation.

Individually, these contributions may seem small. Together, they can fulfil a much larger need.

KINDORA turns individual acts of kindness into a coordinated community effort.

One need. Many helping hands. One stronger community.
