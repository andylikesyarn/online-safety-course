import React, { useState, useEffect } from 'react';
import { Shield, Lock, Eye, Users, Heart, Globe, AlertTriangle, CheckCircle, ChevronRight, ChevronLeft, Award, Download, BookOpen, MessageCircle, Smartphone, UserCheck, FileText, ArrowRight, X, Check } from 'lucide-react';

const courseModules = [
  {
    id: 'intro',
    title: 'Welcome',
    icon: BookOpen,
    color: 'bg-indigo-500',
    content: {
      title: 'Online Safety for Teens',
      sections: [
        {
          heading: 'Why This Course Matters',
          text: `The internet is an incredible tool for learning, connecting, and expressing yourself. But navigating online spaces safely requires knowledge and skills that aren't always obvious. This course will give you practical tools to protect yourself, your privacy, and your wellbeing online.`
        },
        {
          heading: 'What You\'ll Learn',
          text: `We'll cover essential digital safety skills, how to protect your personal information, recognize manipulation and threats, and specific guidance for teens who may face additional risks due to their identity or background. Every section includes practical steps you can take right away.`
        },
        {
          heading: 'A Note on Privacy',
          text: `Your safety is the priority. Everything you learn here is designed to give YOU control over your digital life. You decide what to share, who to trust, and how to protect yourself.`
        }
      ]
    },
    quiz: null
  },
  {
    id: 'passwords',
    title: 'Passwords & Accounts',
    icon: Lock,
    color: 'bg-blue-500',
    content: {
      title: 'Protecting Your Accounts',
      sections: [
        {
          heading: 'Creating Strong Passwords',
          text: `Strong passwords are your first line of defense. Use at least 12 characters with a mix of letters, numbers, and symbols. Better yet, use passphrases—random words strung together like "purple-elephant-dancing-tuesday" are both strong and memorable. Never use personal information like birthdays or pet names.`
        },
        {
          heading: 'Password Managers',
          text: `A password manager (like Bitwarden, which is free) creates and stores unique passwords for every account. You only need to remember one master password. This means if one site gets hacked, your other accounts stay safe.`
        },
        {
          heading: 'Two-Factor Authentication (2FA)',
          text: `2FA adds a second step to logging in—usually a code from your phone. Even if someone steals your password, they can't get in without that second factor. Enable 2FA on all important accounts: email, social media, banking, and gaming.`
        },
        {
          heading: 'Recovery Options',
          text: `Set up account recovery options (backup email, phone number) that YOU control. Write down backup codes and store them safely offline. If you lose access to your main recovery method, these are your lifeline.`
        }
      ]
    },
    quiz: {
      question: 'Which is the strongest password?',
      options: [
        'MyDog2024!',
        'password123',
        'correct-horse-battery-staple',
        'J@n3D0e'
      ],
      correct: 2,
      explanation: 'Long passphrases with random words are both strong and memorable. Personal information and common substitutions are easier to crack.'
    }
  },
  {
    id: 'privacy',
    title: 'Privacy Settings',
    icon: Eye,
    color: 'bg-purple-500',
    content: {
      title: 'Controlling Your Digital Footprint',
      sections: [
        {
          heading: 'Social Media Privacy',
          text: `Every platform has privacy settings—use them. Set accounts to private by default. Review who can see your posts, tag you, and find you through search. Regularly check these settings as platforms often change them without warning.`
        },
        {
          heading: 'Location Data',
          text: `Your phone constantly tracks your location. Disable location services for apps that don't need it. Be especially careful with social media—posting your location in real-time tells everyone where you are (and aren't). Many photos include hidden location data (EXIF data) that reveals where they were taken.`
        },
        {
          heading: 'Data Collection',
          text: `Apps and websites collect data about you to sell to advertisers or other companies. Use privacy-focused browsers like Firefox or Brave. Consider using a VPN (Virtual Private Network) to hide your internet activity from your ISP. Read app permissions carefully before accepting.`
        },
        {
          heading: 'The Permanence of Data',
          text: `Assume anything you post online could exist forever. Screenshots spread, deleted posts can be recovered, and the internet has a long memory. Before posting, ask: "Would I be okay with everyone seeing this in 10 years?"`
        }
      ]
    },
    quiz: {
      question: 'What hidden information might be in a photo you post online?',
      options: [
        'Your exact GPS location',
        'The device you used',
        'The date and time it was taken',
        'All of the above'
      ],
      correct: 3,
      explanation: 'Photos contain EXIF metadata including location, device info, and timestamps. Most social platforms strip this data, but not all—and screenshots preserve it.'
    }
  },
  {
    id: 'phishing',
    title: 'Scams & Phishing',
    icon: AlertTriangle,
    color: 'bg-red-500',
    content: {
      title: 'Recognizing Manipulation',
      sections: [
        {
          heading: 'What is Phishing?',
          text: `Phishing is when scammers pretend to be someone trustworthy to steal your information. They might send emails that look like they're from Instagram, texts claiming to be your bank, or DMs from accounts impersonating friends. The goal is to get you to click a malicious link or share sensitive info.`
        },
        {
          heading: 'Red Flags to Watch For',
          text: `Urgency ("Act now or lose your account!"), requests for passwords or personal info, slight misspellings in URLs (amaz0n.com vs amazon.com), generic greetings ("Dear User"), and too-good-to-be-true offers. Legitimate companies never ask for passwords via email or DM.`
        },
        {
          heading: 'Social Engineering',
          text: `Scammers often research you first using public information. They might reference your school, interests, or friends to seem legitimate. If someone you don't know well asks for personal information or money—especially with a sense of urgency—verify their identity through a different channel before responding.`
        },
        {
          heading: 'What To Do',
          text: `Never click suspicious links. Go directly to websites by typing the URL yourself. When in doubt, contact the company directly through official channels. If you think you've been phished, change your passwords immediately and enable 2FA.`
        }
      ]
    },
    quiz: {
      question: 'You receive an urgent DM saying your Instagram will be deleted unless you verify your password. What should you do?',
      options: [
        'Click the link and enter your password quickly',
        'Ignore it—Instagram would never ask for your password via DM',
        'Forward it to friends to warn them',
        'Reply asking for more information'
      ],
      correct: 1,
      explanation: 'Legitimate platforms never ask for passwords via DM. This is a classic phishing attempt. Ignore and report it.'
    }
  },
  {
    id: 'cyberbullying',
    title: 'Cyberbullying',
    icon: MessageCircle,
    color: 'bg-orange-500',
    content: {
      title: 'Handling Online Harassment',
      sections: [
        {
          heading: 'Recognizing Cyberbullying',
          text: `Cyberbullying includes repeated harassment, threats, humiliation, spreading rumors, sharing private information, or exclusion from online groups meant to hurt. It's not just "drama"—it can have serious effects on mental health. If it makes you feel unsafe, anxious, or hurt, it matters.`
        },
        {
          heading: 'Document Everything',
          text: `Take screenshots of harassment before blocking or reporting. Include dates, usernames, and the full conversation. Save these files somewhere safe (cloud storage or external drive). This documentation may be needed if you report to school, parents, or authorities.`
        },
        {
          heading: 'Protect Yourself',
          text: `Don't respond to bullies—reactions often encourage them. Block and report accounts. Adjust privacy settings to limit who can contact you. If threats involve physical violence or illegal content, tell a trusted adult and consider reporting to local authorities.`
        },
        {
          heading: 'Getting Support',
          text: `You don't have to handle this alone. Talk to someone you trust—a parent, teacher, counselor, or friend. Crisis Text Line: Text HOME to 741741. StopBullying.gov has resources and reporting guides. Remember: cyberbullying reflects the bully's character, not your worth.`
        }
      ]
    },
    quiz: {
      question: 'What should you do FIRST when experiencing cyberbullying?',
      options: [
        'Respond to defend yourself',
        'Delete all the messages immediately',
        'Take screenshots to document the harassment',
        'Create a new account and start over'
      ],
      correct: 2,
      explanation: 'Documentation is crucial. Screenshots preserve evidence you may need for reports. Never delete evidence before saving it.'
    }
  },
  {
    id: 'predators',
    title: 'Online Predators',
    icon: UserCheck,
    color: 'bg-rose-600',
    content: {
      title: 'Recognizing Dangerous Relationships',
      sections: [
        {
          heading: 'Grooming Warning Signs',
          text: `Predators build trust over time. Warning signs include: adults who seem overly interested in your problems, who want to keep your relationship secret, who give excessive compliments or gifts, who try to isolate you from friends/family, or who gradually introduce sexual topics. Trust your instincts if something feels off.`
        },
        {
          heading: 'Age Deception',
          text: `People online may not be who they claim. Someone saying they're 16 could be 40. Be skeptical of people you've never met in person, especially if they're reluctant to video chat or meet in safe public spaces. Reverse image search profile pictures—stolen photos are common.`
        },
        {
          heading: 'Pressure and Manipulation',
          text: `Predators often use guilt, threats, or blackmail. "If you really cared about me..." or "I'll tell everyone your secrets if you don't..." are manipulation tactics. No one who truly cares about you would pressure you into anything that makes you uncomfortable. Real relationships don't require secrets.`
        },
        {
          heading: 'What To Do',
          text: `If someone makes you uncomfortable, you can stop talking to them—you owe no explanation. Tell a trusted adult. If you've shared personal images or information, know that you're not in trouble—adults should protect you, not blame you. Report to NCMEC's CyberTipline: CyberTipline.org`
        }
      ]
    },
    quiz: {
      question: 'An online friend you\'ve never met wants to send you gifts and asks you to keep your friendship a secret. This is:',
      options: [
        'Romantic and thoughtful',
        'Normal for online friendships',
        'A major warning sign of grooming',
        'Only concerning if they ask for photos'
      ],
      correct: 2,
      explanation: 'Secrecy and gift-giving from strangers are classic grooming tactics designed to create obligation and isolation. Healthy relationships don\'t require secrets from trusted adults.'
    }
  },
  {
    id: 'trans',
    title: 'Trans Youth Safety',
    icon: Heart,
    color: 'bg-pink-500',
    content: {
      title: 'Protecting Your Identity Online',
      sections: [
        {
          heading: 'Privacy in Hostile Environments',
          text: `In the current political climate, trans youth face targeted harassment and surveillance. Protecting your privacy isn't paranoia—it's practical safety. You have the right to control who knows about your identity and when.`
        },
        {
          heading: 'Separating Online Identities',
          text: `Consider maintaining separate accounts: one with your legal name (for family/school) and one with your chosen name (for community/support). Use different email addresses, profile pictures, and don't link them. Be careful about following the same accounts from both profiles.`
        },
        {
          heading: 'Deadnaming and Doxxing',
          text: `Malicious actors may try to expose your legal name or pre-transition identity. Audit your old accounts—delete or private posts with old names/photos. Search your deadname online to see what's publicly linked to you. Use a name-change tracker to update accounts systematically.`
        },
        {
          heading: 'Medical Privacy',
          text: `If accessing gender-affirming care, be cautious about digital trails. Use private/incognito browsing for research. Be aware that some states are attempting to track healthcare. Period tracking and health apps may share data—review privacy policies carefully or use privacy-focused alternatives.`
        },
        {
          heading: 'Finding Safe Community',
          text: `Online trans communities can be lifelines, but verify you're in legitimate spaces. Trusted resources include The Trevor Project, PFLAG, and Trans Lifeline. Be wary of spaces that ask for personal details upfront or that have no moderation against harassment.`
        }
      ]
    },
    quiz: {
      question: 'Why might you want separate online accounts for different parts of your life?',
      options: [
        'To have more followers',
        'To protect your safety by controlling who knows what about you',
        'Because it\'s required by social media terms of service',
        'To avoid talking to family'
      ],
      correct: 1,
      explanation: 'Identity compartmentalization is a legitimate safety strategy. Controlling who has access to different parts of your identity protects you from harassment and potential real-world harm.'
    }
  },
  {
    id: 'neurodivergent',
    title: 'Neurodivergent Safety',
    icon: Smartphone,
    color: 'bg-teal-500',
    content: {
      title: 'Navigating Online Spaces',
      sections: [
        {
          heading: 'Understanding Your Needs',
          text: `Neurodivergent teens may experience online spaces differently. ADHD hyperfocus can lead to time loss; autistic pattern recognition is valuable but literal interpretation can make sarcasm/manipulation harder to detect. Knowing your own patterns helps you build protective strategies.`
        },
        {
          heading: 'Social Cues and Manipulation',
          text: `Online communication lacks tone, body language, and context. Manipulators exploit this. If something feels confusing or you're unsure if someone is joking or serious, it's okay to ask directly or consult someone you trust. You're not "missing something"—online communication IS harder to read.`
        },
        {
          heading: 'Managing Overwhelm',
          text: `Notification floods, infinite scrolling, and constant connectivity can be overwhelming. Build in protection: set app time limits, turn off non-essential notifications, schedule "offline hours," and curate feeds to reduce distressing content. It's not weakness—it's self-knowledge.`
        },
        {
          heading: 'Special Interests and Privacy',
          text: `Sharing special interests can connect you with community, but oversharing makes you predictable to scammers. Someone researching you can use your interests to seem trustworthy ("I love that game too!"). Be aware that enthusiasm doesn't equal trustworthiness.`
        },
        {
          heading: 'Executive Function Supports',
          text: `Password managers reduce memory load. 2FA apps are more reliable than remembering security questions. Bookmark official sites so you don't mistype URLs. These tools aren't "cheating"—they're smart adaptations that help everyone.`
        }
      ]
    },
    quiz: {
      question: 'A new online friend shares your exact special interest and agrees with everything you say. What should you consider?',
      options: [
        'They must be your soulmate',
        'This is suspicious—it could be manipulation',
        'You should immediately share personal details',
        'They\'re probably famous in your interest community'
      ],
      correct: 1,
      explanation: 'While genuine connections happen, perfect agreement can be a manipulation tactic called "mirroring." Real friends have their own opinions and occasionally disagree respectfully.'
    }
  },
  {
    id: 'immigrant',
    title: 'Immigrant Youth Safety',
    icon: Globe,
    color: 'bg-cyan-500',
    content: {
      title: 'Digital Safety for Immigrant Families',
      sections: [
        {
          heading: 'Understanding the Risks',
          text: `Immigrant families face unique digital surveillance risks. Social media posts, location data, and online activity can be monitored or used against families regardless of documentation status. Understanding these risks helps you protect yourself and loved ones.`
        },
        {
          heading: 'Communication Security',
          text: `Use end-to-end encrypted messaging apps like Signal for sensitive family communications. WhatsApp is encrypted but owned by Meta, which collects metadata. Avoid discussing documentation status, addresses, or travel plans on unencrypted platforms.`
        },
        {
          heading: 'Social Media Caution',
          text: `Be thoughtful about posting family members, home locations, and routines. Geotagged photos reveal locations. Check-ins announce when homes are empty. Consider who can see your posts and whether they could be used to track or target your family.`
        },
        {
          heading: 'Know Your Rights Online',
          text: `You have the right to remain silent online too. You don't have to answer questions about status on social media. Block and report accounts that harass you about immigration. Document harassment in case you need it for protective orders or reports.`
        },
        {
          heading: 'Emergency Preparedness',
          text: `Have a family communication plan that doesn't rely on devices that could be seized. Know trusted contacts' numbers by memory. United We Dream (unitedwedream.org) and RAICES have digital security guides specifically for immigrant families.`
        }
      ]
    },
    quiz: {
      question: 'Which messaging app offers the strongest protection for sensitive family communications?',
      options: [
        'Regular text messages (SMS)',
        'Facebook Messenger',
        'Signal',
        'Instagram DMs'
      ],
      correct: 2,
      explanation: 'Signal uses end-to-end encryption and collects minimal metadata. Regular SMS and most social media messages can be accessed by authorities with warrants.'
    }
  },
  {
    id: 'bipoc',
    title: 'BIPOC Youth Safety',
    icon: Users,
    color: 'bg-amber-500',
    content: {
      title: 'Digital Safety for BIPOC Youth',
      sections: [
        {
          heading: 'Hate Speech and Reporting',
          text: `BIPOC youth disproportionately experience online hate. Document everything with screenshots before reporting. Use platform report tools, but know they're often inadequate. Organizations like the Anti-Defamation League and Color of Change track platform accountability.`
        },
        {
          heading: 'Algorithmic Awareness',
          text: `Social media algorithms can create filter bubbles and may flag BIPOC content as "violations" more often than equivalent white content. If your content is wrongly removed, appeal it. Diversify platforms so you're not dependent on any single company's moderation decisions.`
        },
        {
          heading: 'Protest and Activism Safety',
          text: `If participating in protests or activism, protect yourself digitally. Use Signal for coordination. Disable facial recognition on your phone (use PIN instead). Post photos/videos that don't identify individuals unless they've consented. Blur faces of fellow protesters.`
        },
        {
          heading: 'Surveillance Awareness',
          text: `Law enforcement uses social media monitoring extensively. Be aware that public posts can be collected and analyzed. Activist groups may be specifically monitored. Review privacy settings and consider what information you share publicly.`
        },
        {
          heading: 'Building Resilient Communities',
          text: `Create backup communication channels for your communities. Have phone trees and contact lists offline. Support each other in documenting and reporting harassment. Organizations like the EFF (Electronic Frontier Foundation) offer free digital security trainings.`
        }
      ]
    },
    quiz: {
      question: 'Before posting photos from a protest, you should:',
      options: [
        'Tag everyone so they get credit',
        'Include location data so others can join',
        'Blur faces and remove identifying information',
        'Post immediately for maximum impact'
      ],
      correct: 2,
      explanation: 'Protecting fellow protesters\' identities prevents potential retaliation, job loss, or legal consequences. Always get consent before posting identifiable images of activists.'
    }
  },
  {
    id: 'political',
    title: 'Political Suppression',
    icon: Shield,
    color: 'bg-violet-600',
    content: {
      title: 'Protecting Yourself in a Hostile Political Climate',
      sections: [
        {
          heading: 'Understanding the Landscape',
          text: `Young people—especially those with marginalized identities—face increasing political targeting. Book bans, restrictions on discussing identity, and surveillance of activists are real. Digital literacy includes understanding how to protect yourself in this environment.`
        },
        {
          heading: 'Encrypted Communication Basics',
          text: `End-to-end encryption means only you and the recipient can read messages. Signal is considered the gold standard. Even encrypted apps collect some metadata (who talked to whom, when). For the most sensitive communications, consider in-person conversations.`
        },
        {
          heading: 'Protecting Your Browsing',
          text: `Your internet provider can see every site you visit. Use a VPN (Proton VPN has a free tier) to hide your browsing. Tor browser provides even stronger anonymity for sensitive research. Clear browser history and cookies regularly.`
        },
        {
          heading: 'School Device Awareness',
          text: `School-issued devices are monitored. Administrators can see browsing history, read emails, and sometimes even see screens in real-time. Never use school devices for personal research about identity, health, or political activity. Use your personal device on your own network.`
        },
        {
          heading: 'Building Trust Networks',
          text: `Know who you can trust with what information. Not everyone needs to know everything about you. Create layers of trust: acquaintances, friends, close confidants. Practice discretion without paranoia—most people aren't threats, but protecting information is still wise.`
        },
        {
          heading: 'Resources',
          text: `EFF Surveillance Self-Defense (ssd.eff.org) is a free guide to digital safety. The ACLU has resources on student rights. The Freedom of the Press Foundation offers security guides. Knowledge is protection—educate yourself and others.`
        }
      ]
    },
    quiz: {
      question: 'Why should you avoid using school devices for personal research about identity or health?',
      options: [
        'School WiFi is too slow',
        'School devices are monitored and administrators can see your activity',
        'It\'s against the rules to use school devices at home',
        'School devices don\'t have good browsers'
      ],
      correct: 1,
      explanation: 'School-issued devices have monitoring software. Your browsing history, searches, and sometimes even your screen can be viewed by administrators. Use personal devices for personal research.'
    }
  }
];

