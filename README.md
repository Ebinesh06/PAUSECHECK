# PAUSECHECK
### Stop. Check. Stay Safe.

**An AI-powered cybercrime prevention platform that helps people identify suspicious messages, calls, URLs, job offers, and investment opportunities before they become victims of scams.**

---

## Overview

Online scams are becoming increasingly convincing. Fraudulent messages, impersonation calls, suspicious links, and fake job or investment opportunities can deceive even cautious individuals.

**PAUSECHECK** helps users pause and inspect suspicious content before taking action.

Users can submit suspicious content for AI-powered analysis and receive a structured security assessment containing a risk classification, warning signs, suspicious phrases, supporting evidence, uncertainty, and recommended next steps.

PAUSECHECK is being developed with a long-term vision of becoming a complete cybercrime prevention and intelligence ecosystem, bringing together early scam detection, evidence preservation, threat intelligence, and investigation workflows.

## Key Features

### 1. Multi-Category Scam Analysis

PAUSECHECK currently supports four inspection categories:

- **Suspicious Messages:** Analyse potentially fraudulent SMS messages, emails, and other text communications.
- **Suspicious Calls:** Analyse user-provided call transcripts or notes. Audio recording and deepfake detection are not currently supported.
- **Suspicious URLs:** Inspect URL structure and identify potentially suspicious characteristics without visiting the submitted website.
- **Job & Investment Offers:** Examine suspicious recruitment opportunities, financial promises, and investment proposals.

### 2. AI-Powered Security Assessment

Each analysis produces a structured report containing:

- Risk classification and indicative risk score.
- Identified scam category.
- Plain-language security assessment.
- Detected warning signs.
- Suspicious phrases found in the submitted content.
- Recommended safety actions.

### 3. Evidence-Based Analysis

PAUSECHECK distinguishes between:

- **Observed Evidence:** Information directly present in the submitted content.
- **AI Inference:** Potential risks interpreted by the AI model.
- **Uncertainty:** Information that cannot be reliably established from the available input.

This approach helps users understand why something may be suspicious rather than simply receiving an unexplained risk score.

### 4. Privacy-Conscious URL Inspection

The URL inspector examines the submitted URL as text. It does not visit the destination website or claim to perform live website reputation checks.

### 5. User-Friendly Interface

- Four dedicated inspection workflows.
- Context-aware input forms.
- Example scenarios for testing.
- Responsive interface for desktop and mobile.
- Accessible text-size adjustment.
- Clear analysis results and recommended actions.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, JavaScript, Vite |
| Styling | Tailwind CSS, Custom CSS |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| AI SDK | `@google/genai` |
| Development | npm, Git, VS Code |

## System Architecture

```text
                 USER
                   |
                   v
          PAUSECHECK FRONTEND
              React + Vite
                   |
                   v
            EXPRESS BACKEND
                   |
          Input Validation
                   |
                   v
            GEMINI SERVICE
                   |
                   v
             GEMINI API
                   |
                   v
          STRUCTURED ANALYSIS
                   |
                   v
           SECURITY REPORT
                   |
        +----------+----------+
        |          |          |
        v          v          v
      Risk      Evidence   Recommended
    Assessment  & Warnings    Actions
```

The Gemini API key is maintained on the server side and should never be exposed in frontend code or committed to the repository.

---

## Getting Started

### Prerequisites

- Node.js (version 20 or later recommended)
- npm
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd pausecheck
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash
PORT=3001
ALLOWED_ORIGIN=http://localhost:5173
```

Replace the placeholder API key with your own Gemini API key.

**Important:** Never upload your `.env` file or expose your API key publicly.

### 4. Start the Application

Run both the frontend and backend:

```bash
npm run dev
```

The application will be available at:

- Frontend: http://localhost:5173
- Backend: http://localhost:3001
- API Health Check: http://localhost:3001/api/health

### 5. Build for Production

```bash
npm run build
```

---

## Project Structure

```text
pausecheck/
│
├── public/
│   └── favicon.svg
│
├── server/
│   ├── index.js
│   ├── geminiService.js
│   └── validators.js
│
├── src/
│   ├── api/
│   │   └── analyzeClient.js
│   │
│   ├── components/
│   │   ├── AnalysisResults.jsx
│   │   ├── CheckView.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── HomeView.jsx
│   │   ├── HowItWorksView.jsx
│   │   ├── NotFoundView.jsx
│   │   ├── PauseCheckLogo.jsx
│   │   ├── SecurityHeroVisual.jsx
│   │   └── UrlAnatomyPreview.jsx
│   │
│   ├── data/
│   │   └── categories.js
│   │
│   ├── utils/
│   │   ├── demoResults.js
│   │   ├── sanitizeDisplayText.js
│   │   └── urlInspector.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Important Limitations

PAUSECHECK is a decision-support tool, not a definitive fraud detection or verification authority.

- Risk scores are indicative assessments, not calibrated probabilities.
- AI-generated assessments can contain errors.
- Suspicious content should be independently verified before making important decisions.
- Call analysis currently accepts text transcripts or notes only.
- URL inspection is based on URL structure, not live website reputation.
- Audio analysis, deepfake detection, OCR, external threat-intelligence feeds, and investigation case management are not currently implemented.
- A low-risk result does not guarantee that content is safe.

Users should never share passwords, OTPs, banking credentials, or other sensitive personal information for analysis.

---

## Future Roadmap

PAUSECHECK aims to grow beyond individual scam detection into a broader cybercrime intelligence ecosystem.

| Development Stage | Planned Capabilities |
|---|---|
| Prevention | Expand scam detection and improve analysis quality |
| Evidence Management | Preserve original inputs, evidence metadata, timestamps, and inspection records |
| Intelligence | Connect related incidents and integrate verified threat-intelligence sources |
| Investigation | Introduce structured case management and investigation workflows |
| Response | Support incident reporting, investigation handoffs, and follow-up tracking |

The long-term direction combines early-stage prevention with structured evidence handling and investigation concepts.

These are planned capabilities, not claims about the current implementation.

---

## Project Philosophy

PAUSECHECK is built around three principles:

1. **Pause Before You Trust:** Encourage users to inspect suspicious content before acting.
2. **Evidence Before Conclusions:** Make the reasoning behind risk assessments understandable.
3. **Awareness Through Action:** Give users practical steps they can take to protect themselves.

---

## Contributing

Contributions, suggestions, and feedback are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the application.
5. Submit a pull request describing your changes.

---

## Acknowledgements

Built as a cybersecurity-focused project exploring accessible, AI-assisted scam prevention and the foundations of a broader cybercrime intelligence ecosystem.

---

**PAUSECHECK — Stop. Check. Stay Safe.**
