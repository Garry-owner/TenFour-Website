export const en = {
  chrome: {
    skip: 'Skip to content',
    nav: [
      { path: '/how-it-works', label: 'How It Works' },
      { path: '/pricing', label: 'Pricing' },
      { path: '/about', label: 'About' },
      { path: '/roger', label: 'Meet Roger' },
      { path: '/faq', label: 'FAQ' },
    ],
    bookDemo: 'Claim a founding spot',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    footerBlurb:
      'Missed call text back for Texas contractors. Built in Terrell, TX. Your callers\' numbers are never sold or shared.',
    footerTagline: "We work the second shift so you don't have to.",
    navigate: 'Navigate',
    coverage: 'Featured Coverage',
    coverageNote: 'Serving home service trades across the DFW metroplex.',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    rights: 'All rights reserved.',
    homeLabel: 'TenFour Systems home',
    logoAlt: 'TenFour Systems logo',
    theme: 'Toggle theme',
    callLabel: 'Call TenFour at (469) 837-5820',
    callTitle: '(469) 837-5820',
    tradeIn: (trade: string, city: string) => `${trade} in ${city}`,
    allAreas: 'See all service areas',
  },
  cta: {
    title: 'Stop losing jobs to voicemail.',
    subtitle:
      'TenFour Systems is live and now onboarding its first 5 founding Texas contractors. Setup fee waived.',
    book: 'Claim a founding spot',
    pricing: 'View Pricing',
  },
  hero: {
    badge: 'Watching for missed calls',
    title: 'Missed call text back for home service businesses in Texas',
    taglineBefore: 'We work the ',
    taglineEmphasis: 'second shift',
    taglineAfter: " so you don't have to.",
    body: 'When you miss a call, Roger texts the caller back, asks a few questions, and sends the lead to you.',
    rogerAlt: 'Roger',
    roger:
      "The name comes from an old radio callsign, ten-four, message received. That's Roger's whole job. He doesn't sleep, doesn't take lunch, and doesn't let a missed call go cold.",
    primary: 'Claim a founding spot',
    secondary: 'See Roger in action',
    stats: [
      { k: 'Noon or midnight', v: 'Covered' },
      { k: 'Fast', v: 'Text-back speed' },
    ],
  },
  industries: {
    eyebrow: 'Built for the trades',
    description: 'Tuned for home-service businesses where a missed call is a missed job.',
    items: [
      'Roofing',
      'HVAC',
      'Plumbing',
      'Electrical',
      'Restoration',
      'Garage Doors',
      'Landscaping',
      'Pest Control',
      'Solar',
      'Foundation Repair',
      'Fencing',
      'Tree Service',
      'General Contracting',
    ],
  },
  problem: {
    eyebrow: 'The Problem',
    title: 'The phone rings after 5 PM. Nobody answers. The job is gone.',
    description:
      "Home service owners can't sit by the phone 24/7, but their customers expect an answer the moment something breaks.",
    note: 'Source for 27%: Invoca research on calls to home services businesses (2024).',
    sourceLabel: 'Read the Invoca article',
    sourceUrl: 'https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses',
    cards: [
      {
        stat: '27%',
        label: 'of calls to home-service businesses are not answered',
        body: 'Every ring that rolls to voicemail is a customer who may call the next name on the list.',
      },
      {
        stat: '<3%',
        label: 'of callers sent to voicemail leave a message',
        body: 'Most people who reach voicemail hang up and call the next name on the list.',
      },
      {
        stat: 'One call',
        label: 'can be a big job',
        body: 'A single missed emergency call can send a big job straight to a competitor.',
      },
    ],
  },
  capabilities: {
    eyebrow: 'The System',
    title: 'Your missed callers get a text back, automatically',
    description:
      "When you can't get to the phone, TenFour texts the caller back so your crew stays on the roof, not on the phone.",
    items: [
      {
        title: 'Texts back missed calls',
        body: 'When your phone goes unanswered, Roger texts that caller back fast, nights and weekends included. No hold music and no dead-end voicemail.',
      },
      {
        title: 'Qualifies the lead',
        body: 'Asks the right questions for your trade, including service type, location, and urgency.',
      },
      {
        title: 'Delivers a ready lead',
        body: 'Qualifies the caller and texts your booking link when you have one. Otherwise you get what you need to book the job.',
      },
      {
        title: 'Confirms the request',
        body: 'Sends the caller a text confirming their request was received and someone will follow up.',
      },
      {
        title: 'Notifies your team',
        body: 'Each qualified lead is sent to you with the text conversation and the details that matter.',
      },
      {
        title: 'Sounds like your brand',
        body: 'Custom text-back script and tone tuned to your business, so callers get a seamless experience.',
      },
    ],
  },
  proof: {
    items: [
      { k: 'Captured', v: 'After-hours missed calls', note: 'nights, weekends, holidays' },
      { k: 'Faster', v: 'Fast, not hours later', note: 'a text back while the caller is still looking' },
      { k: 'Qualified', v: 'Ready for you', note: 'your link, or a lead your team can book' },
    ],
  },
  steps: {
    eyebrow: 'How It Works',
    title: 'Set up fast. Stop losing leads.',
    description: 'No apps to babysit, no scripts to memorize. We handle the wiring, you get your evenings back.',
    items: [
      {
        title: 'We watch your line',
        body: 'We forward missed calls from your existing number. You keep your number, with no app to install.',
      },
      {
        title: 'We tune Roger',
        body: "We write Roger's text script for your trade and set the questions he asks.",
      },
      {
        title: 'Missed callers get a text',
        body: 'Missed callers get a text in under 30 seconds asking what they need (leak, storm damage, new roof, etc.).',
      },
      {
        title: 'You get the lead',
        body: 'You get the lead by text and email with their name, number, and what they need.',
      },
    ],
  },
  calculator: {
    eyebrow: 'Free tool',
    heading: 'What are missed calls costing you?',
    trade: 'Trade',
    choose: 'Choose your trade',
    calls: 'Missed calls per week',
    value: 'Average job value',
    rate: "Missed callers you'd close",
    month: 'Estimated / month',
    year: 'Estimated / year',
    formula:
      'formula: (missed calls per week × 4.33 weeks) × close rate × average job value.',
    estimate: 'Estimate only. Adjust to your business.',
    sources:
      'Job values are rough averages. Adjust the sliders to match your business.',
    trades: [
      'Roofing',
      'HVAC',
      'Plumbing',
      'Electrical',
      'Restoration',
      'Garage Doors',
      'Landscaping',
      'Pest Control',
      'Solar',
      'Foundation Repair',
      'Fencing',
      'Tree Service',
      'General Contracting',
    ],
  },
  race: {
    watching: 'WATCHING FOR MISSED CALLS',
    onIt: 'ROGER IS ON IT',
    missed: 'Missed call.',
    money: 'Money on the line.',
    ready: 'Lead sent to you.',
    caption: 'Time since the call was missed',
    example: 'Example',
    sequence: 'Incident response sequence',
    avoided: 'AVOIDED',
    steps: [
      'Missed call',
      'Customer hangs up',
      'Roger texts back',
      'Calls a competitor',
      'Lead sent to you',
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'Stop losing jobs to missed calls.',
    description:
      "TenFour Systems was built for the owner who's up on the roof, under the sink, or asleep after a 14 hour day, and can't get to the phone.",
    storyEyebrow: 'Our Story',
    storyTitle: "I work the second shift so you don't have to",
    storyDescription:
      "Home service owners are the hardest working people I know. But there are only so many hours in a day, and the calls never stop coming.",
    paragraphs: [
      'I started TenFour Systems after watching great local contractors lose real money to something completely fixable: a phone that rang when nobody could pick it up. A leak at midnight, a storm on a Saturday, a customer who simply calls the next name on the list.',
      "With over 35 years in IT, plus a background in commercial insurance, I'm building a system that keeps working after you clock out. When a call goes unanswered, it texts that caller back in your business name, asks a few questions over text, then sends you the lead with what you need to follow up.",
      "I'm proud to be based in Terrell, Texas, serving home-service businesses that refuse to let a ringing phone go to waste.",
    ],
    valuesEyebrow: 'What I Believe',
    valuesTitle: 'The principles behind Roger',
    values: [
      {
        title: 'On the air after hours',
        body: '"Ten-four" means message received. That is the idea: a missed call gets a text back instead of silence.',
      },
      {
        title: '35 plus years in IT',
        body: 'Decades building and running technical systems, plus a background in commercial insurance, mean this is built by someone who understands both the automation and the risk.',
      },
      {
        title: 'Speed wins jobs',
        body: 'The first business to respond often wins the work. TenFour helps make that business yours.',
      },
    ],
    location: 'Proudly based in Terrell, Texas',
    ctaTitle: "Let's stop the next missed call from going cold.",
    ctaSubtitle:
      'TenFour Systems is live and now onboarding its first 5 founding Texas contractors. Setup fee waived.',
  },
  how: {
    eyebrow: 'How It Works',
    title: 'Your second shift, fully automated',
    description:
      'TenFour watches for missed calls on your line. Roger texts each caller back, asks a few questions, sends your booking link when you have one, and otherwise sends the lead to your team.',
    flowEyebrow: 'The Call Flow',
    flowTitle: 'What happens on a missed call',
    flowDescription:
      "Here's the exact path a caller takes from a missed call to your booking link, or a lead your team can book.",
    flow: [
      {
        title: 'We watch your line',
        body: 'We forward missed calls from your existing number. You keep your number, with no app to install.',
      },
      {
        title: 'We tune Roger',
        body: "We write Roger's text script for your trade and set the questions he asks.",
      },
      {
        title: 'Missed callers get a text',
        body: 'Missed callers get a text in under 30 seconds asking what they need (leak, storm damage, new roof, etc.).',
      },
      {
        title: 'You get the lead',
        body: 'You get the lead by text and email with their name, number, and what they need.',
      },
    ],
    includedEyebrow: "What's Included",
    includedTitle: 'Help with missed calls, minus the payroll',
    includedDescription: 'One flat system for missed calls, voicemail tag, and after-hours chaos.',
    included: [
      'Custom text-back script for your trade',
      'Lead qualification tuned to your service area',
      'Confirmation text that a request was received',
      'Lead alerts with the text conversation',
      "Responds automatically in the lead's language",
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Flat pricing. No missed-call math.',
    description:
      'One job you would have missed can cover the month. We handle the setup. Roger never sleeps, so every missed call gets a text back, day or night.',
    tradeFrame:
      'Built for Texas contractors whose average job is $2,000 or more, so one saved call can cover months of Roger.',
    plans: [
      {
        name: 'Base',
        tag: 'Base plan',
        price: '$299',
        cadence: '/mo',
        setup: '$299 one time setup fee',
        blurb: 'Automated text response to missed calls, with lead inbox and status tracking.',
        features: [
          'Text back for missed calls',
          'Lead inbox and status tracking',
          'Monthly text allowance included',
          'Keep your business number (Roger uses a dedicated line behind the scenes)',
        ],
        cta: 'Claim a founding spot',
      },
      {
        name: 'Pro',
        tag: 'Pro plan',
        price: '$499',
        cadence: '/mo',
        setup: '$499 one time setup fee',
        blurb: 'Everything in Base, plus storm reactive follow up for weather driven trades.',
        features: [
          'Everything in Base',
          'Storm reactive re engagement for weather driven trades',
          'Higher monthly text allowance included',
          'Priority support',
        ],
        cta: 'Claim a founding spot',
      },
      {
        name: 'Elite',
        tag: 'Full coverage',
        price: '$699',
        cadence: '/mo',
        setup: '$699 one time setup fee',
        blurb: 'Everything in Pro, plus an emergency phone alert for your most urgent leads.',
        features: [
          'Everything in Pro',
          'Emergency phone call alert for urgent leads',
          'Highest monthly text allowance included',
          'Dedicated onboarding',
        ],
        cta: 'Claim a founding spot',
      },
    ],
    setupNote:
      'Setup equals one month of your plan. It covers writing your text-back script and questions, and testing everything on your line. Pro and Elite have more to build and test, like the after-storm follow-up and the urgent lead alert.',
    overageTitle: 'Overage billing',
    overageBody:
      "Messages beyond your plan's monthly quota are billed at 5 cents per message, logged automatically and billed at month end. No surprise overages, no service gaps.",
    offerTitle: 'Founding client offer',
    offerBody:
      'Now onboarding our first 5 founding Texas contractors. Founding clients get setup waived. We\'ll ask for honest feedback after you\'ve used it, with no obligation. If you\'re open to it later, we\'d love your permission to share results. Your monthly plan is full price from day one.',
    contracts: 'Month to month. No contracts.',
    questions: 'Questions? Talk to us',
    ctaTitle: 'Not sure which plan fits?',
    ctaSubtitle:
      'Tell us your call volume and trade. We will recommend the right setup. TenFour Systems is live and now onboarding its first 5 founding Texas contractors. Setup fee waived.',
  },
  roger: {
    eyebrow: 'Meet Roger',
    title: 'The one who texts back your missed calls',
    description: 'Roger is the one who texts back when your phone goes unanswered.',
    alt: 'Roger',
    paragraphs: [
      "The name comes from an old radio callsign, ten-four, message received. That's Roger's whole job. He doesn't sleep, doesn't take lunch, and doesn't let a missed call go cold.",
      "When a call to your business goes unanswered, Roger texts that caller back fast, so they're less likely to call the next name on their list. He asks a few questions for your trade, gets the details you need, and sends the lead to you.",
      "Roger doesn't answer calls and doesn't book appointments. That's honest, and it's by design. What he does is faster than voicemail and cheaper than a full-time dispatcher.",
      'Roger is automated software, not a person and not a call center.',
    ],
    ctaTitle: 'Put Roger on your missed calls',
    ctaSubtitle: 'TenFour Systems is live and now onboarding its first 5 founding Texas contractors. Setup fee waived.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions people actually ask',
    description: 'Straight answers about how Roger works, no hype.',
    items: [
      {
        q: 'Does Roger replace my receptionist?',
        a: "Not entirely. Roger texts back the calls nobody could get to, after hours or mid-job, asks a few questions, and sends you the lead. It's built for the calls that would have gone to voicemail, not to replace a front desk you already have covered.",
      },
      {
        q: 'Does Roger answer the phone live?',
        a: "No, and we're upfront about that. Roger works entirely over text. When a call to your business goes unanswered, Roger texts that customer back, asks the right questions for your trade, and sends you the lead. He doesn't answer calls and doesn't book appointments.",
      },
      {
        q: 'What happens after hours or on weekends?',
        a: 'The same thing that happens during the day. Roger is built to text back missed calls on nights, weekends, and holidays too.',
      },
      {
        q: 'Do I need to change my phone number?',
        a: 'No. Roger works alongside your existing business number using a standard phone feature called conditional call forwarding, only unanswered calls get forwarded to Roger. Your number stays exactly the same, and answered calls work exactly like they do today.',
      },
      {
        q: 'How fast does Roger actually respond?',
        a: 'Fast. Roger sends the text as soon as the missed call comes through, so the caller hears from you while they are still looking.',
      },
      {
        q: 'What if a customer wants pricing right away?',
        a: "Roger doesn't give firm pricing or arrival times over text. He asks about the service type, location, and urgency, then sends that lead straight to you with the details so you can follow up with real numbers.",
      },
      {
        q: 'Is there a long-term contract?',
        a: 'No. TenFour runs month to month.',
      },
    ],
    ctaTitle: 'Still have questions?',
    ctaSubtitle: 'TenFour Systems is live and now onboarding its first 5 founding Texas contractors. Setup fee waived.',
  },
  contact: {
    eyebrow: 'Now onboarding',
    title: 'Claim a founding spot',
    description:
      'TenFour Systems is live and now onboarding its first 5 founding Texas contractors. Setup fee waived. Tell us about your business and we will reach out to set you up.',
    heading: 'Tell us about your business',
    intro: 'Fill out the form and we will reach out to set you up. Prefer to talk first? Reach us directly below.',
    cards: [
      { label: 'Email', value: 'garry@tenfoursystems.com', href: 'mailto:garry@tenfoursystems.com' },
      { label: 'Phone', value: '(469) 837 5820', href: 'tel:+14698375820' },
      { label: 'Based in', value: 'Terrell, Texas', href: '' },
      { label: 'Built for', value: 'After-hours missed calls', href: '' },
    ],
    online: 'Now onboarding',
    onlineBody:
      'Once your line is set up, missed calls get a text back, days, nights, and weekends included. Roger texts the caller. He does not answer the call.',
  },
  form: {
    first: 'First name',
    firstPlaceholder: 'Jordan',
    last: 'Last name',
    lastPlaceholder: 'Rivera',
    phone: 'Phone',
    phonePlaceholder: '(214) 555 0148',
    email: 'Email',
    emailPlaceholder: 'you@business.com',
    message: 'What are you hoping to fix? (optional)',
    messagePlaceholder: 'We miss a lot of after hours calls during storm season.',
    timezone: 'What time zone are you in?',
    timezonePlaceholder: 'Select your time zone',
    zones: [
      { value: 'Eastern', label: 'Eastern' },
      { value: 'Central', label: 'Central' },
      { value: 'Mountain', label: 'Mountain' },
      { value: 'Pacific', label: 'Pacific' },
    ],
    consent:
      'By checking this box, I agree to receive automated text messages from TenFour Systems at the number provided, regarding my service inquiry, appointment scheduling, and follow-up updates. Message frequency varies. Consent is not a condition of purchase. Msg and data rates may apply. Reply HELP for help or STOP to opt out. See our {{privacy}} and {{terms}}.',
    submitConsent:
      'By submitting, you agree to receive calls or texts from TenFour Systems. Message frequency varies. Reply STOP to opt out. See our {{privacy}}.',
    sending: 'Sending',
    submit: 'Claim a founding spot',
    error:
      'Something went wrong. Please email garry@tenfoursystems.com or call (469) 837 5820 directly.',
    turnstilePending: 'Please complete the security check before sending.',
    turnstileLoad: 'The security check could not load. Refresh the page and try again.',
    turnstileFailed: 'The security check failed. Please try again.',
    fine: 'No spam. No obligation. We respond fast.',
    doneTitle: 'Message received. Ten four.',
    doneBody:
      'Thanks for reaching out. We will be in touch to set up Roger for your business.',
    another: 'Submit another request',
    honeypot: 'Company Website',
  },
  notFound: {
    title: 'Looks like this page went missing.',
    body: 'Kind of like a call nobody caught. Unlike this page, Roger would have texted you back already.',
    home: 'Back to home',
    demo: 'Claim a founding spot',
  },
  serviceArea: {
    ctaSubtitle: 'TenFour Systems is live and now onboarding its first 5 founding Texas contractors. Setup fee waived.',
    allAreas: 'All service areas',
    indexEyebrow: 'Service areas',
    indexTitle: 'Built in Terrell. Working all over Texas.',
    indexDescription:
      'TenFour Systems serves contractors across all of Texas, with face to face support in the DFW metroplex. Roger texts missed callers back for home service trades in every city we cover.',
    indexMetaTitle: 'Service Areas. TenFour Systems',
    indexMetaDescription:
      'Missed call text back for contractors across Texas, with face to face support in DFW. Built in Terrell, TX.',
    whereEyebrow: 'Where we work',
    whereTitle: 'Contractors across all of Texas',
    whereLead:
      'TenFour Systems serves contractors across all of Texas. Setup happens by phone or Zoom. Face to face support is available in the DFW metroplex.',
    texasTitle: 'Anywhere in Texas',
    texasBody: 'We set you up by phone or Zoom. Same setup, same price.',
    dfwTitle: 'Face to face in DFW',
    dfwBody:
      'Want to talk in person? We meet contractors across the DFW metroplex from our home base in Terrell.',
    citiesLabel: 'DFW cities we serve',
    tradesEyebrow: 'Trades we serve',
    tradesTitle: 'The same missed call text back, in every city',
    tradesLead:
      'Roger texts missed callers back for these trades wherever you work. He asks a few questions about the job and sends the lead to you.',
    ctaTitle: "Let's stop the next missed call from going cold.",
    ctaLead:
      'TenFour Systems is live and now onboarding its first 5 founding Texas contractors. Setup fee waived.',
    ctaBook: 'Claim a founding spot',
    ctaBookShort: 'Claim a founding spot',
    ctaCall: 'Call or text (469) 837-5820',
    navHow: 'How it works',
    navPricing: 'Pricing',
    navAbout: 'About',
    navRoger: 'Meet Roger',
    navFaq: 'FAQ',
    navAreas: 'Service areas',
    navLabel: 'Main',
    legalLabel: 'Legal',
    tagline: 'Never miss a call. Never miss a job.',
    footerBlurb:
      'Missed call text back for Texas contractors. Built in Terrell, TX. Your callers\' numbers are never sold or shared.',
    footerSite: 'Site',
    footerTalk: 'Talk to TenFour',
    footerContact: 'Contact page',
    footerPlace: 'Terrell, Texas',
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    callLabel: 'Call TenFour at (469) 837-5820',
    homeLabel: 'TenFour Systems home',
    language: 'Language',
    skip: 'Skip to content',
    backToAreas: 'All service areas',
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 19, 2026',
    sections: [
      {
        heading: '1. Who we are',
        paragraphs: [
          'TenFour Systems ("TenFour," "we," "us") operates tenfoursystems.com and provides an automated missed-call text-back service to contractor businesses. This policy explains what information we collect through our website and how we use it.',
        ],
      },
      {
        heading: '2. Information we collect',
        paragraphs: [
          'When you submit our contact form, we collect your name, email address, phone number, the message you submit, whether you checked the SMS consent box and when, and the page you submitted the form from. We do not collect payment information through the website. Billing for signed clients is handled through a third-party payment processor.',
        ],
      },
      {
        heading: '3. People who call our contractor clients',
        paragraphs: [
          "When a call to one of our contractor clients is missed, TenFour texts the caller on that client's behalf. We collect the caller's phone number, the messages they send, and the answers they give. We share that information only with that contractor and with the service providers that run the service for us. The caller can reply STOP at any time to opt out, or reply HELP for help. Message and data rates may apply. Message frequency varies. Consent is not a condition of purchase.",
        ],
      },
      {
        heading: '4. How we use your information',
        paragraphs: [
          'We use the information you provide to respond to your inquiry, send you automated text messages if you checked the consent box, maintain records of consent as required by the Telephone Consumer Protection Act (TCPA), and improve our services and website.',
        ],
      },
      {
        heading: '5. Text messaging (SMS)',
        paragraphs: [
          'If you check the consent box on our form, you agree to receive automated text messages from TenFour Systems at the number provided. Consent is not a condition of purchase. Message and data rates may apply. Message frequency varies. Reply STOP at any time to opt out, or reply HELP for help.',
        ],
      },
      {
        heading: '6. AI and translation tools',
        paragraphs: [
          "Messages may be processed by AI and translation tools so we can reply in the caller's language and provide an English copy to the contractor.",
        ],
      },
      {
        heading: '7. How we share your information',
        paragraphs: [
          'We use the following third-party service providers to operate our business, and your information may be processed by them: Zoho CRM (record-keeping), Make.com (automation), Twilio (sending text messages), a third-party payment processor (billing for signed clients), and AI and translation tools (replying to callers and providing an English copy). We do not sell your personal information to third parties, and we do not share it outside of these service providers except as required by law. Mobile information and SMS opt-in consent will not be shared with third parties or affiliates for marketing or promotional purposes.',
        ],
      },
      {
        heading: '8. Cookies and analytics',
        paragraphs: [
          'This website is hosted on Netlify. We do not use a visitor analytics tool or advertising cookies.',
        ],
      },
      {
        heading: '9. Data security',
        paragraphs: [
          'We take reasonable steps to protect the information you provide, including field-level security on sensitive data within our CRM. No method of electronic storage or transmission is completely secure, and we cannot guarantee absolute security.',
        ],
      },
      {
        heading: '10. Data retention',
        paragraphs: [
          "We retain your information for as long as necessary to provide our services and maintain required compliance records, including TCPA consent evidence, or as required by law.",
        ],
      },
      {
        heading: '11. Your rights',
        paragraphs: [
          "You may reply STOP to any text message to opt out of future messages, reply HELP for help, or contact us at {{email}} to ask what information we have about you or to request deletion, subject to any records we're legally required to retain.",
        ],
      },
      {
        heading: "12. Children's privacy",
        paragraphs: [
          'Our website and services are directed at business owners and are not intended for use by anyone under 18. We do not knowingly collect information from children.',
        ],
      },
      {
        heading: '13. Changes to this policy',
        paragraphs: [
          'We may update this policy from time to time. The "Last updated" date above reflects the most recent changes.',
        ],
      },
      {
        heading: '14. Contact us',
        paragraphs: ['Questions about this policy can be directed to {{email}}.'],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: October 29, 2026',
    sections: [
      {
        heading: '1. Agreement to terms',
        paragraphs: [
          'These Terms of Service govern your use of the TenFour Systems website and services. By using our website or interacting with our text-messaging service, you agree to these terms.',
        ],
      },
      {
        heading: '2. Our service',
        paragraphs: [
          'TenFour Systems provides an automated missed-call text-back and lead qualification service to home-service businesses. TenFour acts as a communication bridge between a business and its customers and is not itself the provider of home-service work.',
        ],
      },
      {
        heading: '3. Text messages',
        paragraphs: [
          'TenFour Systems sends text messages under the program name TenFour Systems / Roger text messages. If you contact us to get started, these messages are responses to that request, regarding your service inquiry, appointment scheduling, and follow-up updates. For client businesses, Roger replies to people who called and missed a connection.',
          'Message frequency varies. Message and data rates may apply. Consent is not a condition of purchase. Reply STOP to opt out and HELP for help. For support, email {{email}} or call (469) 837 5820. Carriers are not liable for delayed or undelivered messages. See our {{privacy}}.',
          'Client businesses that use Roger are responsible for having proper consent to text their callers and contacts, including any re-engagement or follow-up messages, and agree to comply with the TCPA and carrier rules.',
        ],
      },
      {
        heading: '4. Client accounts',
        paragraphs: [
          'Client businesses may cancel their subscription at any time by contacting us. Setup fees are non-refundable once engineering work on an account has begun. Upon cancellation, we stop billing going forward and handle any remaining data according to our Privacy Policy.',
        ],
      },
      {
        heading: '5. Acceptable use',
        paragraphs: [
          'You agree not to use our service for any unlawful purpose, or to send messages to recipients who have not consented to be contacted.',
        ],
      },
      {
        heading: '6. Limitation of liability',
        paragraphs: [
          'TenFour Systems provides lead qualification and communication services and is not responsible for the quality, timeliness, or outcome of any home-service work performed by a client business. To the fullest extent permitted by law, TenFour is not liable for indirect, incidental, or consequential damages arising from use of our service.',
        ],
      },
      {
        heading: '7. Changes to these terms',
        paragraphs: [
          'We may update these terms from time to time. The "Last updated" date above reflects the most recent changes.',
        ],
      },
      {
        heading: '8. Contact us',
        paragraphs: ['Questions about these terms can be sent to {{email}}.'],
      },
    ],
  },
}
