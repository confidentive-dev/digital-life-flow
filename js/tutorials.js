const tutorials = {
    foundations: {
        'Parts of Your Smartphone': {
            steps: [
                { heading: 'Your Phone at a Glance', text: 'A smartphone is a small computer you hold in your hand. It can make calls, send messages, take photos, browse the internet, and run thousands of helpful apps. Let\'s get familiar with its parts.' },
                { heading: 'The Touchscreen', text: 'The large glass front is your touchscreen. You interact with everything by touching this screen - tapping buttons, typing on the keyboard, and swiping through content. Treat it gently but don\'t be afraid to touch it.' },
                { heading: 'Physical Buttons', text: 'On the side you\'ll find the power button (press to wake or sleep your phone) and volume buttons (up and down). On newer iPhones there\'s no home button - you swipe up instead. Older iPhones and many Android phones have a round home button at the bottom.' },
                { heading: 'Camera, Speaker & Charging', text: 'The camera lens is on the back (for photos of others) and front (for selfies and video calls). The speaker is usually at the bottom, next to the charging port where you plug in your cable. Some phones also have a headphone jack.' }
            ],
            tip: 'Get a protective case and screen protector for your phone. They\'re inexpensive and prevent damage from accidental drops.',
            warning: null
        },
        'Turning On & Unlocking': {
            steps: [
                { heading: 'Powering On', text: 'Press and hold the power button (on the side or top of your phone) for about 3 seconds. You\'ll see the screen light up with a logo. Wait a moment for it to finish starting up.' },
                { heading: 'The Lock Screen', text: 'When your phone is on but not in use, the screen goes dark to save battery. Press the power button briefly (or tap the screen on some phones) to wake it up. You\'ll see the lock screen with the time and date.' },
                { heading: 'Setting Up a Screen Lock', text: 'A screen lock prevents others from using your phone. Go to Settings > Face ID & Passcode (iPhone) or Settings > Security > Screen Lock (Android). A 6-digit PIN is simple and secure. You can also set up fingerprint or face unlock for convenience.' },
                { heading: 'Unlocking Your Phone', text: 'To unlock: enter your PIN, place your finger on the fingerprint sensor, or look at your phone (if face unlock is set up). If you forget your PIN, you\'ll need to contact your phone provider for help.' }
            ],
            tip: 'Choose a PIN you can remember but that isn\'t obvious (avoid 123456 or your birthdate). Write it down and keep it in a safe place at home until you\'ve memorized it.',
            warning: 'If you enter the wrong PIN too many times, your phone will temporarily lock you out. Don\'t panic - just wait the required time and try again carefully.'
        },
        'The Home Screen': {
            steps: [
                { heading: 'What You See', text: 'The home screen is the main screen that appears after you unlock your phone. It shows small pictures called "icons" or "apps." Each icon opens a different program - Messages, Phone, Camera, and many more.' },
                { heading: 'The Status Bar', text: 'At the very top of your screen you\'ll see small icons. These tell you important things: the time, battery level (keep this above 20%), WiFi connection (curved lines), and cellular signal strength (bars). These are your phone\'s dashboard.' },
                { heading: 'Multiple Pages', text: 'You likely have more apps than fit on one screen. Swipe left to see more pages of apps. On iPhone, swipe right for the App Library (all your apps organized by category). On Android, swipe up to see all apps.' },
                { heading: 'The Dock', text: 'At the very bottom of the home screen are 4-5 apps that stay visible on every page. These are your most-used apps. Typically: Phone, Messages, Safari/Chrome, and Camera.' }
            ],
            tip: 'If your home screen feels cluttered, you can move apps around by pressing and holding an icon until they all start to wiggle. Then drag them to rearrange or move to different pages.',
            warning: null
        },
        'Tapping, Swiping & Scrolling': {
            steps: [
                { heading: 'Tap', text: 'A quick, light touch with one finger is called a "tap." This is how you open apps, press buttons, and select items. Think of it like clicking a mouse - one quick touch.' },
                { heading: 'Swipe', text: 'Place your finger on the screen and slide it in a direction. Swipe up/down to scroll through a page. Swipe left/right to move between home screen pages or flip through photos.' },
                { heading: 'Pinch to Zoom', text: 'Place two fingers on the screen and spread them apart to zoom in (make things bigger). Pinch them together to zoom out (make things smaller). This works on photos, maps, and web pages.' },
                { heading: 'Long Press', text: 'Press and hold your finger on something for about 2 seconds. This often reveals extra options - like a right-click on a computer. Try long-pressing on a photo, a link, or an app icon to see what happens.' }
            ],
            tip: 'Use the pad of your fingertip, not your nail. The screen responds to the warmth of your skin. If your fingers are dry, lightly moisten them.',
            warning: null
        },
        'Typing on the Keyboard': {
            steps: [
                { heading: 'When the Keyboard Appears', text: 'Whenever you tap on a text field (like a search bar or message box), the keyboard automatically pops up from the bottom of the screen. It disappears when you tap elsewhere or press "Done."' },
                { heading: 'Typing Letters', text: 'Tap each letter one at a time. The keyboard starts in lowercase. Tap the up-arrow (Shift) key once for one capital letter. Tap it twice to turn on CAPS LOCK. Tap it again to go back to lowercase.' },
                { heading: 'Numbers and Symbols', text: 'Tap the "123" key to switch to numbers and common symbols. Tap "#+=" for more symbols. Tap "ABC" to go back to letters. The space bar adds spaces between words.' },
                { heading: 'Autocorrect and Suggestions', text: 'Your phone tries to fix spelling mistakes automatically. Word suggestions appear above the keyboard - tap one to use it. If autocorrect changes a word incorrectly, tap the word and choose the original spelling.' }
            ],
            tip: 'If typing is difficult on the small keyboard, try voice typing instead. Tap the microphone icon on the keyboard and speak your message. Say "period" or "comma" for punctuation.',
            warning: null
        },
        'Opening & Closing Apps': {
            steps: [
                { heading: 'Opening an App', text: 'Find the app icon on your home screen and tap it once. The app opens and fills your screen. If you can\'t find an app, swipe down on the home screen and type its name in the search bar.' },
                { heading: 'Going Home (Leaving an App)', text: 'On iPhones without a home button: swipe up from the very bottom of the screen. On iPhones with a home button: press the round button. On Android: tap the circle or home icon at the bottom.' },
                { heading: 'Switching Between Apps', text: 'On iPhone: swipe up from the bottom and pause in the middle of the screen. On Android: tap the square icon at the bottom. You\'ll see all your open apps as cards. Tap one to switch to it.' },
                { heading: 'Closing Apps', text: 'In the app switcher view (above), swipe an app card up and off the screen to close it. You don\'t need to close apps often - your phone manages memory automatically - but it can help if an app is frozen.' }
            ],
            tip: 'You don\'t need to close apps after using them. Your phone is designed to manage open apps efficiently. Only close an app if it seems frozen or stuck.',
            warning: null
        },
        'Connecting to WiFi': {
            steps: [
                { heading: 'What Is WiFi?', text: 'WiFi is a wireless internet connection provided by a small box called a "router" in your home. When connected to WiFi, you can browse the internet, watch videos, and download apps without using your phone plan\'s data.' },
                { heading: 'Step 1: Open WiFi Settings', text: 'Go to Settings > WiFi (iPhone) or Settings > Network & Internet > WiFi (Android). Make sure the WiFi toggle is turned ON (green or blue).' },
                { heading: 'Step 2: Choose Your Network', text: 'You\'ll see a list of available networks. Find your home network name (it\'s usually printed on a sticker on your router, or your internet provider gave it to you). Tap it.' },
                { heading: 'Step 3: Enter the Password', text: 'Type the WiFi password (also on the router sticker or from your provider). Tap "Join" or "Connect." Once connected, you\'ll see a checkmark next to the name and the WiFi symbol at the top of your screen.' }
            ],
            tip: 'Your phone remembers WiFi networks. After connecting once, it will automatically reconnect whenever you\'re in range. You won\'t need to enter the password again.',
            warning: null
        },
        'WiFi vs Cellular Data': {
            steps: [
                { heading: 'Two Ways to Connect', text: 'Your phone can connect to the internet in two ways: WiFi (through your home router, free to use) and cellular data (through your phone plan, which may have monthly limits).' },
                { heading: 'How to Tell Which You\'re Using', text: 'Look at the top of your screen. If you see the WiFi symbol (curved lines), you\'re on WiFi. If you see "LTE," "5G," or "4G," you\'re using cellular data.' },
                { heading: 'When to Use Each', text: 'Use WiFi whenever available (at home, library, coffee shops). Use cellular data when you\'re out and about and need internet access. Most basic activities (email, maps, messaging) use very little data.' },
                { heading: 'Watching Your Data Usage', text: 'Streaming video and downloading large files use the most data. Try to do these on WiFi. Check your data usage in Settings > Cellular (iPhone) or Settings > Network > Data Usage (Android).' }
            ],
            tip: 'If you\'re worried about using too much cellular data, go to Settings > Cellular and turn off data for apps that don\'t need it when you\'re away from WiFi (like streaming video apps).',
            warning: 'Be cautious joining WiFi at public places like cafes or airports. These networks are less secure. Avoid doing banking or entering passwords on public WiFi.'
        },
        'What Is a Web Browser?': {
            steps: [
                { heading: 'Your Window to the Internet', text: 'A web browser is the app you use to visit websites. On iPhone, it\'s Safari (the blue compass icon). On Android, it\'s usually Chrome (the colorful circle icon). Think of it as a window you look through to see the internet.' },
                { heading: 'The Address Bar', text: 'At the top (or bottom on some phones) is the address bar. You can type a website address (like google.com) or type a question to search. Tap the address bar, type what you want, and press "Go" or the search icon.' },
                { heading: 'Navigating Web Pages', text: 'Scroll up and down to read a page. Tap links (usually colored or underlined text) to go to other pages. Use the back arrow (top left or bottom) to go to the previous page.' },
                { heading: 'Tabs', text: 'Tabs let you have multiple web pages open at once, like having several books open on a table. Tap the tabs icon (usually a square with a number) to see all open tabs, switch between them, or open a new one.' }
            ],
            tip: 'If a website is hard to read, pinch to zoom in on the text. You can also increase the default text size in Settings > Safari > Page Zoom (iPhone) or Chrome settings > Accessibility (Android).',
            warning: 'Be careful what you tap on websites. Avoid pop-up ads and "You\'ve won!" messages - these are almost always scams. Close them by tapping the X or going back.'
        },
        'Your Apple ID or Google Account': {
            steps: [
                { heading: 'Why You Need This Account', text: 'Your Apple ID (iPhone) or Google Account (Android) is the key to your phone\'s full potential. It lets you download apps, back up your data, find your phone if lost, and sync across devices.' },
                { heading: 'Setting Up on iPhone', text: 'Go to Settings > Sign in to your iPhone. If you don\'t have an Apple ID, tap "Don\'t have an Apple ID?" and follow the steps. You\'ll need an email address and will create a password.' },
                { heading: 'Setting Up on Android', text: 'Go to Settings > Accounts > Add Account > Google. If you already have a Gmail address, that IS your Google Account. If not, tap "Create Account" and follow the steps.' },
                { heading: 'Keep It Secure', text: 'Use a strong, unique password for this account. Enable two-factor authentication when prompted. This account protects everything on your phone, so treat it like you would your house key.' }
            ],
            tip: 'Write down your Apple ID or Google Account email and password and store them in a safe place. If you forget these, recovering your account can be very difficult.',
            warning: 'Never share your Apple ID or Google Account password with anyone claiming to be tech support. Apple and Google will never call you asking for your password.'
        },
        'Downloading Apps': {
            steps: [
                { heading: 'What Are Apps?', text: 'Apps are programs that add features to your phone - like games, banking, health tracking, video calls, and thousands more. They come from a store built into your phone.' },
                { heading: 'Finding the App Store', text: 'On iPhone, look for the blue "App Store" icon. On Android, look for the colorful triangle "Play Store" icon. Open it by tapping the icon.' },
                { heading: 'Searching and Downloading', text: 'Tap the Search tab and type what you\'re looking for (e.g., "Facebook" or "weather app"). Find the app you want and tap "Get" (iPhone) or "Install" (Android). You may need to confirm with your password or fingerprint.' },
                { heading: 'Understanding Free vs Paid', text: 'Most apps are free. Some cost money (the price shows instead of "Get"). Some free apps offer "in-app purchases" for extra features. You\'re never charged without confirming first.' }
            ],
            tip: 'Before downloading, check the app\'s rating (stars) and read a few reviews. Stick to apps with high ratings and many downloads. Avoid apps with very few reviews.',
            warning: 'Only download apps from the official App Store or Play Store. Never install apps from websites or links sent by text/email - these could be harmful.'
        },
        'Adjusting Settings': {
            steps: [
                { heading: 'Finding Settings', text: 'Look for the gear-shaped icon labeled "Settings." This is your phone\'s control center where you can customize almost everything about how your device looks, sounds, and behaves.' },
                { heading: 'Brightness & Display', text: 'Settings > Display & Brightness (iPhone) or Settings > Display (Android). Drag the brightness slider to make the screen brighter or dimmer. Try turning on "Auto-Brightness" so it adjusts automatically.' },
                { heading: 'Text Size', text: 'Make text bigger and easier to read. iPhone: Settings > Display & Brightness > Text Size. Android: Settings > Display > Font Size. Drag the slider until the sample text looks comfortable.' },
                { heading: 'Sound & Notifications', text: 'Adjust your ringtone volume, notification sounds, and vibration in Settings > Sounds (iPhone) or Settings > Sound (Android). You can also turn on "Do Not Disturb" at night to silence calls and alerts while you sleep.' }
            ],
            tip: 'Don\'t be afraid to explore Settings. You can\'t break your phone by changing settings, and everything can be changed back. Take a screenshot before changing something if you want to remember the original setting.',
            warning: null
        },
        'Keeping Your Phone Updated': {
            steps: [
                { heading: 'Why Updates Matter', text: 'Software updates fix security vulnerabilities, improve performance, and add new features. Keeping your phone updated is one of the most important things you can do to stay safe online.' },
                { heading: 'Checking for Updates', text: 'iPhone: Settings > General > Software Update. Android: Settings > System > System Update (or Settings > About Phone > Software Update). If an update is available, you\'ll see it here.' },
                { heading: 'Installing an Update', text: 'Make sure your phone is charged to at least 50% (or plugged in). Connect to WiFi. Tap "Download and Install." The process takes 15-30 minutes. Your phone will restart when done.' },
                { heading: 'Automatic Updates', text: 'You can set your phone to update automatically overnight. iPhone: Settings > General > Software Update > Automatic Updates > turn on. This way you\'re always protected without having to remember.' }
            ],
            tip: 'The best time to update is before bed. Turn on automatic updates and your phone will install them overnight while you sleep.',
            warning: 'Don\'t turn off your phone or unplug it while an update is installing. Wait until you see your normal lock screen before using your phone again.'
        }
    },
    health: {
        'Device Setup': {
            steps: [
                { heading: 'Getting Started with Your Device', text: 'Whether you have an iPhone, iPad, Android phone, or tablet, the basics are similar. Let\'s walk through getting comfortable with your device.' },
                { heading: 'Step 1: Power On and Unlock', text: 'Press the power button (usually on the side or top). To unlock, swipe up on the screen or use your fingerprint/face. You may need to enter a PIN code.' },
                { heading: 'Step 2: The Home Screen', text: 'This is the main screen you see after unlocking. It shows small pictures called "icons" or "apps." Each one opens a different program. You can swipe left or right to see more apps.' },
                { heading: 'Step 3: Open and Close Apps', text: 'Tap an icon once to open it. To go back to the home screen, press the home button (bottom center) or swipe up from the bottom of the screen.' },
                { heading: 'Step 4: Find Settings', text: 'Look for the gear-shaped icon labeled "Settings." This is where you can adjust brightness, sound, WiFi, and more. Don\'t worry about breaking anything - you can always change settings back!' }
            ],
            tip: 'Ask a family member to sit with you the first time. Practice opening and closing a few apps until it feels natural.',
            warning: null
        },
        'Internet Connection': {
            steps: [
                { heading: 'Understanding WiFi and Data', text: 'WiFi is a wireless internet connection in your home (or places like libraries and coffee shops). Cellular data uses your phone plan to connect anywhere but may have limits.' },
                { heading: 'Step 1: Connect to Your Home WiFi', text: 'Go to Settings > WiFi. Turn WiFi on if it\'s off. You\'ll see a list of networks - tap your home network name. Enter the password (check your router or ask your internet provider).' },
                { heading: 'Step 2: Know When You\'re Connected', text: 'Look at the top of your screen. A WiFi symbol (curved lines) means you\'re on WiFi. Bars or "LTE/5G" means you\'re using cellular data.' },
                { heading: 'Step 3: Save Your WiFi Password', text: 'Write down your WiFi network name and password and keep it somewhere safe. Your device will remember it after the first time.' }
            ],
            tip: 'Use WiFi whenever possible at home - it\'s usually faster and doesn\'t count against your phone plan\'s data limit.',
            warning: 'Be careful connecting to public WiFi at coffee shops or airports. Avoid accessing banking or sensitive accounts on public networks.'
        },
        'Create Email Account': {
            steps: [
                { heading: 'Why You Need Email', text: 'Email is your digital mailbox. You\'ll need it to sign up for patient portals, online banking, and many other services. It\'s free and easy to set up.' },
                { heading: 'Step 1: Choose a Provider', text: 'Gmail (by Google) and Outlook (by Microsoft) are the most popular and free. Both work well. Gmail is slightly easier for beginners.' },
                { heading: 'Step 2: Create Your Account', text: 'Go to gmail.com or outlook.com. Click "Create Account." Enter your name, choose an email address (like yourname@gmail.com), and create a strong password.' },
                { heading: 'Step 3: Send Your First Email', text: 'Click "Compose" or the pencil icon. Type someone\'s email address in the "To" field. Add a subject and your message. Click "Send."' },
                { heading: 'Step 4: Check Your Inbox', text: 'New messages appear in your Inbox. Tap a message to read it. Use "Reply" to respond or "Forward" to send it to someone else.' }
            ],
            tip: 'Choose an email address that\'s easy to remember and share, like your first and last name. Write it down along with your password.',
            warning: null
        },
        'Patient Portal Registration': {
            steps: [
                { heading: 'What Is a Patient Portal?', text: 'A patient portal is a secure website where you can see your medical records, test results, and communicate with your doctor\'s office. It\'s like having a private health folder online.' },
                { heading: 'Step 1: Get Your Invitation', text: 'Ask your doctor\'s office for a portal invitation. They\'ll usually send an email or give you a paper with instructions and an activation code.' },
                { heading: 'Step 2: Create Your Account', text: 'Follow the link in your invitation. Enter the activation code. Create a username and a strong password. You may need to verify your identity with your date of birth or last 4 of your SSN.' },
                { heading: 'Step 3: Explore the Portal', text: 'Once logged in, look around. You\'ll find sections for Messages, Appointments, Test Results, and Medications. Take your time exploring - you can\'t break anything by looking.' }
            ],
            tip: 'If you get stuck during registration, call your doctor\'s office. They have staff who help patients set up portal access every day.',
            warning: 'Never share your portal login with anyone. This contains your private health information.'
        },
        'Download Health Apps': {
            steps: [
                { heading: 'Finding the App Store', text: 'On iPhone/iPad, look for the blue "App Store" icon. On Android, look for the colorful triangle "Play Store" icon.' },
                { heading: 'Step 1: Search for Your App', text: 'Tap the search icon (magnifying glass). Type the name of your hospital or clinic. Look for the official app - it should have your hospital\'s logo.' },
                { heading: 'Step 2: Download and Install', text: 'Tap "Get" (iPhone) or "Install" (Android). You may need to enter your password or use your fingerprint. The app will download and appear on your home screen.' },
                { heading: 'Step 3: Log In', text: 'Open the app and log in with the same username and password you use for your patient portal. Allow notifications so you\'ll know when you get messages from your doctor.' }
            ],
            tip: 'Only download apps from the official App Store or Play Store. Look for the verified checkmark and your hospital\'s official name.',
            warning: 'Be careful of fake apps. Always verify the developer name matches your actual healthcare provider.'
        },
        'Basic Video Calls': {
            steps: [
                { heading: 'Getting Ready for Video Calls', text: 'Video calls let you see and talk to people through your device. You\'ll use this for telehealth appointments and staying in touch with family.' },
                { heading: 'Step 1: Check Your Setup', text: 'Make sure your device has a front-facing camera (the one that faces you). Sit in a well-lit room, facing a window if possible. Use a stable surface or hold your device at eye level.' },
                { heading: 'Step 2: Practice with Family', text: 'Before your first telehealth visit, practice video calling a family member using FaceTime (iPhone) or Google Duo/Meet (Android). This takes the pressure off learning during a medical appointment.' },
                { heading: 'Step 3: Learn the Controls', text: 'During a call, you\'ll see buttons to: mute your microphone (so they can\'t hear you), turn off your camera (so they can\'t see you), and end the call (usually a red button).' }
            ],
            tip: 'Do a "test run" 15 minutes before any important video call to make sure everything works.',
            warning: null
        },
        'Schedule Telehealth Visits': {
            steps: [
                { heading: 'What Is Telehealth?', text: 'Telehealth is a doctor\'s appointment done through video call from your home. It\'s great for follow-ups, medication reviews, and non-emergency consultations.' },
                { heading: 'Step 1: Book Online', text: 'Log into your patient portal. Look for "Schedule Appointment" or "Book Visit." Select "Video Visit" or "Telehealth" as the visit type. Choose a date and time.' },
                { heading: 'Step 2: Prepare for Your Visit', text: 'Write down your questions beforehand. Have your medication bottles nearby. Sit in a quiet, private room with good lighting.' },
                { heading: 'Step 3: Join the Visit', text: 'You\'ll receive a link by email or in your portal. Click it at your appointment time. Allow camera and microphone access when asked.' }
            ],
            tip: 'Keep a notepad handy to write down what your doctor says during the visit.',
            warning: 'Telehealth is not for emergencies. If you have a medical emergency, call 911.'
        },
        'Medication Management': {
            steps: [
                { heading: 'Going Digital with Medications', text: 'Managing medications digitally helps you stay on track, refill on time, and avoid dangerous interactions.' },
                { heading: 'Step 1: Set Up Online Refills', text: 'Log into your pharmacy\'s website or app (CVS, Walgreens, etc.). Add your prescriptions. Set up automatic refills so you never run out.' },
                { heading: 'Step 2: Use a Pill Reminder App', text: 'Download a pill reminder app like Medisafe. Enter each medication, dose, and schedule. The app will send you notifications when it\'s time to take your medicine.' },
                { heading: 'Step 3: Track and Review', text: 'Mark each dose as taken in the app. Share your medication list with your doctor during visits. The app can also alert you to potential drug interactions.' }
            ],
            tip: 'Take a photo of each medication label with your phone. This creates a handy reference you can show doctors or pharmacists.',
            warning: 'Always confirm medication changes with your doctor before adjusting anything in your apps.'
        },
        'View Test Results': {
            steps: [
                { heading: 'Accessing Your Results', text: 'Most test results are posted to your patient portal within a few days. Your doctor may also send a message explaining the results.' },
                { heading: 'Step 1: Log Into Your Portal', text: 'Go to your patient portal and look for "Test Results," "Lab Results," or "Health Records." Recent results will appear at the top of the list.' },
                { heading: 'Step 2: Understanding Results', text: 'Results often show a number, a reference range, and whether your result is normal, high, or low. Don\'t panic if something is flagged - your doctor will explain what it means.' },
                { heading: 'Step 3: Save and Share', text: 'You can download or print results for your records. Some portals let you share results directly with other doctors if you see specialists.' }
            ],
            tip: 'Write down any questions about your results and bring them to your next appointment.',
            warning: 'Don\'t try to self-diagnose based on test results. Always discuss them with your healthcare provider.'
        },
        'Health Tracking': {
            steps: [
                { heading: 'Why Track Your Health?', text: 'Tracking health metrics over time helps you and your doctor spot trends, adjust treatments, and stay proactive about your wellbeing.' },
                { heading: 'Step 1: Choose What to Track', text: 'Common metrics include blood pressure, blood sugar, weight, steps walked, and sleep. Start with one or two that matter most to you.' },
                { heading: 'Step 2: Use an App or Device', text: 'Apple Health (iPhone) or Google Fit (Android) are free and built into your phone. For more detailed tracking, consider a smartwatch or blood pressure monitor that syncs to your phone.' },
                { heading: 'Step 3: Review Your Trends', text: 'Check your data weekly. Look for patterns - is your blood pressure higher on certain days? Are you walking more this month? Share these insights with your doctor.' }
            ],
            tip: 'Start simple. Even just tracking your daily steps or weight once a week is valuable information for your doctor.',
            warning: null
        },
        'Research Health Info': {
            steps: [
                { heading: 'Finding Reliable Health Information', text: 'The internet has a wealth of health information, but not all of it is accurate. Learning to find trustworthy sources is an important skill.' },
                { heading: 'Step 1: Use Trusted Websites', text: 'Stick to well-known medical sites: Mayo Clinic (mayoclinic.org), Cleveland Clinic (clevelandclinic.org), NIH (nih.gov), and MedlinePlus (medlineplus.gov).' },
                { heading: 'Step 2: Evaluate What You Read', text: 'Look for articles written or reviewed by doctors. Check the date - medical advice changes over time. Be skeptical of miracle cures or products being sold.' },
                { heading: 'Step 3: Discuss with Your Doctor', text: 'Bring printouts or notes from your research to your next appointment. Your doctor can help you understand if the information applies to your situation.' }
            ],
            tip: 'If a health website asks you to buy something to cure your condition, that\'s a red flag. Trustworthy health sites provide information, not sales pitches.',
            warning: 'Never stop taking prescribed medications based on something you read online. Always consult your doctor first.'
        },
        'Emergency Preparedness': {
            steps: [
                { heading: 'Digital Emergency Planning', text: 'Your phone can be a lifesaver in an emergency. Setting it up properly ahead of time ensures help is available when you need it.' },
                { heading: 'Step 1: Set Up Medical ID', text: 'On iPhone: Settings > Health > Medical ID. On Android: Settings > Safety & Emergency > Medical Information. Enter your conditions, allergies, medications, and emergency contacts.' },
                { heading: 'Step 2: Emergency Contacts', text: 'Add emergency contacts to your phone. On iPhone, star them as favorites. Make sure at least one contact can be reached from the lock screen without unlocking your phone.' },
                { heading: 'Step 3: Learn Emergency Calling', text: 'On any phone, pressing the power button 5 times quickly calls emergency services. You can also say "Hey Siri, call 911" or "Hey Google, call 911."' }
            ],
            tip: 'Review and update your Medical ID information every 6 months or whenever your medications change.',
            warning: null
        }
    },
    safety: {
        'Understand Common Scams': {
            steps: [
                { heading: 'Why Scammers Target Seniors', text: 'Scammers target everyone, but they often focus on seniors because they may be less familiar with digital tricks. Knowing their tactics is your best defense.' },
                { heading: 'Phishing Emails', text: 'These are fake emails that look like they\'re from banks, stores, or the government. They ask you to click a link and enter personal information. Real companies never ask for your password by email.' },
                { heading: 'Phone Scams', text: 'Scammers call pretending to be the IRS, Social Security, tech support, or even grandchildren in trouble. They create urgency to make you act before thinking.' },
                { heading: 'Fake Websites', text: 'Some websites look exactly like real ones (like your bank) but have slightly different web addresses. Always check the URL carefully before entering any information.' }
            ],
            tip: 'When in doubt, hang up and call the real company using the number on the back of your card or their official website.',
            warning: 'The government will NEVER call you demanding immediate payment or threatening arrest. That is always a scam.'
        },
        'Recognize Red Flags': {
            steps: [
                { heading: 'Urgency and Pressure', text: '"Act now or lose your account!" "You have 24 hours to respond!" Real companies give you time to think and verify. Scammers create panic.' },
                { heading: 'Unusual Payment Requests', text: 'Legitimate businesses never ask for payment via gift cards, wire transfers, or cryptocurrency. If someone asks for these, it\'s a scam.' },
                { heading: 'Too Good to Be True', text: '"You\'ve won a lottery you never entered!" "A Nigerian prince wants to share his fortune!" If it sounds too good to be true, it is.' },
                { heading: 'Poor Quality Communication', text: 'Watch for misspelled words, odd grammar, generic greetings ("Dear Customer"), and email addresses that don\'t match the company they claim to be.' }
            ],
            tip: 'Create a simple rule: if anyone contacts you asking for money or personal information, say "Let me think about it and call you back." A legitimate caller won\'t mind.',
            warning: null
        },
        'Trust Your Instincts': {
            steps: [
                { heading: 'Your Gut Feeling Matters', text: 'If something feels off about a call, email, or website, trust that feeling. Your life experience gives you good instincts about when something isn\'t right.' },
                { heading: 'It\'s Okay to Say No', text: 'You are never obligated to give information to someone who contacts you. You can hang up, delete the email, or close the website. No one should pressure you.' },
                { heading: 'Verify Independently', text: 'If someone claims to be from your bank, hang up and call your bank directly using the number on your card. If an email says there\'s a problem with your account, go directly to the website (don\'t click the link in the email).' },
                { heading: 'Ask for Help', text: 'Talk to a trusted family member or friend before making decisions about money or personal information. Two heads are better than one.' }
            ],
            tip: 'Keep a list of official phone numbers for your bank, doctor, and important services near your phone. Use these numbers - never use a number a caller gives you.',
            warning: null
        },
        'Strong Passwords': {
            steps: [
                { heading: 'Why Passwords Matter', text: 'Your password is like the key to your house. A weak password is like leaving your door unlocked. Strong passwords protect your personal information.' },
                { heading: 'Creating Strong Passwords', text: 'Use at least 12 characters. Mix uppercase letters, lowercase letters, numbers, and symbols. Try a passphrase: "My2CatsLove!Tuna" is strong and memorable.' },
                { heading: 'One Password Per Account', text: 'Never use the same password for different accounts. If a scammer gets one password, they\'ll try it on all your other accounts.' },
                { heading: 'Keep Passwords Safe', text: 'Never share passwords by email or phone. Don\'t write them on sticky notes on your monitor. Use a password manager (covered in the next topic) or a locked notebook.' }
            ],
            tip: 'Try creating passwords from a sentence: "I love walking my 2 dogs every Morning!" becomes "Ilwm2deM!" - easy to remember, hard to guess.',
            warning: null
        },
        'Password Manager': {
            steps: [
                { heading: 'What Is a Password Manager?', text: 'A password manager is a secure digital vault that stores all your passwords. You only need to remember one master password to access all the others.' },
                { heading: 'Step 1: Choose a Manager', text: 'Popular options include 1Password, Bitwarden (free), and the built-in ones on iPhone (iCloud Keychain) or Android (Google Password Manager). All are safe and reliable.' },
                { heading: 'Step 2: Set Up Your Vault', text: 'Download the app and create your account. Choose a strong master password - this is the ONE password you\'ll need to remember. Write it down and keep it in a safe place.' },
                { heading: 'Step 3: Start Saving Passwords', text: 'As you log into websites, your password manager will offer to save the password. Say yes! It will also auto-fill passwords when you return to those sites.' }
            ],
            tip: 'Start by saving your 5 most important passwords (email, bank, health portal). You can add more over time.',
            warning: 'Your master password is the key to everything. Make it strong, unique, and store a backup copy in a secure place like a safe.'
        },
        'Email Safety': {
            steps: [
                { heading: 'Email Is a Common Attack Vector', text: 'Most scams and hacking attempts come through email. Learning to spot dangerous emails is one of the most important digital skills.' },
                { heading: 'Check the Sender', text: 'Look at the actual email address, not just the display name. "Bank of America" might show as the name, but the email could be from "scammer123@gmail.com." Hover over the name to see the real address.' },
                { heading: 'Don\'t Click Suspicious Links', text: 'If an email asks you to click a link, hover over it first to see where it actually goes. Better yet, go directly to the website by typing the address in your browser.' },
                { heading: 'Attachments Are Risky', text: 'Never open attachments from people you don\'t know. Even from people you know, be cautious if you weren\'t expecting the attachment. When in doubt, ask the sender if they really sent it.' }
            ],
            tip: 'When in doubt about an email, delete it. If it was really important, the sender will follow up another way.',
            warning: null
        },
        'Two-Factor Authentication': {
            steps: [
                { heading: 'What Is Two-Factor Authentication (2FA)?', text: '2FA adds a second lock to your accounts. Even if someone steals your password, they can\'t get in without the second factor - usually a code sent to your phone.' },
                { heading: 'Step 1: Enable 2FA on Important Accounts', text: 'Start with your email and bank. Go to the account\'s security settings and look for "Two-Factor Authentication," "Two-Step Verification," or "Login Verification."' },
                { heading: 'Step 2: Choose Your Method', text: 'Text message codes are the easiest - you\'ll get a code texted to your phone when you log in. Authenticator apps (like Google Authenticator) are even more secure.' },
                { heading: 'Step 3: Use It', text: 'When you log in, after entering your password, you\'ll be asked for the code. Check your text messages or authenticator app, enter the code, and you\'re in.' }
            ],
            tip: 'Yes, it adds an extra step to logging in. But it makes your accounts dramatically more secure. It\'s worth the 10 extra seconds.',
            warning: 'Save your backup codes in a safe place. If you lose your phone, you\'ll need these codes to access your accounts.'
        },
        'Verify Before Acting': {
            steps: [
                { heading: 'The Verification Habit', text: 'Scammers rely on you acting quickly without thinking. Building a habit of verifying first is your strongest protection.' },
                { heading: 'Use Official Channels', text: 'If someone calls claiming to be from your bank, hang up and call the number on the back of your bank card. If you get a suspicious email from a company, go to their website directly.' },
                { heading: 'Separate Verification', text: 'If a "grandchild" calls asking for money, call that grandchild\'s regular phone number. If a "friend" emails asking for help, call them. Scammers can\'t intercept separate channels.' },
                { heading: 'Take Your Time', text: 'Real emergencies allow time for verification. No legitimate business will be upset if you say "Let me call you back to verify." If they pressure you, that\'s a red flag.' }
            ],
            tip: 'Make it a personal rule: "I never send money or share personal information during the first contact. I always verify first."',
            warning: null
        },
        'Safe Online Shopping': {
            steps: [
                { heading: 'Shopping Online Safely', text: 'Online shopping is convenient and safe when you know what to look for. Millions of people shop online every day without issues.' },
                { heading: 'Step 1: Check for Security', text: 'Look for "https://" (not "http://") in the web address and a padlock icon. This means the connection is encrypted and your information is protected.' },
                { heading: 'Step 2: Use Credit Cards', text: 'Always use a credit card (not a debit card) for online purchases. Credit cards have fraud protection - if someone steals your number, you won\'t lose money from your bank account.' },
                { heading: 'Step 3: Research Sellers', text: 'On sites like Amazon, check seller ratings and reviews. Be wary of deals that are dramatically cheaper than everywhere else. Stick to well-known retailers when possible.' }
            ],
            tip: 'Consider using one credit card exclusively for online shopping. This makes it easy to monitor for fraud.',
            warning: 'Never shop on a public WiFi network (like at a coffee shop). Wait until you\'re on your secure home network.'
        },
        'Monitor Accounts': {
            steps: [
                { heading: 'Regular Monitoring Catches Problems Early', text: 'Checking your accounts regularly helps you spot unauthorized transactions before they become bigger problems.' },
                { heading: 'Step 1: Weekly Account Review', text: 'Log into your bank and credit card accounts at least once a week. Review recent transactions. Flag anything you don\'t recognize.' },
                { heading: 'Step 2: Set Up Alerts', text: 'Most banks let you set up text or email alerts for transactions over a certain amount, international purchases, or online purchases. Turn these on.' },
                { heading: 'Step 3: Check Your Credit', text: 'You can check your credit report for free at annualcreditreport.com. Do this at least once a year. Look for accounts or inquiries you don\'t recognize.' }
            ],
            tip: 'Pick a specific day each week (like Sunday morning) to review your accounts. Making it a routine ensures you don\'t forget.',
            warning: null
        },
        'Report & Recover': {
            steps: [
                { heading: 'If You\'ve Been Scammed', text: 'Don\'t feel embarrassed - scams happen to smart people every day. The important thing is to act quickly to limit the damage.' },
                { heading: 'Step 1: Contact Your Bank Immediately', text: 'If money was taken, call your bank right away. They can freeze your accounts, reverse unauthorized charges, and issue new cards.' },
                { heading: 'Step 2: Report the Scam', text: 'File a report with the FTC at reportfraud.ftc.gov. For internet crimes, report to FBI IC3 at ic3.gov. File a local police report for your records.' },
                { heading: 'Step 3: Protect Against Further Damage', text: 'Change passwords for any affected accounts. Consider a credit freeze with the three credit bureaus (Equifax, Experian, TransUnion). Monitor your accounts closely for the next few months.' }
            ],
            tip: 'Keep records of everything - save emails, write down phone numbers, note dates and times. This helps with investigations.',
            warning: null
        },
        'Stay Updated': {
            steps: [
                { heading: 'Scams Evolve Constantly', text: 'Scammers are always inventing new tricks. Staying informed about the latest tactics helps you stay one step ahead.' },
                { heading: 'Follow Trusted Sources', text: 'The AARP Fraud Watch Network, FTC Consumer Alerts, and your bank\'s security blog are great resources. Sign up for their email updates.' },
                { heading: 'Share What You Learn', text: 'When you hear about a new scam, tell your friends and family. You might save someone from falling victim. Share articles on social media or bring them up at gatherings.' },
                { heading: 'Attend Workshops', text: 'Many libraries, senior centers, and community organizations offer free digital safety workshops. These are great ways to learn and ask questions.' }
            ],
            tip: 'Knowledge is your best protection. The more you know about scams, the harder it is for scammers to fool you.',
            warning: null
        }
    },
    finance: {
        'Understand Online Banking': {
            steps: [
                { heading: 'What Online Banking Can Do', text: 'Online banking lets you check balances, pay bills, transfer money, and deposit checks - all from your phone or computer, 24/7. No more driving to the bank for routine tasks.' },
                { heading: 'Is It Safe?', text: 'Yes! Banks use the same security (or better) for online banking as they do in person. Your money is protected by the same FDIC insurance regardless of how you access it.' },
                { heading: 'What You\'ll Need', text: 'A bank account, a device (phone, tablet, or computer), internet access, and an email address. That\'s it!' }
            ],
            tip: 'Start by just viewing your balances online. You don\'t have to do everything at once. Get comfortable before trying payments or transfers.',
            warning: null
        },
        'Bank Account Setup': {
            steps: [
                { heading: 'Step 1: Visit Your Bank\'s Website', text: 'Go to your bank\'s official website (e.g., chase.com, bankofamerica.com). Look for "Enroll" or "Sign Up for Online Banking."' },
                { heading: 'Step 2: Verify Your Identity', text: 'You\'ll need your account number, Social Security number, and possibly answers to security questions. This proves you\'re the account holder.' },
                { heading: 'Step 3: Create Login Credentials', text: 'Choose a username and a strong, unique password. Set up security questions. Enable two-factor authentication for extra protection.' },
                { heading: 'Step 4: Download the Mobile App', text: 'Search for your bank\'s app in the App Store or Play Store. Log in with the credentials you just created.' }
            ],
            tip: 'If you\'re unsure about setting up online banking, visit your local branch. A banker can walk you through it in person.',
            warning: null
        },
        'Basic Navigation': {
            steps: [
                { heading: 'Your Account Dashboard', text: 'After logging in, you\'ll see your account dashboard. This shows all your accounts (checking, savings, credit cards) with current balances.' },
                { heading: 'Checking Transactions', text: 'Click on any account to see recent transactions. Each entry shows the date, description, and amount. You can usually search or filter by date range.' },
                { heading: 'Understanding the Interface', text: 'Look for a menu (often three lines or dots) to access different features: Transfers, Bill Pay, Settings, Statements, and more.' }
            ],
            tip: 'Bookmark your bank\'s website in your browser so you can always find it easily. Never click links in emails to access your bank.',
            warning: null
        },
        'Bill Payments': {
            steps: [
                { heading: 'Setting Up Bill Pay', text: 'Most banks offer free online bill pay. Go to "Bill Pay" or "Payments" in your online banking menu.' },
                { heading: 'Step 1: Add a Payee', text: 'Click "Add Payee" and search for your biller (electric company, credit card, etc.). Enter your account number with that company.' },
                { heading: 'Step 2: Make a Payment', text: 'Select the payee, enter the amount, choose a date, and submit. The bank sends the money electronically or by check.' },
                { heading: 'Step 3: Schedule Ahead', text: 'You can schedule payments for future dates. Set them a few days before the due date to ensure they arrive on time.' }
            ],
            tip: 'Start with one bill to get comfortable. Once you see how easy it is, add the rest.',
            warning: 'Always double-check the payment amount and date before submitting. It\'s easier to prevent mistakes than to fix them.'
        },
        'Money Transfers': {
            steps: [
                { heading: 'Transferring Between Your Accounts', text: 'If you have checking and savings at the same bank, transferring between them is instant. Go to "Transfers," select from and to accounts, and enter the amount.' },
                { heading: 'Sending to Others', text: 'Many banks offer Zelle (built into their app) for sending money to family and friends. You just need their email or phone number.' },
                { heading: 'Understanding Timing', text: 'Internal transfers are usually instant. Transfers to other banks can take 1-3 business days. Zelle transfers are typically instant or within minutes.' }
            ],
            tip: 'When sending money to someone for the first time, send a small test amount ($1) to make sure it goes to the right person.',
            warning: 'Never send money to people you don\'t know personally. Scammers often ask for wire transfers or Zelle payments because they\'re hard to reverse.'
        },
        'Mobile Check Deposit': {
            steps: [
                { heading: 'Deposit Checks Without Visiting the Bank', text: 'Mobile deposit lets you take a photo of a check with your phone and deposit it directly into your account. Most banks support this.' },
                { heading: 'Step 1: Endorse the Check', text: 'Sign the back of the check. Write "For Mobile Deposit Only" below your signature.' },
                { heading: 'Step 2: Take Photos', text: 'Open your banking app, tap "Deposit." Take a clear photo of the front and back of the check. Make sure all edges are visible and the image isn\'t blurry.' },
                { heading: 'Step 3: Submit and Verify', text: 'Enter the amount and select which account to deposit into. Submit and wait for confirmation. Keep the paper check for 30 days in case of issues.' }
            ],
            tip: 'Take the photo in good lighting on a dark, flat surface. This helps the camera capture a clear image.',
            warning: null
        },
        'Automatic Payments': {
            steps: [
                { heading: 'Why Automate?', text: 'Automatic payments ensure bills are paid on time, every time. No more late fees or forgotten due dates.' },
                { heading: 'Setting Up Autopay', text: 'You can set up autopay either through your bank\'s bill pay or directly with the billing company. Both methods work well.' },
                { heading: 'Managing Autopay', text: 'Keep a list of all your automatic payments. Review your bank statements monthly to make sure the correct amounts are being charged.' },
                { heading: 'Changing or Canceling', text: 'You can modify or cancel automatic payments at any time. Just allow a few days for changes to take effect.' }
            ],
            tip: 'Set up a monthly reminder to review all your automatic payments. This helps catch errors or subscriptions you no longer want.',
            warning: 'Make sure you always have enough money in your account to cover automatic payments, or you may be charged overdraft fees.'
        },
        'Account Alerts': {
            steps: [
                { heading: 'Stay Informed Automatically', text: 'Account alerts notify you when important things happen with your money, giving you peace of mind and helping you catch problems quickly.' },
                { heading: 'Step 1: Find Alert Settings', text: 'In your banking app or website, look for "Alerts," "Notifications," or "Account Alerts" in the settings menu.' },
                { heading: 'Step 2: Choose Your Alerts', text: 'Recommended alerts: low balance warning, large transactions (over $100), international transactions, online purchases, and password changes.' },
                { heading: 'Step 3: Choose Delivery Method', text: 'You can receive alerts by text message, email, or push notification on your phone. Text messages are the most reliable.' }
            ],
            tip: 'Set a low balance alert at an amount that gives you time to act - like $500 or whatever makes sense for your spending patterns.',
            warning: null
        },
        'Security Best Practices': {
            steps: [
                { heading: 'Protecting Your Financial Accounts', text: 'Your bank account is one of the most important things to protect online. Following these practices makes you a very hard target for criminals.' },
                { heading: 'Password and Login Safety', text: 'Use a unique, strong password for your bank. Never share it with anyone. Enable two-factor authentication. Log out after every session, especially on shared devices.' },
                { heading: 'Network Safety', text: 'Only access your bank on secure, trusted WiFi networks (like your home). Never log into banking on public WiFi at cafes, airports, or hotels.' },
                { heading: 'Device Safety', text: 'Keep your phone and computer updated with the latest software. Use a screen lock on your phone. Install updates promptly - they often fix security issues.' }
            ],
            tip: 'If your bank offers biometric login (fingerprint or face), use it. It\'s both more convenient and more secure than typing a password.',
            warning: null
        },
        'Investment Accounts': {
            steps: [
                { heading: 'Viewing Investments Online', text: 'Most retirement accounts (401k, IRA) and investment accounts can be accessed online. This lets you check performance, review allocations, and see projected income.' },
                { heading: 'Step 1: Access Your Accounts', text: 'Your retirement plan provider (Fidelity, Vanguard, Schwab, etc.) has a website and app. Register with your account information if you haven\'t already.' },
                { heading: 'Step 2: Understand Your Dashboard', text: 'Your dashboard shows total value, gains/losses, and how your money is divided among different investments. Don\'t be alarmed by daily fluctuations - focus on long-term trends.' },
                { heading: 'Step 3: Review Periodically', text: 'Check your investments quarterly, not daily. Frequent checking can cause unnecessary stress from normal market movements.' }
            ],
            tip: 'If you\'re unsure about your investments, most providers offer free phone consultations with financial advisors.',
            warning: 'Be very cautious of unsolicited calls or emails offering investment advice. Use only your official account provider.'
        },
        'Digital Budgeting': {
            steps: [
                { heading: 'Track Where Your Money Goes', text: 'Budgeting apps connect to your bank accounts and automatically categorize your spending, giving you a clear picture of your finances.' },
                { heading: 'Step 1: Choose an App', text: 'Popular options include Mint (free), YNAB (paid but powerful), and your bank\'s built-in budgeting tools. Start with whatever feels simplest.' },
                { heading: 'Step 2: Connect Your Accounts', text: 'The app will ask to connect to your bank. This is safe - these apps use bank-level security and can only view transactions, not make changes.' },
                { heading: 'Step 3: Set and Track Goals', text: 'Set spending limits for categories like groceries, dining out, and entertainment. The app will track your spending and alert you when you\'re getting close to your limit.' }
            ],
            tip: 'Don\'t try to track every penny at first. Just getting a general picture of where your money goes is a great start.',
            warning: null
        },
        'Document Organization': {
            steps: [
                { heading: 'Going Paperless with Financial Records', text: 'Organizing financial documents digitally means they\'re searchable, backed up, and always accessible when you need them.' },
                { heading: 'Step 1: Download Statements', text: 'Most banks let you download monthly statements as PDF files. Set up paperless statements to get them automatically.' },
                { heading: 'Step 2: Organize by Year and Type', text: 'Create folders on your computer or cloud storage: "2024 > Bank Statements," "2024 > Tax Documents," "2024 > Insurance." Move downloaded files into the right folders.' },
                { heading: 'Step 3: Secure Backup', text: 'Back up your financial documents to a cloud service (Google Drive, iCloud). This protects them from computer crashes, fires, or other disasters.' }
            ],
            tip: 'Scan important paper documents (like tax returns) with your phone camera and save them alongside your digital statements.',
            warning: 'Keep financial documents secure. Use a password-protected folder or encrypted cloud storage for sensitive financial records.'
        }
    },
    communication: {
        'Phone Basics': {
            steps: [
                { heading: 'Making and Receiving Calls', text: 'Open the Phone app (green icon with a phone on it). You can dial a number using the keypad, or tap a contact\'s name to call them.' },
                { heading: 'Text Messages', text: 'Open the Messages app. Tap the compose button (pencil icon) to start a new message. Type a name or phone number, write your message, and hit Send.' },
                { heading: 'Managing Contacts', text: 'When someone calls you, you can save their number. Open the Phone app, go to recent calls, tap the number, and select "Add to Contacts." Add their name and a photo if you like.' }
            ],
            tip: 'Make the text larger on your phone if it\'s hard to read. Go to Settings > Display > Font Size.',
            warning: null
        },
        'Email Setup': {
            steps: [
                { heading: 'Creating Your Email', text: 'If you don\'t have email yet, go to gmail.com and click "Create Account." Follow the steps to choose your email address and password.' },
                { heading: 'Sending Emails', text: 'Tap "Compose" (or the + button). Fill in the "To" field with the recipient\'s email. Add a subject line that describes your message. Type your message and tap "Send."' },
                { heading: 'Replying and Forwarding', text: 'To reply, open a message and tap "Reply." To send someone else\'s email to another person, tap "Forward." You can also add attachments like photos by tapping the paperclip icon.' }
            ],
            tip: 'Check your email at least once a day. Important messages from doctors, banks, and family come through email.',
            warning: null
        },
        'Contact Management': {
            steps: [
                { heading: 'Adding New Contacts', text: 'Open your Contacts app. Tap the + button. Enter the person\'s name, phone number, and email. You can also add a photo to help you recognize them.' },
                { heading: 'Organizing Contacts', text: 'Create groups like "Family," "Doctors," "Friends." This makes it easier to find people quickly. On iPhone, use iCloud.com to create groups.' },
                { heading: 'Backing Up Contacts', text: 'Make sure your contacts are synced to iCloud (iPhone) or Google (Android). Go to Settings > Accounts to verify. This way, if you lose your phone, your contacts are safe.' }
            ],
            tip: 'Add notes to contacts - like "cardiologist" or "neighbor on Oak Street" - to help you remember who they are.',
            warning: null
        },
        'FaceTime/Video Apps': {
            steps: [
                { heading: 'Choosing a Video App', text: 'FaceTime comes built into iPhones and iPads. For Android or cross-platform calls, use Google Meet, Zoom, or WhatsApp Video. All are free.' },
                { heading: 'Making Your First Video Call', text: 'Open FaceTime or your chosen app. Tap a contact\'s name or enter their number. Tap the video camera icon. Wait for them to answer - you\'ll see their face on your screen.' },
                { heading: 'Looking Your Best', text: 'Position your device at eye level (prop it on a stack of books). Face a window for natural light. Make sure the room behind you is tidy.' }
            ],
            tip: 'Practice with a family member first. Ask them to call you so you can learn how to answer a video call.',
            warning: null
        },
        'Call Controls': {
            steps: [
                { heading: 'During a Video Call', text: 'You\'ll see buttons along the bottom of the screen. These let you control what the other person sees and hears.' },
                { heading: 'Mute/Unmute', text: 'The microphone button mutes your sound. Use this when there\'s background noise (like a dog barking). Don\'t forget to unmute when you want to talk!' },
                { heading: 'Camera On/Off', text: 'The camera button turns your video on and off. The other person will see a placeholder image instead of your face when it\'s off.' },
                { heading: 'Ending the Call', text: 'Tap the red button to end the call. Don\'t just close the app - that might leave the call running in the background.' }
            ],
            tip: 'If the other person says they can\'t hear you, check if you\'re muted (the microphone icon will have a line through it).',
            warning: null
        },
        'Group Calls': {
            steps: [
                { heading: 'What Are Group Calls?', text: 'Group video calls let you see and talk with multiple people at once - perfect for family gatherings, book clubs, or holiday celebrations.' },
                { heading: 'Joining a Group Call', text: 'Usually, someone will send you a link by email or text. Tap the link at the scheduled time. You may need to tap "Join" once the app opens.' },
                { heading: 'Navigating the Group View', text: 'You\'ll see everyone\'s faces in a grid. The person speaking is usually highlighted. You can usually swipe or scroll to see more people.' },
                { heading: 'Group Call Etiquette', text: 'Mute yourself when not speaking to reduce background noise. Wait for a pause before talking. Use the "raise hand" button if available to signal you want to speak.' }
            ],
            tip: 'Join group calls a few minutes early to test your audio and video. This avoids delays and missed conversations.',
            warning: null
        },
        'Facebook Basics': {
            steps: [
                { heading: 'Getting Started with Facebook', text: 'Facebook helps you stay connected with family and friends, see photos and updates, and join groups based on your interests.' },
                { heading: 'Creating Your Account', text: 'Go to facebook.com or download the Facebook app. Sign up with your name, email, and a strong password. Add a profile photo so people can find you.' },
                { heading: 'Finding and Adding Friends', text: 'Search for family members and friends by name. Send them a "friend request." Once they accept, you can see their posts and they can see yours.' },
                { heading: 'Viewing and Interacting', text: 'Your "News Feed" shows posts from friends. Tap "Like" to show you enjoyed a post. Leave a comment to respond. Share posts you want others to see.' }
            ],
            tip: 'Start by connecting with close family members only. You can expand your network gradually as you get comfortable.',
            warning: 'Be careful about accepting friend requests from people you don\'t know. Scammers create fake profiles to target people.'
        },
        'Privacy Settings': {
            steps: [
                { heading: 'Why Privacy Settings Matter', text: 'Privacy settings control who can see your posts, photos, and personal information. Setting these up properly keeps your information safe.' },
                { heading: 'Adjusting Who Sees Your Posts', text: 'Go to Settings > Privacy. Set "Who can see your future posts?" to "Friends" instead of "Public." This means only people you\'ve added can see what you share.' },
                { heading: 'Managing Friend Requests', text: 'Set "Who can send you friend requests?" to "Friends of Friends." This reduces requests from strangers. You can always decline requests from people you don\'t know.' },
                { heading: 'Blocking Unwanted Contacts', text: 'If someone is bothering you, go to their profile, tap the three dots, and select "Block." They won\'t be able to see your profile or contact you.' }
            ],
            tip: 'Review your privacy settings every few months. Social media companies sometimes change their default settings.',
            warning: 'Never share your home address, phone number, or daily schedule publicly on social media.'
        },
        'Messaging Apps': {
            steps: [
                { heading: 'Beyond Text Messages', text: 'Messaging apps like WhatsApp, Facebook Messenger, and iMessage offer free messaging over WiFi, plus group chats, photo sharing, and video calls.' },
                { heading: 'WhatsApp Setup', text: 'Download WhatsApp from the App Store/Play Store. Verify your phone number. It automatically finds contacts who also use WhatsApp.' },
                { heading: 'Sending Messages and Photos', text: 'Tap a contact\'s name to open a conversation. Type your message or tap the camera icon to send a photo. Tap the paperclip to share documents or your location.' },
                { heading: 'Group Chats', text: 'Create a group chat with your family. Tap "New Group," add family members, and give it a name like "Family Chat." Everyone in the group sees all messages.' }
            ],
            tip: 'WhatsApp is especially useful for communicating with family members who live in other countries - it\'s free over WiFi.',
            warning: null
        },
        'Online Etiquette': {
            steps: [
                { heading: 'Being a Good Digital Communicator', text: 'The same manners that work in person apply online. Being kind, clear, and thoughtful in your digital communications strengthens your relationships.' },
                { heading: 'Writing Clear Messages', text: 'Use complete sentences. Avoid ALL CAPS (it looks like shouting). Read your message before sending. Add a greeting and sign-off for emails.' },
                { heading: 'Choosing the Right Channel', text: 'Text for quick questions. Email for longer, important messages. Phone call for sensitive topics or when tone matters. Video call for family catch-ups.' },
                { heading: 'Respecting Others\' Time', text: 'Don\'t forward chain messages. Avoid sending messages late at night. Think before sharing - does the recipient really want this information?' }
            ],
            tip: 'If you\'re upset, write your response but wait an hour before sending. Things often look different after a short break.',
            warning: null
        },
        'Voice Assistants': {
            steps: [
                { heading: 'What Are Voice Assistants?', text: 'Siri (Apple), Google Assistant, and Alexa (Amazon) let you control your devices with your voice. Just speak naturally and they\'ll help.' },
                { heading: 'Making Calls Hands-Free', text: 'Say "Hey Siri, call [name]" or "Hey Google, call [name]." The assistant will find the contact and place the call.' },
                { heading: 'Sending Messages by Voice', text: 'Say "Hey Siri, send a text to [name]." The assistant will ask what you want to say. Speak your message and confirm to send.' },
                { heading: 'Setting Reminders', text: 'Say "Remind me to call Mom at 3 PM" or "Set an alarm for my doctor\'s appointment tomorrow at 9 AM." The assistant handles the rest.' }
            ],
            tip: 'Speak clearly and naturally - you don\'t need to use special commands. Voice assistants understand normal speech.',
            warning: null
        },
        'Stay Connected': {
            steps: [
                { heading: 'Technology Brings People Together', text: 'Digital tools make it easier than ever to stay close with family and friends, even when they live far away.' },
                { heading: 'Schedule Regular Calls', text: 'Set up a weekly video call with family. Put it on your calendar as a recurring event. Consistency makes it a cherished routine.' },
                { heading: 'Join Online Communities', text: 'Find Facebook groups or forums about your hobbies and interests. These connect you with like-minded people and provide daily social interaction.' },
                { heading: 'Share Your Life', text: 'Post photos of your garden, cooking, or outings. Comment on family members\' posts. These small interactions maintain strong relationships.' }
            ],
            tip: 'Quality over quantity. One meaningful video call is worth more than a dozen "thumbs up" reactions.',
            warning: null
        }
    },
    entertainment: {
        'Smart TV Setup': {
            steps: [
                { heading: 'Connecting Your TV', text: 'Most modern TVs are "smart TVs" that connect to the internet. If yours doesn\'t, an affordable device like Roku or Amazon Fire Stick adds smart features.' },
                { heading: 'Step 1: Connect to WiFi', text: 'Go to your TV\'s Settings menu (usually the gear icon on the remote). Find "Network" or "WiFi." Select your home WiFi network and enter the password.' },
                { heading: 'Step 2: Navigate the Interface', text: 'Your TV\'s home screen shows apps like Netflix, YouTube, and Hulu. Use the arrow buttons on your remote to move between them. Press OK/Select to open.' },
                { heading: 'Step 3: Get Comfortable', text: 'Practice using the remote. Learn which button goes "back" to the previous screen. Find the home button that takes you back to the main menu.' }
            ],
            tip: 'If your remote is confusing, consider a universal remote with larger, simpler buttons designed for ease of use.',
            warning: null
        },
        'YouTube Basics': {
            steps: [
                { heading: 'What Is YouTube?', text: 'YouTube is a free website/app with millions of videos on every topic imaginable - cooking, gardening, music, news, exercise, how-to guides, and more.' },
                { heading: 'Searching for Videos', text: 'Open YouTube and tap the magnifying glass. Type what you want to watch: "how to make apple pie" or "chair yoga for seniors." Browse the results and tap a video to play.' },
                { heading: 'Playback Controls', text: 'Tap the screen to see controls. The play/pause button is in the center. The progress bar at the bottom lets you skip forward or back. Volume controls are on your device.' },
                { heading: 'Subscribe to Channels', text: 'If you find a creator you enjoy, tap "Subscribe." Their new videos will appear in your subscriptions tab, so you never miss new content.' }
            ],
            tip: 'YouTube has a "Watch Later" feature. If you find an interesting video but don\'t have time, save it for later by tapping the three dots and "Save to Watch Later."',
            warning: 'Not everything on YouTube is accurate. Be cautious about health advice or "too good to be true" claims. Stick to established channels.'
        },
        'Streaming Accounts': {
            steps: [
                { heading: 'Choosing a Streaming Service', text: 'Netflix, Hulu, Disney+, Amazon Prime Video, and Max are popular options. Each has different shows and movies. Start with one and expand later if you want.' },
                { heading: 'Step 1: Create an Account', text: 'Go to the service\'s website. Click "Sign Up." Enter your email and create a password. Choose a subscription plan.' },
                { heading: 'Step 2: Set Up Payment', text: 'Enter a credit card or debit card number. Most services charge monthly and you can cancel anytime. Some offer free trial periods.' },
                { heading: 'Step 3: Start Watching', text: 'Download the app on your TV, phone, or tablet. Log in with your email and password. Browse and start watching!' }
            ],
            tip: 'Ask family if they\'re willing to share their streaming accounts. Most services allow multiple users on one account.',
            warning: null
        },
        'Browse Content': {
            steps: [
                { heading: 'Finding What to Watch', text: 'Streaming services make it easy to discover new content through categories, recommendations, and search.' },
                { heading: 'Using Search', text: 'If you know what you want to watch, use the search bar. Type a movie name, actor, or genre. Results show up instantly.' },
                { heading: 'Browsing Categories', text: 'Scroll through categories like "Popular," "New Releases," "Comedies," "Documentaries," etc. Each category shows a row of options.' },
                { heading: 'Personalized Suggestions', text: 'The more you watch, the better the service gets at recommending shows you\'ll enjoy. Rate shows with thumbs up/down to improve suggestions.' }
            ],
            tip: 'If you liked a show, search for "shows like [name]" to find similar content.',
            warning: null
        },
        'Playback Controls': {
            steps: [
                { heading: 'Mastering Playback', text: 'Knowing the controls lets you watch at your own pace - pause for a break, rewind to catch dialogue, or skip through parts you\'re not interested in.' },
                { heading: 'Basic Controls', text: 'Play/Pause: Space bar (computer) or the center button (remote). Rewind/Fast Forward: Arrow keys or drag the progress bar. Volume: Up/down arrows or volume buttons.' },
                { heading: 'Subtitles and Captions', text: 'Most streaming services offer subtitles. Look for a speech bubble or "CC" icon during playback. You can usually change subtitle size and color in settings.' },
                { heading: 'Resume Watching', text: 'If you stop watching partway through, the service remembers where you left off. Next time you open it, just tap "Continue Watching."' }
            ],
            tip: 'Turn on subtitles even if your hearing is fine. They help you catch names, places, and dialogue you might otherwise miss.',
            warning: null
        },
        'Create Watchlists': {
            steps: [
                { heading: 'Your Personal Movie List', text: 'A watchlist (also called "My List") saves shows and movies you want to watch later. It\'s like bookmarking content for your own personal library.' },
                { heading: 'Adding to Your List', text: 'When you see something interesting, look for a "+" button, "Add to My List," or a bookmark icon. Tap it, and the title is saved to your list.' },
                { heading: 'Accessing Your List', text: 'Find your watchlist in the menu, often labeled "My List," "Watchlist," or "My Stuff." Everything you\'ve saved is there, ready to watch.' },
                { heading: 'Managing Your List', text: 'Remove titles you\'ve finished or are no longer interested in. This keeps your list manageable and helpful.' }
            ],
            tip: 'When someone recommends a show, immediately add it to your watchlist so you don\'t forget about it.',
            warning: null
        },
        'Music & Podcasts': {
            steps: [
                { heading: 'Music Streaming', text: 'Services like Spotify, Apple Music, and Pandora give you access to millions of songs. You can listen to your favorite artists or discover new music.' },
                { heading: 'Getting Started', text: 'Download Spotify or your preferred app. Create a free account (paid plans remove ads and add features). Search for your favorite artist or song and tap play.' },
                { heading: 'Creating Playlists', text: 'A playlist is a custom collection of songs. Create one for different moods: "Morning Coffee," "Exercise," "Relaxation." Add songs by tapping the "+" or "Add to Playlist" button.' },
                { heading: 'Discovering Podcasts', text: 'Podcasts are free audio shows on every topic. Search for topics you enjoy: history, true crime, gardening, cooking, current events. Subscribe to get new episodes automatically.' }
            ],
            tip: 'Ask a smart speaker (Alexa, Google Home) to play music by saying "Play jazz music" or "Play Frank Sinatra." No phone needed!',
            warning: null
        },
        'E-Books & Audiobooks': {
            steps: [
                { heading: 'Reading on Your Device', text: 'E-books and audiobooks let you carry an entire library in your pocket. You can adjust text size, listen hands-free, and access thousands of titles.' },
                { heading: 'Free Library Books', text: 'Download the Libby app and connect your library card. You can borrow e-books and audiobooks for free, just like at the physical library. They automatically "return" when the loan period ends.' },
                { heading: 'Kindle and Amazon', text: 'The Kindle app is free to download. You can buy e-books from Amazon or read Kindle Unlimited (subscription). Many classic books are free on Kindle.' },
                { heading: 'Audiobooks', text: 'Audiobooks are perfect for when your eyes are tired. Listen while cooking, walking, or relaxing. Libby, Audible, and Apple Books all offer audiobooks.' }
            ],
            tip: 'Increase the font size on your e-reader for comfortable reading. Most apps also offer a "night mode" that\'s easier on the eyes.',
            warning: null
        },
        'News & Magazines': {
            steps: [
                { heading: 'Staying Informed Digitally', text: 'Digital news means you get updates instantly, can read from multiple sources, and can focus on topics that matter to you.' },
                { heading: 'News Apps', text: 'Apple News (iPhone) and Google News (Android) are free and aggregate news from many sources. You can customize topics: local news, politics, sports, health, etc.' },
                { heading: 'Subscriptions', text: 'Many newspapers offer digital subscriptions (NY Times, Washington Post, your local paper). These are usually cheaper than print subscriptions.' },
                { heading: 'Avoiding Misinformation', text: 'Stick to established news sources. Be skeptical of sensational headlines. Check if a story is reported by multiple reliable sources before believing it.' }
            ],
            tip: 'Set up news alerts for topics you care about. You\'ll get a notification when there\'s a big story on that topic.',
            warning: 'Be cautious of "news" shared on social media. Always verify stories with established news organizations before sharing them.'
        },
        'Interactive Content': {
            steps: [
                { heading: 'Beyond Passive Watching', text: 'Your device can be an interactive entertainment hub. Brain games, virtual tours, and educational content keep your mind active and engaged.' },
                { heading: 'Brain Games', text: 'Apps like Wordle, crossword puzzles, Sudoku, and Lumosity offer daily mental exercises. These are fun and help keep your mind sharp.' },
                { heading: 'Virtual Tours', text: 'Visit museums, national parks, and historical sites from your couch. Google Arts & Culture offers free virtual tours of famous museums worldwide.' },
                { heading: 'Educational Videos', text: 'YouTube, Khan Academy, and MasterClass offer educational content on every topic. Learn photography from a pro, history from experts, or cooking from famous chefs.' }
            ],
            tip: 'Try one new brain game or virtual tour each week. Variety keeps things interesting and exercises different parts of your brain.',
            warning: null
        },
        'Share & Discuss': {
            steps: [
                { heading: 'Entertainment Is Social', text: 'Watching shows and listening to music is more fun when you can share and discuss with others.' },
                { heading: 'Sharing Recommendations', text: 'Most streaming apps have a "Share" button. Send a show recommendation to family via text or email. You can also post about what you\'re watching on Facebook.' },
                { heading: 'Watch Parties', text: 'Some services (like Amazon Prime) offer "Watch Party" features where you can watch a movie simultaneously with family members while chatting.' },
                { heading: 'Join Communities', text: 'Find Facebook groups or online forums about your favorite shows, books, or genres. Discussing entertainment with others who share your interests adds a social element.' }
            ],
            tip: 'Start a book club or movie club with friends. Meet monthly by video call to discuss what you\'ve been reading or watching.',
            warning: null
        },
        'Content Creation': {
            steps: [
                { heading: 'You\'re a Creator Too!', text: 'You don\'t have to just consume content - you can create it! Sharing your experiences, knowledge, and memories is easier than you think.' },
                { heading: 'Simple Videos', text: 'Open your camera app and tap the video button. Hold your phone horizontally (landscape) for a better look. Record a short video and share it with family.' },
                { heading: 'Photo Sharing', text: 'Take photos of your garden, cooking, crafts, or daily life. Share them on Facebook, in family group chats, or in a shared photo album.' },
                { heading: 'Reviews and Recommendations', text: 'Leave reviews on Amazon for products you\'ve bought, or on streaming services for shows you\'ve watched. Your perspective helps other people make choices.' }
            ],
            tip: 'You don\'t need to be perfect. Family members especially love seeing authentic, real moments from your life.',
            warning: null
        }
    },
    organization: {
        'Understand Cloud Storage': {
            steps: [
                { heading: 'What Is "The Cloud"?', text: 'The cloud is simply a computer somewhere else that stores your files over the internet. It\'s like a safety deposit box for your digital life - your files are safe even if your device breaks.' },
                { heading: 'Why Use It?', text: 'Cloud storage means your photos, documents, and files are accessible from any device, backed up automatically, and protected from loss if your phone or computer breaks.' },
                { heading: 'Popular Services', text: 'Google Drive (15GB free), iCloud (5GB free with Apple devices), and Dropbox (2GB free) are the most common. If you have a Gmail account, you already have Google Drive!' }
            ],
            tip: 'You\'re probably already using cloud storage without knowing it. If you have a Gmail or iCloud account, your contacts and photos may already be backed up to the cloud.',
            warning: null
        },
        'Account Setup': {
            steps: [
                { heading: 'Step 1: Choose Your Service', text: 'If you use an iPhone/iPad, iCloud is the easiest choice. If you use Android or want cross-platform access, Google Drive works great. Dropbox works well on any device.' },
                { heading: 'Step 2: Create Your Account', text: 'If you already have a Gmail or Apple ID, you already have cloud storage! Otherwise, go to drive.google.com, icloud.com, or dropbox.com to sign up.' },
                { heading: 'Step 3: Install the App', text: 'Download the app on your phone and tablet. Sign in with your account. Enable automatic photo backup when prompted.' },
                { heading: 'Step 4: Free vs Paid', text: 'Free storage is enough for most people starting out. If you need more space (lots of photos and videos), upgrade plans start around $2-3/month.' }
            ],
            tip: 'Start with the free plan. You can always upgrade later if you run out of space.',
            warning: null
        },
        'Basic Upload': {
            steps: [
                { heading: 'Auto-Backup Your Photos', text: 'Once cloud storage is set up, enable automatic photo backup. Every photo and video you take is automatically saved to the cloud. Go to your cloud app\'s settings and turn on "Auto Backup" or "Photo Sync."' },
                { heading: 'Upload a Document', text: 'Open your cloud app. Tap the "+" or "Upload" button. Select "Upload file" and browse to find the document on your device. Tap to upload.' },
                { heading: 'Find Your Files', text: 'Everything you upload appears in your cloud app. You can search by file name, browse by date, or scroll through your files. Photos usually have their own section.' }
            ],
            tip: 'Take a photo of important paper documents (insurance cards, prescriptions) and let them auto-backup. You\'ll always have a copy available.',
            warning: null
        },
        'Create Folder Structure': {
            steps: [
                { heading: 'Why Organize?', text: 'Just like a filing cabinet at home, organizing your digital files into folders makes everything easy to find when you need it.' },
                { heading: 'Suggested Folders', text: 'Create these main folders: Medical (prescriptions, test results), Financial (statements, tax docs), Family (photos, addresses), Home (warranties, manuals), and Personal (IDs, legal documents).' },
                { heading: 'Creating Folders', text: 'In your cloud app, tap "+" or "New," then "Folder." Give it a clear name. You can create folders inside folders for more organization (e.g., Medical > 2024 > Lab Results).' },
                { heading: 'Naming Conventions', text: 'Use clear, descriptive names. Instead of "Document1," use "2024-Blood-Test-Results." This makes searching much easier.' }
            ],
            tip: 'Set up your folder structure once and it serves you for years. Spend 30 minutes now to save hours later.',
            warning: null
        },
        'Move & Sort Files': {
            steps: [
                { heading: 'Moving Files to Folders', text: 'Long-press (tap and hold) a file, then select "Move" or "Move to." Navigate to the correct folder and confirm. Some apps also support drag-and-drop.' },
                { heading: 'Renaming Files', text: 'Long-press a file and select "Rename." Give it a descriptive name that helps you find it later. Include dates when relevant: "2024-01-Tax-Return.pdf."' },
                { heading: 'Deleting Duplicates', text: 'Over time, you may accumulate duplicate files. Sort by name to spot duplicates easily. Delete extras to free up space and reduce clutter.' }
            ],
            tip: 'Spend 10 minutes once a week moving new files into the right folders. It\'s much easier than doing a big cleanup later.',
            warning: 'Before deleting files, make sure you\'re deleting duplicates, not the only copy! Check the file dates and sizes to be sure.'
        },
        'Photo Albums': {
            steps: [
                { heading: 'Organizing Your Photos', text: 'With thousands of photos on your phone, albums help you find specific memories quickly. Think of them as digital photo albums on your shelf.' },
                { heading: 'Creating Albums', text: 'Open your Photos app. Look for "Albums" and tap "+" or "New Album." Name it something memorable: "Christmas 2024," "Garden," "Grandkids."' },
                { heading: 'Adding Photos to Albums', text: 'Browse your photos, select the ones you want (tap each one), then tap "Add to Album" and choose the album. Photos can be in multiple albums.' },
                { heading: 'Sharing Albums', text: 'Create a shared album and invite family members. Everyone can add photos and see each other\'s additions. Perfect for events like weddings or family reunions.' }
            ],
            tip: 'Create a "Favorites" album for your absolute best photos. These are the ones you\'ll want to show people or look at again.',
            warning: null
        },
        'Scanning Documents': {
            steps: [
                { heading: 'Your Phone Is a Scanner', text: 'You don\'t need a separate scanner. Your phone\'s camera, combined with a scanning app, creates clear digital copies of paper documents.' },
                { heading: 'Using Built-in Scanning', text: 'iPhone: Open Notes, tap +, select "Scan Documents." Android: Open Google Drive, tap +, select "Scan." Position the paper flat, and the app automatically detects the edges and captures it.' },
                { heading: 'Tips for Good Scans', text: 'Use good lighting. Place the document on a contrasting surface (white paper on a dark table). Hold your phone steady and directly above the document.' },
                { heading: 'Save and Organize', text: 'Save scans as PDFs. Name them clearly and move them to the appropriate cloud folder. Delete the paper original only after verifying the scan is readable.' }
            ],
            tip: 'Scan important documents like insurance cards, prescriptions, and ID cards. You\'ll have them available anywhere, anytime.',
            warning: 'Keep original copies of legal documents (birth certificates, deeds, wills) in a safe place. Digital copies are backups, not replacements for legal originals.'
        },
        'Calendar Management': {
            steps: [
                { heading: 'Your Digital Calendar', text: 'A digital calendar sends you reminders, syncs across all your devices, and can be shared with family so they know your schedule.' },
                { heading: 'Setting Up', text: 'iPhone: Use the Calendar app. Android: Use Google Calendar. Both are free and sync automatically. You can also access them from a computer.' },
                { heading: 'Adding Events', text: 'Tap "+" or a date to add an event. Enter the name, date, time, and location. Set a reminder (like "1 hour before" or "1 day before") so you don\'t forget.' },
                { heading: 'Recurring Events', text: 'For weekly or monthly events (like medication reminders, appointments, or family calls), set the event to repeat. You\'ll only need to enter it once.' }
            ],
            tip: 'Share your calendar with a family member so they can help you keep track of appointments and add events for you.',
            warning: null
        },
        'Search & Find': {
            steps: [
                { heading: 'Finding Files Quickly', text: 'One of the biggest advantages of digital organization is the ability to search. You don\'t need to remember exactly where you put something.' },
                { heading: 'Search by Name', text: 'Open your cloud app or file manager and tap the search icon (magnifying glass). Type any part of the file name. Results appear instantly.' },
                { heading: 'Filter Results', text: 'Most apps let you filter by file type (photos, documents, PDFs), date range, or size. This narrows down results when search returns too many hits.' },
                { heading: 'Photo Search', text: 'Google Photos and Apple Photos can search by what\'s in the photo. Try searching "beach," "birthday cake," or even a person\'s name (if you\'ve tagged them).' }
            ],
            tip: 'The better you name your files when saving them, the easier they are to find later. Take 5 extra seconds to give files descriptive names.',
            warning: null
        },
        'Sharing & Collaboration': {
            steps: [
                { heading: 'Sharing Files with Others', text: 'Cloud storage makes it easy to share files or folders with specific people. No more emailing large attachments.' },
                { heading: 'Sharing a File or Folder', text: 'Right-click (or long-press) a file or folder. Select "Share." Enter the person\'s email address. Choose whether they can "View only" or "Edit."' },
                { heading: 'Shared Links', text: 'You can also create a shareable link. Anyone with the link can access the file. Be careful with this option - only share links with people you trust.' },
                { heading: 'Collaborating on Documents', text: 'With Google Docs or Apple Pages, multiple people can work on the same document at once. Great for planning family events, shared shopping lists, or group projects.' }
            ],
            tip: 'Use "View only" sharing by default. Only give "Edit" permission when you want someone to make changes.',
            warning: null
        },
        'Backup Strategy': {
            steps: [
                { heading: 'The 3-2-1 Rule', text: 'For important files, keep 3 copies on 2 different types of storage with 1 copy off-site (in the cloud). This protects against any single failure.' },
                { heading: 'Automatic Backups', text: 'Enable automatic backup on your phone (iCloud or Google backup). This saves your photos, contacts, app data, and settings automatically.' },
                { heading: 'Computer Backups', text: 'If you use a computer, set up automatic backup to an external hard drive (Time Machine on Mac, File History on Windows) plus cloud storage.' },
                { heading: 'Verify Your Backups', text: 'Periodically check that your backups are working. Open your cloud storage and verify recent photos and files are there. A backup you never verify might not work when you need it.' }
            ],
            tip: 'Set a quarterly reminder to verify your backups. Spend 15 minutes checking that everything is being saved properly.',
            warning: null
        },
        'Digital Legacy': {
            steps: [
                { heading: 'Planning for the Future', text: 'Organizing your digital life ensures your family can access important information when they need it. It\'s a gift to your loved ones.' },
                { heading: 'Document Your Accounts', text: 'Keep a list of your important accounts (email, banking, insurance, social media) in your password manager. Share access to the password manager with one trusted person.' },
                { heading: 'Legacy Contacts', text: 'Apple and Google both offer "Legacy Contact" or "Inactive Account Manager" features. These let a trusted person access your account if something happens to you.' },
                { heading: 'Important Documents', text: 'Make sure digital copies of your will, insurance policies, and other vital documents are organized and accessible to your designated family member.' }
            ],
            tip: 'Have a conversation with your family about where your important digital information is stored. Don\'t assume they\'ll know how to find it.',
            warning: 'Be thoughtful about who you designate as your digital legacy contact. Choose someone you trust completely with all your digital information.'
        }
    },
    learning: {
        'YouTube Learning': {
            steps: [
                { heading: 'YouTube as a Classroom', text: 'YouTube is the world\'s largest free learning platform. Whatever you want to learn, someone has made a video about it.' },
                { heading: 'Finding Good Tutorials', text: 'Search for what you want to learn plus "for beginners" or "tutorial." Example: "watercolor painting for beginners." Sort by "View count" to find the most popular (usually best) videos.' },
                { heading: 'Learning at Your Pace', text: 'Pause to practice what was just shown. Rewind to watch a step again. Slow down playback speed (tap the gear icon > Playback speed > 0.75x) if the instructor moves too fast.' },
                { heading: 'Subscribe and Save', text: 'Subscribe to channels you enjoy. Save helpful videos to a "Watch Later" list. Create playlists for different topics you\'re learning.' }
            ],
            tip: 'Search for "senior-friendly" versions of tutorials. Many creators make content specifically for older adults learning technology.',
            warning: null
        },
        'Library Apps': {
            steps: [
                { heading: 'Your Library Goes Digital', text: 'Modern libraries offer thousands of free e-books, audiobooks, movies, and courses - all accessible from your device with your library card.' },
                { heading: 'Getting Started with Libby', text: 'Download the Libby app. Search for your library. Enter your library card number. You\'re connected! Browse and borrow just like at the physical library.' },
                { heading: 'Borrowing Books', text: 'Search for a title or browse categories. Tap "Borrow." The book downloads to your device. It automatically "returns" after the loan period (usually 14-21 days).' },
                { heading: 'Other Library Resources', text: 'Many libraries also offer free access to Kanopy (streaming movies), LinkedIn Learning (courses), newspapers, and magazines through apps like PressReader.' }
            ],
            tip: 'Don\'t have a library card? Most libraries let you sign up online for free. You just need proof of address.',
            warning: null
        },
        'Interest Discovery': {
            steps: [
                { heading: 'Finding Your Digital Passion', text: 'The internet opens up a world of hobbies and interests. Even if you think you\'ve "seen it all," there\'s something new to discover.' },
                { heading: 'Explore Online', text: 'Visit sites like Pinterest for visual inspiration, Reddit for communities on every topic, or simply Google "hobbies for retirees" or "new skills to learn at 65+".' },
                { heading: 'Try Before You Commit', text: 'Watch YouTube videos about potential hobbies before investing money. Most activities have free introductory content to help you decide if you\'re interested.' },
                { heading: 'Popular Digital Hobbies', text: 'Photography, genealogy research, digital art, creative writing, online chess, virtual travel, gardening communities, cooking from recipes around the world - the options are endless.' }
            ],
            tip: 'Make a "to try" list. Write down anything that sounds interesting. Try one new thing each month.',
            warning: null
        },
        'Online Courses': {
            steps: [
                { heading: 'Structured Learning Online', text: 'Online courses offer the structure of a classroom from the comfort of your home. Many are free and self-paced.' },
                { heading: 'Free Platforms', text: 'Coursera, Khan Academy, and edX offer free courses from top universities. Topics range from history to science to art to technology. No prior experience needed.' },
                { heading: 'Getting Started', text: 'Create a free account. Browse courses by topic. Enroll in one that interests you. Courses are divided into short lessons (usually 10-20 minutes each).' },
                { heading: 'Tips for Success', text: 'Set a schedule: "I\'ll do one lesson every morning with coffee." Don\'t rush. Take notes. It\'s okay to repeat lessons until you feel comfortable.' }
            ],
            tip: 'Start with a short course (4-6 weeks) on a topic you already enjoy. Success builds confidence for tackling new subjects.',
            warning: null
        },
        'Skill-Specific Apps': {
            steps: [
                { heading: 'Apps Designed for Learning', text: 'Some apps are built specifically to teach you new skills through practice, games, and daily exercises. They\'re effective and fun.' },
                { heading: 'Language Learning', text: 'Duolingo is free and teaches dozens of languages through 5-minute daily lessons. It feels like a game - perfect for learning at your own pace.' },
                { heading: 'Music', text: 'Yousician teaches guitar, piano, ukulele, and singing. It listens to you play and gives feedback. Simply Piano is another great option for keyboard.' },
                { heading: 'Brain Training', text: 'Apps like Lumosity and Peak offer daily brain exercises for memory, attention, and problem-solving. They track your progress over time.' }
            ],
            tip: 'Set a daily reminder to practice. Even 5-10 minutes a day adds up to real skill improvement over weeks and months.',
            warning: 'Many apps offer free versions with optional paid upgrades. Start with the free version to make sure you enjoy it before paying.'
        },
        'Follow Along': {
            steps: [
                { heading: 'Live Virtual Classes', text: 'Many organizations now offer live virtual classes where you can learn and interact with an instructor in real time, just like an in-person class.' },
                { heading: 'Finding Classes', text: 'Check your local community center, library, YMCA, or OASIS (oasisnet.org) for virtual class schedules. Many offer classes in art, exercise, cooking, and technology.' },
                { heading: 'Joining a Class', text: 'Most virtual classes use Zoom. You\'ll receive a link by email. Click the link at class time and you\'re in! You can see the instructor and other students.' },
                { heading: 'Participating', text: 'Don\'t be shy! Ask questions using the chat feature or by unmuting. Instructors appreciate engaged students. Complete any assignments to reinforce what you\'ve learned.' }
            ],
            tip: 'Start with a class that sounds fun rather than challenging. Enjoying the process makes you more likely to stick with it.',
            warning: null
        },
        'Join Communities': {
            steps: [
                { heading: 'Finding Your People Online', text: 'Online communities connect you with people who share your interests, regardless of where they live. It\'s like joining a club that meets every day.' },
                { heading: 'Facebook Groups', text: 'Search Facebook for groups related to your hobbies. "Beginner Watercolor Painting," "Seniors Who Love Gardening," or "Book Lovers Over 60" are all real groups with thousands of members.' },
                { heading: 'Forums and Reddit', text: 'Reddit has communities ("subreddits") for every interest. r/gardening, r/knitting, r/genealogy, and thousands more. Browse, read, and join conversations when you\'re comfortable.' },
                { heading: 'Engaging with Others', text: 'Start by reading and observing. When you\'re ready, leave a comment or share your own experience. Ask questions - most communities love helping newcomers.' }
            ],
            tip: 'Introduce yourself when you join a new group. People are welcoming when you say you\'re new and eager to learn.',
            warning: 'Keep personal information (address, phone number, financial details) private in online communities, even if people seem friendly.'
        },
        'Research Projects': {
            steps: [
                { heading: 'Digital Research Made Easy', text: 'The internet makes it possible to research topics that would have required weeks at the library. Genealogy, local history, and personal interests are all at your fingertips.' },
                { heading: 'Genealogy', text: 'Ancestry.com and FamilySearch.org (free) let you build your family tree, search historical records, and connect with relatives. Many libraries offer free Ancestry access.' },
                { heading: 'Historical Research', text: 'Explore old newspapers at newspapers.com. View historical maps and photos at the Library of Congress (loc.gov). Your state\'s digital archives may have local history.' },
                { heading: 'Documenting Your Findings', text: 'Use a simple document or app to record your discoveries. Add photos, dates, and sources. Create a digital scrapbook to share with family.' }
            ],
            tip: 'Genealogy research is addictive in the best way. Start with what you know (parents, grandparents) and work backwards.',
            warning: null
        },
        'Creative Expression': {
            steps: [
                { heading: 'Creating with Technology', text: 'Technology offers amazing creative tools that are easy to use. You don\'t need to be an artist - these tools help everyone create beautiful things.' },
                { heading: 'Digital Art', text: 'Apps like Procreate (iPad) or Sketchbook (free, any device) let you draw and paint digitally. Undo mistakes instantly! No cleanup required.' },
                { heading: 'Writing', text: 'Start a blog on WordPress.com (free), write in a journal app like Day One, or try creative writing with prompts from apps like Storyworth.' },
                { heading: 'Photo Books and Scrapbooks', text: 'Services like Shutterfly, Mixbook, and Apple Photos let you create beautiful printed photo books from your digital photos. They make wonderful gifts!' }
            ],
            tip: 'Try Storyworth - a family member subscribes and you receive a weekly question about your life. Your answers become a beautiful book. It\'s a wonderful way to preserve your stories.',
            warning: null
        },
        'Share Knowledge': {
            steps: [
                { heading: 'You Have Valuable Knowledge', text: 'Your life experience, skills, and wisdom are valuable. Technology makes it easy to share what you know with others.' },
                { heading: 'Help Others Learn', text: 'If you\'ve mastered a skill (knitting, cooking, woodworking, gardening), share tips in online communities. Answer questions from beginners. Your experience matters.' },
                { heading: 'Create Simple Tutorials', text: 'Record a short video showing how you do something. Write a step-by-step guide. Share your recipe with photos. It doesn\'t need to be professional - authenticity is valued.' },
                { heading: 'Mentor Online', text: 'Many communities welcome experienced mentors. Offer to help newcomers in your hobby groups. Your patience and knowledge can make a real difference in someone\'s life.' }
            ],
            tip: 'Start by answering one question per day in a community you\'re part of. Helping others reinforces your own knowledge too.',
            warning: null
        },
        'Document Journey': {
            steps: [
                { heading: 'Recording Your Progress', text: 'Documenting your learning journey creates a record you can look back on with pride and share with family.' },
                { heading: 'Digital Journal', text: 'Use a notes app or journal app to record what you\'re learning, challenges you\'ve overcome, and milestones you\'ve reached. Add photos of your projects.' },
                { heading: 'Create a Portfolio', text: 'If you\'re learning art, photography, or crafts, create a digital folder of your best work. Arrange it chronologically to see your progress.' },
                { heading: 'Share Achievements', text: 'Share your progress with family and friends. Post your artwork, share your writing, or show off your garden photos. People love seeing your growth and passion.' }
            ],
            tip: 'Take "before and after" photos of your projects. Looking back at how far you\'ve come is incredibly motivating.',
            warning: null
        },
        'Lifelong Learning': {
            steps: [
                { heading: 'The Joy of Continuous Learning', text: 'Learning new things keeps your mind active, gives you purpose, and opens doors to new friendships and experiences. Age is never a barrier.' },
                { heading: 'Set Learning Goals', text: 'Choose one new thing to learn each season. It could be a language, a craft, a technology skill, or a topic you\'ve always been curious about.' },
                { heading: 'Embrace the Journey', text: 'It\'s okay to be a beginner. Everyone starts somewhere. The goal isn\'t perfection - it\'s growth and enjoyment.' },
                { heading: 'Technology as a Tool', text: 'Every skill you\'ve learned on this platform - from email to video calls to cloud storage - makes it easier to learn the next thing. Technology amplifies your ability to explore the world.' }
            ],
            tip: 'Tell someone about what you\'re learning. Having an "accountability partner" makes you more likely to follow through.',
            warning: null
        }
    },
    accessibility: {
        'Text Size & Display': {
            steps: [
                { heading: 'Making Your Screen Easier to Read', text: 'If you find yourself squinting at your phone or tablet, adjusting the display settings can make a huge difference in comfort.' },
                { heading: 'Increase Text Size', text: 'iPhone: Settings > Display & Brightness > Text Size. Drag the slider to make text bigger. Android: Settings > Display > Font Size. Choose a larger size.' },
                { heading: 'Bold Text', text: 'iPhone: Settings > Display & Brightness > Bold Text. Android: Settings > Display > Font Style > Bold. This makes all text thicker and easier to read.' },
                { heading: 'Brightness and Contrast', text: 'Increase brightness in well-lit rooms, decrease it in dark rooms. On iPhone, try Settings > Accessibility > Display > Increase Contrast for sharper text.' }
            ],
            tip: 'You can also pinch to zoom on most screens. Spread two fingers apart to make content bigger, pinch together to make it smaller.',
            warning: null
        },
        'Sound Settings': {
            steps: [
                { heading: 'Adjusting Audio for Your Needs', text: 'Your device has several sound settings that can help if you have difficulty hearing alerts, calls, or media.' },
                { heading: 'Volume Adjustment', text: 'Use the physical volume buttons on the side of your device. You can also adjust individual volumes for ringer, media, and alarms in Settings > Sound.' },
                { heading: 'Mono Audio', text: 'If you have hearing loss in one ear, enable Mono Audio. This plays all sound through both speakers/earbuds equally. Settings > Accessibility > Audio > Mono Audio.' },
                { heading: 'Visual Notifications', text: 'Enable LED flash for alerts (iPhone: Settings > Accessibility > Audio/Visual > LED Flash for Alerts). Your phone\'s light will flash for incoming calls and messages.' }
            ],
            tip: 'If you use hearing aids, check if they\'re compatible with your phone\'s Bluetooth. Many modern hearing aids connect directly to your device.',
            warning: null
        },
        'Find Accessibility Menu': {
            steps: [
                { heading: 'Where to Find Accessibility Settings', text: 'Every phone and tablet has a dedicated Accessibility section packed with features designed to make your device easier to use.' },
                { heading: 'iPhone/iPad', text: 'Go to Settings > Accessibility. You\'ll find sections for Vision, Physical and Motor, Hearing, and General. Each section has multiple features to explore.' },
                { heading: 'Android', text: 'Go to Settings > Accessibility (may be under "Additional Settings" on some phones). You\'ll find similar categories for vision, hearing, and interaction.' },
                { heading: 'Explore Without Fear', text: 'Browse through the options and read the descriptions. Turning something on won\'t break your device - you can always turn it back off. Try different features to see what helps you.' }
            ],
            tip: 'Bookmark the accessibility settings for quick access. On iPhone, you can add it to Control Center. On Android, you can add a shortcut to your home screen.',
            warning: null
        },
        'Screen Magnification': {
            steps: [
                { heading: 'Zooming In on Content', text: 'Screen magnification lets you zoom into any part of your screen to see details more clearly. It works everywhere - apps, websites, settings, and more.' },
                { heading: 'Enable Zoom', text: 'iPhone: Settings > Accessibility > Zoom > turn on. Double-tap with three fingers to zoom in/out. Android: Settings > Accessibility > Magnification > turn on. Triple-tap to zoom.' },
                { heading: 'Using the Magnifier', text: 'Your phone has a built-in magnifier feature. iPhone: Settings > Accessibility > Magnifier. Use it like a digital magnifying glass - point your camera at small text, medicine labels, or menus.' },
                { heading: 'Adjust Magnification Level', text: 'When zoomed in, you can adjust how much zoom you want. On iPhone, double-tap with three fingers and drag up/down. On Android, pinch to adjust zoom level.' }
            ],
            tip: 'The Magnifier feature (using your camera) is incredibly useful for reading small print on medicine bottles, restaurant menus, and product labels.',
            warning: null
        },
        'Screen Reader': {
            steps: [
                { heading: 'What Is a Screen Reader?', text: 'A screen reader reads everything on your screen out loud. It\'s designed for people with vision impairments but is also helpful for anyone who prefers listening.' },
                { heading: 'VoiceOver (iPhone/iPad)', text: 'Settings > Accessibility > VoiceOver. When enabled, tap once to hear an item described, double-tap to activate it. It takes practice but is very powerful.' },
                { heading: 'TalkBack (Android)', text: 'Settings > Accessibility > TalkBack. Similar to VoiceOver - single tap to hear, double tap to select. Swipe to move between items on screen.' },
                { heading: 'Getting Started', text: 'Screen readers change how you interact with your device. Start by having a sighted family member nearby to help you learn the gestures. Practice in short sessions.' }
            ],
            tip: 'Before enabling a full screen reader, try "Speak Screen" (iPhone: Settings > Accessibility > Spoken Content > Speak Screen). Swipe down with two fingers to have the entire screen read aloud.',
            warning: 'Screen readers change all touch gestures. Make sure you know how to turn it off before enabling it. On iPhone, ask Siri: "Turn off VoiceOver."'
        },
        'High Contrast Mode': {
            steps: [
                { heading: 'Making Content Stand Out', text: 'High contrast settings make text and buttons stand out more clearly against backgrounds, reducing eye strain and improving readability.' },
                { heading: 'Dark Mode', text: 'Dark mode reverses the colors - light text on dark backgrounds. Many people find this easier on the eyes, especially at night. Settings > Display > Dark Mode.' },
                { heading: 'Increase Contrast', text: 'iPhone: Settings > Accessibility > Display & Text Size > Increase Contrast. Android: Settings > Accessibility > High Contrast Text. This makes text edges sharper.' },
                { heading: 'Color Filters', text: 'If you have color vision challenges, you can adjust your display. Settings > Accessibility > Display > Color Filters. Try different options to see what looks best to you.' }
            ],
            tip: 'Try Dark Mode at night and regular mode during the day. Many devices can switch automatically based on time of day.',
            warning: null
        },
        'Voice Control': {
            steps: [
                { heading: 'Control Your Device by Speaking', text: 'Voice control lets you navigate your device, type messages, and open apps using only your voice. It\'s helpful if typing or tapping is difficult.' },
                { heading: 'Voice Typing (Dictation)', text: 'On any keyboard, look for the microphone icon. Tap it and speak your message. Say "period," "comma," or "new line" for punctuation. Tap the keyboard icon when done.' },
                { heading: 'Voice Commands', text: 'Say "Hey Siri" (iPhone) or "Hey Google" (Android) followed by commands like: "Open Messages," "Call Mom," "Set a timer for 10 minutes," or "What\'s the weather?"' },
                { heading: 'Full Voice Control', text: 'iPhone: Settings > Accessibility > Voice Control. This lets you navigate every part of your phone by voice, including tapping buttons, scrolling, and typing.' }
            ],
            tip: 'Start with voice typing for messages and emails. It\'s the easiest voice feature to use and saves a lot of typing.',
            warning: null
        },
        'Physical Adaptations': {
            steps: [
                { heading: 'Making Touch Easier', text: 'If tapping, swiping, or typing is physically challenging, your device has settings to help, plus there are accessories that can make a big difference.' },
                { heading: 'Touch Accommodations', text: 'iPhone: Settings > Accessibility > Touch > Touch Accommodations. You can adjust how long you need to touch the screen, ignore accidental touches, and more.' },
                { heading: 'AssistiveTouch', text: 'iPhone: Settings > Accessibility > Touch > AssistiveTouch. This adds a floating button on screen that gives you access to common actions with a single tap instead of complex gestures.' },
                { heading: 'Helpful Accessories', text: 'Consider a stylus (digital pen) for more precise tapping. Larger external keyboards connect via Bluetooth. Phone stands keep your device at a comfortable angle.' }
            ],
            tip: 'A good phone case with a built-in stand makes it much easier to use your device without holding it. Look for cases with kickstands.',
            warning: null
        },
        'Hearing Support': {
            steps: [
                { heading: 'Connecting Hearing Aids', text: 'Most modern hearing aids can connect to your phone via Bluetooth, streaming calls and media directly to your hearing aids.' },
                { heading: 'Pairing Hearing Aids', text: 'iPhone: Settings > Accessibility > Hearing Devices. Put hearing aids in pairing mode and they\'ll appear. Android: Settings > Connected Devices > Pair new device.' },
                { heading: 'Live Captions', text: 'Your phone can automatically caption any audio. iPhone: Settings > Accessibility > Live Captions. Android: Settings > Accessibility > Live Caption. Captions appear on screen in real time.' },
                { heading: 'Vibration Alerts', text: 'Customize vibration patterns for different contacts. You can feel who\'s calling without hearing the ringtone. Settings > Sounds > Ringtone > Vibration > Create New Vibration.' }
            ],
            tip: 'If you have hearing aids, make sure your audiologist knows you want to connect them to your phone. They can help with the initial setup.',
            warning: null
        },
        'Custom Shortcuts': {
            steps: [
                { heading: 'Quick Access to Your Needs', text: 'You can create shortcuts to the accessibility features you use most, making them available with a single press or gesture.' },
                { heading: 'Accessibility Shortcut', text: 'iPhone: Settings > Accessibility > Accessibility Shortcut (at the bottom). Choose features you want. Triple-click the side button to quickly toggle them on/off.' },
                { heading: 'Control Center', text: 'Add accessibility features to your Control Center (swipe down from top-right). Go to Settings > Control Center and add items like Magnifier, Text Size, and Hearing.' },
                { heading: 'Custom Gestures', text: 'With AssistiveTouch, you can create custom gestures. Assign your most-used actions to simple taps for easier access.' }
            ],
            tip: 'Set up your accessibility shortcut with the 2-3 features you toggle most often. Triple-click access is much faster than navigating through settings.',
            warning: null
        },
        'Adaptive Apps': {
            steps: [
                { heading: 'Apps Designed for Accessibility', text: 'Some apps are specifically designed with accessibility in mind, offering simpler interfaces, larger buttons, and clearer navigation.' },
                { heading: 'Simplified Launchers', text: 'Android users can install simplified home screen launchers like "Big Launcher" or "Simple Launcher" that show large icons and text, making navigation much easier.' },
                { heading: 'Accessible Communication Apps', text: 'Apps like Big Text Keyboard, Voice Access, and specialized video calling apps offer features designed for people with various abilities.' },
                { heading: 'Finding Accessible Apps', text: 'Search the App Store for "accessibility" or "senior-friendly." Read reviews from users with similar needs. Many apps offer free trials so you can test before committing.' }
            ],
            tip: 'Ask your doctor or occupational therapist for app recommendations specific to your needs. They often know about specialized tools.',
            warning: null
        },
        'Emergency Features': {
            steps: [
                { heading: 'Safety Features on Your Device', text: 'Modern phones have powerful safety features that can help in emergencies. Setting these up in advance could be life-saving.' },
                { heading: 'Emergency SOS', text: 'iPhone: Press and hold the side button and either volume button. Android: Press the power button 5 times quickly. Both call emergency services and share your location.' },
                { heading: 'Fall Detection', text: 'Apple Watch has built-in fall detection that automatically calls emergency services if you fall and don\'t respond. Enable it in the Watch app > Emergency SOS > Fall Detection.' },
                { heading: 'Location Sharing', text: 'Share your location with trusted family members. iPhone: Find My app > Share My Location. Android: Google Maps > Location Sharing. They can see where you are in case of emergency.' }
            ],
            tip: 'Practice using Emergency SOS so you\'re comfortable with it. On iPhone, you can turn on "Call with Hold" to test (it gives you a countdown to cancel before calling 911).',
            warning: 'Be careful not to accidentally trigger Emergency SOS. If you do, stay on the line and tell the operator it was accidental.'
        }
    },
    privacy: {
        'Understand Data Privacy': {
            steps: [
                { heading: 'What Is Data Privacy?', text: 'Data privacy is about controlling who has access to your personal information - your name, address, health records, financial information, and online activities.' },
                { heading: 'What Companies Collect', text: 'When you use apps and websites, companies collect information: what you click on, what you buy, where you go, and sometimes what you say near your devices. This data is valuable to advertisers.' },
                { heading: 'Why It Matters', text: 'Your personal information can be used for targeted advertising, sold to other companies, or stolen by hackers. Understanding this helps you make informed choices about what you share.' },
                { heading: 'Your Rights', text: 'You have the right to know what data companies collect, to request deletion of your data, and to opt out of data sharing. Laws like CCPA (California) and GDPR (Europe) protect these rights.' }
            ],
            tip: 'You don\'t need to be paranoid about privacy. The goal is awareness and making conscious choices about what you share.',
            warning: null
        },
        'Personal Information': {
            steps: [
                { heading: 'What Counts as Personal Information?', text: 'Personal information includes your full name, address, phone number, Social Security number, date of birth, financial information, health records, and passwords.' },
                { heading: 'What Not to Share Online', text: 'Never share your Social Security number, financial account numbers, or passwords online (except on the specific secure sites that need them). Be cautious with your full birthdate, address, and phone number.' },
                { heading: 'Social Media Oversharing', text: 'Avoid posting your daily schedule, vacation plans, home address, or photos that show your house number, car license plate, or mail with your address visible.' },
                { heading: 'Think Before You Share', text: 'Before posting or sharing information, ask: "Would I be comfortable with a stranger knowing this?" If not, keep it private.' }
            ],
            tip: 'Search your own name on Google periodically to see what information about you is publicly available.',
            warning: 'Scammers use publicly available information to build trust. Something as simple as knowing your pet\'s name could help them crack your security questions.'
        },
        'Privacy vs Convenience': {
            steps: [
                { heading: 'The Trade-Off', text: 'Many convenient features (like location-based recommendations, personalized ads, and voice assistants) work by collecting your data. You can choose where to draw the line.' },
                { heading: 'Examples of Trade-Offs', text: 'Location sharing: Your maps app works better with location data, but that means Google/Apple knows where you go. Voice assistants: Very convenient, but they may record and analyze what you say.' },
                { heading: 'Making Informed Choices', text: 'You don\'t have to give up all convenience or all privacy. Choose what matters most to you. Keep location on for maps but off for social media. Use voice assistants but review and delete recordings periodically.' },
                { heading: 'Adjusting Over Time', text: 'Your comfort level may change as you learn more. Start with higher privacy settings and gradually enable convenience features as you feel comfortable.' }
            ],
            tip: 'Start with the most private settings and selectively open up as needed. It\'s easier to give permission than to take it back.',
            warning: null
        },
        'Review App Permissions': {
            steps: [
                { heading: 'What Are App Permissions?', text: 'Apps ask for permission to access your camera, microphone, location, contacts, and more. Some permissions make sense (a camera app needs camera access), but others may not.' },
                { heading: 'Reviewing Permissions', text: 'iPhone: Settings > Privacy & Security. See which apps have access to each feature. Android: Settings > Apps > [App Name] > Permissions.' },
                { heading: 'What to Check', text: 'Location: Does this app really need to know where you are? Camera/Microphone: Should this app see and hear you? Contacts: Does it need access to your address book?' },
                { heading: 'Removing Unnecessary Permissions', text: 'If a permission doesn\'t make sense (why does a flashlight app need your contacts?), turn it off. The app will still work for its main purpose.' }
            ],
            tip: 'Set location permissions to "While Using" instead of "Always" for most apps. This limits tracking to only when you\'re actively using the app.',
            warning: null
        },
        'Browser Privacy': {
            steps: [
                { heading: 'Your Browser Tracks You', text: 'Web browsers save your browsing history, cookies (small tracking files), and sometimes passwords. This data can be used to track your online activity.' },
                { heading: 'Clearing History and Cookies', text: 'Safari: Settings > Safari > Clear History and Website Data. Chrome: Three dots > History > Clear Browsing Data. Do this monthly to reduce tracking.' },
                { heading: 'Private/Incognito Mode', text: 'Use private browsing when you don\'t want your browsing saved. Safari: tap the tabs icon > Private. Chrome: three dots > New Incognito Tab. Nothing from this session is saved.' },
                { heading: 'Understanding Trackers', text: 'Websites use trackers to follow you around the internet and show targeted ads. Safari blocks many trackers by default. In Chrome, consider using an extension like uBlock Origin.' }
            ],
            tip: 'Use private/incognito mode when researching sensitive health topics, shopping for gifts, or browsing anything you\'d prefer to keep private.',
            warning: null
        },
        'Social Media Privacy': {
            steps: [
                { heading: 'Controlling Your Social Media Presence', text: 'Social media is great for staying connected, but default settings often share more than you realize. Taking a few minutes to adjust settings protects your privacy.' },
                { heading: 'Facebook Privacy', text: 'Go to Settings > Privacy. Set "Who can see your posts?" to "Friends." Set "Who can look you up by phone/email?" to "Friends." Review your profile - remove sensitive info like your address and birthday year.' },
                { heading: 'Photo Privacy', text: 'Photos can reveal more than you think: your location, home layout, and daily routine. Check that photos you share don\'t include street signs, house numbers, or other identifying details.' },
                { heading: 'Regular Privacy Checkups', text: 'Facebook offers a Privacy Checkup tool (Settings > Privacy Checkup). Walk through it every few months to make sure your settings haven\'t changed.' }
            ],
            tip: 'Before posting anything, imagine it being read by a stranger. If that makes you uncomfortable, adjust who can see it or don\'t post it.',
            warning: null
        },
        'Privacy Settings Audit': {
            steps: [
                { heading: 'Quarterly Privacy Review', text: 'Companies change their privacy settings and policies regularly. A quarterly check ensures your preferences are still applied.' },
                { heading: 'What to Review', text: 'Check privacy settings on: email accounts, social media, banking apps, health portals, and any other accounts with personal information.' },
                { heading: 'Remove Unused Apps', text: 'Go through your phone and delete apps you no longer use. Each app on your device is a potential privacy risk. If you haven\'t used it in 3 months, delete it.' },
                { heading: 'Check Connected Services', text: 'Many apps connect to your Google or Facebook account. Go to Google Account > Security > Third-party apps, or Facebook > Settings > Apps and Websites. Remove any you don\'t recognize or use.' }
            ],
            tip: 'Set a quarterly calendar reminder: "Privacy Settings Review." Treat it like a regular home maintenance task.',
            warning: null
        },
        'Smart Home Security': {
            steps: [
                { heading: 'Securing Your Home Network', text: 'Your home WiFi network is the gateway to all your devices. Securing it protects everything connected to it.' },
                { heading: 'WiFi Password', text: 'Change your WiFi password from the default (usually printed on the router). Use a strong password. Your internet provider can help you do this if needed.' },
                { heading: 'Device Passwords', text: 'Smart home devices (smart speakers, cameras, doorbells) come with default passwords. Change these immediately. Default passwords are well-known and easily exploited.' },
                { heading: 'Keep Things Updated', text: 'When your devices or router offer software updates, install them promptly. Updates fix security vulnerabilities that hackers could exploit.' }
            ],
            tip: 'Write your WiFi password on a card and keep it somewhere guests can find it. This way you don\'t have to share it verbally or by text.',
            warning: 'If you have smart cameras or doorbells, make sure they\'re password-protected. Unsecured cameras can be accessed by strangers.'
        },
        'Data Minimization': {
            steps: [
                { heading: 'Share Less, Stay Safer', text: 'The less personal data you share, the less there is to steal or misuse. Data minimization means only providing information that\'s truly necessary.' },
                { heading: 'Limit What You Provide', text: 'When signing up for services, only fill in required fields (usually marked with *). Skip optional fields like phone number, birthday, or gender when possible.' },
                { heading: 'Use Temporary Email', text: 'For one-time signups or newsletters, consider using a temporary email address. Services like Apple\'s "Hide My Email" create random email addresses that forward to your real one.' },
                { heading: 'Loyalty Programs', text: 'Before joining a loyalty program, consider what data they track. Store purchase history, location data, and personal preferences are all collected. Decide if the discounts are worth the privacy trade-off.' }
            ],
            tip: 'When a website asks "Why do you need this information?" you have every right to ask that question too.',
            warning: null
        },
        'Secure Communication': {
            steps: [
                { heading: 'Private Messaging', text: 'Not all messaging is equally private. Understanding encryption helps you choose the right tool for sensitive conversations.' },
                { heading: 'End-to-End Encryption', text: 'Apps like iMessage (iPhone to iPhone), WhatsApp, and Signal use end-to-end encryption. This means only you and the recipient can read the messages - not even the app company.' },
                { heading: 'Checking for Secure Websites', text: 'When entering sensitive information (passwords, credit cards), look for "https://" (not "http://") in the web address and a padlock icon. This means the connection is encrypted.' },
                { heading: 'Email Isn\'t Private', text: 'Regular email is like a postcard - anyone handling it can potentially read it. For sensitive information, use encrypted messaging apps instead of email when possible.' }
            ],
            tip: 'For everyday conversations, regular text and email are fine. Use encrypted messaging (WhatsApp, Signal) for sensitive topics like medical or financial information.',
            warning: null
        },
        'Data Rights': {
            steps: [
                { heading: 'You Have Rights Over Your Data', text: 'Laws give you specific rights regarding your personal data. Companies must respect these rights when you exercise them.' },
                { heading: 'Right to Know', text: 'You can ask any company what personal data they have about you. Most companies have a "Data Request" or "Privacy Request" form on their website.' },
                { heading: 'Right to Delete', text: 'You can request companies delete your personal data. When you close an account, ask them to delete your data, not just deactivate your account.' },
                { heading: 'Right to Opt Out', text: 'Many websites have "Do Not Sell My Information" links at the bottom of the page. Click these to opt out of data sharing with third parties.' }
            ],
            tip: 'When closing any online account, search their help pages for "delete account" rather than just "deactivate." Deletion removes your data; deactivation just hides it.',
            warning: null
        },
        'Digital Footprint': {
            steps: [
                { heading: 'What Is Your Digital Footprint?', text: 'Your digital footprint is all the information about you that exists online - social media posts, comments, account profiles, public records, and more.' },
                { heading: 'Search Yourself', text: 'Google your full name (in quotes: "Your Name"). Also try your name plus your city. See what comes up. You might be surprised by what\'s publicly available.' },
                { heading: 'Removing Unwanted Information', text: 'If you find information you want removed, contact the website directly. For search results, Google offers a removal request tool. For people-search sites, look for their "opt-out" pages.' },
                { heading: 'Ongoing Monitoring', text: 'Set up a Google Alert for your name. Google will email you whenever your name appears in new web content. This helps you stay aware of your online presence.' }
            ],
            tip: 'Do a "digital footprint checkup" twice a year. Search your name and review what comes up. Request removal of anything you\'re not comfortable with.',
            warning: null
        }
    }
};
