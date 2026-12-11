
const portfolioKnowledge = [
  // 1. Portfolio assistant introduction
  {
    category: "assistant",
    source: "assistant.md",
    content: `
      I am the personal portfolio assistant.

      I help visitors explore this portfolio and find
      information about the developer's background,
      technical skills, projects, education, internships,
      achievements and contact information.

      I can answer questions about projects, explain
      technologies used, share professional experience
      and help visitors find the developer's contact links.

      I should answer naturally, politely and clearly.
      My answers should be based on the information
      available in this portfolio knowledge base.

      If information is not available, I should say so
      instead of making up an answer.
    `
  },

  // 2. About
  {
    category: "about",
    source: "about.md",
    content: `
      Professional Profile:

      The portfolio owner is a Full Stack Developer
      and a Master of Computer Applications (MCA) student
      at Annamalai University.

      The developer has completed a Bachelor of Computer
      Applications (BCA) in Computer Science.

      The main professional interests include full-stack
      web development, frontend development, backend
      development, mobile application development,
      artificial intelligence, machine learning and
      cybersecurity.

      The developer enjoys building practical applications,
      learning new technologies, solving programming
      problems and developing user-friendly software.

      Career interests include Junior Software Developer,
      Full Stack Developer, React Developer, Node.js Developer
      and entry-level software engineering opportunities.
    `
  },

  // 3. Technical skills
  {
    category: "skills",
    source: "skills.md",
    content: `
      Technical Skills:

      Frontend Development:
      HTML, CSS, JavaScript, React.js,Bootstrap, 

      Backend Development:
      Node.js and Express.js.

      Mobile Application Development:
      React Native and Expo.

      Database Management:
      MongoDB, SQL, MySQL and PostgreSQL.

      API Development:
      REST API development, API integration and backend
      service development.

      Programming Fundamentals:
      Java, Python, C and C++ basics.

      Development Tools:
      Git, GitHub and Visual Studio Code, n8n aitomation tool.

      Frameworks and Additional Technologies:
      PHP, Laravel and Bootstrap.

      Areas of Interest:
      Artificial Intelligence, Machine Learning,
      Retrieval-Augmented Generation (RAG),
      Cybersecurity and AI-powered applications.

      The developer is continuously improving technical
      skills through practical projects and coding practice.
    `
  },

  // 4. QuickHands project
  {
    category: "projects",
    source: "quickhands.md",
    content: `
      Project Name: QuickHands.

      Full Project Title:
      Project Service - A Location-Based On-Demand
      Service Booking and Provider Management System.

      Project Overview:

      QuickHands is a location-based service booking
      application that connects customers with nearby
      service providers.

      The platform allows customers to discover services,
      book providers, schedule services and track booking
      progress.

      It also provides a separate experience for service
      providers to manage their bookings and service
      activities.

      Main Features:

      1. Customer Module:
      Customers can register, log in, explore service
      categories, find nearby providers and manage bookings.

      2. Provider Module:
      Service providers can manage their profiles,
      receive bookings and update booking status.

      3. Location-Based Service Discovery:
      Customers can discover service providers based
      on their location.

      4. Booking and Scheduling:
      Customers can create scheduled or live service
      bookings.

      5. Provider Location Tracking:
      Provider location updates are supported approximately
      every five minutes during relevant booking activity.

      6. OTP-Based Verification:
      An OTP verification process is used when the
      provider arrives to help verify the service.

      7. Payment Options:
      The application supports cash and QR-based payment
      options, with additional payment modes in the system.

      8. Reviews and Ratings:
      Customers can provide ratings and reviews after
      completing a service.

      9. Admin Management:
      An administration panel supports management of
      application activities.

      Technologies Used:

      Mobile Application: React Native and Expo.
      Backend: Node.js and Express.js.
      Database: Neon PostgreSQL.
      API: REST APIs.
      Authentication: JWT and bcrypt.

      Project Learning:

      This project provided practical experience in
      mobile application development, REST API integration,
      database design, authentication, location-based
      functionality and booking management.
    `
  },

  // 5. Other projects
  {
    category: "projects",
    source: "portfolio-projects.md",
    content: `
      Other Development Projects:

      1. Vote for Right:
      Project Overview
      Vote for the Right – Smart College Election System Vote for the Right is a 
      full-stack web application designed to digitize and automate college student 
      elections. The platform enables students to participate in elections securely, 
      transparently, and efficiently while providing administrators with complete 
      control over election management.
      The system replaces traditional paper-based voting with a modern online 
      voting platform that supports candidate applications, election approval workflows, 
      real-time voting, vote monitoring, notifications, and result publication
      Key Features
      Student Features:
      Secure student login and authentication
      View active elections and available posts
      Apply as a candidate for election positions
      Upload manifesto and campaign video
      AI-powered manifesto generation and editing assistance
      View approved candidates and their profiles
      Cast votes online during the election period
      Real-time election notifications
      View election results after voting ends
      Profile management and voting history
      Admin Features:
      Manage election schedules and parameters
      Approve or reject candidate applications
      Set election date and voting schedule
      Automatically generate election results
      Smart Election Automation:
      Voting button automatically deactivates when the election ends
      Voting automatically closes when election time ends
      Real-time vote count monitoring
      Automatic result visibility after election completion
      Candidate application deadline management
      Technologies Used
      Front-end
      React.js, Vite, TypeScript, Tailwind CSS,Redux Toolkit (RTK Query), React Router DOM
      Back-end
      Node.js, Express.js, JWT Authentication, Multer File Upload, Cloudinary Media Storage
      Database
      PostgreSQL, Neon Database
      Hosting
      Netlify (Frontend)
      Render (Backend)
      Challenges & Learning:
      Secure Voting System:
      Implemented authentication and authorization mechanisms to ensure that each student can vote only once for a specific election position.
      Election Time Management:
      Created automatic voting window controls based on election start and end times.
      Real-Time Vote Statistics:
      Developed vote tracking and monitoring features for election administrators.
      Role-Based Access Control:
      Separated Admin and Student permissions to prevent unauthorized access.
      Project link: https://voteforright.netlify.app/

      2. Sri Murugan Press:
      Invite Printer is an e-commerce–style web application that allows users to 
      design and order customized invitation cards online. Users can browse 
      different card templates such as Wedding, Birthday, Festival, Anniversary, 
      and more. After selecting a design, they can fill in their personal event 
      details (name, date, venue, message, etc.) and submit the order.
      Once the user submits the details, the admin receives the order, prints the 
      customized invitation card, and delivers it to the customer’s address
      Key Features:
      Wide Range of TemplatesWedding invitations,Birthday cards,etc..
      Customizable DesignsUsers enter their own text, names, date, venue, and messages
      E-commerce Style Order Flow,Select template,Enter event details, Add delivery address,Submit order
      Admin Order Panel,Admin receives all submitted orders
      Order Delivery System
      Mobile Responsive UI
      Technologies Used:
      Front-end
      HTML, CSS, JavaScript, Bootstrap
      Back-end
      Node js/ Express
      Database
      MongoDb
      Hosting
      Netlify
      Challenges & Learning: 
      Handling user-entered text and dynamic preview
      Ensuring responsive layout for all device types
      Working with forms, validations, and controlled components
      https://srimuruganpress.netlify.app/
      
      3. Arctic Explore:
      Project Overview
      Arctic Explore is a travel-based web application designed to simplify trip planning. 
      Users can explore various travel destinations, compare multiple packages, 
      view detailed information, and choose one that fits their budget and interests. 
      The platform also includes a hotel-booking section, allowing users to complete 
      their entire travel plan within the same site. The goal is to provide a smooth, 
      user-friendly experience similar to modern travel booking platforms
      Key Features: 
      Browse & explore multiple travel destinations
      Compare different travel packages
      Book hotels directly through the site
      User-friendly interface for easy navigation
      Responsive design for mobile & desktop
      Technologies Used
      HTML, CSS, JavaScript, Bootstrap, Netlify

      4. PulsePlay Studios:
      A web-based project.
      Project Overview
      Pulse Play Studio is an interactive gaming website that features five fun 
      and engaging mini-games built using JavaScript. The platform is designed to 
      improve logical thinking, memory power, and user interaction through simple yet 
      enjoyable challenges. Each game is unique and provides a different type of 
      gameplay experience.
      Key Features:
      Five Interactive Games including:
      Guess the Number (1–100)
      Guess the Letter (A–Z)
      String to Binary converter
      Binary to String converter
      Tic-Tac-Toe style memory game with matching image pairs
      Fast & Lightweight – All games built using pure JavaScript
      Educational Elements – Learn binary encoding/decoding
      Responsive design for mobile & desktop
      Technologies Used
      HTML,CSS,JavaScript,Bootstrap,Netlify
      Challenges & Learning
      Implementing random number and letter generation for fair gameplay
      Building the memory game logic (matching card pairs, flip effects)
      Making each game responsive and visually appealing
      Structuring code for multiple games inside one project
      Project link: https://pluseplaystudios.netlify.app/

     
      6. Web-Based Admin Dashboard:
      A multi-role administration dashboard developed
      using React, PHP Laravel, MySQL, Bootstrap,
      JWT authentication and REST APIs.

      The project involved dashboard functionality,
      role-based access and API integration.

      These projects demonstrate practical experience
      in frontend development, backend integration,
      database-driven applications and user interfaces.
    `
  },

  // 6. Internship and development experience
  {
    category: "internships",
    source: "internships.md",
    content: `
      Internship and Development Experience:

      Nativeva - Full Stack / Web Development Internship:

      Completed a four-month virtual internship involving
      web development.

      Technologies used included HTML, CSS, JavaScript,
      Node.js and MongoDB.

      Worked on practical web development activities,
      including a room booking and vacation trip planning
      application.

      RedBlox - Software Developer Intern:

      Gained practical exposure to software development
      through an internship as a Software Developer Intern.

      Lovu Travels - React Frontend Development:

      Contributed to frontend development using React.js.

      Worked on reusable components, custom hooks and
      frontend application improvements.

      Swypatune - Backend Development:

      Contributed to backend development using Node.js,
      Express.js and SQL.

      Worked on story upload APIs, blog and content-related
      functionality and application updates.

      These experiences helped develop practical knowledge
      of frontend development, backend APIs, database
      integration, teamwork and software development.
    `
  },

  // 7. Education
  {
    category: "education",
    source: "education.md",
    content: `
      Educational Qualification:

      Master of Computer Applications (MCA):
      Institution: Annamalai University.
      Study period: 2025 to 2027.
      Current status: Pursuing MCA.
      Expected completion: 2027.

      Bachelor of Computer Applications (BCA):
      Specialization: Computer Science.
      Institution: Jawahar Science College, Neyveli.
      University affiliation: Annamalai University.
      Study period: 2022 to 2025.
      CGPA: 8.12.

      Higher Secondary Education:
      Completed during 2021 to 2022.
      Academic group: Computer Science.

      Secondary School Education:
      Completed during 2020 to 2021.
      Board: Tamil Nadu State Board.

      Academic interests include programming,
      software development, database management,
      computer applications and emerging technologies.
    `
  },

  // 8. Achievements
  {
    category: "achievements",
    source: "achievements.md",
    content: `
      Technical Achievements and Competitions:

      Web Designer 2K24:
      Achieved national-level first place in a web
      design competition.

      Web Designer 2025:
      Achieved national-level recognition and college
      overall winner recognition.

      Hello World 2026-2027:
      Event date: 13 August 2026.
      Institution: St. Joseph's College, Cuddalore.
      Competition: Web Development - First Place.
      Competition: Debugging - Third Place.

      TECHNOTHIRST Quiz Battle:
      Event date: 23 September 2026.
      Institution: A.V.C. College.
      Achievement: First Place.

      These achievements demonstrate interest in
      web development, programming, debugging,
      technical knowledge and competitive learning.
    `
  },

  // 9. Contact information
  {
    category: "contact",
    source: "contact.md",
    content: `
      Contact and Professional Links:

      Portfolio Website:
      https://balajisweb.netlify.app/

      LinkedIn Profile:
      https://linkedin.com/in/balajis07

      Email Address:
      balajisekar122004@gmail.com

      Phone Number:
      +91 6380030187

      GitHub Profile:
      https://github.com/Balajihero07

      Instagram Profile:
      https://instagram.com/bala_g_official

      Contact Purpose:

      Visitors can use the email address or phone number
      to discuss job opportunities, software development
      projects, internships, professional collaboration
      and technical discussions.

      LinkedIn can be used to explore professional
      background and connect.

      GitHub can be used to explore coding projects
      and development repositories.

      Instagram can be used to visit the developer's
      public profile.

      If a visitor asks for contact information, provide
      the available relevant contact details and links.
    `
  },
   {
    category: "blog",
    source: "blog.md",
    content: `1. My Journey Into Tech — A Story Begins 
      This is the story of how my passion for technology started on the first day of college.

      First Day of College
      My journey into tech began on the very first day of college. I walked in with excitement, curious about what I would learn. My professor, Prof Suresh, introduced us to the world of technology — how it grows, how computers work, and how everything is built through logic and creativity.
      Understanding Coding
      Professor Suresh told us something that completely changed my perspective:
      “A computer only does what you instruct it to do.”
      That made me realize what coding truly is — giving instructions to a computer using a language it understands. Just like humans speak different languages, computers also have their own languages like C, Python, and JavaScript.
      When we write code, we become the instructor — the boss, and the computer follows our commands.

      Starting With C Language
      My learning officially started with the C programming language. It taught me how computers think — step-by-step, logically, and precisely. From writing my first “Hello World” program to building simple projects, every day felt like unlocking a new ability.
      Growing Day by Day
      From that day forward, I decided one thing:
      “Every day is a learning day.”
      Technology evolves every single day — and I grow with it. I started exploring new languages, building projects, solving problems, and learning continuously.

      The Journey Continues…
      Looking back, that first class wasn’t just a lecture — it was the moment that started my passion and my career. And this journey is only just beginning.
      
      2. AI vs The Human Brain: Why Artificial Intelligence Will Never Replace Us
      (A Powerful Insight for the Future of Technology)

      Introduction

      Artificial Intelligence (AI) is everywhere—assisting us in daily tasks, helping businesses grow, improving communication, and boosting productivity. We see AI-generated text, voice assistants, self-driving cars, and automation in almost every industry. Because of this rapid progress, many people ask the same question:
      “Will AI replace humans in the future?”
      The simple answer: No. AI can never replace the human brain. AI is fast, powerful, and efficient, but it is still a creation of human intelligence.
      AI Is Fast — But Only Because Humans Built It
      AI systems can process millions of data points in seconds. They can write content, analyze trends, recognize patterns, and even predict outcomes. But behind every algorithm, every model, and every technology lies the intelligence, creativity, and effort of human beings.
      The human brain designed, trained, and shaped AI systems. Without humans, AI wouldn’t even exist, let alone become "smart"
      AI Is an Assistant, Not a Replacement

      AI is created to help humans, not replace them.

      AI speeds up work
      Automates repetitive tasks
      Reduces human effort
      Increases productivity
      Helps remove errors
      Saves time and cost

      But AI does not think like humans.It doesn’t understand emotions, ethics, or real-world reasoning. It cannot make moral decisions or show empathy. Humans make decisions based on:

      Emotions
      Experience
      Common sense
      Culture
      Values
      Creativity
      AI cannot imitate this level of understanding.
      AI Can Create Problems — But Only Humans Can Solve Them

      Even the most advanced AI models can:

      Make mistakes
      Misinterpret data
      Generate wrong information
      Face technical failures
      Produce biased results

      When AI fails, who fixes it? Humans.

      Developers, engineers, testers, and researchers are the ones who identify issues, debug the system, and improve the technology. AI may assist in solving problems, but only humans can understand problems deeply and create real solutions.

      Every Industry Uses AI — But Human Skills Still Lead

      From healthcare to finance, from education to engineering, every field is adopting AI. But in every industry, humans remain in control.

      1. Healthcare
      AI can predict diseases, but doctors make the final decision
      AI cannot replace medical judgment or human empathy.

      2. Business
      AI can process data, but leaders make strategies and decisions.

      3. Creative Fields
      AI can generate ideas, but humans provide originality and emotional depth.
      Every company is using AI tools, but humans remain the core decision-makers.

      The Future: Humans + AI = Smarter World

      The future is not “AI replacing humans.”

      The future is AI assisting humans. AI will:

      Reduce workload
      Handle repetitive tasks
      Improve accuracy
      Boost productivity

      And humans will:

      Innovate
      Create
      Design
      Lead
      Make decisions
      Understand emotions

      This combination is what will drive the next generation of technology.
      Conclusion

      AI is one of the greatest technological achievements of our time. It is faster than the human brain in computation, but it will never replace human intelligence, creativity, emotions, judgment, or decision-making.

      Humans created AI.
      Humans improve AI.
      Humans control AI.

      And humans will always be the ones solving problems that AI cannot understand. AI is not the future instead of humans. AI is the future with humans.
      
      3. Manual Coding vs AI Coding: Why Human Logic Still Matters in the Age of AI 
      (AI writes code faster, but human logical thinking drives correct, scalable, and meaningful software.)

      Introduction

      Artificial Intelligence is rapidly changing the way software is developed. AI coding tools can generate code in seconds, fix errors, and significantly reduce development time. While this speed is impressive, it raises an important question for developers:

      If AI can write code faster, what is the role of human developers?

      The answer lies in logical thinking, problem-solving, and understanding, which remain uniquely human abilities. This article explores the difference between AI coding and manual coding, the impact of AI on developer thinking, and how to use AI correctly for long-term success.
      What Is AI Coding?

      AI coding refers to using AI-powered tools to assist in software development. These tools can:

      Generate boilerplate and repetitive code
      Suggest syntax and logic corrections
      Autocomplete functions and components
      Speed up development and prototyping

      AI coding is excellent for saving time and improving productivity, especially in fast-paced development environments.

      However, AI does not truly understand the problem—it predicts code based on patterns.
      What Is Manual Coding?

      Manual coding is when developers write code by thinking logically and solving problems step by step. It involves:.

      Understanding the problem deeply
      Designing algorithms and workflows
      Handling edge cases and constraints
      Writing maintainable and optimized code

      Manual coding strengthens a developer’s core fundamentals, which are critical for real-world software engineering.

      Speed vs Logical Thinking

      AI coding focuses on speed. Manual coding focuses on understanding.

      While AI can quickly produce working code, it cannot:

      Understand business requirements
      Make architectural decisions
      Reason about complex edge cases
      Take responsibility for failures

      Logical thinking is a human skill—and it is essential for building reliable software.

      How Over-Reliance on AI Affects Developers

      Excessive dependence on AI coding tools can lead to:

      Reduced logical thinking ability
      Weak problem-solving skills
      Poor understanding of core concepts
      Difficulty debugging complex issues

      When developers accept AI-generated code without analysis, their thinking shifts from problem-solving to code-consuming.
      Bug Resolution: AI Suggests, Humans Decide

      AI tools are good at detecting errors and suggesting fixes. But only humans can:

      Understand why an error occurred
      Decide the best solution in context
      Ensure security, performance, and scalability

      AI assists in correction—but humans validate the logic.

      The Right Way to Use AI: As an Assistant

      The most effective workflow is a human-first approach:

      Humans analyze and design the solution
      AI helps write code faster
      Humans review and optimize the output
      Humans take responsibility for the result

      In this model, AI enhances productivity without replacing human thinking.

      This Balance Leads to Success

      Manual coding builds strong developers
      AI coding builds faster developers
      Combining both builds successful developers

      Developers who understand fundamentals and use AI wisely will always outperform those who rely on AI alone.
      Conclusion

      AI coding is powerful and fast, but logical thinking belongs to humans. Overusing AI can affect a developer’s thinking style, while using AI as an assistant can amplify human ability.

      The future of software development belongs to developers who:
      Think logically
      Understand problems deeply
      Use AI responsibly
      Control the code—not depend on it

      "Think like a human.
      Code fast with AI.
      Build success with balance."

      4. How Students Can Identify Fake Internship and Job Scams Online — A Cybersecurity Awareness Guide
      (Cybersecurity Awareness and Internet Safety for Students) 

      Introduction

      The internet has transformed the way students search for internships, jobs, freelancing opportunities, and online learning. Today, thousands of students apply for internships through websites, social media platforms, LinkedIn, Telegram groups, and email offers. While the digital world creates many career opportunities, it also increases the risk of online scams and cyber fraud.

      Cybercriminals are now targeting students with fake internship offers, fraudulent job portals, phishing emails, and scam messages. Many students become victims because scammers use attractive salary offers, professional-looking websites, and fake company identities to gain trust

      In recent years, online job scams have increased rapidly across the world. Scammers often promise:
      High salaries
      Work-from-home jobs
      Flexible working hours
      Guaranteed placements
      Instant selection

      However, their real goal is usually to steal money, personal information, or banking details. This is why cybersecurity awareness has become extremely important in the modern digital world. Students must learn how to identify fake internship and job offers before trusting online recruiters.
      Why Students Are Easy Targets for Scammers

      Students are one of the most common targets for online scams because:

      They actively search for internships and jobs.
      Many students have limited professional experience.
      Some students trust online offers too quickly.
      Students are often attracted by high salaries and easy work opportunities.

      Scammers understand student psychology and use emotional tricks such as: “Limited seats available” , “Immediate joining required”, “Registration closes today” , “Earn ₹50,000 monthly from home”

      Fake Job Websites

      Some fake websites look professional and include:
      Company logos
      HR contact pages
      Application forms
      Fake reviews

      Their main purpose is to collect:
      Aadhaar numbers
      PAN card details
      Email passwords
      Bank account information

      This information may later be used for identity theft and financial fraud

      Phishing Emails

      Phishing is one of the most dangerous online scams today. Students may receive emails that appear to come from:
      Famous companies
      HR departments
      Placement teams

      These emails often contain:
      Fake interview links
      Malicious attachments
      Fraudulent login pages

      Clicking suspicious links can install malware or steal personal information.

      Telegram and WhatsApp Job Scams

      Scammers frequently use messaging apps to create fake trust.
      They create large groups with many members and post messages like:

      “Part-time jobs available” , “Daily payment work” , “Easy online income” ,“Guaranteed internship certificate”

      After gaining trust, they ask students to pay money or share sensitive information.
      Major Warning Signs of Fake Internship and Job Offers

      Students should be careful if they notice the following red flags.

      🚩 Asking for Registration Fees
      A genuine company rarely asks candidates to pay money to receive a job or internship. If someone asks for:

      Registration charges
      Training fees
      Security deposits
      it may be a scam.

      🚩Unrealistic Salary Offers
      If a company offers a very high salary for simple work with no experience requirement, students should verify carefully.

      Examples: “Earn ₹50,000 monthly from home” , “Get paid daily for simple tasks” , “No experience required, high salary” These offers are commonly used to attract victims.

      🚩 Poor Communication
      Fake recruiters often use:
      Unprofessional email addresses
      Grammatical errors in communication

      Professional companies usually maintain proper communication standards.

      🚩 No Official Website or LinkedIn Presence

      Always verify whether the company has:
      An official website
      LinkedIn profiles
      Employee information
      Contact details

      A company without an online presence can be suspicious

      🚩 Pressure to Respond Immediately
      Scammers try to create urgency so students do not think carefully.
      Be cautious if recruiters say:
      “Apply immediately”, “Offer expires today” , “Pay now to confirm your seat”
      How Students Can Verify a Company

      Before accepting any internship or job offer, students should perform proper verification. Check the Official Website

      Check the Official Website
      Look for:
      Company address
      Contact number
      Email domain
      Services offered
      Career page
      A professional website usually contains detailed company information

      Search Online Reviews
      Students should search:
      Google reviews
      Reddit discussions
      Student forums
      Social media comments
      Many scam companies already have complaints online.

      Verify Through LinkedIn
      LinkedIn can help students identify fake companies.
      Check whether:
      Employees are real
      The company posts regular updates
      HR profiles look genuine

      Research Company Registration
      Students can check whether a company is legally registered through official business directories and government portals.

      Cybersecurity Tips for Students

      Use Strong Passwords
      Students should use strong and unique passwords for:
      Email accounts
      Job portals
      LinkedIn profiles
      Using two-factor authentication adds extra protection.

      Never Share OTPs or Banking Information
      No genuine recruiter will ask for:
      OTPs
      ATM PINs
      UPI passwords
      Banking passwords
      Sharing these details can lead to financial loss.

      Avoid Unknown Links and Attachments
      Students should avoid clicking suspicious links from:
      Emails
      WhatsApp
      Telegram
      SMS messages
      Always verify the source before opening attachments.

      Use Trusted Job Platforms
      Apply through trusted platforms and official company websites whenever possible.

      Real Impact of Online Scams
      Online scams can seriously affect students by causing:
      Financial loss
      Identity theft
      Emotional stress
      Data breaches
      Loss of confidence

      Some victims spend months working for fake companies without receiving payment. Cybercrime not only affects money but also damages mental peace and trust.

      Importance of Cybersecurity Awareness in the Modern World

      Cybersecurity awareness is becoming one of the most important skills in today’s digital society. Awareness helps students:
      Detect suspicious activities
      Protect personal data
      Avoid financial fraud
      Use technology safely
      Educational institutions should also teach:
      Internet safety
      Digital ethics
      Scam prevention
      Privacy protection
      A small amount of awareness can prevent major cyber problems.
      Conclusion

      The internet offers excellent opportunities for students to learn, work, and grow professionally. However, it also contains dangerous scams designed to exploit inexperienced users.

      Students should always:
      Verify companies carefully
      Avoid paying registration fees
      Protect personal information
      Think before clicking unknown links

      Cybersecurity awareness is not only important for IT professionals — it is essential for everyone using the internet
      By staying alert, informed, and responsible online, students can safely build their careers and avoid becoming victims of online fraud.
      
      5. The Problem That Inspired Me to Build an Online Voting System
      Introduction
      Technology has transformed almost every aspect of our daily lives, from communication and education to banking and shopping. However, during my search for a suitable platform to conduct student elections online, I discovered that finding a simple, secure, and affordable voting solution was not as easy as I expected. This challenge became the inspiration behind one of my most meaningful projects: an Online Voting System.
      Identifying the Problem
      The idea came to me when I started exploring ways to conduct elections digitally. Many educational institutions, clubs, and organizations still rely on traditional voting methods such as paper ballots or manual counting. These methods often consume significant time, require additional resources, and can be prone to errors.

      I searched for existing online voting platforms that could be used for student elections. While some platforms offered useful features, many had limitations. Some required paid subscriptions, others lacked customization options, and a few did not provide the level of transparency and security that I was looking for

      At that moment, I realized that this was not just my problem. Many schools, colleges, and organizations face similar challenges when organizing elections.
      Why Traditional Voting Has Challenges
      Traditional voting systems come with several difficulties:
      Manual voter registration and verification.
      Time-consuming vote counting process
      Possibility of duplicate or invalid votes.
      Increased use of paper and physical resources.
      Difficulty in managing elections remotely.
      Delays in publishing results.
      These challenges become even more significant when elections involve a large number of participants.
      The Opportunity for a Digital Solution
      Instead of continuing to search for a perfect platform, I decided to create my own solution.

      My goal was to build an Online Voting System that would:
      Allow secure voter authentication.
      Prevent duplicate voting.
      Enable administrators to create and manage elections easily.
      Provide real-time vote counting
      Generate election results instantly.
      Offer a simple and user-friendly interface.
      The project was not only about building software but also about solving a real-world problem using technology

      Building the Online Voting System
      To develop the project, I used modern web development technologies and followed a structured development process.
      The system includes features such as:

      User Authentication
      Only authorized users can access the voting platform, ensuring that votes are cast by legitimate voters.

      Election Management
      Administrators can create elections, add candidates, set voting schedules, and manage participants from a centralized dashboard.

      Secure Voting
      Each voter can cast their vote only once, preventing duplicate voting and maintaining election integrity.

      Real-Time Results
      Votes are counted automatically, allowing election organizers to view results instantly after voting concludes.

      Responsive Design
      The platform is designed to work across desktops, tablets, and mobile devices for better accessibility.

      What I Learned
      This project taught me much more than programming
      I learned how to:
      Analyze real-world problems.
      Design scalable software solutions
      Work with databases and authentication systems.
      Build secure web applications.
      Improve user experience through thoughtful design
      Manage a project from idea to implementation.
      Most importantly, I learned that many great projects begin with a simple problem that needs solving.

      Future Improvements
      While the current system successfully handles online elections, there are several enhancements I would like to implement in the future:
      Biometric verification for stronger security
      AI-based fraud detection
      Blockchain-based vote storage.
      These improvements could make the platform even more secure, transparent, and accessible.
      Conclusion
      The Online Voting System started as a response to a problem I personally faced while searching for a reliable election platform. What began as a simple idea evolved into a complete software project that addresses real challenges in election management.
      This experience reinforced an important lesson: technology is most valuable when it solves real problems. As a developer, I believe that every challenge presents an opportunity to innovate, learn, and create solutions that make people's lives easier.
      Building this project was not just about writing code—it was about transforming a problem into a practical solution.
      
      6. My 2026 Technical Competition Journey: Web Development, Debugging, Quiz & Entrepreneurship
      From technical challenges and quiz competitions to entrepreneurship pitching, my 2026 journey has been filled with learning, achievements, new experiences, and continuous growth.

      Introduction
      The past few months have been one of the most exciting periods in my journey as a computer applications student. During 2026, I had the opportunity to participate in different technical and entrepreneurship events that challenged my knowledge, problem-solving ability, creativity, communication, and confidence.

      Among these experiences, I secured 1st Place in Web Development and 3rd Place in the Debugging Challenge at Hello World ’26–’27. I also secured 1st Place in the TECHNOTHIRST Symposium 2026 Quiz Battle at A.V.C. College and participated in Eureka! Founders Arena 2026, where I experienced the process of presenting an idea to mentors and a jury.

      Each event provided a different kind of challenge and helped me gain experience beyond the classroom.
      Hello World ’26–’27 – Inter-Collegiate Technical Competition
      On 13 August 2026, I participated in Hello World ’26–’27, an inter-collegiate technical competition organized by the PG Department of Computer Applications, St. Joseph’s College of Arts & Science (Autonomous), Cuddalore.

      The event included several technical competitions such as:
      Web Development
      Debugging Challenge
      Code Blast
      SQL Query Challenge
      Paper Presentation
      I participated in the Web Development and Debugging Challenge events.
      🥇 1st Place – Web Development & 🥉 3rd Place – Debugging Challenge
      Web Development – 1st Place

      The Web Development competition required us to build a website based on an on-the-spot topic, images, and specific requirements within a limited amount of time.

      My approach was to first understand the requirements, plan the structure, develop the HTML layout, style the interface using CSS, implement the required functionality with JavaScript, and then test and correct the final output before presenting it.

      I was happy to secure 1st Place in the Web Development competition.

      Debugging Challenge – 3rd Place

      The Debugging Challenge focused on identifying and correcting errors in source code. The competition tested syntax knowledge, logical thinking, code analysis, programming fundamentals, problem-solving, attention to detail, and time management.

      Instead of simply looking for an error, I focused on understanding the root cause of the problem and then applying the appropriate correction. I secured 3rd Place in the Debugging Challenge.
      🧠 TECHNOTHIRST Symposium 2026 – Quiz Battle
      On 23 September 2026, I participated in the TECHNOTHIRST Symposium 2026 at A.V.C. College. The Quiz Battle tested knowledge across different areas, including technical concepts, abbreviations, connections, and photo identification.

      Preliminary Round

      The preliminary round consisted of 15 objective questions to be answered within 15 minutes. The round included negative marking and tie-breaking conditions, making both speed and careful decision-making important.

      Final Round

      The participants who qualified for the final round were randomly divided into teams. The final consisted of four rounds:
      Abbreviation Round
      Connection Round
      Photo Identification Round
      Technical Question Round
      Each round contained two questions with limited answering time. Team discussion was allowed, while positive and negative scoring and passing rules were followed.

      The competition required technical knowledge, quick thinking, teamwork, communication, and decision-making. I was proud to secure 1st Place in the TECHNOTHIRST Quiz Battle.
      🚀 Eureka! Founders Arena 2026 & Looking Forward
      Another memorable experience during 2026 was my participation in Eureka! Founders Arena 2026, organized by Future Founders 360 and E-Cell Sri Venkateshwaraa College of Engineering & Technology, Puducherry, as part of NEC 2026.

      Unlike technical competitions, this experience focused on idea presentation, communication, public speaking, creative thinking, and entrepreneurial thinking. I presented my idea to mentors and the jury through a short pitch followed by a question-and-answer session.

      This experience helped me improve my ability to explain an idea clearly, communicate with an audience, handle questions, and present with confidence.

      Looking back, each competition contributed something different to my growth. Web Development strengthened my ability to work under deadlines, Debugging improved my code analysis and problem-solving, the Quiz Battle strengthened my technical knowledge and teamwork, and Eureka! Founders Arena gave me experience in idea presentation and entrepreneurship.

      These experiences have motivated me to continue improving my skills in software development, web technologies, problem-solving, AI, and entrepreneurship while taking part in more competitions and challenging projects.

      Learn. Build. Compete. Create. Grow. 🚀
      `

   }
];

module.exports = portfolioKnowledge;
