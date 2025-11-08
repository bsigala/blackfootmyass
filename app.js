// State Management
const state = {
  assessmentAnswers: {},
  assessmentScore: 0
};

// Navigation Scroll Progress
function updateProgressBar() {
  const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById('progressBar').style.width = scrolled + '%';
}

// Navbar scroll effect
function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Scroll indicator visibility
function handleScrollIndicator() {
  const scrollIndicator = document.getElementById('scrollIndicator');
  if (window.scrollY > 300) {
    scrollIndicator.classList.remove('visible');
  } else {
    scrollIndicator.classList.add('visible');
  }
}

// Intersection Observer for section animations
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all sections
function observeSections() {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    if (!section.classList.contains('visible')) {
      observer.observe(section);
    }
  });
}

// Mobile menu toggle
function setupMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

// Maslow Toggle Functionality
function setupMaslowToggle() {
  const toggle = document.getElementById('maslowToggle');
  const original = document.getElementById('maslowOriginal');
  const overlay = document.getElementById('maslowOverlay');
  let isOverlay = false;

  toggle.addEventListener('click', () => {
    isOverlay = !isOverlay;
    toggle.classList.toggle('active');
    
    if (isOverlay) {
      original.style.display = 'none';
      overlay.style.display = 'block';
    } else {
      original.style.display = 'block';
      overlay.style.display = 'none';
    }
  });
}

// Narrative Deconstruction Engine
function setupDeconstructionEngine() {
  const btn = document.getElementById('deconstructBtn');
  const input = document.getElementById('deconstructInput');
  const output = document.getElementById('deconstructOutput');

  btn.addEventListener('click', () => {
    const text = input.value.trim();
    
    if (!text) {
      output.innerHTML = '<p style="color: var(--accent-gold);">Please enter text to analyze.</p>';
      output.classList.add('visible');
      return;
    }

    const analysis = analyzeNarrative(text);
    output.innerHTML = analysis;
    output.classList.add('visible');
    
    // Smooth scroll to results
    setTimeout(() => {
      output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  });
}

function analyzeNarrative(text) {
  const lowerText = text.toLowerCase();
  
  // Pattern detection
  const victimWords = ['oppressed', 'victim', 'helpless', 'powerless', 'cannot', 'impossible', 'systemic', 'structural'];
  const agencyWords = ['empower', 'choice', 'control', 'overcome', 'achieve', 'success', 'growth', 'potential'];
  const externalWords = ['system', 'society', 'others', 'they', 'forces', 'circumstances'];
  
  let victimCount = 0;
  let agencyCount = 0;
  let externalCount = 0;
  
  victimWords.forEach(word => {
    const regex = new RegExp('\\b' + word + '\\b', 'gi');
    const matches = text.match(regex);
    if (matches) victimCount += matches.length;
  });
  
  agencyWords.forEach(word => {
    const regex = new RegExp('\\b' + word + '\\b', 'gi');
    const matches = text.match(regex);
    if (matches) agencyCount += matches.length;
  });
  
  externalWords.forEach(word => {
    const regex = new RegExp('\\b' + word + '\\b', 'gi');
    const matches = text.match(regex);
    if (matches) externalCount += matches.length;
  });
  
  // Determine narrative type
  let narrativeType = 'Balanced';
  let impactDescription = '';
  let recommendation = '';
  
  const totalWords = text.split(/\s+/).length;
  const victimDensity = (victimCount / totalWords) * 100;
  const externalDensity = (externalCount / totalWords) * 100;
  
  if (victimCount > agencyCount * 2 || victimDensity > 5) {
    narrativeType = 'High Victim-Narrative Framing';
    impactDescription = 'This text exhibits strong victim-narrative framing, potentially cultivating <strong>learned helplessness</strong> and diminishing perceived personal agency. Repeated exposure may shift the reader\'s locus of control from internal to external, reducing motivation for self-directed action.';
    recommendation = 'Consider reframing with: What specific actions can individuals take? What examples exist of people overcoming similar challenges? How can agency be restored within this context?';
  } else if (externalDensity > 8 && agencyCount < 2) {
    narrativeType = 'External Attribution Dominant';
    impactDescription = 'This text heavily emphasizes <strong>external forces</strong> while minimizing individual agency. While external factors certainly exist, this framing may inadvertently communicate that personal effort is futile, potentially fostering disengagement.';
    recommendation = 'Balance external factor acknowledgment with concrete examples of agency, resilience, and actionable steps individuals can take.';
  } else if (agencyCount > victimCount) {
    narrativeType = 'Agency-Oriented';
    impactDescription = 'This text emphasizes <strong>personal agency and empowerment</strong>, which research suggests correlates with increased motivation, resilience, and goal achievement. This framing supports an internal locus of control.';
    recommendation = 'Continue emphasizing actionable steps, success stories, and individual capacity for growth while acknowledging legitimate challenges.';
  } else {
    narrativeType = 'Balanced Framing';
    impactDescription = 'This text maintains a relatively <strong>balanced perspective</strong>, acknowledging both external challenges and personal agency. This approach can foster realistic optimism and sustained motivation.';
    recommendation = 'This balance is effective. Continue integrating both systemic awareness and individual empowerment strategies.';
  }
  
  return `
    <h4>Molecular-Level Narrative Analysis</h4>
    <div style="margin-top: 1.5rem;">
      <div style="margin-bottom: 1.5rem; padding: 1rem; background: rgba(124, 58, 237, 0.1); border-radius: 8px; border-left: 4px solid var(--accent-purple);">
        <strong style="color: var(--accent-purple);">Narrative Classification:</strong>
        <p style="margin-top: 0.5rem; font-size: 1.1rem; color: var(--accent-gold);">${narrativeType}</p>
      </div>
      
      <div style="margin-bottom: 1.5rem;">
        <strong style="color: var(--accent-teal);">Pattern Detection:</strong>
        <ul style="margin-top: 0.5rem; padding-left: 1.5rem; line-height: 1.8;">
          <li>Victim-narrative markers: <strong>${victimCount}</strong></li>
          <li>Agency-promoting markers: <strong>${agencyCount}</strong></li>
          <li>External attribution markers: <strong>${externalCount}</strong></li>
          <li>Total words analyzed: <strong>${totalWords}</strong></li>
        </ul>
      </div>
      
      <div style="margin-bottom: 1.5rem;">
        <strong style="color: var(--accent-teal);">Psychological Impact:</strong>
        <p style="margin-top: 0.5rem; line-height: 1.7;">${impactDescription}</p>
      </div>
      
      <div style="padding: 1rem; background: rgba(8, 145, 178, 0.1); border-radius: 8px; border-left: 4px solid var(--accent-teal);">
        <strong style="color: var(--accent-teal);">Recommendation:</strong>
        <p style="margin-top: 0.5rem; margin-bottom: 0; line-height: 1.7;">${recommendation}</p>
      </div>
    </div>
  `;
}

// Assessment Functionality
function setupAssessment() {
  const optionButtons = document.querySelectorAll('.option-button');
  
  optionButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const question = e.target.dataset.question;
      const score = parseInt(e.target.dataset.score);
      
      // Remove selected class from all buttons in this question
      const questionButtons = document.querySelectorAll(`[data-question="${question}"]`);
      questionButtons.forEach(btn => btn.classList.remove('selected'));
      
      // Add selected class to clicked button
      e.target.classList.add('selected');
      
      // Store answer
      state.assessmentAnswers[question] = score;
      
      // Check if all questions answered
      if (Object.keys(state.assessmentAnswers).length === 3) {
        calculateAssessmentResults();
      }
    });
  });
}

