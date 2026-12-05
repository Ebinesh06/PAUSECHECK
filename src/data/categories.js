import { MessageSquare, PhoneCall, Link2, Briefcase } from 'lucide-react';

export const CATEGORIES = [
  {
    id: 'message',
    title: 'Message Analysis',
    shortTitle: 'Message',
    icon: MessageSquare,
    tagline: 'SMS, WhatsApp, or email texts',
    placeholder:
      'Paste the suspicious SMS, WhatsApp message, or email here...\n\nExample: "URGENT: Your bank KYC is suspended. Click the link and share OTP within 30 minutes."',
    metadataLabel: 'Where did you receive this message?',
    metadataOptions: ['SMS', 'WhatsApp', 'Email', 'Social Media DM', 'Other'],
  },
  {
    id: 'call',
    title: 'Call Analysis',
    shortTitle: 'Call',
    icon: PhoneCall,
    tagline: 'Transcript or notes from a phone call',
    placeholder:
      'Type or paste what the caller said (transcript or your notes)...\n\nExample: "Caller claimed to be from CBI/Customs and said a parcel in my name had illegal items and I am under digital arrest."',
    metadataLabel: 'Who did the caller claim to be?',
    metadataOptions: [
      'Police / CBI / Customs',
      'Bank / KYC Officer',
      'Courier / Delivery',
      'Tech Support',
      'Unknown / Other',
    ],
  },
  {
    id: 'link',
    title: 'Link Analysis',
    shortTitle: 'Link',
    icon: Link2,
    tagline: 'Inspect a web address before clicking',
    placeholder:
      'Paste the full URL here (we NEVER visit or open the link)...\n\nExample: http://sbi-kyc-update.verify-account-now.xyz/login',
    metadataLabel: 'Where did you find this link?',
    metadataOptions: ['SMS', 'WhatsApp', 'Email', 'Social Media Ad', 'QR Code / Other'],
  },
  {
    id: 'job',
    title: 'Job & Investment Analysis',
    shortTitle: 'Job & Invest',
    icon: Briefcase,
    tagline: 'Work-from-home offers & investment pitches',
    placeholder:
      'Paste the job offer, recruiter message, or investment scheme details here...\n\nExample: "Earn ₹5,000 daily liking YouTube videos! Join our Telegram group and pay ₹1,500 refundable registration fee."',
    metadataLabel: 'Type of offer',
    metadataOptions: [
      'Part-time / Task Job',
      'Full-time Recruitment',
      'Crypto / Stock Tip',
      'Loan / Grant Offer',
      'Other',
    ],
  },
];

export const TEST_PRESETS = {
  message: [
    {
      label: 'Clearly Suspicious',
      tone: 'high',
      metadata: 'SMS',
      content:
        'URGENT ALERT: Your HDFC Bank account KYC has expired today. Your netbanking will be permanently blocked in 2 hours. Update immediately at http://hdfc-kyc-verify.top/update and confirm the 6-digit OTP sent to your phone.',
    },
    {
      label: 'Legitimate-Looking',
      tone: 'low',
      metadata: 'SMS',
      content:
        'Dear Customer, your monthly statement for A/c XX4821 for November 2026 has been sent to your registered email address. If you did not request this, please contact customer care via the official number on the back of your card.',
    },
    {
      label: 'Ambiguous',
      tone: 'medium',
      metadata: 'WhatsApp',
      content:
        'Hi, this is Rahul from the delivery hub. Your package could not be delivered because the address pin was incomplete. Can you confirm your flat number here so our rider can attempt redelivery this evening?',
    },
  ],
  call: [
    {
      label: 'Clearly Suspicious',
      tone: 'high',
      metadata: 'Police / CBI / Customs',
      content:
        'Caller said he is Inspector Sharma from Mumbai Cyber Crime and Customs. He claimed a FedEx parcel linked to my Aadhaar was seized with illegal passports. He told me I am under Digital Arrest, must stay on Skype video call, must not tell my family, and must transfer ₹1,50,000 to an RBI verification account to clear my name.',
    },
    {
      label: 'Legitimate-Looking',
      tone: 'low',
      metadata: 'Bank / KYC Officer',
      content:
        'Caller said she was calling from my local bank branch to remind me that my fixed deposit matures next Tuesday. She did not ask for any OTP, PIN, or transfer, and told me I can visit the branch or check the official mobile app at my convenience.',
    },
    {
      label: 'Ambiguous',
      tone: 'medium',
      metadata: 'Tech Support',
      content:
        'Caller said they are from my broadband provider and noticed frequent disconnections on my router line. They asked if I am at home so a technician can visit tomorrow, and asked me to confirm my registered email address.',
    },
  ],
  link: [
    {
      label: 'Clearly Suspicious',
      tone: 'high',
      metadata: 'SMS',
      content: 'http://sbi-online.kyc-urgent-verify.xyz/login/confirm-otp?ref=99281',
    },
    {
      label: 'Legitimate-Looking',
      tone: 'low',
      metadata: 'Email',
      content: 'https://www.incometax.gov.in/iec/foportal/',
    },
    {
      label: 'Ambiguous',
      tone: 'medium',
      metadata: 'WhatsApp',
      content: 'https://bit.ly/3xK9pQr-offer-2026',
    },
  ],
  job: [
    {
      label: 'Clearly Suspicious',
      tone: 'high',
      metadata: 'Part-time / Task Job',
      content:
        'Congratulations! Your resume was shortlisted for Amazon Work-From-Home Rating Partner. Earn ₹3,000 to ₹8,000 daily working 1 hour from your phone. No interview required. Join our Telegram manager immediately and deposit ₹2,000 refundable security fee via UPI to unlock VIP tasks.',
    },
    {
      label: 'Legitimate-Looking',
      tone: 'low',
      metadata: 'Full-time Recruitment',
      content:
        'Hello, thank you for applying for the Junior Operations Analyst role on our careers portal. We would like to schedule a 30-minute video interview next Thursday via Google Meet. Please reply with two time slots that work for you. No fees are ever charged during hiring.',
    },
    {
      label: 'Ambiguous',
      tone: 'medium',
      metadata: 'Crypto / Stock Tip',
      content:
        'Join our private WhatsApp community of retail traders where our analyst shares daily NSE swing-trade ideas. First 7 days are free, after which membership is ₹999/month. Past members have seen strong returns this quarter.',
    },
  ],
};
