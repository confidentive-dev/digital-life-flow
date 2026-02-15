const categoryInfo = {
    foundations: {
        title: '📱 Smartphone & Internet Basics - Learning Path',
        levels: [
            {
                name: 'Level 1: Your Device',
                boxes: [
                    {
                        title: 'Parts of Your Smartphone',
                        content: 'Learn the physical buttons, touchscreen, camera, speakers, and charging port. Understand what each part does.'
                    },
                    {
                        title: 'Turning On & Unlocking',
                        content: 'Power on your device, set up a screen lock (PIN, fingerprint, or face), and learn to wake and unlock your phone.'
                    },
                    {
                        title: 'The Home Screen',
                        content: 'Understand app icons, wallpaper, the status bar (battery, signal, WiFi), and how to swipe between pages.'
                    }
                ]
            },
            {
                name: 'Level 2: Core Touch Skills',
                boxes: [
                    {
                        title: 'Tapping, Swiping & Scrolling',
                        content: 'Master the basic gestures: tap to open, swipe to scroll, pinch to zoom, and long-press for more options.'
                    },
                    {
                        title: 'Typing on the Keyboard',
                        content: 'Use the on-screen keyboard to type text. Learn about autocorrect, capitalization, numbers, and symbols.'
                    },
                    {
                        title: 'Opening & Closing Apps',
                        content: 'Tap an app to open it, use the home button or gesture to leave, and learn to switch between open apps.'
                    }
                ]
            },
            {
                name: 'Level 3: Getting Connected',
                boxes: [
                    {
                        title: 'Connecting to WiFi',
                        content: 'Find and join your home WiFi network. Understand the WiFi symbol and when you\'re connected or not.'
                    },
                    {
                        title: 'WiFi vs Cellular Data',
                        content: 'Understand the difference between WiFi (free, at home) and cellular data (uses your phone plan). Know which you\'re using.'
                    },
                    {
                        title: 'What Is a Web Browser?',
                        content: 'Learn to use Safari or Chrome to visit websites. Understand the address bar, search, back button, and tabs.'
                    }
                ]
            },
            {
                name: 'Level 4: Essential Setup',
                boxes: [
                    {
                        title: 'Your Apple ID or Google Account',
                        content: 'Set up the account that powers your phone. This lets you download apps, back up data, and access key services.'
                    },
                    {
                        title: 'Downloading Apps',
                        content: 'Use the App Store (iPhone) or Play Store (Android) to search for, download, and install apps safely.'
                    },
                    {
                        title: 'Adjusting Settings',
                        content: 'Change brightness, volume, text size, and notifications. Customize your phone to be comfortable for you.'
                    },
                    {
                        title: 'Keeping Your Phone Updated',
                        content: 'Learn why software updates matter, how to check for updates, and how to install them to keep your phone secure.'
                    }
                ]
            }
        ]
    },
    health: {
        title: '🏥 Health & Wellness - Learning Path',
        levels: [
            {
                name: 'Level 1: Foundation',
                boxes: [
                    {
                        title: 'Device Setup',
                        content: 'Learn to unlock and navigate your phone/tablet. Understand home screen, apps, and settings.'
                    },
                    {
                        title: 'Internet Connection',
                        content: 'Connect to WiFi at home. Understand cellular data vs WiFi. Learn when you\'re connected.'
                    },
                    {
                        title: 'Create Email Account',
                        content: 'Set up a secure email (Gmail/Outlook). Learn to send and receive messages.'
                    }
                ]
            },
            {
                name: 'Level 2: Access Healthcare',
                boxes: [
                    {
                        title: 'Patient Portal Registration',
                        content: 'Register with your doctor\'s office portal. Verify your identity. Set up username and password.'
                    },
                    {
                        title: 'Download Health Apps',
                        content: 'Install your hospital/clinic app. Learn to find and download from App Store/Play Store.'
                    },
                    {
                        title: 'Basic Video Calls',
                        content: 'Practice video calls with family. Test camera and microphone. Understand mute and video on/off.'
                    }
                ]
            },
            {
                name: 'Level 3: Active Management',
                boxes: [
                    {
                        title: 'Schedule Telehealth Visits',
                        content: 'Book appointments online. Join video consultations. Share symptoms via messaging.'
                    },
                    {
                        title: 'Medication Management',
                        content: 'Set up prescription refills online. Use pill reminder apps. Track medication schedules.'
                    },
                    {
                        title: 'View Test Results',
                        content: 'Access lab results through portal. Understand how to read basic health metrics. Download records when needed.'
                    }
                ]
            },
            {
                name: 'Level 4: Proactive Wellness',
                boxes: [
                    {
                        title: 'Health Tracking',
                        content: 'Use apps to track blood pressure, glucose, weight. Sync wearable devices. Review trends over time.'
                    },
                    {
                        title: 'Research Health Info',
                        content: 'Find reliable health websites (Mayo Clinic, WebMD). Verify medical information. Discuss findings with doctor.'
                    },
                    {
                        title: 'Emergency Preparedness',
                        content: 'Set up Medical ID on phone. Share health info with emergency contacts. Know how to call for help quickly.'
                    }
                ]
            }
        ]
    },
    safety: {
        title: '🛡️ Safety & Scam Protection - Learning Path',
        levels: [
            {
                name: 'Level 1: Awareness',
                boxes: [
                    {
                        title: 'Understand Common Scams',
                        content: 'Learn about phishing emails, phone scams, and fake websites. Know that legitimate organizations never ask for passwords.'
                    },
                    {
                        title: 'Recognize Red Flags',
                        content: 'Urgency tactics, threats, too-good-to-be-true offers. Requests for gift cards or wire transfers. Spelling/grammar errors.'
                    },
                    {
                        title: 'Trust Your Instincts',
                        content: 'If something feels wrong, it probably is. It\'s okay to say no or hang up. You can always verify independently.'
                    }
                ]
            },
            {
                name: 'Level 2: Protection Basics',
                boxes: [
                    {
                        title: 'Strong Passwords',
                        content: 'Create unique passwords for each account. Use 12+ characters with mix of letters, numbers, symbols. Never share passwords.'
                    },
                    {
                        title: 'Password Manager',
                        content: 'Install a password manager (1Password, Bitwarden). Store all passwords securely. Use one master password.'
                    },
                    {
                        title: 'Email Safety',
                        content: 'Don\'t click suspicious links. Verify sender addresses carefully. Never open unexpected attachments.'
                    }
                ]
            },
            {
                name: 'Level 3: Active Defense',
                boxes: [
                    {
                        title: 'Two-Factor Authentication',
                        content: 'Enable 2FA on all important accounts (email, banking, social media). Use authenticator apps or security keys.'
                    },
                    {
                        title: 'Verify Before Acting',
                        content: 'Call companies directly using official numbers. Verify requests through separate channels. Never rush decisions.'
                    },
                    {
                        title: 'Safe Online Shopping',
                        content: 'Look for HTTPS and padlock icon. Use credit cards (not debit) for purchases. Check seller reviews and ratings.'
                    }
                ]
            },
            {
                name: 'Level 4: Expert Vigilance',
                boxes: [
                    {
                        title: 'Monitor Accounts',
                        content: 'Check bank/credit card statements regularly. Set up fraud alerts. Review account activity weekly.'
                    },
                    {
                        title: 'Report & Recover',
                        content: 'Know how to report scams (FTC, FBI IC3, local police). Freeze credit if needed. Help others avoid similar scams.'
                    },
                    {
                        title: 'Stay Updated',
                        content: 'Learn about new scam tactics. Share knowledge with friends and family. Attend digital safety workshops.'
                    }
                ]
            }
        ]
    },
    finance: {
        title: '💰 Finance & Banking - Learning Path',
        levels: [
            {
                name: 'Level 1: Getting Started',
                boxes: [
                    {
                        title: 'Understand Online Banking',
                        content: 'Learn what online banking can do. Know it\'s safe when done correctly. Understand benefits of digital finance.'
                    },
                    {
                        title: 'Bank Account Setup',
                        content: 'Register for online banking with your bank. Complete identity verification. Set up secure login credentials.'
                    },
                    {
                        title: 'Basic Navigation',
                        content: 'Log in to view balances. Check transaction history. Understand account summary page.'
                    }
                ]
            },
            {
                name: 'Level 2: Essential Tasks',
                boxes: [
                    {
                        title: 'Bill Payments',
                        content: 'Set up payees (utilities, credit cards). Make one-time payments. Schedule future payments.'
                    },
                    {
                        title: 'Money Transfers',
                        content: 'Transfer between your own accounts. Send money to family/friends. Understand transfer limits and timing.'
                    },
                    {
                        title: 'Mobile Check Deposit',
                        content: 'Download banking app. Take clear check photos. Submit deposits and track status.'
                    }
                ]
            },
            {
                name: 'Level 3: Automation & Security',
                boxes: [
                    {
                        title: 'Automatic Payments',
                        content: 'Set up recurring bill payments. Monitor autopay accounts. Know how to modify or cancel.'
                    },
                    {
                        title: 'Account Alerts',
                        content: 'Enable low balance alerts. Get notifications for large transactions. Set up fraud alerts.'
                    },
                    {
                        title: 'Security Best Practices',
                        content: 'Never share login info. Log out after each session. Use secure WiFi only. Enable 2FA.'
                    }
                ]
            },
            {
                name: 'Level 4: Advanced Management',
                boxes: [
                    {
                        title: 'Investment Accounts',
                        content: 'Access retirement accounts online. View investment performance. Understand basic portfolio management.'
                    },
                    {
                        title: 'Digital Budgeting',
                        content: 'Track spending with apps (Mint, YNAB). Categorize expenses. Set and monitor budget goals.'
                    },
                    {
                        title: 'Document Organization',
                        content: 'Download and save statements. Organize tax documents digitally. Create secure backups of financial records.'
                    }
                ]
            }
        ]
    },
    communication: {
        title: '💬 Communication - Learning Path',
        levels: [
            {
                name: 'Level 1: Foundation',
                boxes: [
                    {
                        title: 'Phone Basics',
                        content: 'Make and receive calls. Send and receive text messages. Save contacts with names and photos.'
                    },
                    {
                        title: 'Email Setup',
                        content: 'Create email account. Compose and send messages. Reply and forward emails. Attach photos.'
                    },
                    {
                        title: 'Contact Management',
                        content: 'Add contacts to phone. Organize with groups. Backup contact list.'
                    }
                ]
            },
            {
                name: 'Level 2: Video Calls',
                boxes: [
                    {
                        title: 'FaceTime/Video Apps',
                        content: 'Install video calling apps. Make first video call. Adjust camera angle and lighting.'
                    },
                    {
                        title: 'Call Controls',
                        content: 'Mute/unmute microphone. Turn camera on/off. Switch between front/back camera. End calls properly.'
                    },
                    {
                        title: 'Group Calls',
                        content: 'Join group video calls. See multiple people at once. Use simple features like raise hand.'
                    }
                ]
            },
            {
                name: 'Level 3: Social Media',
                boxes: [
                    {
                        title: 'Facebook Basics',
                        content: 'Create account safely. Add family and friends. View and like posts. Share photos.'
                    },
                    {
                        title: 'Privacy Settings',
                        content: 'Control who sees your posts. Manage friend requests. Block unwanted contacts. Review privacy regularly.'
                    },
                    {
                        title: 'Messaging Apps',
                        content: 'Use WhatsApp, Messenger for texting. Send photos and videos. Create group chats with family.'
                    }
                ]
            },
            {
                name: 'Level 4: Digital Citizenship',
                boxes: [
                    {
                        title: 'Online Etiquette',
                        content: 'Write clear, kind messages. Know when to call vs text. Avoid oversharing personal information.'
                    },
                    {
                        title: 'Voice Assistants',
                        content: 'Use Siri/Alexa/Google to make calls. Send messages hands-free. Set reminders to contact people.'
                    },
                    {
                        title: 'Stay Connected',
                        content: 'Regular video calls with family. Join online communities. Share life updates and photos.'
                    }
                ]
            }
        ]
    },
    entertainment: {
        title: '🎬 Entertainment - Learning Path',
        levels: [
            {
                name: 'Level 1: Getting Started',
                boxes: [
                    {
                        title: 'Smart TV Setup',
                        content: 'Connect TV to internet (WiFi or ethernet). Navigate TV menus. Understand remote control buttons.'
                    },
                    {
                        title: 'YouTube Basics',
                        content: 'Search for videos. Play, pause, adjust volume. Subscribe to favorite channels.'
                    },
                    {
                        title: 'Streaming Accounts',
                        content: 'Choose a service (Netflix, Hulu, etc.). Create account with email. Set up payment method.'
                    }
                ]
            },
            {
                name: 'Level 2: Navigation',
                boxes: [
                    {
                        title: 'Browse Content',
                        content: 'Search for shows and movies. Browse categories and recommendations. Understand ratings and descriptions.'
                    },
                    {
                        title: 'Playback Controls',
                        content: 'Play, pause, rewind, fast forward. Adjust volume and subtitles. Resume watching where you left off.'
                    },
                    {
                        title: 'Create Watchlists',
                        content: 'Save shows to watch later. Organize favorites. Remove finished content.'
                    }
                ]
            },
            {
                name: 'Level 3: Expand Horizons',
                boxes: [
                    {
                        title: 'Music & Podcasts',
                        content: 'Use Spotify, Apple Music, or Pandora. Create playlists. Listen to podcasts on topics you enjoy.'
                    },
                    {
                        title: 'E-Books & Audiobooks',
                        content: 'Download Kindle or library app. Borrow or purchase books. Adjust font size and brightness.'
                    },
                    {
                        title: 'News & Magazines',
                        content: 'Subscribe to digital news. Use news aggregator apps. Customize topics of interest.'
                    }
                ]
            },
            {
                name: 'Level 4: Engagement',
                boxes: [
                    {
                        title: 'Interactive Content',
                        content: 'Play brain games and puzzles. Try virtual tours of museums. Explore educational videos.'
                    },
                    {
                        title: 'Share & Discuss',
                        content: 'Share favorite shows with family. Watch parties with video calls. Join online fan communities.'
                    },
                    {
                        title: 'Content Creation',
                        content: 'Record simple videos. Share photos and memories. Write reviews and recommendations.'
                    }
                ]
            }
        ]
    },
    organization: {
        title: '📁 Organization - Learning Path',
        levels: [
            {
                name: 'Level 1: Digital Filing Basics',
                boxes: [
                    {
                        title: 'Understand Cloud Storage',
                        content: 'Learn what "the cloud" means. Know it\'s safe and accessible anywhere. Choose a service (Google Drive, iCloud, Dropbox).'
                    },
                    {
                        title: 'Account Setup',
                        content: 'Create cloud storage account. Install app on devices. Understand free vs paid storage.'
                    },
                    {
                        title: 'Basic Upload',
                        content: 'Take photos and have them auto-backup. Upload a document. Find uploaded files.'
                    }
                ]
            },
            {
                name: 'Level 2: Folder Organization',
                boxes: [
                    {
                        title: 'Create Folder Structure',
                        content: 'Create folders for different topics (Medical, Financial, Family, etc.). Use clear, consistent naming.'
                    },
                    {
                        title: 'Move & Sort Files',
                        content: 'Move files into appropriate folders. Rename files with descriptive names. Delete duplicates and unused files.'
                    },
                    {
                        title: 'Photo Albums',
                        content: 'Create albums by event or year. Add descriptions to photos. Share albums with family.'
                    }
                ]
            },
            {
                name: 'Level 3: Advanced Skills',
                boxes: [
                    {
                        title: 'Scanning Documents',
                        content: 'Use phone camera or scanner app. Scan important papers to PDF. Save to appropriate cloud folders.'
                    },
                    {
                        title: 'Calendar Management',
                        content: 'Set up digital calendar. Add appointments and reminders. Share calendar with family. Set up recurring events.'
                    },
                    {
                        title: 'Search & Find',
                        content: 'Search for files by name or content. Use filters by date or type. Create shortcuts to frequently used files.'
                    }
                ]
            },
            {
                name: 'Level 4: Master Organization',
                boxes: [
                    {
                        title: 'Sharing & Collaboration',
                        content: 'Share files with specific people. Set permissions (view only, edit). Collaborate on documents with family.'
                    },
                    {
                        title: 'Backup Strategy',
                        content: 'Ensure multiple copies of important files. Understand automatic backup. Periodically verify backups work.'
                    },
                    {
                        title: 'Digital Legacy',
                        content: 'Organize important documents for family. Create list of accounts and passwords (in password manager). Share access plan with trusted person.'
                    }
                ]
            }
        ]
    },
    learning: {
        title: '📚 Learning & Hobbies - Learning Path',
        levels: [
            {
                name: 'Level 1: Explore',
                boxes: [
                    {
                        title: 'YouTube Learning',
                        content: 'Search for tutorial videos. Learn at your own pace with pause and replay. Subscribe to educational channels.'
                    },
                    {
                        title: 'Library Apps',
                        content: 'Get library card and install app (Libby, Hoopla). Borrow free ebooks and audiobooks. Discover online resources.'
                    },
                    {
                        title: 'Interest Discovery',
                        content: 'Browse topics online. Watch documentaries. Read articles about potential hobbies.'
                    }
                ]
            },
            {
                name: 'Level 2: Structured Learning',
                boxes: [
                    {
                        title: 'Online Courses',
                        content: 'Try free courses on Coursera, Khan Academy. Complete beginner lessons. Watch at comfortable speed.'
                    },
                    {
                        title: 'Skill-Specific Apps',
                        content: 'Download apps for specific interests (Duolingo for languages, Yousician for music). Practice regularly.'
                    },
                    {
                        title: 'Follow Along',
                        content: 'Join virtual classes (art, cooking, fitness). Interact with instructors. Complete assignments.'
                    }
                ]
            },
            {
                name: 'Level 3: Deep Engagement',
                boxes: [
                    {
                        title: 'Join Communities',
                        content: 'Find Facebook groups for your hobbies. Participate in forums. Share your progress and learn from others.'
                    },
                    {
                        title: 'Research Projects',
                        content: 'Explore genealogy with Ancestry.com. Research family history. Document findings digitally.'
                    },
                    {
                        title: 'Creative Expression',
                        content: 'Try digital art apps. Write and share stories. Create digital scrapbooks or photo books.'
                    }
                ]
            },
            {
                name: 'Level 4: Teaching & Sharing',
                boxes: [
                    {
                        title: 'Share Knowledge',
                        content: 'Help others learn skills you\'ve mastered. Create simple tutorials. Mentor in online communities.'
                    },
                    {
                        title: 'Document Journey',
                        content: 'Keep digital journal of learning. Create portfolios of work. Share achievements with family.'
                    },
                    {
                        title: 'Lifelong Learning',
                        content: 'Set learning goals. Try new subjects regularly. Embrace technology as tool for growth.'
                    }
                ]
            }
        ]
    },
    accessibility: {
        title: '♿ Accessibility Features - Learning Path',
        levels: [
            {
                name: 'Level 1: Basic Adjustments',
                boxes: [
                    {
                        title: 'Text Size & Display',
                        content: 'Increase text size in settings. Enable bold text. Adjust brightness and contrast for comfort.'
                    },
                    {
                        title: 'Sound Settings',
                        content: 'Adjust volume levels. Enable mono audio if needed. Turn on visual notifications for sounds.'
                    },
                    {
                        title: 'Find Accessibility Menu',
                        content: 'Locate accessibility settings on your device. Explore available options. Understand what each feature does.'
                    }
                ]
            },
            {
                name: 'Level 2: Vision Support',
                boxes: [
                    {
                        title: 'Screen Magnification',
                        content: 'Enable zoom features. Use magnifier for reading small text. Adjust magnification level.'
                    },
                    {
                        title: 'Screen Reader',
                        content: 'Turn on VoiceOver (iOS) or TalkBack (Android). Learn basic gestures. Have text read aloud.'
                    },
                    {
                        title: 'High Contrast Mode',
                        content: 'Enable high contrast or dark mode. Reduce transparency. Increase color differentiation.'
                    }
                ]
            },
            {
                name: 'Level 3: Input Assistance',
                boxes: [
                    {
                        title: 'Voice Control',
                        content: 'Enable voice typing. Use voice commands to navigate. Dictate messages and emails.'
                    },
                    {
                        title: 'Physical Adaptations',
                        content: 'Try larger keyboards or stylus. Adjust touch sensitivity. Enable assistive touch for easier clicking.'
                    },
                    {
                        title: 'Hearing Support',
                        content: 'Connect hearing aids to devices. Enable live captions. Use vibration alerts.'
                    }
                ]
            },
            {
                name: 'Level 4: Full Independence',
                boxes: [
                    {
                        title: 'Custom Shortcuts',
                        content: 'Create accessibility shortcuts. Set up quick access to needed features. Customize gestures.'
                    },
                    {
                        title: 'Adaptive Apps',
                        content: 'Find apps designed for accessibility. Use simplified interfaces. Explore assistive technology.'
                    },
                    {
                        title: 'Emergency Features',
                        content: 'Set up fall detection. Enable emergency SOS. Share location with trusted contacts.'
                    }
                ]
            }
        ]
    },
    privacy: {
        title: '🔒 Privacy & Data Protection - Learning Path',
        levels: [
            {
                name: 'Level 1: Awareness',
                boxes: [
                    {
                        title: 'Understand Data Privacy',
                        content: 'Learn what data companies collect. Understand why privacy matters. Know you have rights to your data.'
                    },
                    {
                        title: 'Personal Information',
                        content: 'Identify what counts as personal info. Know what not to share online. Understand risks of oversharing.'
                    },
                    {
                        title: 'Privacy vs Convenience',
                        content: 'Understand trade-offs. Make informed choices. Balance usability with protection.'
                    }
                ]
            },
            {
                name: 'Level 2: Basic Protection',
                boxes: [
                    {
                        title: 'Review App Permissions',
                        content: 'Check what apps can access. Remove unnecessary permissions. Understand location, camera, microphone access.'
                    },
                    {
                        title: 'Browser Privacy',
                        content: 'Clear browsing history and cookies. Use private/incognito mode when needed. Understand tracking.'
                    },
                    {
                        title: 'Social Media Privacy',
                        content: 'Review who can see your posts. Limit profile visibility. Control friend/follower lists.'
                    }
                ]
            },
            {
                name: 'Level 3: Active Management',
                boxes: [
                    {
                        title: 'Privacy Settings Audit',
                        content: 'Review all account privacy settings. Update settings quarterly. Remove unused apps and services.'
                    },
                    {
                        title: 'Smart Home Security',
                        content: 'Secure WiFi with strong password. Change default passwords on devices. Update firmware regularly.'
                    },
                    {
                        title: 'Data Minimization',
                        content: 'Only provide necessary information. Use temporary email for signups. Avoid loyalty programs that track too much.'
                    }
                ]
            },
            {
                name: 'Level 4: Advanced Privacy',
                boxes: [
                    {
                        title: 'Secure Communication',
                        content: 'Use encrypted messaging apps. Verify secure connections (HTTPS). Understand end-to-end encryption.'
                    },
                    {
                        title: 'Data Rights',
                        content: 'Request your data from companies. Ask for data deletion when closing accounts. Understand GDPR/CCPA rights.'
                    },
                    {
                        title: 'Digital Footprint',
                        content: 'Search your name online regularly. Request removal of unwanted information. Monitor your digital presence.'
                    }
                ]
            }
        ]
    }
};