function calculateAssessmentResults() {
  const totalScore = Object.values(state.assessmentAnswers).reduce((sum, score) => sum + score, 0);
  const resultsDiv = document.getElementById('assessmentResults');
  
  let resultTitle = '';
  let resultDescription = '';
  let actionSteps = '';
  
  if (totalScore >= 10) {
    resultTitle = 'Strong Internal Locus of Control';
    resultDescription = 'Your responses indicate a <strong>powerful internal locus of control</strong>. You consistently attribute outcomes to your own effort, choices, and actions. This cognitive orientation is strongly correlated with resilience, achievement, and life satisfaction. You recognize that while external factors exist, your agency is your primary tool for navigating challenges.';
    actionSteps = `
      <strong>Next Steps for Continued Growth:</strong>
      <ul style="margin-top: 0.5rem; padding-left: 1.5rem; line-height: 1.8;">
        <li>Mentor others who struggle with agency—your mindset is a gift worth sharing</li>
        <li>Challenge yourself with increasingly ambitious goals to expand your capacity</li>
        <li>Document your journey to inspire and teach others about self-actualization</li>
      </ul>
    `;
  } else if (totalScore >= 7) {
    resultTitle = 'Balanced Locus of Control';
    resultDescription = 'Your responses show a <strong>balanced perspective</strong> between internal agency and external awareness. You recognize both your personal power and the reality of external challenges. This balance can be healthy, but ensure you\'re not using external factors as excuses when action is possible.';
    actionSteps = `
      <strong>Next Steps for Enhanced Agency:</strong>
      <ul style="margin-top: 0.5rem; padding-left: 1.5rem; line-height: 1.8;">
        <li>For each challenge, list 3 actions you can take regardless of external factors</li>
        <li>Study biographies of people who overcame circumstances similar to yours</li>
        <li>Practice reframing: when you catch yourself thinking "I can\'t because...", change it to "How can I...?"</li>
      </ul>
    `;
  } else {
    resultTitle = 'External Locus of Control (Opportunity for Transformation)';
    resultDescription = 'Your responses suggest an <strong>external locus of control</strong>—a tendency to attribute outcomes primarily to external forces, circumstances, or other people. This cognitive pattern can inadvertently limit your sense of agency and may contribute to learned helplessness. The excellent news: this is entirely changeable through conscious practice.';
    actionSteps = `
      <strong>Immediate Action Protocol:</strong>
      <ul style="margin-top: 0.5rem; padding-left: 1.5rem; line-height: 1.8;">
        <li><strong>Daily Reframing:</strong> Write down one challenge and identify 3 things within your control</li>
        <li><strong>Success Journal:</strong> Document small wins that result from your actions, no matter how minor</li>
        <li><strong>Agency Practice:</strong> Take one small action daily that you\'ve been avoiding—prove to yourself you can</li>
        <li><strong>Narrative Awareness:</strong> Notice when you blame external factors; ask "What could I have done differently?"</li>
      </ul>
      <p style="margin-top: 1rem; padding: 1rem; background: rgba(212, 175, 55, 0.1); border-radius: 8px; margin-bottom: 0;">
        <strong style="color: var(--accent-gold);">Remember:</strong> Every person who achieved greatness faced obstacles. The difference? They refused to let external circumstances define their limits. You have that same power.
      </p>
    `;
  }
  
  resultsDiv.innerHTML = `
    <h3>${resultTitle}</h3>
    <p>${resultDescription}</p>
    <div style="margin-top: 2rem;">
      ${actionSteps}
    </div>
  `;
  
  resultsDiv.classList.add('visible');
  
  setTimeout(() => {
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

// Manifesto Forge
function setupManifestoForge() {
  const btn = document.getElementById('manifestoBtn');
  const input = document.getElementById('manifestoInput');
  const output = document.getElementById('manifestoOutput');

  btn.addEventListener('click', () => {
    const values = input.value.trim();
    
    if (!values) {
      output.innerHTML = '<p style="color: var(--accent-gold);">Please enter your core values or aspirations.</p>';
      output.classList.add('visible');
      return;
    }

    const manifesto = generateManifesto(values);
    output.innerHTML = manifesto;
    output.classList.add('visible');
    
    setTimeout(() => {
      output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  });
}

function generateManifesto(values) {
  const valueArray = values.split(',').map(v => v.trim()).filter(v => v.length > 0);
  
  if (valueArray.length === 0) {
    return '<p>Please enter at least one value.</p>';
  }
  
  const manifestoIntro = [
    'I am the architect of my destiny.',
    'I refuse to be defined by circumstances.',
    'I claim my power, unapologetically.',
    'I am the author of my own narrative.'
  ];
  
  const manifestoConclusion = [
    'No external force can diminish the fire within me.',
    'I transcend limitations through relentless action.',
    'I am unstoppable, unshakeable, and undeniable.',
    'My potential is limitless, my resolve unbreakable.'
  ];
  
  const intro = manifestoIntro[Math.floor(Math.random() * manifestoIntro.length)];
  const conclusion = manifestoConclusion[Math.floor(Math.random() * manifestoConclusion.length)];
  
  let valueStatements = '';
  valueArray.forEach((value, index) => {
    const capitalizedValue = value.charAt(0).toUpperCase() + value.slice(1);
    const templates = [
      `I embody <strong>${capitalizedValue}</strong> in every action I take.`,
      `<strong>${capitalizedValue}</strong> flows through me, guiding my path forward.`,
      `I am anchored in <strong>${capitalizedValue}</strong>, unwavering and true.`,
      `<strong>${capitalizedValue}</strong> is not just a value—it is my essence.`,
      `Through <strong>${capitalizedValue}</strong>, I forge my destiny.`
    ];
    const template = templates[index % templates.length];
    valueStatements += `<p>${template}</p>`;
  });
  
  return `
    <h4>Your Personal Empowerment Manifesto</h4>
    <div style="margin-top: 2rem; padding: 2rem; background: rgba(124, 58, 237, 0.1); border-radius: 12px; border: 2px solid var(--accent-purple);">
      <p style="font-size: 1.2rem; font-style: italic; color: var(--accent-gold); margin-bottom: 2rem;">${intro}</p>
      ${valueStatements}
      <p style="font-size: 1.2rem; font-style: italic; color: var(--accent-gold); margin-top: 2rem; margin-bottom: 0;">${conclusion}</p>
    </div>
    <p style="margin-top: 1.5rem; text-align: center; color: rgba(241, 245, 249, 0.7);">Save this manifesto. Read it daily. Let it become your truth.</p>
  `;
}

// Protocol Forger
function setupProtocolForger() {
  const btn = document.getElementById('protocolBtn');
  const input = document.getElementById('protocolInput');
  const output = document.getElementById('protocolOutput');

  btn.addEventListener('click', () => {
    const challenge = input.value.trim();
    
    if (!challenge) {
      output.innerHTML = '<p style="color: var(--accent-gold);">Please describe your obstacle or mission.</p>';
      output.classList.add('visible');
      return;
    }

    const protocol = generateProtocol(challenge);
    output.innerHTML = protocol;
    output.classList.add('visible');
    
    setTimeout(() => {
      output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  });
}

function generateProtocol(challenge) {
  const lowerChallenge = challenge.toLowerCase();
  
  // Detect challenge type for more tailored responses
  let protocolType = 'general';
  if (lowerChallenge.includes('career') || lowerChallenge.includes('job') || lowerChallenge.includes('work')) {
    protocolType = 'career';
  } else if (lowerChallenge.includes('fear') || lowerChallenge.includes('afraid') || lowerChallenge.includes('scared')) {
    protocolType = 'fear';
  } else if (lowerChallenge.includes('relationship') || lowerChallenge.includes('family') || lowerChallenge.includes('social')) {
    protocolType = 'relationships';
  } else if (lowerChallenge.includes('business') || lowerChallenge.includes('entrepreneur') || lowerChallenge.includes('startup')) {
    protocolType = 'business';
  }
  
  const protocols = {
    career: {
      step1: {
        title: 'Clarity Through Inventory',
        action: 'Create a detailed inventory of your transferable skills, accomplishments, and unique value propositions. Not what your current job defines—what <strong>you</strong> bring to any situation. List 20 specific skills and 10 concrete achievements.'
      },
      step2: {
        title: 'Micro-Experiments in Parallel',
        action: 'While maintaining current stability, launch 3 micro-experiments in your desired direction: informational interviews with people in your target field, a side project that demonstrates new skills, and one bold application to a reach opportunity. Do all three within 14 days.'
      },
      step3: {
        title: 'Momentum Amplification',
        action: 'Build on whichever experiment yields the most traction. Document your learning publicly (blog, LinkedIn, social media) to create visibility and accountability. Momentum attracts opportunity—make your transformation visible.'
      }
    },
    fear: {
      step1: {
        title: 'Fear Deconstruction',
        action: 'Write down your fear in explicit detail. Then answer: What is the <strong>worst realistic outcome</strong>? What is the <strong>best possible outcome</strong>? What is the <strong>most likely outcome</strong>? You\'ll discover your fear is often catastrophizing the improbable.'
      },
      step2: {
        title: 'Graduated Exposure Protocol',
        action: 'Break your fear into 10 progressively challenging steps. Start with the easiest version—so easy it feels almost silly. Complete it. Then the next. Each step rewires your neural pathways, proving your capacity exceeds your fear.'
      },
      step3: {
        title: 'Post-Action Analysis',
        action: 'After each step, journal the reality vs. your expectation. You\'ll build an evidence file proving your resilience. Fear thrives in imagination; evidence destroys it. Your past courage becomes fuel for future bravery.'
      }
    },
    relationships: {
      step1: {
        title: 'Boundary Architecture',
        action: 'Define your non-negotiable boundaries in relationships. What behaviors will you no longer tolerate? What do you need to thrive? Write these down with crystal clarity. You cannot build healthy relationships without knowing your limits.'
      },
      step2: {
        title: 'Courageous Communication',
        action: 'Have <strong>one</strong> difficult conversation you\'ve been avoiding. Use "I" statements: "I feel X when Y happens. I need Z." No blame, no manipulation—just clear, honest expression of your truth. Gauge the response carefully.'
      },
      step3: {
        title: 'Relationship Evaluation',
        action: 'Based on the response to your boundaries and honest communication, evaluate whether this relationship serves your growth. Not all relationships are meant to last forever. Some people were chapters, not the whole book. Choose relationships that honor your becoming.'
      }
    },
    business: {
      step1: {
        title: 'Minimum Viable Validation',
        action: 'Before investing significant time/money, validate your idea with <strong>10 real potential customers</strong>. Not friends/family—strangers who fit your target market. Ask: Would you pay $X for Y? What objections do they raise? Pivot based on real feedback.'
      },
      step2: {
        title: 'Prototype &amp; Presell',
        action: 'Create the simplest possible version of your product/service—even if it\'s manual behind the scenes. Then presell it to 5 people. This accomplishes two things: it validates real demand and generates seed capital before you build the full solution.'
      },
      step3: {
        title: 'Iterative Optimization',
        action: 'Launch imperfectly and iterate based on customer feedback. Perfection is the enemy of progress. Each customer interaction provides data. Optimize for speed of learning, not flawless execution. The market will tell you what to build—if you listen.'
      }
    },
    general: {
      step1: {
        title: 'Radical Clarity Extraction',
        action: 'Write down your obstacle in one sentence. Then ask "Why" five times, digging deeper with each answer. This uncovers the <strong>root cause</strong>, not just symptoms. Most obstacles dissolve when you address the actual core issue rather than surface manifestations.'
      },
      step2: {
        title: 'Immediate Action Bias',
        action: 'Identify the single smallest action you can take <strong>today</strong> that moves you toward overcoming this obstacle. Not planning, not researching—<strong>doing</strong>. Small actions break paralysis and create momentum. Momentum is the antidote to overwhelm.'
      },
      step3: {
        title: 'Accountability Architecture',
        action: 'Tell three people about your commitment and ask them to check in weekly. Better yet, find one person attempting something similar and create mutual accountability. Shared commitment multiplies resolve. You cannot hide from yourself when others witness your journey.'
      }
    }
  };
  
  const selectedProtocol = protocols[protocolType];
  
  return `
    <h4>Your Precision-Engineered Action Protocol</h4>
    <p style="margin-bottom: 2rem; font-style: italic; color: rgba(241, 245, 249, 0.7);">Based on your stated challenge, here is your roadmap to transformation:</p>
    
    <div style="padding: 2rem; background: rgba(30, 41, 59, 0.6); border-radius: 12px; border-left: 4px solid var(--accent-teal); margin-bottom: 1.5rem;">
      <h5 style="color: var(--accent-gold); font-size: 1.4rem; margin-bottom: 1rem;">STEP 1: ${selectedProtocol.step1.title}</h5>
      <p style="line-height: 1.8; margin-bottom: 0;">${selectedProtocol.step1.action}</p>
    </div>
    
    <div style="padding: 2rem; background: rgba(30, 41, 59, 0.6); border-radius: 12px; border-left: 4px solid var(--accent-purple); margin-bottom: 1.5rem;">
      <h5 style="color: var(--accent-gold); font-size: 1.4rem; margin-bottom: 1rem;">STEP 2: ${selectedProtocol.step2.title}</h5>
      <p style="line-height: 1.8; margin-bottom: 0;">${selectedProtocol.step2.action}</p>
    </div>
    
    <div style="padding: 2rem; background: rgba(30, 41, 59, 0.6); border-radius: 12px; border-left: 4px solid var(--accent-gold); margin-bottom: 1.5rem;">
      <h5 style="color: var(--accent-gold); font-size: 1.4rem; margin-bottom: 1rem;">STEP 3: ${selectedProtocol.step3.title}</h5>
      <p style="line-height: 1.8; margin-bottom: 0;">${selectedProtocol.step3.action}</p>
    </div>
    
    <div style="margin-top: 2rem; padding: 1.5rem; background: rgba(212, 175, 55, 0.1); border-radius: 12px; border: 2px solid var(--accent-gold);">
      <p style="font-size: 1.1rem; margin-bottom: 1rem;"><strong style="color: var(--accent-gold);">Divine Certainty:</strong></p>
      <p style="line-height: 1.8; margin-bottom: 0;">This protocol is not theoretical—it is a battle-tested pathway forged by those who refused to accept limitations. You possess every resource necessary for transformation. The question is not "Can I?" but "Will I?" Your ascension begins the moment you take Step 1. Not tomorrow. Today.</p>
    </div>
  `;
}

// Initialize all functionality
function init() {
  // Setup event listeners
  window.addEventListener('scroll', () => {
    updateProgressBar();
    handleNavbarScroll();
    handleScrollIndicator();
  });
  
  // Setup mobile menu
  setupMobileMenu();
  
  // Setup interactive elements
  setupMaslowToggle();
  setupDeconstructionEngine();
  setupAssessment();
  setupManifestoForge();
  setupProtocolForger();
  
  // Setup intersection observer
  observeSections();
  
  // Initial calls
  updateProgressBar();
  handleNavbarScroll();
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}