export default function App() {
  const [currentModule, setCurrentModule] = useState(0);
  const [completedModules, setCompletedModules] = useState(new Set());
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showQuizResult, setShowQuizResult] = useState({});
  const [studentName, setStudentName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);
  const [completionDate, setCompletionDate] = useState(null);

  const module = courseModules[currentModule];
  const progress = (completedModules.size / courseModules.length) * 100;
  const allCompleted = completedModules.size === courseModules.length;

  const handleQuizAnswer = (moduleId, answerIndex) => {
    setQuizAnswers(prev => ({ ...prev, [moduleId]: answerIndex }));
    setShowQuizResult(prev => ({ ...prev, [moduleId]: true }));
  };

  const completeModule = () => {
    const newCompleted = new Set(completedModules);
    newCompleted.add(module.id);
    setCompletedModules(newCompleted);
    
    if (newCompleted.size === courseModules.length) {
      setCompletionDate(new Date());
    }
    
    if (currentModule < courseModules.length - 1) {
      setCurrentModule(currentModule + 1);
      setShowQuizResult({});
    }
  };

  const canCompleteModule = () => {
    if (!module.quiz) return true;
    return showQuizResult[module.id] && quizAnswers[module.id] === module.quiz.correct;
  };

  const generateCertificatePDF = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Online Safety Certificate - ${studentName}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Open+Sans:wght@400;600&display=swap');
          
          * { margin: 0; padding: 0; box-sizing: border-box; }
          
          body {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: #f0f0f0;
            padding: 20px;
          }
          
          .certificate {
            width: 800px;
            height: 600px;
            background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
            border-radius: 8px;
            padding: 40px;
            position: relative;
            overflow: hidden;
          }
          
          .certificate::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
            opacity: 0.5;
          }
          
          .inner {
            background: white;
            border-radius: 4px;
            height: 100%;
            padding: 40px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            position: relative;
            text-align: center;
          }
          
          .shield {
            width: 60px;
            height: 60px;
            color: #1e3a5f;
          }
          
          .title {
            font-family: 'Playfair Display', serif;
            font-size: 32px;
            color: #1e3a5f;
            margin-top: 10px;
          }
          
          .subtitle {
            font-family: 'Open Sans', sans-serif;
            font-size: 14px;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 3px;
            margin-top: 10px;
          }
          
          .presented {
            font-family: 'Open Sans', sans-serif;
            font-size: 14px;
            color: #64748b;
            margin-top: 20px;
          }
          
          .name {
            font-family: 'Playfair Display', serif;
            font-size: 36px;
            color: #1e3a5f;
            margin-top: 10px;
            border-bottom: 2px solid #e2e8f0;
            padding: 0 40px 10px;
          }
          
          .completion {
            font-family: 'Open Sans', sans-serif;
            font-size: 14px;
            color: #475569;
            margin-top: 20px;
            line-height: 1.6;
            max-width: 500px;
          }
          
          .date {
            font-family: 'Open Sans', sans-serif;
            font-size: 14px;
            color: #64748b;
            margin-top: 20px;
          }
          
          .modules {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 8px;
            margin-top: 15px;
            max-width: 600px;
          }
          
          .module-badge {
            background: #f1f5f9;
            color: #475569;
            padding: 4px 12px;
            border-radius: 20px;
            font-family: 'Open Sans', sans-serif;
            font-size: 11px;
          }
          
          @media print {
            body { background: white; padding: 0; }
            .certificate { box-shadow: none; }
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="inner">
            <svg class="shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <div class="title">Certificate of Completion</div>
            <div class="subtitle">Digital Safety & Online Security</div>
            <div class="presented">This certifies that</div>
            <div class="name">${studentName || 'Student'}</div>
            <div class="completion">
              has successfully completed the comprehensive Online Safety Course,
              demonstrating knowledge in digital security, privacy protection,
              and safe online practices.
            </div>
            <div class="modules">
              ${courseModules.filter(m => m.id !== 'intro').map(m => 
                `<span class="module-badge">${m.title}</span>`
              ).join('')}
            </div>
            <div class="date">Completed on ${completionDate ? completionDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>
        </div>
        <script>window.onload = () => window.print();</script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-600 rounded-lg">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-bold text-lg">Digital Safety Academy</h1>
                <p className="text-xs text-slate-400">Empowering teens to navigate online spaces safely</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-slate-400">Progress</p>
                <p className="font-bold text-indigo-400">{Math.round(progress)}% Complete</p>
              </div>
              <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-6xl mx-auto">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-slate-800/50 border-r border-slate-700 p-4 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="space-y-1">
            {courseModules.map((mod, index) => {
              const Icon = mod.icon;
              const isCompleted = completedModules.has(mod.id);
              const isCurrent = index === currentModule;
              
              return (
                <button
                  key={mod.id}
                  onClick={() => setCurrentModule(index)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left text-sm ${
                    isCurrent 
                      ? 'bg-indigo-600 text-white' 
                      : isCompleted 
                        ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700' 
                        : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-300'
                  }`}
                >
                  <div className={`p-1.5 rounded ${mod.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="flex-1 truncate">{mod.title}</span>
                  {isCompleted && <CheckCircle className="w-4 h-4 text-green-400" />}
                </button>
              );
            })}
          </nav>
          
          {allCompleted && (
            <div className="mt-6 p-4 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl">
              <Award className="w-8 h-8 mx-auto mb-2" />
              <p className="text-center text-sm font-medium">Course Complete!</p>
              <button
                onClick={() => setShowCertificate(true)}
                className="w-full mt-3 py-2 bg-white text-indigo-600 rounded-lg font-medium text-sm hover:bg-slate-100 transition-colors"
              >
                Get Certificate
              </button>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-3xl">
            {/* Module Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`p-4 rounded-2xl ${module.color}`}>
                <module.icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Module {currentModule + 1} of {courseModules.length}</p>
                <h2 className="text-3xl font-bold">{module.content.title}</h2>
              </div>
            </div>

            {/* Content Sections */}
            <div className="space-y-6">
              {module.content.sections.map((section, idx) => (
                <div key={idx} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                  <h3 className="text-xl font-semibold mb-3 text-indigo-300">{section.heading}</h3>
                  <p className="text-slate-300 leading-relaxed">{section.text}</p>
                </div>
              ))}
            </div>

            {/* Quiz Section */}
            {module.quiz && (
              <div className="mt-8 bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-400" />
                  Knowledge Check
                </h3>
                <p className="text-lg mb-4">{module.quiz.question}</p>
                <div className="space-y-2">
                  {module.quiz.options.map((option, idx) => {
                    const isSelected = quizAnswers[module.id] === idx;
                    const isCorrect = idx === module.quiz.correct;
                    const showResult = showQuizResult[module.id];
                    
                    let buttonStyle = 'bg-slate-700 hover:bg-slate-600 border-transparent';
                    if (showResult) {
                      if (isCorrect) {
                        buttonStyle = 'bg-green-900/50 border-green-500 text-green-300';
                      } else if (isSelected && !isCorrect) {
                        buttonStyle = 'bg-red-900/50 border-red-500 text-red-300';
                      }
                    } else if (isSelected) {
                      buttonStyle = 'bg-indigo-600 border-indigo-500';
                    }
                    
                    return (
                      <button
                        key={idx}
                        onClick={() => !showResult && handleQuizAnswer(module.id, idx)}
                        disabled={showResult}
                        className={`w-full p-4 rounded-lg border-2 text-left transition-all flex items-center gap-3 ${buttonStyle}`}
                      >
                        <span className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-sm font-medium">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                        {showResult && isCorrect && <Check className="w-5 h-5 ml-auto text-green-400" />}
                        {showResult && isSelected && !isCorrect && <X className="w-5 h-5 ml-auto text-red-400" />}
                      </button>
                    );
                  })}
                </div>
                
                {showQuizResult[module.id] && (
                  <div className={`mt-4 p-4 rounded-lg ${
                    quizAnswers[module.id] === module.quiz.correct 
                      ? 'bg-green-900/30 border border-green-500/30' 
                      : 'bg-amber-900/30 border border-amber-500/30'
                  }`}>
                    <p className={`font-medium ${
                      quizAnswers[module.id] === module.quiz.correct ? 'text-green-400' : 'text-amber-400'
                    }`}>
                      {quizAnswers[module.id] === module.quiz.correct ? '✓ Correct!' : '✗ Not quite right'}
                    </p>
                    <p className="text-slate-300 mt-1">{module.quiz.explanation}</p>
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setCurrentModule(Math.max(0, currentModule - 1))}
                disabled={currentModule === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Previous
              </button>
              
              {currentModule < courseModules.length - 1 ? (
                <button
                  onClick={completeModule}
                  disabled={!canCompleteModule()}
                  className="flex items-center gap-2 px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                >
                  {completedModules.has(module.id) ? 'Continue' : 'Complete & Continue'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    completeModule();
                    if (canCompleteModule()) setShowCertificate(true);
                  }}
                  disabled={!canCompleteModule()}
                  className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                >
                  Complete Course
                  <Award className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Your Certificate</h2>
              <button 
                onClick={() => setShowCertificate(false)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  Enter your name for the certificate
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-400"
                />
              </div>
              
              {/* Certificate Preview */}
              <div id="certificate-content" className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl p-1">
                <div className="bg-white rounded-lg p-8 text-center text-slate-800">
                  <Shield className="w-12 h-12 mx-auto text-indigo-600 mb-4" />
                  <h3 className="text-2xl font-serif font-bold text-indigo-900">Certificate of Completion</h3>
                  <p className="text-sm text-slate-500 uppercase tracking-widest mt-2">Digital Safety & Online Security</p>
                  
                  <div className="my-6">
                    <p className="text-slate-500">This certifies that</p>
                    <p className="text-3xl font-serif font-bold text-indigo-900 mt-2 border-b-2 border-slate-200 pb-2 inline-block px-8">
                      {studentName || 'Your Name'}
                    </p>
                  </div>
                  
                  <p className="text-slate-600 max-w-md mx-auto">
                    has successfully completed the comprehensive Online Safety Course, 
                    demonstrating knowledge in digital security, privacy protection, 
                    and safe online practices.
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-2 mt-6">
                    {courseModules.filter(m => m.id !== 'intro').map(m => (
                      <span key={m.id} className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                        {m.title}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-sm text-slate-400 mt-6">
                    Completed on {completionDate ? completionDate.toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    }) : new Date().toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
              
              <button
                onClick={generateCertificatePDF}
                disabled={!studentName.trim()}
                className="w-full mt-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium flex items-center justify-center gap-2 transition-all"
              >
                <Download className="w-5 h-5" />
                Download Certificate (PDF)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
