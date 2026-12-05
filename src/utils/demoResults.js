/**
 * Explicit opt-in demonstration generator (never triggered automatically).
 */
export function buildExplicitDemoResult(category, content) {
  const snippet = (content || '').trim().slice(0, 48);
  const demoMap = {
    message: {
      risk_level: 'High Risk',
      indicative_risk_score: 88,
      scam_category: 'Bank KYC / OTP Impersonation (Sample Demo)',
      summary:
        'Sample demonstration output: This illustrates how PAUSECHECK highlights urgency, account-blocking threats, and credential requests when the live backend is connected.',
      detected_warning_signs: [
        'Urgent threat of account suspension or blocking',
        'Request to click an unverified link or share an OTP',
        'Pressure to act within a short deadline',
      ],
      suspicious_phrases: snippet
        ? [
            {
              phrase: snippet,
              indicator: 'Sample excerpt from your input',
              reason: 'Shown only to demonstrate verbatim phrase highlighting in Demonstration Mode.',
              verified_in_input: true,
            },
          ]
        : [],
      explanations: {
        observed_evidence:
          'Demonstration Mode does not run Gemini AI. It displays a static example structure using your submitted text length and category.',
        ai_inference:
          'No live AI inference was performed. Connect the Express backend with a valid GEMINI_API_KEY for real analysis.',
        uncertainty_note:
          'This is a sample demonstration only—do not rely on it to judge whether your real message is safe or a scam.',
      },
      recommended_actions: [
        'Never share OTPs, PINs, or passwords with anyone.',
        'Contact your bank only via the official number on the back of your card.',
        'Start the local PAUSECHECK backend server to run real Gemini AI analysis.',
      ],
    },
    call: {
      risk_level: 'High Risk',
      indicative_risk_score: 91,
      scam_category: 'Authority Impersonation / Digital Arrest (Sample Demo)',
      summary:
        'Sample demonstration output: Illustrates how PAUSECHECK evaluates call transcripts for fake authority pressure, secrecy demands, and coerced transfers.',
      detected_warning_signs: [
        'Claims of arrest or legal action over a phone/video call',
        'Demand for secrecy from family members',
        'Urgent financial transfer to a "verification" account',
      ],
      suspicious_phrases: snippet
        ? [
            {
              phrase: snippet,
              indicator: 'Sample excerpt from your input',
              reason: 'Shown only to demonstrate verbatim phrase highlighting in Demonstration Mode.',
              verified_in_input: true,
            },
          ]
        : [],
      explanations: {
        observed_evidence:
          'Demonstration Mode does not analyze audio or run Gemini AI. Real call analysis evaluates only your written transcript.',
        ai_inference:
          'No live AI inference was performed. Connect the Express backend for real Gemini transcript analysis.',
        uncertainty_note:
          'This is a static demonstration output—do not rely on it for a real-world safety decision.',
      },
      recommended_actions: [
        'Hang up immediately—real police and courts never conduct "digital arrest" over video calls.',
        'Talk to a trusted family member before making any payment.',
        'Report suspected cyber fraud at cybercrime.gov.in or dial 1930 (India).',
      ],
    },
    link: {
      risk_level: 'Suspicious',
      indicative_risk_score: 74,
      scam_category: 'Suspicious URL Pattern (Sample Demo)',
      summary:
        'Sample demonstration output: Illustrates how PAUSECHECK explains URL structure risks without ever visiting the website.',
      detected_warning_signs: [
        'Lookalike domain or misleading subdomain structure',
        'Unencrypted HTTP or hidden destination via shortener',
      ],
      suspicious_phrases: snippet
        ? [
            {
              phrase: snippet,
              indicator: 'Sample URL excerpt',
              reason: 'Shown only to demonstrate verbatim phrase highlighting in Demonstration Mode.',
              verified_in_input: true,
            },
          ]
        : [],
      explanations: {
        observed_evidence:
          'Demonstration Mode does not run Gemini AI. Use the offline URL Anatomy Preview above to inspect the hostname directly.',
        ai_inference:
          'No live AI inference was performed. Even with live AI, URL text alone cannot prove a site is 100% safe.',
        uncertainty_note:
          'This is a static demonstration output—do not click unknown links based on this preview.',
      },
      recommended_actions: [
        'Do not click the link or enter credentials on unfamiliar domains.',
        'Navigate to official websites manually by typing the known address.',
        'Start the local Express backend to run live Gemini AI link analysis.',
      ],
    },
    job: {
      risk_level: 'High Risk',
      indicative_risk_score: 85,
      scam_category: 'Advance-Fee / Task Job Scam (Sample Demo)',
      summary:
        'Sample demonstration output: Illustrates how PAUSECHECK flags upfront registration fees, guaranteed daily earnings, and Telegram task recruitment.',
      detected_warning_signs: [
        'Request for an upfront or "refundable" fee to start working',
        'Unrealistic guaranteed daily income for simple tasks',
        'Off-platform hiring via Telegram or WhatsApp without formal interviews',
      ],
      suspicious_phrases: snippet
        ? [
            {
              phrase: snippet,
              indicator: 'Sample excerpt from your input',
              reason: 'Shown only to demonstrate verbatim phrase highlighting in Demonstration Mode.',
              verified_in_input: true,
            },
          ]
        : [],
      explanations: {
        observed_evidence:
          'Demonstration Mode does not run Gemini AI. It displays a sample job-scam analysis layout.',
        ai_inference:
          'No live AI inference was performed. Connect the Express backend for real Gemini analysis.',
        uncertainty_note:
          'This is a static demonstration output—always verify employers through official company career portals.',
      },
      recommended_actions: [
        'Never pay a registration, security, or training fee to get a job.',
        'Verify recruiters via official company email domains and career websites.',
        'Start the local Express backend to run live Gemini AI analysis.',
      ],
    },
  };

  return {
    analysis: demoMap[category] || demoMap.message,
    meta: {
      mode: 'demonstration',
      model: 'none',
      analyzed_at: new Date().toISOString(),
    },
  };
}
