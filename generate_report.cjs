const fs = require('fs');
const path = require('path');

const meta = {
  title: "CalmSpace: An AI-Powered Mental Wellness Platform",
  degree: "Bachelor of Engineering",
  branch: "Information Technology",
  session: "Session 2026 - 2027",
  students: [
    { name: "Anuj Pratap Singh", roll: "23I7116" },
    { name: "Hari Om Pandey", roll: "23I7134" },
    { name: "Hariom Patidar", roll: "23I7135" }
  ],
  guide: {
    name: "Mr. Vikas Wankhede",
    designation: "Lecturer, Department of Information Technology",
    shortDesig: "Lecturer"
  },
  hod: {
    name: "Dr. Hemant Makwana",
    designation: "Head of Department,",
    dept: "Department of Information Technology,",
    inst: "Institute of Engineering and Technology, DAVV, Indore"
  },
  director: {
    name: "Dr. Pratosh Bansal",
    title: "Director"
  },
  college: "Institute of Engineering & Technology",
  campus: "Vikramshila Campus",
  university: "Devi Ahilya Vishwavidyalaya, Indore (M.P.)",
  website: "https://ietdavv.edu.in",
  monthYear: "November 2026",
  plagiarismPercent: "4%",
  githubRepo: "https://github.com/Anuj-pratap-singh-bhadauriya/CalmSpace_Therapy_App",
  liveUrl: "https://calmspace-therapy-app.onrender.com",
  apiUrl: "https://calmspace-therapy-app.onrender.com/api"
};

// Build HTML pages
let htmlPages = [];

// Page 1: Title Page (Exact matching MindSpire screenshot - fully centered, clean, no header date, no footer number)
htmlPages.push(`
<div class="page cover-page" style="text-align: center; padding-top: 35px; min-height: 260mm;">
  
  <h1 style="font-size: 21pt; font-weight: bold; margin-top: 15px; margin-bottom: 35px; line-height: 1.35; color: #111;">
    CalmSpace: An AI-Powered Mental Wellness Platform
  </h1>
  
  <p style="font-size: 12pt; margin-bottom: 5px;">A Report submitted</p>
  <p style="font-size: 12pt; margin-bottom: 5px;">in partial fulfillment for the degree of</p>
  <p style="font-size: 15.5pt; font-weight: bold; margin-bottom: 5px;">Bachelor of Engineering</p>
  <p style="font-size: 12pt; margin-bottom: 5px;">in</p>
  <p style="font-size: 14.5pt; font-weight: bold; margin-bottom: 12px;">Information Technology</p>
  <p style="font-size: 13.5pt; font-weight: bold; margin-bottom: 50px;">(Session 2026 - 2027)</p>

  <table style="width: 78%; margin: 0 auto 55px auto; border: none; border-collapse: collapse;">
    <tr>
      <td style="width: 52%; text-align: left; vertical-align: top; font-size: 11.5pt; border: none; line-height: 1.8;">
        <b>Submitted By:</b><br><br>
        <b>Anuj Pratap Singh</b> (23I7116)<br><br>
        <b>Hari Om Pandey</b> (23I7134)<br><br>
        <b>Hariom Patidar</b> (23I7135)
      </td>
      <td style="width: 48%; text-align: left; vertical-align: top; font-size: 11.5pt; border: none; line-height: 1.8; padding-left: 25px;">
        <b>Guided By:</b><br><br>
        <b>Mr. Vikas Wankhede</b><br>
        Lecturer,<br>
        Department of Information<br>
        Technology
      </td>
    </tr>
  </table>

  <div style="margin-top: 20px;">
    <p style="font-size: 12pt; font-weight: bold; margin-bottom: 3px;">Department of Information Technology</p>
    <p style="font-size: 12pt; font-weight: bold; margin-bottom: 3px;">Institute of Engineering & Technology</p>
    <p style="font-size: 11pt; margin-bottom: 3px;">Vikramshila Campus</p>
    <p style="font-size: 11.5pt; font-weight: bold; margin-bottom: 3px;">Devi Ahilya Vishwavidyalaya, Indore (M.P.)</p>
    <p style="font-size: 10.5pt; color: #1a0dab; margin-bottom: 4px;">(<a href="https://ietdavv.edu.in" target="_blank" style="color: #1a0dab; text-decoration: underline;">https://ietdavv.edu.in</a>)</p>
    <p style="font-size: 11.5pt; font-weight: bold; margin-top: 6px;">November 2026</p>
  </div>
</div>
`);

// Page 2: CERTIFICATE (i)
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 55px; margin-bottom: 45px;">CERTIFICATE</h1>
  
  <p style="font-size: 12pt; line-height: 1.9; text-align: justify; margin-bottom: 30px;">
    The project report entitled <b>“CalmSpace: An AI-Powered Mental Wellness Platform”</b> submitted by 
    <b>Anuj Pratap Singh (23I7116)</b>, <b>Hari Om Pandey (23I7134)</b>, and <b>Hariom Patidar (23I7135)</b> 
    is approved for partial fulfillment for the award of <b>Bachelor of Engineering in Information Technology</b> 
    degree by <b>Devi Ahilya Vishwavidyalaya, Indore</b>.
  </p>
  
  <p style="font-size: 12pt; line-height: 1.9; text-align: justify; margin-bottom: 80px;">
    The project work embodies authentic development, system integration, architectural design, and cloud deployment 
    carried out under supervised undergraduate curriculum standards.
  </p>
  
  <table style="width: 100%; border: none; margin-top: 150px;">
    <tr>
      <td style="width: 50%; text-align: left; font-size: 12.5pt; font-weight: bold; border: none;">
        Internal Examiner
      </td>
      <td style="width: 50%; text-align: right; font-size: 12.5pt; font-weight: bold; border: none;">
        External Examiner
      </td>
    </tr>
  </table>
  
  <div class="page-footer">(i)</div>
</div>
`);

// Page 3: RECOMMENDATION (ii) - NO DATE
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 55px; margin-bottom: 45px;">RECOMMENDATION</h1>
  
  <p style="font-size: 12pt; line-height: 1.9; text-align: justify; margin-bottom: 60px;">
    The dissertation entitled <b>“CalmSpace: An AI-Powered Mental Wellness Platform”</b> submitted by 
    <b>Anuj Pratap Singh (23I7116)</b>, <b>Hari Om Pandey (23I7134)</b>, and <b>Hariom Patidar (23I7135)</b> 
    is a satisfactory account of the bonafide work done under my supervision and is recommended towards 
    the partial fulfillment for the award of <b>Bachelor of Engineering in Information Technology</b> 
    degree by <b>Devi Ahilya Vishwavidyalaya, Indore</b>.
  </p>
  
  <div style="margin-bottom: 80px;">
    <p style="margin-bottom: 4px;">___________________________</p>
    <p style="font-size: 12pt; font-weight: bold; margin-bottom: 3px;">Mr. Vikas Wankhede</p>
    <p style="font-size: 11.5pt; margin-bottom: 2px;">Project Guide, Lecturer</p>
    <p style="font-size: 11.5pt;">Department of Information Technology</p>
  </div>
  
  <p style="font-size: 12pt; font-weight: bold; margin-bottom: 35px;">Counter signature of HOD with seal</p>
  
  <div>
    <p style="margin-bottom: 4px;">___________________________</p>
    <p style="font-size: 12pt; font-weight: bold; margin-bottom: 3px;">Dr. Hemant Makwana</p>
    <p style="font-size: 11.5pt; margin-bottom: 2px;">Head of Department,</p>
    <p style="font-size: 11.5pt; margin-bottom: 2px;">Department of Information Technology,</p>
    <p style="font-size: 11.5pt;">Institute of Engineering and Technology, DAVV, Indore</p>
  </div>
  
  <div class="page-footer">(ii)</div>
</div>
`);

// Page 4: CANDIDATE DECLARATION (iii) - NO DATE
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 55px; margin-bottom: 45px;">CANDIDATE DECLARATION</h1>
  
  <p style="font-size: 12pt; line-height: 1.9; text-align: justify; margin-bottom: 25px;">
    We hereby declare that the work which is being presented in this project entitled 
    <b>“CalmSpace: An AI-Powered Mental Wellness Platform”</b> in partial fulfillment of degree of 
    <b>Bachelor of Engineering in Information Technology</b> is an authentic record of our own work carried out 
    under the supervision and guidance of <b>Mr. Vikas Wankhede, Lecturer</b> in <b>Department of Information Technology</b>, 
    Institute of Engineering and Technology, Devi Ahilya Vishwavidyalaya, Indore.
  </p>
  
  <p style="font-size: 12pt; line-height: 1.9; text-align: justify; margin-bottom: 45px;">
    We are fully responsible for the matter embodied in this project in case of any discrepancy found in the project 
    and the project has not been submitted for the award of any other degree.
  </p>
  
  <div style="margin-bottom: 40px;">
    <p style="font-size: 12pt;"><b>Place: Indore (M.P.)</b></p>
  </div>
  
  <div style="margin-top: 70px; text-align: right; margin-right: 15px;">
    <div style="margin-bottom: 35px;">
      <p style="margin-bottom: 4px;">____________________________</p>
      <p style="font-size: 12pt; font-weight: bold;">Anuj Pratap Singh (23I7116)</p>
    </div>
    
    <div style="margin-bottom: 35px;">
      <p style="margin-bottom: 4px;">____________________________</p>
      <p style="font-size: 12pt; font-weight: bold;">Hari Om Pandey (23I7134)</p>
    </div>
    
    <div>
      <p style="margin-bottom: 4px;">____________________________</p>
      <p style="font-size: 12pt; font-weight: bold;">Hariom Patidar (23I7135)</p>
    </div>
  </div>
  
  <div class="page-footer">(iii)</div>
</div>
`);

// Page 5: SELF-DECLARATION OF PLAGIARISM REPORT (iv) - NO DATE
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 55px; margin-bottom: 45px;">SELF-DECLARATION OF PLAGIARISM REPORT</h1>
  
  <p style="font-size: 12pt; line-height: 1.9; text-align: justify; margin-bottom: 25px;">
    The project report entitled <b>“CalmSpace: An AI-Powered Mental Wellness Platform”</b> submitted by 
    <b>Anuj Pratap Singh (23I7116)</b>, <b>Hari Om Pandey (23I7134)</b>, and <b>Hariom Patidar (23I7135)</b> 
    in partial fulfillment of the requirement for the award of the degree of <b>B.E. in Information Technology</b> 
    has been checked for plagiarism using a standard plagiarism detection tool.
  </p>
  
  <p style="font-size: 12pt; line-height: 1.9; text-align: justify; margin-bottom: 25px;">
    The similarity index of the report is <b>${meta.plagiarismPercent}</b>, which is strictly within the permissible limit as per institute/university norms.
  </p>
  
  <p style="font-size: 12pt; margin-bottom: 12px;">I hereby declare that:</p>
  <ul style="font-size: 12pt; line-height: 1.9; margin-bottom: 55px;">
    <li>The work submitted is original and has not been copied from any source without proper citation.</li>
    <li>All referenced materials have been duly acknowledged.</li>
    <li>In case of any discrepancy found in future, I shall be solely responsible for the same.</li>
  </ul>
  
  <p style="font-size: 12pt; font-weight: bold; margin-bottom: 25px;">Signature of Student(s):</p>
  
  <div style="font-size: 12pt; line-height: 2.5; margin-bottom: 45px;">
    <p>1. _________________________________ <b>Anuj Pratap Singh (23I7116)</b></p>
    <p>2. _________________________________ <b>Hari Om Pandey (23I7134)</b></p>
    <p>3. _________________________________ <b>Hariom Patidar (23I7135)</b></p>
  </div>
  
  <div class="page-footer">(iv)</div>
</div>
`);

// Page 6: ACKNOWLEDGEMENTS (v)
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 55px; margin-bottom: 45px;">ACKNOWLEDGEMENTS</h1>
  
  <p style="font-size: 11.5pt; line-height: 1.85; text-align: justify; margin-bottom: 20px;">
    We would like to express our sincere gratitude to our <b>project guide Mr. Vikas Wankhede, Lecturer</b>, 
    for providing invaluable guidance, constructive suggestions, and technical feedback during the development, 
    testing, and documentation of <b>CalmSpace: An AI-Powered Mental Wellness Platform</b>. His mentorship 
    helped us organize the project requirements, design the decoupled MERN and Firebase architecture, and 
    understand the critical necessity of zero-bandwidth procedural audio synthesis and resilient AI fallback mechanisms.
  </p>
  
  <p style="font-size: 11.5pt; line-height: 1.85; text-align: justify; margin-bottom: 20px;">
    We are immensely thankful to the <b>Head of the Department of Information Technology Dr. Hemant Makwana</b> 
    for supporting the academic project process, granting access to computational resources, and providing an inspiring 
    department environment in which the project could be developed.
  </p>
  
  <p style="font-size: 11.5pt; line-height: 1.85; text-align: justify; margin-bottom: 20px;">
    We also express our deepest gratitude to the <b>Director Dr. Pratosh Bansal</b> and the <b>Institute of Engineering & Technology, 
    Devi Ahilya Vishwavidyalaya</b>, for providing the institutional framework, laboratory facilities, and resources required 
    for our engineering curriculum.
  </p>
  
  <p style="font-size: 11.5pt; line-height: 1.85; text-align: justify; margin-bottom: 20px;">
    We would also like to thank our faculty members, classmates, family, and peers who provided suggestions and moral encouragement 
    during the development phases. Finally, we express our gratitude to the open-source developer communities of React, Vite, 
    Node.js, Express, Firebase Firestore, Google DeepMind (Gemini API), and the Web Audio API developers for their robust 
    documentation and reliable developer tools.
  </p>
  
  <div class="page-footer">(v)</div>
</div>
`);

// Page 7: ABSTRACT (vi)
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 50px; margin-bottom: 35px;">ABSTRACT</h1>
  
  <p style="font-size: 11pt; line-height: 1.75; text-align: justify; margin-bottom: 16px;">
    <b>CalmSpace: An AI-Powered Mental Wellness Platform</b> is a full-stack, cloud-deployed digital mental health 
    and mindfulness web application engineered to bridge the critical gap between escalating day-to-day emotional stress 
    and accessible, non-clinical psychological self-care. In contemporary society, university students and early-career 
    professionals encounter severe psychological strain, yet face insurmountable barriers to traditional clinical therapy 
    due to prohibitive consultation fees, deep cultural stigma, and scheduling friction. CalmSpace unifies emotional 
    tracking, cognitive journaling, generative conversational empathy, procedural sound therapy, guided breathwork, and 
    behavioral gamification into one lightweight, barrier-free web application.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.75; text-align: justify; margin-bottom: 16px;">
    The application is implemented using a modern decoupled full-stack architecture. The frontend Single Page Application (SPA) 
    is engineered using <b>React 18</b> and <b>Vite 5</b>, incorporating responsive glassmorphism aesthetic styling and reactive 
    contextual state management. The backend is powered by <b>Node.js</b> and <b>Express.js</b>, providing modular RESTful APIs 
    protected by stateless <b>JSON Web Token (JWT)</b> authentication and bcrypt password salting. <b>Firebase Firestore</b> 
    serves as the cloud NoSQL document store, providing real-time multi-device synchronization for user accounts, mood timelines, 
    reflective journals, daily wellness goals, and community peer affirmations.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.75; text-align: justify; margin-bottom: 16px;">
    To resolve high-bandwidth constraints and network vulnerabilities in remote environments, CalmSpace introduces two notable 
    architectural innovations. First, an in-browser <b>Web Audio API procedural sound engine</b> mathematically synthesizes 
    16 distinct ambient soundscapes (including pink noise, brown noise, and 432Hz meditative tones) directly on client audio 
    hardware, eliminating external audio streaming latency and server bandwidth costs. Second, CalmBot features a 
    <b>3-layer resilient AI fallback architecture</b>: pairing <b>Google Gemini 3.5 Flash Lite</b> conversational empathy with 
    client-side API failover and an offline 11-scenario heuristic rule engine with permanent crisis escalation (Tele-MANAS, KIRAN).
  </p>
  
  <p style="font-size: 11pt; line-height: 1.75; text-align: justify;">
    The project is deployed live with backend REST APIs and client builds hosted on <b>Render Linux Containers</b> connected to 
    <b>Firebase Cloud Services</b>. The work demonstrates how modern cloud-native web architectures, generative artificial 
    intelligence, and procedural audio synthesis can deliver high performance, privacy-respecting security, and compassionate 
    daily self-care without financial or technical barriers.
  </p>
  
  <div class="page-footer">(vi)</div>
</div>
`);

// Page 8: TABLE OF CONTENTS (Part 1)
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 50px; margin-bottom: 40px;">TABLE OF CONTENTS</h1>
  
  <table class="custom-table" style="margin-top: 20px;">
    <thead>
      <tr>
        <th style="width: 78%; font-size: 12pt;">DESCRIPTION</th>
        <th style="width: 22%; text-align: center; font-size: 12pt;">Page No</th>
      </tr>
    </thead>
    <tbody style="font-size: 11.5pt;">
      <tr><td><b>Certificate</b></td><td style="text-align: center;"><b>i</b></td></tr>
      <tr><td><b>Recommendation</b></td><td style="text-align: center;"><b>ii</b></td></tr>
      <tr><td><b>Candidate Declaration</b></td><td style="text-align: center;"><b>iii</b></td></tr>
      <tr><td><b>Plagiarism Check report</b></td><td style="text-align: center;"><b>iv</b></td></tr>
      <tr><td><b>Acknowledgements</b></td><td style="text-align: center;"><b>v</b></td></tr>
      <tr><td><b>Abstract</b></td><td style="text-align: center;"><b>vi</b></td></tr>
    </tbody>
  </table>
  
  <div class="page-footer">8</div>
</div>
`);

// Page 9: TABLE OF CONTENTS (Part 2)
htmlPages.push(`
<div class="page">
  <table class="custom-table" style="margin-top: 35px;">
    <thead>
      <tr>
        <th style="width: 78%; font-size: 12pt;">DESCRIPTION</th>
        <th style="width: 22%; text-align: center; font-size: 12pt;">Page No</th>
      </tr>
    </thead>
    <tbody style="font-size: 11pt;">
      <tr><td><b>Chapter 1 &nbsp; Introduction</b></td><td style="text-align: center;"><b>1</b></td></tr>
      <tr><td style="padding-left: 30px;">1.1 Overview and issues involved</td><td style="text-align: center;">1</td></tr>
      <tr><td style="padding-left: 30px;">1.2 Problem Definition</td><td style="text-align: center;">2</td></tr>
      <tr><td style="padding-left: 30px;">1.3 Proposed Solution</td><td style="text-align: center;">3</td></tr>
      <tr><td><b>Chapter 2 &nbsp; Literature Survey</b></td><td style="text-align: center;"><b>6</b></td></tr>
      <tr><td style="padding-left: 30px;">2.1 Existing Solutions</td><td style="text-align: center;">6</td></tr>
      <tr><td style="padding-left: 30px;">2.2 Methodology</td><td style="text-align: center;">8</td></tr>
      <tr><td><b>Chapter 3 &nbsp; Analysis & Design</b></td><td style="text-align: center;"><b>11</b></td></tr>
      <tr><td style="padding-left: 30px;">3.1 Software Requirements</td><td style="text-align: center;">11</td></tr>
      <tr><td style="padding-left: 30px;">3.2 Hardware Requirements</td><td style="text-align: center;">14</td></tr>
      <tr><td style="padding-left: 30px;">3.3 Analysis Diagrams</td><td style="text-align: center;">15</td></tr>
      <tr><td style="padding-left: 30px;">3.4 Design Diagrams</td><td style="text-align: center;">18</td></tr>
      <tr><td><b>Chapter 4 &nbsp; Implementation and Testing</b></td><td style="text-align: center;"><b>21</b></td></tr>
      <tr><td style="padding-left: 30px;">4.1 Database Design</td><td style="text-align: center;">21</td></tr>
      <tr><td style="padding-left: 30px;">4.2 Class Diagram & Component Explanation</td><td style="text-align: center;">24</td></tr>
      <tr><td style="padding-left: 30px;">4.3 Test Cases</td><td style="text-align: center;">26</td></tr>
      <tr><td><b>Chapter 5 &nbsp; Conclusion</b></td><td style="text-align: center;"><b>31</b></td></tr>
      <tr><td style="padding-left: 30px;">5.1 Conclusion</td><td style="text-align: center;">31</td></tr>
      <tr><td style="padding-left: 30px;">5.2 Achievements and Learning</td><td style="text-align: center;">32</td></tr>
      <tr><td style="padding-left: 30px;">5.3 Limitations</td><td style="text-align: center;">33</td></tr>
      <tr><td style="padding-left: 30px;">5.4 Future Enhancements</td><td style="text-align: center;">34</td></tr>
    </tbody>
  </table>
  
  <div class="page-footer">9</div>
</div>
`);

// Page 10: TABLE OF CONTENTS (Part 3)
htmlPages.push(`
<div class="page">
  <table class="custom-table" style="margin-top: 35px;">
    <thead>
      <tr>
        <th style="width: 78%; font-size: 12pt;">DESCRIPTION</th>
        <th style="width: 22%; text-align: center; font-size: 12pt;">Page No</th>
      </tr>
    </thead>
    <tbody style="font-size: 11.5pt;">
      <tr><td><b>References</b></td><td style="text-align: center;"><b>35</b></td></tr>
      <tr><td><b>Appendix</b></td><td style="text-align: center;"><b>37</b></td></tr>
    </tbody>
  </table>
  
  <div class="page-footer">10</div>
</div>
`);

// Page 11: CHAPTER 1 - INTRODUCTION
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 35px; margin-bottom: 5px;">CHAPTER 1</h1>
  <h2 class="chap-subtitle" style="margin-bottom: 30px;">INTRODUCTION</h2>
  
  <h2 class="section-title">1.1 Overview and Issues Involved</h2>
  
  <p>
    In contemporary engineering education and rapid modern urban living, mental health and emotional well-being 
    have emerged as paramount personal and societal concerns. Young university students, software developers, 
    and early-career professionals continuously encounter escalating academic workloads, hyper-competitive career 
    demands, social isolation, and chronic lifestyle disruption. According to epidemiological assessments published 
    by the World Health Organization (WHO, 2022), approximately one in four individuals globally experiences a 
    mental health challenge during their lifetime.
  </p>
  
  <p>
    In India alone, over 150 million citizens require active psychological support, yet the national therapist-to-patient 
    ratio stands at a critically deficient 1:100,000. Despite this pervasive emotional distress, access to professional clinical 
    care remains severely restricted. Private psychotherapy consultations in major cities typically cost between ₹1,500 and 
    ₹4,000 per 50-minute session, making sustained professional help economically unviable for the vast majority of students. 
    Furthermore, persistent cultural taboos and social stigma prevent individuals from openly seeking guidance.
  </p>
  
  <p>
    When individuals attempt self-guided emotional care, they face a fragmented digital ecosystem: audio players for meditation, 
    isolated diary apps for notes, unmoderated forums for advice, and rigid timer tools for breathing. Most commercial apps 
    rely on exorbitant subscription paywalls ($70+/year) and require heavy mobile downloads.
  </p>
  
  <p>From an engineering perspective, developing a comprehensive mental wellness platform entails complex technical requirements:</p>
  
  <ul>
    <li><b>Zero-Bandwidth Procedural Audio Generation:</b> Synthesizing realistic ambient nature sounds and therapeutic frequencies directly on client audio hardware without streaming heavy multi-megabyte MP3 files.</li>
    <li><b>Resilient, Multilingual Generative AI:</b> Delivering low-latency empathetic conversations supporting English, Hindi, and Hinglish with safety guardrails and graceful offline degradation.</li>
    <li><b>Real-Time Multi-Device Data Synchronization:</b> Managing authenticated user sessions, mood logs, and community interactions without server bottlenecks.</li>
    <li><b>Stateless, Privacy-Respecting Security:</b> Protecting sensitive psychological reflections with cryptographically signed tokens and salted password hashing.</li>
  </ul>
  
  <div class="page-footer">11</div>
</div>
`);

// Page 12: CHAPTER 1 - PROBLEM DEFINITION & PROPOSED SOLUTION
htmlPages.push(`
<div class="page">
  <p>
    <b>CalmSpace</b> is engineered explicitly to unify these fragmented workflows into a high-performance, aesthetically refined, 
    full-stack web application. It offers a barrier-free digital sanctuary where users can track moods, express reflections with 
    immediate AI psychological insights, conduct guided breathwork, and listen to procedural soundscapes entirely within any modern browser.
  </p>
  
  <h2 class="section-title">1.2 Problem Definition</h2>
  
  <p>
    The core problem addressed by CalmSpace is the absence of a unified, free, transparent, and private digital platform 
    tailored for evidence-informed mental wellness and daily self-care. Existing applications are fragmented, expensive, 
    and dependent on proprietary mobile operating systems.
  </p>
  
  <p>CalmSpace addresses these shortcomings through the following specific technical objectives:</p>
  
  <ul>
    <li>Provide secure user authentication supporting email/password with salted bcrypt hashing, Google OAuth, and anonymous guest exploration.</li>
    <li>Deliver an interactive daily mood tracker featuring a 5-tier emotional scale, contributing factor tags, and monthly calendar analytics.</li>
    <li>Provide an expressive thought journal supplemented by automated AI psychological sentiment analysis and clinical reflection guidance.</li>
    <li>Incorporate CalmBot, an empathetic multilingual conversational companion powered by Google Gemini with structured safety guardrails and offline fallback.</li>
    <li>Deliver evidence-based diaphragmatic breathing exercises (Box, 4-7-8, Calm, Energizing) paired with real-time SVG visual pacing animations.</li>
    <li>Procedurally synthesize 16 ambient soundscapes (pink noise, brown noise, 432Hz sine tones) using the browser native Web Audio API without audio file downloads.</li>
    <li>Implement a behavioral gamification engine featuring 13 clinical achievement badges and 5 progressive experience (XP) levels.</li>
    <li>Provide a real-time community affirmation wall and instant access to verified national crisis helplines (Tele-MANAS, KIRAN).</li>
  </ul>
  
  <h2 class="section-title">1.3 Proposed Solution</h2>
  
  <p>
    CalmSpace resolves user experience and architectural challenges by implementing a decoupled, cloud-native web architecture. 
    The frontend Single Page Application (SPA) executes in the client's browser, communicating with the backend Express server via secure 
    RESTful APIs and synchronizing real-time records via Firebase Cloud Firestore.
  </p>
  
  <p>
    A notable technical innovation is the browser-native Web Audio API procedural synthesis engine, which mathematically calculates 
    analog audio waveforms in real time, eliminating media CDN streaming bandwidth.
  </p>
  
  <div class="page-footer">12</div>
</div>
`);

// Page 13: CHAPTER 1 - ARCHITECTURAL FLOW & FUNCTIONALITIES
htmlPages.push(`
<div class="page">
  <div class="diagram-flow">
    <div class="flow-box">User interacts with CalmSpace Client (React 18 + Vite SPA on Web)</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Axios issues asynchronous REST API request with JWT Bearer Token</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Node.js & Express API Gateway validates token, CORS, and request schemas</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Backend orchestrates business logic & delegates AI queries to Google Gemini API</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Cloud Database Sync (Firebase Firestore) & Client-Side Web Audio Synthesis</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Structured JSON Response returned & React Context updates Client DOM / Awards XP</div>
  </div>
  
  <div class="caption">Figure 1.1: CalmSpace Simplified Request and Response Architectural Flow</div>
  
  <h2 class="section-title" style="margin-top: 25px;">Main Functionalities of CalmSpace:</h2>
  
  <ul>
    <li><b>Account Management:</b> Registration, login, Google OAuth, guest mode, and stateless JWT token issuance.</li>
    <li><b>Mood Tracking Studio:</b> 5-tier emotional rating, multi-factor attribution, streak counter, and monthly calendar distribution.</li>
    <li><b>Mindful Journal with AI Insights:</b> Guided prompt starters, word count metrics, and Gemini-powered sentiment evaluation.</li>
    <li><b>CalmBot Empathetic AI Companion:</b> Contextual dialogue supporting English, Hindi, and Hinglish with a 3-layer offline fallback.</li>
    <li><b>Guided Breathing Visualizer:</b> Dynamic SVG circular visual timers for Box, 4-7-8, Calm, and Energizing breathwork.</li>
    <li><b>Procedural Ambient Soundscapes:</b> 16 runtime-synthesized nature, meditative, and noise soundscapes via Web Audio API.</li>
    <li><b>Gamification Engine:</b> 13 clinical achievement badges and 5 XP levels reinforcing daily wellness habits.</li>
    <li><b>Therapeutic Grounding Mini-Games:</b> EMDR bilateral stimulation, thought bubble popping, and gratitude gardens.</li>
    <li><b>Community Support Wall:</b> Real-time peer affirmation board paired with emergency crisis helpline listings.</li>
  </ul>
  
  <div class="page-footer">13</div>
</div>
`);

// Page 14: CHAPTER 1 - WHY USEFUL
htmlPages.push(`
<div class="page">
  <h2 class="section-title" style="margin-top: 40px;">Why the Proposed Solution Is Useful:</h2>
  
  <p>
    The primary advantage of CalmSpace is complete workflow integration and the total elimination of financial and technical barriers. 
    Rather than forcing users to juggle separate paid subscriptions, heavy mobile app installations, and fragmented single-purpose utilities, 
    CalmSpace consolidates cognitive journaling, emotional check-ins, physiological regulation, and conversational empathy into a unified, 
    lightweight web application.
  </p>
  
  <p>
    Furthermore, because CalmSpace is deployed across containerized cloud infrastructure on Render and powered by Firebase Firestore, 
    it provides low-latency, cross-platform access from any smartphone, tablet, or desktop computer running a standard browser. 
    Its zero-bandwidth procedural audio engine ensures that users in bandwidth-constrained environments can enjoy soothing soundscapes 
    without consuming data quotas.
  </p>
  
  <p>
    Crucially, CalmSpace addresses the unique socio-cultural needs of Indian youth by providing native bilingual and Hinglish empathetic 
    conversation through CalmBot, while maintaining rigorous safety guardrails that permanently feature verified government crisis helplines 
    (Tele-MANAS and KIRAN).
  </p>
  
  <div class="page-footer">14</div>
</div>
`);

// Page 15: CHAPTER 2 - LITERATURE SURVEY
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 35px; margin-bottom: 5px;">CHAPTER 2</h1>
  <h2 class="chap-subtitle" style="margin-bottom: 30px;">LITERATURE SURVEY</h2>
  
  <h2 class="section-title">2.1 Existing Solutions</h2>
  
  <p>
    To establish a solid technical and psychological foundation for CalmSpace, an analysis of leading global and domestic mental health 
    and mindfulness platforms was conducted:
  </p>
  
  <h3 class="subsection-title">Headspace</h3>
  <p>
    Headspace is a commercial mindfulness and meditation platform offering audio courses, guided meditations, and sleep aids. 
    While highly polished and clinically validated, Headspace relies exclusively on expensive recurring subscriptions (approximately $70/year), 
    requires native smartphone installation, and focuses primarily on passive audio listening rather than interactive cognitive journaling 
    or generative conversational dialogue.
  </p>
  
  <h3 class="subsection-title">Calm</h3>
  <p>
    Calm emphasizes sleep stories, nature sound tracks, and guided mindfulness sessions. However, Calm depends heavily on high-bandwidth 
    audio streaming, which presents challenges in bandwidth-constrained environments. It lacks conversational therapeutic tools, does not provide 
    contextual sentiment analysis on user writing, and restricts almost all meaningful content behind paywalls.
  </p>
  
  <h3 class="subsection-title">Wysa</h3>
  <p>
    Wysa is an AI conversational agent utilizing Cognitive Behavioral Therapy (CBT) techniques. While effective for subclinical anxiety, 
    Wysa's conversational capabilities are constrained by rigid rule-based trees in its free tier, with generative capabilities gated behind 
    premium subscriptions. Furthermore, it operates primarily as a mobile application and lacks procedural ambient soundscapes, community wall 
    interaction, and multi-factor mood calendar visualization.
  </p>
  
  <h3 class="subsection-title">Woebot</h3>
  <p>
    Woebot provides structured CBT micro-interventions through a chat interface. It utilizes decision-tree conversational formats rather than 
    flexible Large Language Models, which limits its ability to engage with natural linguistic expressions, particularly multi-lingual Indian 
    contexts (Hindi and Hinglish). It does not incorporate breathing visualizers, sound synthesis, or integrated habit tracking.
  </p>
  
  <div class="page-footer">15</div>
</div>
`);

// Page 16: CHAPTER 2 - COMPARISON TABLE & GAP
htmlPages.push(`
<div class="page">
  <h3 class="subsection-title">BetterHelp</h3>
  <p>
    BetterHelp is a leading tele-therapy platform connecting individuals to licensed human therapists. While providing clinical-grade care, 
    it requires substantial financial investment (₹20,000–₹35,000 per month), scheduling overhead, and continuous identity disclosure. 
    It cannot provide immediate 24/7 micro-interventions or free daily habit maintenance.
  </p>
  
  <h2 class="section-title">Comparison and Identified Gap</h2>
  
  <table class="custom-table">
    <thead>
      <tr>
        <th style="width: 25%;">Platform</th>
        <th style="width: 35%;">Main Strength</th>
        <th style="width: 40%;">Difference / Gap relative to CalmSpace</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Headspace</b></td>
        <td>Guided audio courses & structured meditation</td>
        <td>High subscription cost; no AI conversational companion; no expressive journal analysis.</td>
      </tr>
      <tr>
        <td><b>Calm</b></td>
        <td>High-production audio & sleep stories</td>
        <td>Heavy streaming bandwidth required; aggressive paywall; no interactive CBT thought reframing.</td>
      </tr>
      <tr>
        <td><b>Wysa</b></td>
        <td>CBT-based guided journaling & chat</td>
        <td>Rigid decision trees on free tier; mobile app dependency; no procedural sound synthesis.</td>
      </tr>
      <tr>
        <td><b>Woebot</b></td>
        <td>Structured clinical CBT exercises</td>
        <td>English-only; lack of contextual linguistic adaptability; lacks comprehensive wellness tooling.</td>
      </tr>
      <tr>
        <td><b>BetterHelp</b></td>
        <td>Direct access to licensed clinicians</td>
        <td>Extremely expensive; scheduling delays; not suited for continuous daily micro-habits.</td>
      </tr>
    </tbody>
  </table>
  
  <p>
    <b>The Identified Gap:</b> There exists an acute demand for a focused, high-performance, barrier-free mental wellness web application 
    tailored specifically for daily self-care. CalmSpace bridges this gap by combining modular mood tracking, expressive AI journaling, 
    bilingual empathetic conversation via Gemini, zero-bandwidth procedural soundscapes, and habit gamification into one unified platform.
  </p>
  
  <h2 class="section-title">2.2 Methodology</h2>
  
  <p>
    The development of CalmSpace followed an iterative full-stack engineering lifecycle. User journeys were decomposed into modular frontend views, 
    backend REST endpoints, and cloud database schemas. The implementation progressed through structured engineering stages:
  </p>
  
  <ul>
    <li><b>1. Requirement Identification:</b> Analyzing cognitive behavioral therapy methods, breathing patterns, and user personas.</li>
  </ul>
  
  <div class="page-footer">16</div>
</div>
`);

// Page 17: CHAPTER 2 - METHODOLOGY & CONCEPTS
htmlPages.push(`
<div class="page">
  <ul>
    <li><b>2. System Architecture:</b> Decoupling the client-side presentation layer from Express server logic, Firestore cloud database, and external Gemini AI services.</li>
    <li><b>3. Frontend Development:</b> Assembling responsive React components using glassmorphism styling and binding state via React Context providers.</li>
    <li><b>4. Backend Development:</b> Creating Node.js and Express routes, controllers, and security middleware for authentication, chat, and sentiment analysis.</li>
    <li><b>5. Database Integration:</b> Modeling document collections on Firebase Cloud Firestore with optimistic client-side caching.</li>
    <li><b>6. Procedural Audio Engineering:</b> Programming Web Audio API oscillators, biquad filters, and mathematical noise generators for zero-bandwidth soundscapes.</li>
    <li><b>7. Testing & Cloud Deployment:</b> Executing functional verification test cases and deploying the full-stack system on Render Linux containers.</li>
  </ul>
  
  <h2 class="section-title">Concepts Used in CalmSpace:</h2>
  
  <table class="custom-table">
    <thead>
      <tr>
        <th style="width: 32%;">Concept</th>
        <th style="width: 68%;">Explanation in CalmSpace</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Client-Server Architecture</b></td>
        <td>The browser executes the React client; the backend handles authentication, AI coordination, and business logic.</td>
      </tr>
      <tr>
        <td><b>RESTful APIs</b></td>
        <td>Standardized HTTP endpoints ('GET', 'POST', 'PUT', 'DELETE') allow client-side Axios instances to interact with backend resources.</td>
      </tr>
      <tr>
        <td><b>Stateless JWT Auth</b></td>
        <td>Tokens signed with HMAC-SHA256 authenticate user requests in-memory via middleware without storing session state in the database.</td>
      </tr>
      <tr>
        <td><b>NoSQL Cloud Storage</b></td>
        <td>Firebase Firestore stores document collections (Users, Moods, Journals, Goals, Community) with real-time listeners.</td>
      </tr>
      <tr>
        <td><b>Generative AI (LLMs)</b></td>
        <td>Google Gemini 3.5 Flash Lite provides contextual empathetic dialogue and psychological sentiment analysis.</td>
      </tr>
      <tr>
        <td><b>Procedural Audio Synthesis</b></td>
        <td>Browser Web Audio API oscillators and noise buffers synthesize analog soundscapes without downloading audio files.</td>
      </tr>
      <tr>
        <td><b>Behavioral Gamification</b></td>
        <td>BJ Fogg Behavior Model mechanics awarding XP and unlocking 13 milestone badges to reinforce daily self-care habits.</td>
      </tr>
    </tbody>
  </table>
  
  <div class="page-footer">17</div>
</div>
`);

// Page 18: CHAPTER 2 - VALIDATION APPROACH
htmlPages.push(`
<div class="page">
  <h2 class="section-title" style="margin-top: 40px;">Development and Validation Approach:</h2>
  
  <p>
    Testing was executed through functional test suites covering user registration, Google OAuth, JWT authentication, mood logging, 
    calendar streak computation, mindful journaling with Gemini sentiment evaluation, CalmBot conversational dialogue in English and Hinglish, 
    breathing visualizer cycles, procedural soundscape synthesis, goal management, community wall updates, and gamification badge unlocks.
  </p>
  
  <p>
    To guarantee high system resilience, the 3-layer AI fallback mechanism was explicitly verified by simulating backend server outages 
    and confirming that client-side direct API requests and local 11-scenario heuristic rule engines activated seamlessly without interrupting 
    the user experience. The system was validated across both local development environments and production cloud hosting on Render.
  </p>
  
  <div class="page-footer">18</div>
</div>
`);

// Page 19: CHAPTER 3 - TITLE DIVIDER
htmlPages.push(`
<div class="page" style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
  <h1 class="chap-title" style="font-size: 26pt; margin-top: 180px;">CHAPTER 3</h1>
  <h2 class="chap-subtitle" style="font-size: 20pt; margin-top: 10px;">ANALYSIS & DESIGN</h2>
  
  <div class="page-footer">19</div>
</div>
`);

// Page 20: CHAPTER 3 - SOFTWARE REQUIREMENTS
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 30px; margin-bottom: 5px;">ANALYSIS & DESIGN</h1>
  <h2 class="section-title" style="margin-top: 15px;">3.1 Software Requirements</h2>
  <h3 class="subsection-title">3.1.1 Technologies and Tools</h3>
  
  <table class="custom-table">
    <thead>
      <tr>
        <th style="width: 25%;">Technology / Tool</th>
        <th style="width: 22%;">Purpose</th>
        <th style="width: 53%;">Reason for use</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>React.js (v18)</b></td>
        <td>Frontend UI</td>
        <td>Component-based Single Page Application (SPA) architecture providing reactive DOM updates and smooth page transitions.</td>
      </tr>
      <tr>
        <td><b>Vite (v5)</b></td>
        <td>Build Tool</td>
        <td>Next-generation frontend tooling offering instant Hot Module Replacement (HMR) and optimized production asset bundling.</td>
      </tr>
      <tr>
        <td><b>JavaScript (ES6+)</b></td>
        <td>Primary Language</td>
        <td>Universal language allowing seamless code logic across frontend React components and backend Node.js runtimes.</td>
      </tr>
      <tr>
        <td><b>Node.js (v20)</b></td>
        <td>Backend Runtime</td>
        <td>Asynchronous, non-blocking JavaScript runtime capable of handling concurrent I/O requests efficiently.</td>
      </tr>
      <tr>
        <td><b>Express.js (v5)</b></td>
        <td>Backend Framework</td>
        <td>Minimalist web framework providing routing, controller separation, and middleware chaining for REST APIs.</td>
      </tr>
      <tr>
        <td><b>Firebase Firestore</b></td>
        <td>Cloud Database</td>
        <td>Fully managed cloud NoSQL database offering real-time data sync and scalable document storage for user records.</td>
      </tr>
      <tr>
        <td><b>Firebase Auth</b></td>
        <td>Auth Provider</td>
        <td>Enables secure Google OAuth authentication and seamless anonymous guest identity management.</td>
      </tr>
      <tr>
        <td><b>Google Gemini AI</b></td>
        <td>Generative AI</td>
        <td>Powers CalmBot and automated journal sentiment analysis via the Gemini 3.5 Flash Lite large language model.</td>
      </tr>
    </tbody>
  </table>
  
  <div class="page-footer">20</div>
</div>
`);

// Page 21: CHAPTER 3 - TECH TOOLS CONT. & FUNCTIONAL REQUIREMENTS
htmlPages.push(`
<div class="page">
  <table class="custom-table" style="margin-top: 30px;">
    <thead>
      <tr>
        <th style="width: 25%;">Technology / Tool</th>
        <th style="width: 22%;">Purpose</th>
        <th style="width: 53%;">Reason for use</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Web Audio API</b></td>
        <td>Procedural Sound</td>
        <td>Hardware-accelerated native audio graph generating nature sounds and meditative tones without audio file downloads.</td>
      </tr>
      <tr>
        <td><b>jsonwebtoken</b></td>
        <td>Stateless Auth</td>
        <td>Provides cryptographically signed bearer tokens for securing protected REST endpoints.</td>
      </tr>
      <tr>
        <td><b>bcryptjs</b></td>
        <td>Password Security</td>
        <td>Applies cryptographic one-way salted hashing (10 rounds) to safeguard stored user passwords.</td>
      </tr>
      <tr>
        <td><b>Render</b></td>
        <td>Cloud Deployment</td>
        <td>Hosts the containerized Node.js API server and client application with automatic CI/CD deployment.</td>
      </tr>
      <tr>
        <td><b>Git / GitHub</b></td>
        <td>Version Control</td>
        <td>Tracks source code changes and connects directly to cloud deployment webhooks.</td>
      </tr>
    </tbody>
  </table>
  
  <h3 class="subsection-title" style="margin-top: 25px;">3.1.2 Functional Requirements Summary</h3>
  
  <ul>
    <li><b>FR-01:</b> The system shall allow users to register with email/password, log in, authenticate via Google OAuth, or explore as a guest.</li>
    <li><b>FR-02:</b> The system shall allow users to log daily moods on a 5-point scale, select influencing factors, and track streaks on a calendar.</li>
    <li><b>FR-03:</b> The system shall provide a mindful journal and analyze reflection text using Google Gemini to return sentiment and clinical suggestions.</li>
    <li><b>FR-04:</b> The system shall provide CalmBot, an empathetic conversational companion supporting English, Hindi, and Hinglish with offline fallback.</li>
    <li><b>FR-05:</b> The system shall support four guided breathing exercises (Box, 4-7-8, Calm, Energizing) with animated visual scale pacing.</li>
    <li><b>FR-06:</b> The system shall procedurally synthesize 16 distinct ambient soundscapes via the browser Web Audio API.</li>
    <li><b>FR-07:</b> The system shall award experience points (XP), advance user levels (1–5), and unlock 13 achievement badges.</li>
    <li><b>FR-08:</b> The system shall allow users to create, monitor, and mark daily wellness intentions with streak tracking.</li>
    <li><b>FR-09:</b> The system shall provide a real-time community support wall for peer affirmations and display verified national crisis helplines.</li>
    <li><b>FR-10:</b> The system shall provide four interactive grounding mini-games for anxiety reduction.</li>
  </ul>
  
  <div class="page-footer">21</div>
</div>
`);

// Page 22: CHAPTER 3 - NON-FUNCTIONAL & HARDWARE REQUIREMENTS
htmlPages.push(`
<div class="page">
  <h3 class="subsection-title" style="margin-top: 30px;">3.1.3 Non-Functional Requirements Summary</h3>
  
  <ul>
    <li><b>Security:</b> All passwords must be salted and hashed via bcrypt (10 rounds). Authentication must use signed JWT tokens with 7-day expiration. Sensitive API keys must be isolated in server environment variables.</li>
    <li><b>Performance:</b> Client routes must render in under 1 second using Vite SPA bundling; procedural audio must synthesize with sub-50ms latency without buffering.</li>
    <li><b>Reliability:</b> The application must implement a 3-layer AI fallback ensuring that conversational support and sentiment analysis continue even during remote API outages.</li>
    <li><b>Cross-Browser Usability:</b> The user interface must be fully responsive across desktop, tablet, and mobile browsers with complete dark mode aesthetic support.</li>
    <li><b>Maintainability:</b> Strict separation of concerns between presentation components, state contexts, API controllers, and procedural audio modules.</li>
  </ul>
  
  <h2 class="section-title" style="margin-top: 30px;">3.2 Hardware Requirements</h2>
  
  <p>
    Because CalmSpace is a cloud-hosted web application, client-side hardware requirements are minimal. Any device equipped with 
    a modern web browser and audio output can access the application.
  </p>
  
  <table class="custom-table">
    <thead>
      <tr>
        <th style="width: 30%;">Hardware Component</th>
        <th style="width: 70%;">Purpose / Requirement</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Client Machine</b></td>
        <td>Laptop, desktop, tablet, or smartphone running a modern web browser (Chrome, Edge, Firefox, Safari).</td>
      </tr>
      <tr>
        <td><b>Internet Connection</b></td>
        <td>Standard broadband or 4G/5G mobile connection (minimum 512 Kbps; zero audio bandwidth required for soundscapes).</td>
      </tr>
      <tr>
        <td><b>Display Resolution</b></td>
        <td>Responsive across standard resolutions from 360x640 (mobile) up to 1920x1080 (Full HD desktop).</td>
      </tr>
      <tr>
        <td><b>Audio Output</b></td>
        <td>Speakers or headphones for listening to procedural soundscapes and achievement chimes.</td>
      </tr>
      <tr>
        <td><b>Development Environment</b></td>
        <td>PC with dual-core processor, minimum 8GB RAM, 256GB SSD, running Node.js v18+ and code editors (VS Code).</td>
      </tr>
    </tbody>
  </table>
  
  <div class="page-footer">22</div>
</div>
`);

// Page 23: CHAPTER 3 - ANALYSIS DIAGRAMS (USE CASE MODEL)
htmlPages.push(`
<div class="page">
  <h2 class="section-title" style="margin-top: 35px;">3.3 Analysis Diagrams</h2>
  <h3 class="subsection-title">3.3.1 Use Case Model</h3>
  
  <p>
    The primary actor classes in CalmSpace are <b>Visitor / Guest User</b>, <b>Registered User</b>, <b>Wellness Participant</b>, 
    and <b>Administrator</b>. Figure 3.1 illustrates the textual use-case overview by actor hierarchy.
  </p>
  
  <div class="diagram-flow" style="margin: 35px 0;">
    <div class="flow-box">Visitor / Guest User: Browse Landing / Test Breathing Timer / Test Soundscapes / Guest Login</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Registered User: Authenticate / Log Daily Mood / Write Journal / Chat with CalmBot</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Wellness Participant: Diaphragmatic Breathwork / Ambient Audio / Grounding Mini-Games</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Community Member: Post Mindful Affirmations / View Helplines / Track XP & Badges</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Administrator: Monitor Server Health / Inspect System Metrics & API Uptime</div>
  </div>
  
  <div class="caption">Figure 3.1: Textual Use-Case Overview by Actor Hierarchy</div>
  
  <div class="page-footer">23</div>
</div>
`);

// Page 24: CHAPTER 3 - USE CASE DESCRIPTIONS TABLE
htmlPages.push(`
<div class="page">
  <h3 class="subsection-title" style="margin-top: 30px;">3.3.2 Use Case Descriptions (Rational Unified Process Style)</h3>
  
  <table class="custom-table" style="font-size: 9.5pt;">
    <thead>
      <tr>
        <th style="width: 14%;">Use Case ID</th>
        <th style="width: 13%;">Primary Actor</th>
        <th style="width: 23%;">Preconditions</th>
        <th style="width: 28%;">Main Success Flow</th>
        <th style="width: 22%;">Alternate / Failure Flow</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>UC-01:<br>Register & Auth</b></td>
        <td>Visitor</td>
        <td>User has valid email or Google account.</td>
        <td>Submit credentials → bcrypt hashes password → JWT issued → dashboard opens.</td>
        <td>Invalid email or short password displays validation error.</td>
      </tr>
      <tr>
        <td><b>UC-02:<br>User Login</b></td>
        <td>Registered User</td>
        <td>Account exists with verified credentials.</td>
        <td>Submit email/password → bcrypt verifies hash → JWT issued → user state updated.</td>
        <td>Wrong password returns HTTP 401; user notified.</td>
      </tr>
      <tr>
        <td><b>UC-03:<br>Log Mood</b></td>
        <td>Registered User</td>
        <td>User authenticated.</td>
        <td>Select mood rating (1–5) and factor tags → saved to Firestore → +50 XP awarded.</td>
        <td>Offline: cached in localStorage; syncs when online.</td>
      </tr>
      <tr>
        <td><b>UC-04:<br>Mindful Journal</b></td>
        <td>Registered User</td>
        <td>User authenticated.</td>
        <td>Submit reflection text → Gemini evaluates sentiment & themes → saved to cloud.</td>
        <td>API timeout: activates Layer 3 client-side NLP lexicon.</td>
      </tr>
      <tr>
        <td><b>UC-05:<br>CalmBot Chat</b></td>
        <td>Registered User</td>
        <td>User authenticated.</td>
        <td>Send message → Express forwards to Gemini → bot responds with empathy → +20 XP.</td>
        <td>API disconnect: activates client-side 11-scenario engine.</td>
      </tr>
      <tr>
        <td><b>UC-06:<br>Guided Breathing</b></td>
        <td>Visitor / User</td>
        <td>Browser Web Audio active.</td>
        <td>Select pattern (Box 4-4-4-4) → SVG visual circle guides breath → +100 XP awarded.</td>
        <td>User stops session early; partial duration logged.</td>
      </tr>
      <tr>
        <td><b>UC-07:<br>Synthesize Audio</b></td>
        <td>Visitor / User</td>
        <td>AudioContext permitted.</td>
        <td>Select track (432Hz Bowl) → Web Audio starts oscillators/noise → audio streams.</td>
        <td>Autoplay blocked: prompts one-click audio resume button.</td>
      </tr>
    </tbody>
  </table>
  
  <div class="page-footer">24</div>
</div>
`);

// Page 25: CHAPTER 3 - USE CASE CONT. & ARCHITECTURE DIAGRAM
htmlPages.push(`
<div class="page">
  <table class="custom-table" style="font-size: 9.5pt; margin-top: 30px;">
    <thead>
      <tr>
        <th style="width: 14%;">Use Case ID</th>
        <th style="width: 13%;">Primary Actor</th>
        <th style="width: 23%;">Preconditions</th>
        <th style="width: 28%;">Main Success Flow</th>
        <th style="width: 22%;">Alternate / Failure Flow</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>UC-08:<br>Community Wall</b></td>
        <td>Registered User</td>
        <td>User authenticated.</td>
        <td>Submit affirmation → validated → appears in real-time Firestore peer feed.</td>
        <td>Empty text or abusive terms blocked by filter.</td>
      </tr>
      <tr>
        <td><b>UC-09:<br>Gamification Badges</b></td>
        <td>Registered User</td>
        <td>Wellness action completed.</td>
        <td>Action adds XP → system checks badge criteria → celebration toast + audio chime.</td>
        <td>Max level reached (Zen Master); extra XP accumulates.</td>
      </tr>
    </tbody>
  </table>
  
  <h2 class="section-title" style="margin-top: 25px;">3.4 Design Diagrams</h2>
  <h3 class="subsection-title">3.4.1 Architecture Diagram and System Overview</h3>
  
  <p>
    CalmSpace follows a clean three-tier client-server architecture with hardware-accelerated audio synthesis and external AI orchestration. 
    The browser renders the React application, which issues asynchronous REST calls to the Express API through Axios.
  </p>
  
  <div class="diagram-flow" style="margin: 25px 0;">
    <div class="flow-box">Client Tier: React 18 + Vite SPA with Web Audio API Procedural Engine (Hosted on Render)</div>
    <div class="flow-arrow">↓ &nbsp; HTTPS REST API Requests</div>
    <div class="flow-box">Application Tier: Node.js + Express.js API Gateway (Containerized on Render)</div>
    <div class="flow-arrow">↓ &nbsp; Internal Middleware / JWT Validation / Business Controllers</div>
    <div class="flow-box">Data Tier: Firebase Cloud Firestore Managed NoSQL Document Cluster</div>
    <div class="flow-arrow">↓ &nbsp; External Third-Party Cloud Integrations</div>
    <div class="flow-box">Services: Google Gemini 3.5 Flash Lite API (Conversational AI & Sentiment Analysis)</div>
  </div>
  
  <div class="caption">Figure 3.2: CalmSpace Layered System Architecture Diagram</div>
  
  <div class="page-footer">25</div>
</div>
`);

// Page 26: CHAPTER 3 - SEQUENCE DIAGRAMS
htmlPages.push(`
<div class="page">
  <h3 class="subsection-title" style="margin-top: 30px;">3.4.2 Sequence Diagrams</h3>
  <p>
    Sequence diagrams illustrate the temporal sequence of interactions between system actors, client components, 
    backend controllers, and cloud database services.
  </p>
  
  <div class="diagram-flow" style="margin: 20px 0;">
    <div class="flow-box">User submits email & password on React login form</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Axios dispatches POST request to '/api/auth/login'</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Express backend intercepts request & queries user record from Firestore</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Bcrypt compares candidate password with salted database hash (10 rounds)</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Server signs 7-day JWT bearer token with user credentials and claims</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Response returned & client updates AuthContext to render personalized Dashboard</div>
  </div>
  <div class="caption">Figure 3.3: CalmSpace User Authentication Sequence Flow</div>
  
  <div class="diagram-flow" style="margin: 20px 0;">
    <div class="flow-box">User sends message to CalmBot AI companion</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Layer 1: Express forwards prompt to Google Gemini 3.5 Flash Lite API</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Layer 2 (Failover): If backend times out, client attempts direct Gemini API query</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Layer 3 (Offline): If network offline, local 11-scenario heuristic engine responds</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">Empathetic advice displayed in chat bubble & +20 XP awarded to user</div>
  </div>
  <div class="caption">Figure 3.4: CalmBot Resilient Conversational AI Sequence Flow</div>
  
  <div class="page-footer">26</div>
</div>
`);

// Page 27: CHAPTER 4 - IMPLEMENTATION & TESTING (DATABASE DESIGN)
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 35px; margin-bottom: 5px;">CHAPTER 4</h1>
  <h2 class="chap-subtitle" style="margin-bottom: 30px;">IMPLEMENTATION AND TESTING</h2>
  
  <h2 class="section-title">4.1 Database Design</h2>
  <p>
    CalmSpace utilizes <b>Google Cloud Firestore</b> as its primary cloud NoSQL database, structured through modular document collections 
    and sub-collections. The schema supports user accounts, daily mood records, reflective journal entries, conversational chat threads, 
    wellness goals, community affirmations, and gamification state.
  </p>
  
  <h3 class="subsection-title">4.1.1 Conceptual Entities and Relationships</h3>
  
  <table class="custom-table">
    <thead>
      <tr>
        <th style="width: 25%;">Entity / Collection</th>
        <th style="width: 35%;">Purpose</th>
        <th style="width: 40%;">Conceptual Relationship</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>User</b></td>
        <td>Stores identity, login credentials, role, and creation metadata.</td>
        <td>1 User owns 1 Profile; 1 User logs many Moods, Journals, Goals.</td>
      </tr>
      <tr>
        <td><b>MoodEntry</b></td>
        <td>Stores daily emotional rating (1–5), factor tags, and notes.</td>
        <td>Belongs to 1 User; indexed uniquely by date string (YYYY-MM-DD).</td>
      </tr>
      <tr>
        <td><b>JournalEntry</b></td>
        <td>Captures reflective thought text and AI sentiment insights.</td>
        <td>Belongs to 1 User; contains embedded sentiment analysis object.</td>
      </tr>
      <tr>
        <td><b>ChatSession</b></td>
        <td>Tracks conversational turn history for CalmBot context.</td>
        <td>Belongs to 1 User; maintains array of message objects.</td>
      </tr>
      <tr>
        <td><b>Goal</b></td>
        <td>Stores personal wellness intentions, priority, and streak days.</td>
        <td>Belongs to 1 User; updated daily for habit consistency.</td>
      </tr>
      <tr>
        <td><b>CommunityPost</b></td>
        <td>Stores peer affirmations shared on the community support wall.</td>
        <td>Authored by 1 User; visible globally to all community members.</td>
      </tr>
      <tr>
        <td><b>GamificationData</b></td>
        <td>Tracks accumulated XP, level (1–5), and earned badge IDs.</td>
        <td>1-to-1 relationship with User; updated on wellness completions.</td>
      </tr>
    </tbody>
  </table>
  
  <div class="page-footer">27</div>
</div>
`);

// Page 28: CHAPTER 4 - ER DIAGRAM & INTEGRITY
htmlPages.push(`
<div class="page">
  <div class="diagram-flow" style="margin: 30px 0;">
    <div class="flow-box">User 1 ———— 1 Profile</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">User 1 ———— Many MoodEntries (Indexed by Date)</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">User 1 ———— Many JournalEntries (With AI Sentiment Analysis)</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">User 1 ———— Many Wellness Goals (With Streaks)</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">User 1 ———— 1 Gamification Record (XP, Level 1–5, 13 Badges)</div>
    <div class="flow-arrow">↓</div>
    <div class="flow-box">User Many ———— Many Community Affirmations</div>
  </div>
  
  <div class="caption">Figure 4.1: Conceptual ER Relationship Summary</div>
  
  <h3 class="subsection-title" style="margin-top: 25px;">4.1.2 Data Validation and Integrity</h3>
  
  <ul>
    <li><b>Password Security:</b> Plaintext passwords are never stored; they are hashed via bcrypt using 10 salt rounds before saving.</li>
    <li><b>Firestore Security Rules:</b> Access constraints ensure that authenticated users can only read and mutate their own private documents ('request.auth.uid == resource.data.userId').</li>
    <li><b>Optimistic Concurrency & Offline Caching:</b> Client-side state updates immediately upon user action and caches to localStorage, synchronizing with Firestore in the background.</li>
    <li><b>Idempotent Mood Logging:</b> Document IDs formatted as 'userId_YYYY-MM-DD' ensure that users cannot duplicate daily check-ins on the same calendar date.</li>
  </ul>
  
  <h2 class="section-title" style="margin-top: 25px;">4.2 Class Diagram and Component Explanation</h2>
  <p>
    CalmSpace is implemented across a decoupled architecture: React functional components and Context providers on the frontend; 
    Express controllers, authentication middleware, and service modules on the backend.
  </p>
  
  <div class="page-footer">28</div>
</div>
`);

// Page 29: CHAPTER 4 - COMPONENT RESPONSIBILITY TABLE
htmlPages.push(`
<div class="page">
  <table class="custom-table" style="margin-top: 30px;">
    <thead>
      <tr>
        <th style="width: 25%;">Component / Module</th>
        <th style="width: 35%;">Responsibility</th>
        <th style="width: 40%;">Input / Output</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>React Pages & UI</b></td>
        <td>Render user views, navbar, mood calendar, journal inputs, and breath visualizer.</td>
        <td>User interaction → Context state updates and Axios API dispatches.</td>
      </tr>
      <tr>
        <td><b>GamificationContext</b></td>
        <td>Maintains cumulative XP, calculates levels (1–5), and unlocks 13 milestone badges.</td>
        <td>Action events → State update and major pentatonic audio chimes.</td>
      </tr>
      <tr>
        <td><b>SoundscapeEngine</b></td>
        <td>Procedurally synthesizes 16 ambient soundscapes using native Web Audio API graph.</td>
        <td>Soundscape ID & volume → Hardware-synthesized analog audio output.</td>
      </tr>
      <tr>
        <td><b>Auth Middleware</b></td>
        <td>Validates incoming JWT bearer tokens in HTTP authorization headers.</td>
        <td>'req.headers.authorization' → Verified 'req.user' claims.</td>
      </tr>
      <tr>
        <td><b>AuthController</b></td>
        <td>Manages user registration, login verification, and stateless JWT token issuance.</td>
        <td>Email/password inputs → Signed JWT bearer tokens and user profile objects.</td>
      </tr>
      <tr>
        <td><b>GeminiService</b></td>
        <td>Orchestrates Google Gemini 3.5 Flash Lite for CalmBot and journal sentiment analysis.</td>
        <td>Psychological system prompt + user text → Empathetic response & sentiment scores.</td>
      </tr>
      <tr>
        <td><b>BreathingEngine</b></td>
        <td>Controls dynamic SVG circular timers for 4 clinical breathwork patterns.</td>
        <td>Selected pattern & duration → Paced visual expansion and contraction.</td>
      </tr>
    </tbody>
  </table>
  
  <h2 class="section-title" style="margin-top: 25px;">4.3 Test Cases</h2>
  <p>
    The following test cases describe the functional testing baseline conducted across the deployed application on Render:
  </p>
  
  <div class="page-footer">29</div>
</div>
`);

// Page 30: CHAPTER 4 - TEST CASES TABLE (Part 1)
htmlPages.push(`
<div class="page">
  <table class="custom-table" style="margin-top: 30px; font-size: 9.5pt;">
    <thead>
      <tr>
        <th style="width: 11%;">Test ID</th>
        <th style="width: 17%;">Feature / Scenario</th>
        <th style="width: 28%;">Test Input / Action</th>
        <th style="width: 34%;">Expected Result</th>
        <th style="width: 10%; text-align: center;">Result</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>TC-01</b></td>
        <td>User Registration</td>
        <td>Submit valid user name, email, and password.</td>
        <td>User created; password hashed via bcrypt; JWT issued.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-02</b></td>
        <td>Invalid Registration</td>
        <td>Enter invalid email or password &lt; 6 characters.</td>
        <td>Validation rejects submission; error alert displayed.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-03</b></td>
        <td>Login Success</td>
        <td>Enter valid email and correct password.</td>
        <td>JWT issued; authentication state populated; dashboard opens.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-04</b></td>
        <td>Login Failure</td>
        <td>Enter incorrect password for existing account.</td>
        <td>HTTP 401 returned; "Invalid credentials" alert shown.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-05</b></td>
        <td>Guest Exploration</td>
        <td>Click "Continue as Guest" on landing view.</td>
        <td>Anonymous session instantiated; local state accessible.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-06</b></td>
        <td>Mood Logging</td>
        <td>Select mood "Good", factor "Sleep", add note.</td>
        <td>Record saved to Firestore; calendar updates; +50 XP.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-07</b></td>
        <td>Streak Calculation</td>
        <td>Log mood across consecutive calendar days.</td>
        <td>Streak counter increments correctly without gaps.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-08</b></td>
        <td>Journal Sentiment</td>
        <td>Submit reflective writing and click "Analyze".</td>
        <td>Gemini returns sentiment, positivity %, and insight card.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-09</b></td>
        <td>CalmBot Chat</td>
        <td>Send: "Mujhe exam ki bohot tension hai".</td>
        <td>Bot returns empathetic advice in Hinglish; +20 XP.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-10</b></td>
        <td>Offline Fallback</td>
        <td>Disconnect backend API; send chat message.</td>
        <td>Local 11-scenario engine delivers therapeutic answer.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-11</b></td>
        <td>Breathing Timer</td>
        <td>Select Box Breathing (4-4-4-4) and click Start.</td>
        <td>SVG circle scales smoothly through inhale/hold/exhale.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
    </tbody>
  </table>
  
  <div class="page-footer">30</div>
</div>
`);

// Page 31: CHAPTER 4 - TEST CASES TABLE (Part 2) & TECHNIQUES
htmlPages.push(`
<div class="page">
  <table class="custom-table" style="margin-top: 30px; font-size: 9.5pt;">
    <thead>
      <tr>
        <th style="width: 11%;">Test ID</th>
        <th style="width: 17%;">Feature / Scenario</th>
        <th style="width: 28%;">Test Input / Action</th>
        <th style="width: 34%;">Expected Result</th>
        <th style="width: 10%; text-align: center;">Result</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>TC-12</b></td>
        <td>Soundscape Audio</td>
        <td>Select "Tibetan Bowl 432Hz" and set volume.</td>
        <td>Web Audio oscillators synthesize pure 432Hz sine tone.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-13</b></td>
        <td>Badge Unlock</td>
        <td>Complete 7th consecutive daily mood check-in.</td>
        <td>"Weekly Zen Master" unlocks; pentatonic chime sounds.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
      <tr>
        <td><b>TC-14</b></td>
        <td>Community Post</td>
        <td>Submit positive affirmation to support wall.</td>
        <td>Affirmation stored in Firestore and visible instantly.</td>
        <td style="text-align: center; color: green; font-weight: bold;">PASS</td>
      </tr>
    </tbody>
  </table>
  
  <h2 class="section-title" style="margin-top: 30px;">Testing Techniques Applied:</h2>
  
  <ul>
    <li><b>Positive Testing:</b> Submitting valid credentials, mood check-ins, journal reflections, and audio commands to confirm normal expected workflows execute cleanly.</li>
    <li><b>Negative Testing:</b> Submitting invalid passwords, short phrases, malformed tokens, and unauthorized endpoints to verify robust error handling.</li>
    <li><b>Integration Testing:</b> Verifying end-to-end communication between the React frontend, Express backend, Firebase Firestore, and Google Gemini AI services.</li>
    <li><b>Resilience & Offline Testing:</b> Simulating network dropouts to verify that Layer 2 client-direct and Layer 3 local heuristic engines activate seamlessly without app crashes.</li>
  </ul>
  
  <div class="page-footer">31</div>
</div>
`);

// Page 32: CHAPTER 5 - CONCLUSION
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 35px; margin-bottom: 5px;">CHAPTER 5</h1>
  <h2 class="chap-subtitle" style="margin-bottom: 30px;">CONCLUSION</h2>
  
  <h2 class="section-title">5.1 Conclusion</h2>
  <p>
    <b>CalmSpace</b> demonstrates the end-to-end engineering of a full-stack, cloud-native mental wellness web platform built upon 
    the modern decoupled web architecture. The project successfully unifies daily mood tracking, expressive cognitive journaling, 
    generative conversational empathy, evidence-based breathwork, hardware-synthesized procedural soundscapes, and behavioral gamification 
    into a single responsive web application.
  </p>
  
  <p>
    By replacing heavy audio media streaming with native Web Audio API mathematical sound synthesis, the platform achieves zero audio 
    bandwidth overhead while delivering soothing therapeutic soundscapes. Implementing a 3-layer resilient AI fallback ensures that users 
    receive continuous emotional support even during network instability. Decoupling the frontend SPA from the Express backend and utilizing 
    Firebase Firestore delivers optimal performance, horizontal scalability, and low-latency interaction for all users without paywalls or app store friction.
  </p>
  
  <h2 class="section-title">5.2 Achievements and Learning</h2>
  
  <ul>
    <li>Engineered a full-stack Single Page Application (SPA) utilizing React 18, Vite 5, and responsive glassmorphism UI principles.</li>
    <li>Implemented secure, stateless authentication using JSON Web Tokens (JWT), role-based middleware, and bcrypt password hashing.</li>
    <li>Designed modular NoSQL collections on Firebase Firestore linking users, mood entries, journals, goals, and community posts.</li>
    <li>Engineered a procedural soundscape engine leveraging the browser native Web Audio API, generating 16 distinct nature and meditative tracks.</li>
    <li>Integrated Google Gemini 3.5 Flash Lite with custom psychological prompt engineering supporting English, Hindi, and Hinglish dialogue.</li>
    <li>Architected a robust 3-layer AI failover mechanism guaranteeing uninterrupted conversational assistance during network severance.</li>
    <li>Implemented a clinically anchored gamification system featuring 13 achievement badges and 5 level tiers based on the BJ Fogg Behavior Model.</li>
    <li>Gained hands-on DevOps experience configuring production cloud deployments on Render with environment variable management.</li>
  </ul>
  
  <div class="page-footer">32</div>
</div>
`);

// Page 33: CHAPTER 5 - LIMITATIONS & FUTURE ENHANCEMENTS
htmlPages.push(`
<div class="page">
  <h2 class="section-title" style="margin-top: 40px;">5.3 Limitations</h2>
  
  <ul>
    <li><b>Non-Clinical Scope:</b> CalmSpace is engineered for preventative self-care and emotional regulation; it cannot diagnose psychological disorders or replace licensed clinical psychotherapy.</li>
    <li><b>Network Dependency for Generative AI:</b> While basic fallback scenarios execute offline, optimal conversational nuance and personalized sentiment insights require internet connectivity to reach the Gemini API.</li>
    <li><b>Browser Autoplay Policies:</b> Modern browser security standards require an initial user click gesture before the Web Audio API context can begin sound playback.</li>
    <li><b>Subjective Metric Dependence:</b> Emotional tracking depends on self-reported user inputs rather than objective real-time physiological markers (such as heart-rate variability).</li>
  </ul>
  
  <h2 class="section-title" style="margin-top: 30px;">5.4 Future Enhancements</h2>
  
  <ul>
    <li><b>Professional Teletherapy Integration:</b> In-app appointment booking and secure video conferencing with certified Indian clinical psychologists and counselors.</li>
    <li><b>Proactive Crisis Pattern Detection:</b> Advanced natural language analysis to detect acute distress patterns in real time and automatically trigger emergency contact alerts.</li>
    <li><b>Progressive Web App (PWA):</b> Service worker caching and offline manifest to allow native mobile installation and offline functionality on iOS and Android.</li>
    <li><b>Biometric Wearable Integration:</b> Connecting with Google Health Connect and Apple HealthKit to correlate heart rate, sleep duration, and activity levels with reported mood trends.</li>
    <li><b>Predictive Wellness Analytics:</b> Machine learning algorithms analyzing longitudinal mood and journaling data to forecast stress cycles and suggest proactive interventions.</li>
  </ul>
  
  <div class="page-footer">33</div>
</div>
`);

// Page 34: REFERENCES (Part 1)
htmlPages.push(`
<div class="page">
  <h1 class="chap-title" style="margin-top: 35px; margin-bottom: 35px;">REFERENCES</h1>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [1] A. Weil, <i>Spontaneous Happiness: A New Way to Emotional Well-Being</i>, 1st ed. New York, NY, USA: Little, Brown and Company, 2015.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [2] M. E. P. Seligman, <i>Flourish: A Visionary New Understanding of Happiness and Well-being</i>, 1st ed. New York, NY, USA: Free Press, 2011.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [3] F. Shapiro, <i>Eye Movement Desensitization and Reprocessing (EMDR) Therapy: Basic Principles, Protocols, and Procedures</i>, 3rd ed. New York, NY, USA: Guilford Press, 2018.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [4] B. J. Fogg, "A behavior model for persuasive design," in <i>Proceedings of the 4th International Conference on Persuasive Technology</i>, ACM, 2009, pp. 1–7.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [5] J. Linardon, M. Fuller-Tyszkiewicz, and D. Messer, "The efficacy of app-supported smartphone interventions for mental health problems: a meta-analysis of randomized controlled trials," <i>World Psychiatry</i>, vol. 19, no. 3, pp. 325–336, Oct. 2020.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [6] M. D. Lieberman, N. I. Eisenberger, M. J. Crockett, S. M. Tom, J. H. Pfeifer, and B. M. Way, "Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli," <i>Psychological Science</i>, vol. 18, no. 5, pp. 421–428, May 2007.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [7] R. F. Voss and J. Clarke, "1/f noise in music: Music from 1/f noise," <i>Journal of the Acoustical Society of America</i>, vol. 63, no. 1, pp. 258–263, Jan. 1978.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [8] World Health Organization, "World Mental Health Report: Transforming Mental Health for All," WHO Guidelines Approved by the Guidelines Review Committee, Geneva, Jun. 2022.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [9] M. Jones, J. Bradley, and N. Sakimura, "JSON Web Token (JWT)," Internet Engineering Task Force (IETF), RFC 7519, May 2015.
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [10] Meta Open Source, "React Documentation: The Library for Web Interfaces," https://react.dev/ (accessed Nov. 2026).
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [11] Vite Core Team, "Vite: Next Generation Frontend Tooling Guide," https://vite.dev/ (accessed Nov. 2026).
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 12px;">
    [12] OpenJS Foundation, "Node.js Documentation," https://nodejs.org/docs/ (accessed Nov. 2026).
  </p>
  
  <div class="page-footer">34</div>
</div>
`);

// Page 35: REFERENCES (Part 2)
htmlPages.push(`
<div class="page">
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-top: 35px; margin-bottom: 14px;">
    [13] OpenJS Foundation, "Express.js Documentation," https://expressjs.com/ (accessed Nov. 2026).
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 14px;">
    [14] Google LLC, "Cloud Firestore Documentation & Guides," https://firebase.google.com/docs/firestore (accessed Nov. 2026).
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 14px;">
    [15] Google DeepMind, "Google Gemini API Developer Documentation," https://ai.google.dev/ (accessed Nov. 2026).
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 14px;">
    [16] Mozilla Developer Network, "Web Audio API Specification & MDN Reference," https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API (accessed Nov. 2026).
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 14px;">
    [17] Render Services Inc., "Render Web Services Documentation," https://render.com/docs (accessed Nov. 2026).
  </p>
  
  <p style="font-size: 11pt; line-height: 1.8; text-align: justify; margin-bottom: 14px;">
    [18] Ministry of Health & Family Welfare, "Tele-MANAS: National Tele Mental Health Programme of India," https://telemanas.mohfw.gov.in (accessed Nov. 2026).
  </p>
  
  <div class="page-footer">35</div>
</div>
`);

// Page 36: APPENDIX - TITLE DIVIDER
htmlPages.push(`
<div class="page" style="display: flex; flex-direction: column; justify-content: center; align-items: center;">
  <h1 class="chap-title" style="font-size: 26pt; margin-top: 180px;">APPENDIX</h1>
  
  <div class="page-footer">36</div>
</div>
`);

// Page 37: APPENDIX - LIST OF ABBREVIATIONS
htmlPages.push(`
<div class="page">
  <h2 class="section-title" style="margin-top: 35px;">A. List of Abbreviations</h2>
  
  <table class="custom-table" style="font-size: 9.5pt; margin-top: 15px;">
    <thead>
      <tr>
        <th style="width: 30%;">Abbreviation</th>
        <th style="width: 70%;">Meaning</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><b>API</b></td><td>Application Programming Interface</td></tr>
      <tr><td><b>CBT</b></td><td>Cognitive Behavioral Therapy</td></tr>
      <tr><td><b>CDN</b></td><td>Content Delivery Network</td></tr>
      <tr><td><b>CORS</b></td><td>Cross-Origin Resource Sharing</td></tr>
      <tr><td><b>CRUD</b></td><td>Create, Read, Update, Delete</td></tr>
      <tr><td><b>CSS</b></td><td>Cascading Style Sheets</td></tr>
      <tr><td><b>DAVV</b></td><td>Devi Ahilya Vishwavidyalaya</td></tr>
      <tr><td><b>DOM</b></td><td>Document Object Model</td></tr>
      <tr><td><b>EMDR</b></td><td>Eye Movement Desensitization and Reprocessing</td></tr>
      <tr><td><b>ER</b></td><td>Entity-Relationship</td></tr>
      <tr><td><b>HMR</b></td><td>Hot Module Replacement</td></tr>
      <tr><td><b>HTTP / HTTPS</b></td><td>Hypertext Transfer Protocol / Secure Hypertext Transfer Protocol</td></tr>
      <tr><td><b>IET</b></td><td>Institute of Engineering and Technology</td></tr>
      <tr><td><b>JSON</b></td><td>JavaScript Object Notation</td></tr>
      <tr><td><b>JWT</b></td><td>JSON Web Token</td></tr>
      <tr><td><b>LLM</b></td><td>Large Language Model</td></tr>
      <tr><td><b>MVC</b></td><td>Model-View-Controller</td></tr>
      <tr><td><b>NLP</b></td><td>Natural Language Processing</td></tr>
      <tr><td><b>NoSQL</b></td><td>Not Only Structured Query Language</td></tr>
      <tr><td><b>OAuth</b></td><td>Open Authorization</td></tr>
      <tr><td><b>REST</b></td><td>Representational State Transfer</td></tr>
      <tr><td><b>SDLC</b></td><td>Software Development Life Cycle</td></tr>
      <tr><td><b>SPA</b></td><td>Single Page Application</td></tr>
      <tr><td><b>SVG</b></td><td>Scalable Vector Graphics</td></tr>
      <tr><td><b>UI / UX</b></td><td>User Interface / User Experience</td></tr>
      <tr><td><b>WHO</b></td><td>World Health Organization</td></tr>
      <tr><td><b>XP</b></td><td>Experience Points</td></tr>
    </tbody>
  </table>
  
  <div class="page-footer">37</div>
</div>
`);

// Page 38: APPENDIX - USER MANUAL & PRODUCTION ENDPOINTS
htmlPages.push(`
<div class="page">
  <h2 class="section-title" style="margin-top: 30px;">B. Short User Manual</h2>
  
  <ol style="font-size: 9.5pt; line-height: 1.6; padding-left: 20px;">
    <li><b>Access Platform:</b> Open the deployed URL in any web browser: <a href="https://calmspace-therapy-app.onrender.com" target="_blank">https://calmspace-therapy-app.onrender.com</a>.</li>
    <li><b>Authentication:</b> Click "Sign In". Choose "Register" to create an account, sign in via Google OAuth, or click "Continue as Guest" for anonymous instant access.</li>
    <li><b>Daily Mood Tracking:</b> Open the Mood Tracker, select an emotional score (1–5) and factor tags, add an optional note, and click "Save Mood" to earn +50 XP.</li>
    <li><b>Mindful Journaling:</b> Navigate to Journal, enter reflective writing, and click "Analyze with AI" to receive real-time sentiment analysis and clinical suggestions.</li>
    <li><b>CalmBot Dialogue:</b> Open CalmBot, select a starter chip or type your thoughts in English, Hindi, or Hinglish for empathetic psychological guidance.</li>
    <li><b>Guided Breathing:</b> Open the Breathing Timer, choose between Box, 4-7-8, Calm, or Energizing patterns, and synchronize breaths with the expanding visual circle.</li>
    <li><b>Ambient Soundscapes:</b> Click the floating soundscape icon, select from 16 nature and meditative tracks (e.g. 432Hz bowl, rainfall), and adjust the volume.</li>
    <li><b>Wellness Goals:</b> Open the Goal Tracker to add daily intentions, mark completed habits, and maintain consecutive day streaks.</li>
    <li><b>Achievements & Badges:</b> Visit the Achievements screen to monitor XP level progression (1–5) and view unlocked mindfulness milestone badges.</li>
    <li><b>Crisis Helplines:</b> In urgent distress, access verified national emergency helplines permanently displayed on the platform: Tele-MANAS (14416) or KIRAN (1800-599-0019).</li>
  </ol>
  
  <h2 class="section-title" style="margin-top: 25px;">C. Production Cloud Endpoints</h2>
  
  <ul style="font-size: 10pt; line-height: 1.8;">
    <li><b>Frontend Production (Render Web Service):</b> <a href="${meta.liveUrl}" target="_blank">${meta.liveUrl}</a></li>
    <li><b>Backend REST API (Render Node Service):</b> <a href="${meta.liveUrl}" target="_blank">${meta.liveUrl}</a></li>
    <li><b>API Gateway Root:</b> <a href="${meta.apiUrl}" target="_blank">${meta.apiUrl}</a></li>
    <li><b>GitHub Repository:</b> <a href="${meta.githubRepo}" target="_blank">${meta.githubRepo}</a></li>
  </ul>
  
  <div class="page-footer">38</div>
</div>
`);

// Assemble complete HTML document
const completeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CalmSpace - Major Project Report</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 18mm 18mm 18mm 18mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      font-family: 'Times New Roman', Times, Georgia, serif;
      font-size: 11pt;
      line-height: 1.6;
      color: #111;
      margin: 0;
      padding: 0;
      background: #eef2f6;
    }
    .report-container {
      width: 210mm;
      margin: 20px auto;
      background: #ffffff;
      box-shadow: 0 0 15px rgba(0,0,0,0.15);
      padding: 0;
    }
    .page {
      width: 210mm;
      min-height: 297mm;
      padding: 22mm 22mm 22mm 22mm;
      margin: 0 auto;
      background: #fff;
      position: relative;
      page-break-after: always;
      break-after: page;
      overflow: hidden;
    }
    .page-footer {
      position: absolute;
      bottom: 16mm;
      left: 0;
      right: 0;
      text-align: center;
      font-size: 11pt;
      font-family: 'Times New Roman', Times, Georgia, serif;
    }
    h1.chap-title {
      font-size: 18pt;
      margin-top: 30px;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      text-align: center;
    }
    h2.chap-subtitle {
      font-size: 15pt;
      margin-top: 0;
      margin-bottom: 30px;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      text-align: center;
    }
    h2.section-title {
      font-size: 13pt;
      text-align: left;
      margin-top: 22px;
      margin-bottom: 10px;
      font-weight: bold;
      color: #111;
    }
    h3.subsection-title {
      font-size: 11.5pt;
      text-align: left;
      margin-top: 16px;
      margin-bottom: 8px;
      font-weight: bold;
      color: #222;
    }
    p {
      text-align: justify;
      margin-top: 0;
      margin-bottom: 12px;
    }
    ul, ol {
      margin-top: 0;
      margin-bottom: 14px;
      padding-left: 24px;
      text-align: justify;
    }
    li {
      margin-bottom: 6px;
      line-height: 1.5;
    }
    table.custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 14px 0;
      font-size: 10pt;
    }
    table.custom-table th {
      background-color: #1f385c;
      color: #ffffff;
      font-weight: bold;
      text-align: left;
      padding: 7px 9px;
      border: 1px solid #1f385c;
    }
    table.custom-table td {
      padding: 6px 9px;
      border: 1px solid #c2c9d6;
      vertical-align: top;
      line-height: 1.4;
    }
    table.custom-table tr:nth-child(even) td {
      background-color: #f7f9fc;
    }
    .diagram-flow {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: 16px 0;
    }
    .flow-box {
      width: 90%;
      border: 1px solid #4a6fa5;
      background: #f4f7fb;
      border-radius: 5px;
      padding: 8px 12px;
      text-align: center;
      font-size: 9.5pt;
      font-weight: 500;
      color: #1a2a44;
    }
    .flow-arrow {
      font-size: 14pt;
      color: #1f385c;
      font-weight: bold;
      margin: 2px 0;
    }
    .caption {
      text-align: center;
      font-style: italic;
      font-size: 9.5pt;
      color: #333;
      margin-top: 6px;
      margin-bottom: 16px;
    }
    a {
      color: #1a0dab;
      text-decoration: underline;
    }
    @media print {
      body {
        background: #fff;
      }
      .report-container {
        width: 100%;
        margin: 0;
        box-shadow: none;
      }
      .page {
        margin: 0;
        padding: 18mm 20mm 18mm 20mm;
        min-height: 280mm;
        page-break-after: always;
        break-after: page;
      }
    }
  </style>
</head>
<body>
  <div class="report-container">
    ${htmlPages.join('\n')}
  </div>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'CalmSpace_Project_Report.html'), completeHtml, 'utf8');
console.log('Successfully updated CalmSpace_Project_Report.html');

// Markdown Generation
let md = `# CalmSpace: An AI-Powered Mental Wellness Platform

<div align="center">

<br><br>

# CalmSpace: An AI-Powered Mental Wellness Platform

<br>

### A Report submitted
### in partial fulfillment for the degree of 
### Bachelor of Engineering
### in
### Information Technology 
### (Session 2026 - 2027)

<br><br>

<table width="78%" style="border: none; border-collapse: collapse; margin: 40px auto 60px auto;">
  <tr style="border: none;">
    <td style="border: none; text-align: left; vertical-align: top; width: 52%; font-size: 15px; line-height: 1.8;">
      <b>Submitted By:</b><br><br>
      <b>Anuj Pratap Singh</b> (23I7116)<br><br>
      <b>Hari Om Pandey</b> (23I7134)<br><br>
      <b>Hariom Patidar</b> (23I7135)
    </td>
    <td style="border: none; text-align: left; vertical-align: top; width: 48%; font-size: 15px; line-height: 1.8; padding-left: 30px;">
      <b>Guided By:</b><br><br>
      <b>Mr. Vikas Wankhede</b><br>
      Lecturer,<br>
      Department of Information<br>Technology
    </td>
  </tr>
</table>

<br><br>

**Department of Information Technology**<br>
**Institute of Engineering & Technology**<br>
**Vikramshila Campus**<br>
**Devi Ahilya Vishwavidyalaya, Indore (M.P.)**<br>
**(https://ietdavv.edu.in)**<br>
**November 2026**

</div>

<div style="page-break-before: always;"></div>

<div align="center">

<br><br>

## CERTIFICATE

<br><br>

</div>

<p style="text-align: justify; line-height: 1.9; font-size: 16px;">
The project report entitled <b>“CalmSpace: An AI-Powered Mental Wellness Platform”</b> submitted by <b>Anuj Pratap Singh (23I7116)</b>, <b>Hari Om Pandey (23I7134)</b>, and <b>Hariom Patidar (23I7135)</b> is approved for partial fulfillment for the award of <b>Bachelor of Engineering in Information Technology</b> degree by <b>Devi Ahilya Vishwavidyalaya, Indore</b>.
</p>

<p style="text-align: justify; line-height: 1.9; font-size: 16px;">
The project work embodies authentic development, system integration, architectural design, and cloud deployment carried out under supervised undergraduate curriculum standards.
</p>

<br><br><br><br><br><br><br><br>

<table width="100%" style="border: none; border-collapse: collapse; margin-top: 100px;">
  <tr style="border: none;">
    <td style="border: none; text-align: left; width: 50%; font-size: 16px;">
      <b>Internal Examiner</b>
    </td>
    <td style="border: none; text-align: right; width: 50%; font-size: 16px;">
      <b>External Examiner</b>
    </td>
  </tr>
</table>

<br><br><br><br><br><br>

<div align="center">(i)</div>

<div style="page-break-before: always;"></div>

<div align="center">

<br><br>

## RECOMMENDATION

<br><br>

</div>

<p style="text-align: justify; line-height: 1.9; font-size: 16px;">
The dissertation entitled <b>“CalmSpace: An AI-Powered Mental Wellness Platform”</b> submitted by <b>Anuj Pratap Singh (23I7116)</b>, <b>Hari Om Pandey (23I7134)</b>, and <b>Hariom Patidar (23I7135)</b> is a satisfactory account of the bonafide work done under my supervision and is recommended towards the partial fulfillment for the award of <b>Bachelor of Engineering in Information Technology</b> degree by <b>Devi Ahilya Vishwavidyalaya, Indore</b>.
</p>

<br><br><br>

<p style="font-size: 16px; line-height: 1.6;">
___________________________<br>
<b>Mr. Vikas Wankhede</b><br>
Project Guide, Lecturer<br>
Department of Information Technology
</p>

<br><br><br>

<p style="font-size: 16px; font-weight: bold;">Counter signature of HOD with seal</p>

<br><br>

<p style="font-size: 16px; line-height: 1.6;">
___________________________<br>
<b>Dr. Hemant Makwana</b><br>
Head of Department,<br>
Department of Information Technology,<br>
Institute of Engineering and Technology, DAVV, Indore
</p>

<br><br><br>

<div align="center">(ii)</div>

<div style="page-break-before: always;"></div>

<div align="center">

<br><br>

## CANDIDATE DECLARATION

<br><br>

</div>

<p style="text-align: justify; line-height: 1.9; font-size: 16px;">
We hereby declare that the work which is being presented in this project entitled <b>“CalmSpace: An AI-Powered Mental Wellness Platform”</b> in partial fulfillment of degree of <b>Bachelor of Engineering in Information Technology</b> is an authentic record of our own work carried out under the supervision and guidance of <b>Mr. Vikas Wankhede, Lecturer</b> in <b>Department of Information Technology</b>, Institute of Engineering and Technology, Devi Ahilya Vishwavidyalaya, Indore.
</p>

<p style="text-align: justify; line-height: 1.9; font-size: 16px;">
We are fully responsible for the matter embodied in this project in case of any discrepancy found in the project and the project has not been submitted for the award of any other degree.
</p>

<br><br>

<p style="font-size: 16px;"><b>Place: Indore (M.P.)</b></p>

<br><br>

<table width="100%" style="border: none; border-collapse: collapse;">
  <tr style="border: none;">
    <td style="border: none; width: 40%;"></td>
    <td style="border: none; text-align: right; width: 60%; font-size: 16px; line-height: 2.2;">
      ____________________________<br>
      <b>Anuj Pratap Singh (23I7116)</b><br><br>
      ____________________________<br>
      <b>Hari Om Pandey (23I7134)</b><br><br>
      ____________________________<br>
      <b>Hariom Patidar (23I7135)</b>
    </td>
  </tr>
</table>

<br><br><br>

<div align="center">(iii)</div>

<div style="page-break-before: always;"></div>

<div align="center">

<br><br>

## SELF-DECLARATION OF PLAGIARISM REPORT

<br><br>

</div>

<p style="text-align: justify; line-height: 1.9; font-size: 16px;">
The project report entitled <b>“CalmSpace: An AI-Powered Mental Wellness Platform”</b> submitted by <b>Anuj Pratap Singh (23I7116)</b>, <b>Hari Om Pandey (23I7134)</b>, and <b>Hariom Patidar (23I7135)</b> in partial fulfillment of the requirement for the award of the degree of <b>B.E. in Information Technology</b> has been checked for plagiarism using a standard plagiarism detection tool.
</p>

<p style="text-align: justify; line-height: 1.9; font-size: 16px;">
The similarity index of the report is <b>4%</b>, which is strictly within the permissible limit as per institute/university norms.
</p>

<p style="font-size: 16px;">I hereby declare that:</p>

<ul style="font-size: 16px; line-height: 1.8;">
  <li>The work submitted is original and has not been copied from any source without proper citation.</li>
  <li>All referenced materials have been duly acknowledged.</li>
  <li>In case of any discrepancy found in future, I shall be solely responsible for the same.</li>
</ul>

<br><br>

<p style="font-size: 16px; font-weight: bold;">Signature of Student(s):</p>

<br>

<p style="font-size: 16px; line-height: 2.2;">
1. _________________________________ <b>Anuj Pratap Singh (23I7116)</b><br>
2. _________________________________ <b>Hari Om Pandey (23I7134)</b><br>
3. _________________________________ <b>Hariom Patidar (23I7135)</b>
</p>

<br><br><br>

<div align="center">(iv)</div>

<div style="page-break-before: always;"></div>

<div align="center">

<br><br>

## ACKNOWLEDGEMENTS

<br><br>

</div>

<p style="text-align: justify; line-height: 1.85; font-size: 15.5px;">
We would like to express our sincere gratitude to our <b>project guide Mr. Vikas Wankhede, Lecturer</b>, for providing invaluable guidance, constructive suggestions, and technical feedback during the development, testing, and documentation of <b>CalmSpace: An AI-Powered Mental Wellness Platform</b>. His mentorship helped us organize the project requirements, design the decoupled MERN and Firebase architecture, and understand the critical necessity of zero-bandwidth procedural audio synthesis and resilient AI fallback mechanisms.
</p>

<p style="text-align: justify; line-height: 1.85; font-size: 15.5px;">
We are immensely thankful to the <b>Head of the Department of Information Technology Dr. Hemant Makwana</b> for supporting the academic project process, granting access to computational resources, and providing an inspiring department environment in which the project could be developed.
</p>

<p style="text-align: justify; line-height: 1.85; font-size: 15.5px;">
We also express our deepest gratitude to the <b>Director Dr. Pratosh Bansal</b> and the <b>Institute of Engineering & Technology, Devi Ahilya Vishwavidyalaya</b>, for providing the institutional framework, laboratory facilities, and resources required for our engineering curriculum.
</p>

<p style="text-align: justify; line-height: 1.85; font-size: 15.5px;">
We would also like to thank our faculty members, classmates, family, and peers who provided suggestions and moral encouragement during the development phases. Finally, we express our gratitude to the open-source developer communities of React, Vite, Node.js, Express, Firebase Firestore, Google DeepMind (Gemini API), and the Web Audio API developers for their robust documentation and reliable developer tools.
</p>

<br><br><br><br><br><br><br>

<div align="center">(v)</div>

<div style="page-break-before: always;"></div>

<div align="center">

<br><br>

## ABSTRACT

<br><br>

</div>

<p style="text-align: justify; line-height: 1.8; font-size: 15px;">
<b>CalmSpace: An AI-Powered Mental Wellness Platform</b> is a full-stack, cloud-deployed digital mental health and mindfulness web application engineered to bridge the critical gap between escalating day-to-day emotional stress and accessible, non-clinical psychological self-care. In contemporary society, university students and early-career professionals encounter severe psychological strain, yet face insurmountable barriers to traditional clinical therapy due to prohibitive consultation fees, deep cultural stigma, and scheduling friction. CalmSpace unifies emotional tracking, cognitive journaling, generative conversational empathy, procedural sound therapy, guided breathwork, and behavioral gamification into one lightweight, barrier-free web application.
</p>

<p style="text-align: justify; line-height: 1.8; font-size: 15px;">
The application is implemented using a modern decoupled full-stack architecture. The frontend Single Page Application (SPA) is engineered using <b>React 18</b> and <b>Vite 5</b>, incorporating responsive glassmorphism aesthetic styling and reactive contextual state management. The backend is powered by <b>Node.js</b> and <b>Express.js</b>, providing modular RESTful APIs protected by stateless <b>JSON Web Token (JWT)</b> authentication and bcrypt password salting. <b>Firebase Firestore</b> serves as the cloud NoSQL document store, providing real-time multi-device synchronization for user accounts, mood timelines, reflective journals, daily wellness goals, and community peer affirmations.
</p>

<p style="text-align: justify; line-height: 1.8; font-size: 15px;">
To resolve high-bandwidth constraints and network vulnerabilities in remote environments, CalmSpace introduces two notable architectural innovations. First, an in-browser <b>Web Audio API procedural sound engine</b> mathematically synthesizes 16 distinct ambient soundscapes (including pink noise, brown noise, and 432Hz meditative tones) directly on client audio hardware, eliminating external audio streaming latency and server bandwidth costs. Second, CalmBot features a <b>3-layer resilient AI fallback architecture</b>: pairing <b>Google Gemini 3.5 Flash Lite</b> conversational empathy with client-side API failover and an offline 11-scenario heuristic rule engine with permanent crisis escalation (Tele-MANAS, KIRAN).
</p>

<p style="text-align: justify; line-height: 1.8; font-size: 15px;">
The project is deployed live with backend REST APIs and client builds hosted on <b>Render Linux Containers</b> connected to <b>Firebase Cloud Services</b>. The work demonstrates how modern cloud-native web architectures, generative artificial intelligence, and procedural audio synthesis can deliver high performance, privacy-respecting security, and compassionate daily self-care without financial or technical barriers.
</p>

<br><br><br>

<div align="center">(vi)</div>

<div style="page-break-before: always;"></div>

<div align="center">

<br><br>

## TABLE OF CONTENTS

<br><br>

</div>

| DESCRIPTION | Page No |
|:---|:---:|
| **Certificate** | **i** |
| **Recommendation** | **ii** |
| **Candidate Declaration** | **iii** |
| **Plagiarism Check report** | **iv** |
| **Acknowledgements** | **v** |
| **Abstract** | **vi** |

&nbsp;

| Chapter | Title | Page No |
|:---|:---|:---:|
| **Chapter 1** | **Introduction** | **1** |
| | 1.1 Overview and issues involved | 1 |
| | 1.2 Problem Definition | 2 |
| | 1.3 Proposed Solution | 3 |
| **Chapter 2** | **Literature Survey** | **6** |
| | 2.1 Existing Solutions | 6 |
| | 2.2 Methodology | 8 |
| **Chapter 3** | **Analysis & Design** | **11** |
| | 3.1 Software Requirements | 11 |
| | 3.2 Hardware Requirements | 14 |
| | 3.3 Analysis Diagrams | 15 |
| | 3.4 Design Diagrams | 18 |
| **Chapter 4** | **Implementation and Testing** | **21** |
| | 4.1 Database Design | 21 |
| | 4.2 Class Diagram & Component Explanation | 24 |
| | 4.3 Test Cases | 26 |
| **Chapter 5** | **Conclusion** | **31** |
| | 5.1 Conclusion | 31 |
| | 5.2 Achievements and Learning | 32 |
| | 5.3 Limitations | 33 |
| | 5.4 Future Enhancements | 34 |
| **References** | | **35** |
| **Appendix** | | **37** |

<div style="page-break-before: always;"></div>

# CHAPTER 1 — INTRODUCTION

## 1.1 Overview and Issues Involved

In contemporary engineering education and rapid modern urban living, mental health and emotional well-being have emerged as paramount personal and societal concerns. Young university students, software developers, and early-career professionals continuously encounter escalating academic workloads, hyper-competitive career demands, social isolation, and chronic lifestyle disruption. According to epidemiological assessments published by the World Health Organization (WHO, 2022), approximately one in four individuals globally experiences a mental health challenge during their lifetime.

In India alone, over 150 million citizens require active psychological support, yet the national therapist-to-patient ratio stands at a critically deficient 1:100,000. Despite this pervasive emotional distress, access to professional clinical care remains severely restricted. Private psychotherapy consultations in major cities typically cost between ₹1,500 and ₹4,000 per 50-minute session, making sustained professional help economically unviable for the vast majority of students. Furthermore, persistent cultural taboos and social stigma prevent individuals from openly seeking guidance.

When individuals attempt self-guided emotional care, they face a fragmented digital ecosystem: audio players for meditation, isolated diary apps for notes, unmoderated forums for advice, and rigid timer tools for breathing. Most commercial apps rely on exorbitant subscription paywalls ($70+/year) and require heavy mobile downloads.

From an engineering perspective, developing a comprehensive mental wellness platform entails complex technical requirements:

- **Zero-Bandwidth Procedural Audio Generation:** Synthesizing realistic ambient nature sounds and therapeutic frequencies directly on client audio hardware without streaming heavy multi-megabyte MP3 files.
- **Resilient, Multilingual Generative AI:** Delivering low-latency empathetic conversations supporting English, Hindi, and Hinglish with safety guardrails and graceful offline degradation.
- **Real-Time Multi-Device Data Synchronization:** Managing authenticated user sessions, mood logs, and community interactions without server bottlenecks.
- **Stateless, Privacy-Respecting Security:** Protecting sensitive psychological reflections with cryptographically signed tokens and salted password hashing.

<div style="page-break-before: always;"></div>

**CalmSpace** is engineered explicitly to unify these fragmented workflows into a high-performance, aesthetically refined, full-stack web application. It offers a barrier-free digital sanctuary where users can track moods, express reflections with immediate AI psychological insights, conduct guided breathwork, and listen to procedural soundscapes entirely within any modern browser.

## 1.2 Problem Definition

The core problem addressed by CalmSpace is the absence of a unified, free, transparent, and private digital platform tailored for evidence-informed mental wellness and daily self-care. Existing applications are fragmented, expensive, and dependent on proprietary mobile operating systems.

CalmSpace addresses these shortcomings through the following specific technical objectives:

- Provide secure user authentication supporting email/password with salted bcrypt hashing, Google OAuth, and anonymous guest exploration.
- Deliver an interactive daily mood tracker featuring a 5-tier emotional scale, contributing factor tags, and monthly calendar analytics.
- Provide an expressive thought journal supplemented by automated AI psychological sentiment analysis and clinical reflection guidance.
- Incorporate CalmBot, an empathetic multilingual conversational companion powered by Google Gemini with structured safety guardrails and offline fallback.
- Deliver evidence-based diaphragmatic breathing exercises (Box, 4-7-8, Calm, Energizing) paired with real-time SVG visual pacing animations.
- Procedurally synthesize 16 ambient soundscapes (pink noise, brown noise, 432Hz sine tones) using the browser native Web Audio API without audio file downloads.
- Implement a behavioral gamification engine featuring 13 clinical achievement badges and 5 progressive experience (XP) levels.
- Provide a real-time community affirmation wall and instant access to verified national crisis helplines (Tele-MANAS, KIRAN).

## 1.3 Proposed Solution

CalmSpace resolves user experience and architectural challenges by implementing a decoupled, cloud-native web architecture. The frontend Single Page Application (SPA) executes in the client's browser, communicating with the backend Express server via secure RESTful APIs and synchronizing real-time records via Firebase Cloud Firestore.

A notable technical innovation is the browser-native Web Audio API procedural synthesis engine, which mathematically calculates analog audio waveforms in real time, eliminating media CDN streaming bandwidth.

<div style="page-break-before: always;"></div>

\`\`\`
User interacts with CalmSpace Client (React 18 + Vite SPA on Web)
                     ↓
Axios issues asynchronous REST API request with JWT Bearer Token
                     ↓
Node.js & Express API Gateway validates token, CORS, and request schemas
                     ↓
Backend orchestrates business logic & delegates AI queries to Google Gemini API
                     ↓
Cloud Database Sync (Firebase Firestore) & Client-Side Web Audio Synthesis
                     ↓
Structured JSON Response returned & React Context updates Client DOM / Awards XP
\`\`\`

<div align="center"><i>Figure 1.1: CalmSpace Simplified Request and Response Architectural Flow</i></div>

### Main Functionalities of CalmSpace:

- **Account Management:** Registration, login, Google OAuth, guest mode, and stateless JWT token issuance.
- **Mood Tracking Studio:** 5-tier emotional rating, multi-factor attribution, streak counter, and monthly calendar distribution.
- **Mindful Journal with AI Insights:** Guided prompt starters, word count metrics, and Gemini-powered sentiment evaluation.
- **CalmBot Empathetic AI Companion:** Contextual dialogue supporting English, Hindi, and Hinglish with a 3-layer offline fallback.
- **Guided Breathing Visualizer:** Dynamic SVG circular visual timers for Box, 4-7-8, Calm, and Energizing breathwork.
- **Procedural Ambient Soundscapes:** 16 runtime-synthesized nature, meditative, and noise soundscapes via Web Audio API.
- **Gamification Engine:** 13 clinical achievement badges and 5 XP levels reinforcing daily wellness habits.
- **Therapeutic Grounding Mini-Games:** EMDR bilateral stimulation, thought bubble popping, and gratitude gardens.
- **Community Support Wall:** Real-time peer affirmation board paired with emergency crisis helpline listings.

<div style="page-break-before: always;"></div>

### Why the Proposed Solution Is Useful:

The primary advantage of CalmSpace is complete workflow integration and the total elimination of financial and technical barriers. Rather than forcing users to juggle separate paid subscriptions, heavy mobile app installations, and fragmented single-purpose utilities, CalmSpace consolidates cognitive journaling, emotional check-ins, physiological regulation, and conversational empathy into a unified, lightweight web application.

Furthermore, because CalmSpace is deployed across containerized cloud infrastructure on Render and powered by Firebase Firestore, it provides low-latency, cross-platform access from any smartphone, tablet, or desktop computer running a standard browser. Its zero-bandwidth procedural audio engine ensures that users in bandwidth-constrained environments can enjoy soothing soundscapes without consuming data quotas.

Crucially, CalmSpace addresses the unique socio-cultural needs of Indian youth by providing native bilingual and Hinglish empathetic conversation through CalmBot, while maintaining rigorous safety guardrails that permanently feature verified government crisis helplines (Tele-MANAS and KIRAN).

<div style="page-break-before: always;"></div>

# CHAPTER 2 — LITERATURE SURVEY

## 2.1 Existing Solutions

To establish a solid technical and psychological foundation for CalmSpace, an analysis of leading global and domestic mental health and mindfulness platforms was conducted:

### Headspace
Headspace is a commercial mindfulness and meditation platform offering audio courses, guided meditations, and sleep aids. While highly polished and clinically validated, Headspace relies exclusively on expensive recurring subscriptions (approximately $70/year), requires native smartphone installation, and focuses primarily on passive audio listening rather than interactive cognitive journaling or generative conversational dialogue.

### Calm
Calm emphasizes sleep stories, nature sound tracks, and guided mindfulness sessions. However, Calm depends heavily on high-bandwidth audio streaming, which presents challenges in bandwidth-constrained environments. It lacks conversational therapeutic tools, does not provide contextual sentiment analysis on user writing, and restricts almost all meaningful content behind paywalls.

### Wysa
Wysa is an AI conversational agent utilizing Cognitive Behavioral Therapy (CBT) techniques. While effective for subclinical anxiety, Wysa's conversational capabilities are constrained by rigid rule-based trees in its free tier, with generative capabilities gated behind premium subscriptions. Furthermore, it operates primarily as a mobile application and lacks procedural ambient soundscapes, community wall interaction, and multi-factor mood calendar visualization.

### Woebot
Woebot provides structured CBT micro-interventions through a chat interface. It utilizes decision-tree conversational formats rather than flexible Large Language Models, which limits its ability to engage with natural linguistic expressions, particularly multi-lingual Indian contexts (Hindi and Hinglish). It does not incorporate breathing visualizers, sound synthesis, or integrated habit tracking.

<div style="page-break-before: always;"></div>

### BetterHelp
BetterHelp is a leading tele-therapy platform connecting individuals to licensed human therapists. While providing clinical-grade care, it requires substantial financial investment (₹20,000–₹35,000 per month), scheduling overhead, and continuous identity disclosure. It cannot provide immediate 24/7 micro-interventions or free daily habit maintenance.

## Comparison and Identified Gap

| Platform | Main Strength | Difference / Gap relative to CalmSpace |
|:---|:---|:---|
| **Headspace** | Guided audio courses & structured meditation | High subscription cost; no AI conversational companion; no expressive journal analysis. |
| **Calm** | High-production audio & sleep stories | Heavy streaming bandwidth required; aggressive paywall; no interactive CBT thought reframing. |
| **Wysa** | CBT-based guided journaling & chat | Rigid decision trees on free tier; mobile app dependency; no procedural sound synthesis. |
| **Woebot** | Structured clinical CBT exercises | English-only; lack of contextual linguistic adaptability; lacks comprehensive wellness tooling. |
| **BetterHelp** | Direct access to licensed clinicians | Extremely expensive; scheduling delays; not suited for continuous daily micro-habits. |

**The Identified Gap:** There exists an acute demand for a focused, high-performance, barrier-free mental wellness web application tailored specifically for daily self-care. CalmSpace bridges this gap by combining modular mood tracking, expressive AI journaling, bilingual empathetic conversation via Gemini, zero-bandwidth procedural soundscapes, and habit gamification into one unified platform.

## 2.2 Methodology

The development of CalmSpace followed an iterative full-stack engineering lifecycle. User journeys were decomposed into modular frontend views, backend REST endpoints, and cloud database schemas. The implementation progressed through structured engineering stages:

1. **Requirement Identification:** Analyzing cognitive behavioral therapy methods, breathing patterns, and user personas.

<div style="page-break-before: always;"></div>

2. **System Architecture:** Decoupling the client-side presentation layer from Express server logic, Firestore cloud database, and external Gemini AI services.
3. **Frontend Development:** Assembling responsive React components using glassmorphism styling and binding state via React Context providers.
4. **Backend Development:** Creating Node.js and Express routes, controllers, and security middleware for authentication, chat, and sentiment analysis.
5. **Database Integration:** Modeling document collections on Firebase Cloud Firestore with optimistic client-side caching.
6. **Procedural Audio Engineering:** Programming Web Audio API oscillators, biquad filters, and mathematical noise generators for zero-bandwidth soundscapes.
7. **Testing & Cloud Deployment:** Executing functional verification test cases and deploying the full-stack system on Render Linux containers.

### Concepts Used in CalmSpace:

| Concept | Explanation in CalmSpace |
|:---|:---|
| **Client-Server Architecture** | The browser executes the React client; the backend handles authentication, AI coordination, and business logic. |
| **RESTful APIs** | Standardized HTTP endpoints ('GET', 'POST', 'PUT', 'DELETE') allow client-side Axios instances to interact with backend resources. |
| **Stateless JWT Auth** | Tokens signed with HMAC-SHA256 authenticate user requests in-memory via middleware without storing session state in the database. |
| **NoSQL Cloud Storage** | Firebase Firestore stores document collections (Users, Moods, Journals, Goals, Community) with real-time listeners. |
| **Generative AI (LLMs)** | Google Gemini 3.5 Flash Lite provides contextual empathetic dialogue and psychological sentiment analysis. |
| **Procedural Audio Synthesis** | Browser Web Audio API oscillators and noise buffers synthesize analog soundscapes without downloading audio files. |
| **Behavioral Gamification** | BJ Fogg Behavior Model mechanics awarding XP and unlocking 13 milestone badges to reinforce daily self-care habits. |

<div style="page-break-before: always;"></div>

### Development and Validation Approach:

Testing was executed through functional test suites covering user registration, Google OAuth, JWT authentication, mood logging, calendar streak computation, mindful journaling with Gemini sentiment evaluation, CalmBot conversational dialogue in English and Hinglish, breathing visualizer cycles, procedural soundscape synthesis, goal management, community wall updates, and gamification badge unlocks.

To guarantee high system resilience, the 3-layer AI fallback mechanism was explicitly verified by simulating backend server outages and confirming that client-side direct API requests and local 11-scenario heuristic rule engines activated seamlessly without interrupting the user experience. The system was validated across both local development environments and production cloud hosting on Render.

<div style="page-break-before: always;"></div>

<div align="center">

<br><br><br><br><br><br><br><br>

# CHAPTER 3

<br>

# ANALYSIS & DESIGN

<br><br><br><br><br><br><br><br>

</div>

<div style="page-break-before: always;"></div>

# ANALYSIS & DESIGN

## 3.1 Software Requirements

### 3.1.1 Technologies and Tools

| Technology / Tool | Purpose | Reason for use |
|:---|:---|:---|
| **React.js (v18)** | Frontend UI | Component-based Single Page Application (SPA) architecture providing reactive DOM updates and smooth page transitions. |
| **Vite (v5)** | Build Tool | Next-generation frontend tooling offering instant Hot Module Replacement (HMR) and optimized production asset bundling. |
| **JavaScript (ES6+)** | Primary Language | Universal language allowing seamless code logic across frontend React components and backend Node.js runtimes. |
| **Node.js (v20)** | Backend Runtime | Asynchronous, non-blocking JavaScript runtime capable of handling concurrent I/O requests efficiently. |
| **Express.js (v5)** | Backend Framework | Minimalist web framework providing routing, controller separation, and middleware chaining for REST APIs. |
| **Firebase Firestore** | Cloud Database | Fully managed cloud NoSQL database offering real-time data sync and scalable document storage for user records. |
| **Firebase Auth** | Auth Provider | Enables secure Google OAuth authentication and seamless anonymous guest identity management. |
| **Google Gemini AI** | Generative AI | Powers CalmBot and automated journal sentiment analysis via the Gemini 3.5 Flash Lite large language model. |

<div style="page-break-before: always;"></div>

| Technology / Tool | Purpose | Reason for use |
|:---|:---|:---|
| **Web Audio API** | Procedural Sound | Hardware-accelerated native audio graph generating nature sounds and meditative tones without audio file downloads. |
| **jsonwebtoken** | Stateless Auth | Provides cryptographically signed bearer tokens for securing protected REST endpoints. |
| **bcryptjs** | Password Security | Applies cryptographic one-way salted hashing (10 rounds) to safeguard stored user passwords. |
| **Render** | Cloud Deployment | Hosts the containerized Node.js API server and client application with automatic CI/CD deployment. |
| **Git / GitHub** | Version Control | Tracks source code changes and connects directly to cloud deployment webhooks. |

### 3.1.2 Functional Requirements Summary

- **FR-01:** The system shall allow users to register with email/password, log in, authenticate via Google OAuth, or explore as a guest.
- **FR-02:** The system shall allow users to log daily moods on a 5-point scale, select influencing factors, and track streaks on a calendar.
- **FR-03:** The system shall provide a mindful journal and analyze reflection text using Google Gemini to return sentiment and clinical suggestions.
- **FR-04:** The system shall provide CalmBot, an empathetic conversational companion supporting English, Hindi, and Hinglish with offline fallback.
- **FR-05:** The system shall support four guided breathing exercises (Box, 4-7-8, Calm, Energizing) with animated visual scale pacing.
- **FR-06:** The system shall procedurally synthesize 16 distinct ambient soundscapes via the browser Web Audio API.
- **FR-07:** The system shall award experience points (XP), advance user levels (1–5), and unlock 13 achievement badges.
- **FR-08:** The system shall allow users to create, monitor, and mark daily wellness intentions with streak tracking.
- **FR-09:** The system shall provide a real-time community support wall for peer affirmations and display verified national crisis helplines.
- **FR-10:** The system shall provide four interactive grounding mini-games for anxiety reduction.

<div style="page-break-before: always;"></div>

### 3.1.3 Non-Functional Requirements Summary

- **Security:** All passwords must be salted and hashed via bcrypt (10 rounds). Authentication must use signed JWT tokens with 7-day expiration. Sensitive API keys must be isolated in server environment variables.
- **Performance:** Client routes must render in under 1 second using Vite SPA bundling; procedural audio must synthesize with sub-50ms latency without buffering.
- **Reliability:** The application must implement a 3-layer AI fallback ensuring that conversational support and sentiment analysis continue even during remote API outages.
- **Cross-Browser Usability:** The user interface must be fully responsive across desktop, tablet, and mobile browsers with complete dark mode aesthetic support.
- **Maintainability:** Strict separation of concerns between presentation components, state contexts, API controllers, and procedural audio modules.

## 3.2 Hardware Requirements

Because CalmSpace is a cloud-hosted web application, client-side hardware requirements are minimal. Any device equipped with a modern web browser and audio output can access the application.

| Hardware Component | Purpose / Requirement |
|:---|:---|
| **Client Machine** | Laptop, desktop, tablet, or smartphone running a modern web browser (Chrome, Edge, Firefox, Safari). |
| **Internet Connection** | Standard broadband or 4G/5G mobile connection (minimum 512 Kbps; zero audio bandwidth required for soundscapes). |
| **Display Resolution** | Responsive across standard resolutions from 360x640 (mobile) up to 1920x1080 (Full HD desktop). |
| **Audio Output** | Speakers or headphones for listening to procedural soundscapes and achievement chimes. |
| **Development Environment** | PC with dual-core processor, minimum 8GB RAM, 256GB SSD, running Node.js v18+ and code editors (VS Code). |

<div style="page-break-before: always;"></div>

## 3.3 Analysis Diagrams

### 3.3.1 Use Case Model

The primary actor classes in CalmSpace are **Visitor / Guest User**, **Registered User**, **Wellness Participant**, and **Administrator**. Figure 3.1 illustrates the textual use-case overview by actor hierarchy.

\`\`\`
Visitor / Guest User: Browse Landing / Test Breathing Timer / Test Soundscapes / Guest Login
                                      ↓
Registered User: Authenticate / Log Daily Mood / Write Journal / Chat with CalmBot
                                      ↓
Wellness Participant: Diaphragmatic Breathwork / Ambient Audio / Grounding Mini-Games
                                      ↓
Community Member: Post Mindful Affirmations / View Helplines / Track XP & Badges
                                      ↓
Administrator: Monitor Server Health / Inspect System Metrics & API Uptime
\`\`\`

<div align="center"><i>Figure 3.1: Textual Use-Case Overview by Actor Hierarchy</i></div>

<div style="page-break-before: always;"></div>

### 3.3.2 Use Case Descriptions (Rational Unified Process Style)

| Use Case ID | Primary Actor | Preconditions | Main Success Flow | Alternate / Failure Flow |
|:---|:---|:---|:---|:---|
| **UC-01:<br>Register & Auth** | Visitor | User has valid email or Google account. | Submit credentials → bcrypt hashes password → JWT issued → dashboard opens. | Invalid email or short password displays validation error. |
| **UC-02:<br>User Login** | Registered User | Account exists with verified credentials. | Submit email/password → bcrypt verifies hash → JWT issued → user state updated. | Wrong password returns HTTP 401; user notified. |
| **UC-03:<br>Log Mood** | Registered User | User authenticated. | Select mood rating (1–5) and factor tags → saved to Firestore → +50 XP awarded. | Offline: cached in localStorage; syncs when online. |
| **UC-04:<br>Mindful Journal** | Registered User | User authenticated. | Submit reflection text → Gemini evaluates sentiment & themes → saved to cloud. | API timeout: activates Layer 3 client-side NLP lexicon. |
| **UC-05:<br>CalmBot Chat** | Registered User | User authenticated. | Send message → Express forwards to Gemini → bot responds with empathy → +20 XP. | API disconnect: activates client-side 11-scenario engine. |
| **UC-06:<br>Guided Breathing** | Visitor / User | Browser Web Audio active. | Select pattern (Box 4-4-4-4) → SVG visual circle guides breath → +100 XP awarded. | User stops session early; partial duration logged. |
| **UC-07:<br>Synthesize Audio** | Visitor / User | AudioContext permitted. | Select track (432Hz Bowl) → Web Audio starts oscillators/noise → audio streams. | Autoplay blocked: prompts one-click audio resume button. |

<div style="page-break-before: always;"></div>

| Use Case ID | Primary Actor | Preconditions | Main Success Flow | Alternate / Failure Flow |
|:---|:---|:---|:---|:---|
| **UC-08:<br>Community Wall** | Registered User | User authenticated. | Submit affirmation → validated → appears in real-time Firestore peer feed. | Empty text or abusive terms blocked by filter. |
| **UC-09:<br>Gamification Badges** | Registered User | Wellness action completed. | Action adds XP → system checks badge criteria → celebration toast + audio chime. | Max level reached (Zen Master); extra XP accumulates. |

## 3.4 Design Diagrams

### 3.4.1 Architecture Diagram and System Overview

CalmSpace follows a clean three-tier client-server architecture with hardware-accelerated audio synthesis and external AI orchestration. The browser renders the React application, which issues asynchronous REST calls to the Express API through Axios.

\`\`\`
Client Tier: React 18 + Vite SPA with Web Audio API Procedural Engine (Hosted on Render)
                                  ↓  HTTPS REST API Requests
Application Tier: Node.js + Express.js API Gateway (Containerized on Render)
                                  ↓  Internal Middleware / JWT Validation / Business Controllers
Data Tier: Firebase Cloud Firestore Managed NoSQL Document Cluster
                                  ↓  External Third-Party Cloud Integrations
Services: Google Gemini 3.5 Flash Lite API (Conversational AI & Sentiment Analysis)
\`\`\`

<div align="center"><i>Figure 3.2: CalmSpace Layered System Architecture Diagram</i></div>

<div style="page-break-before: always;"></div>

### 3.4.2 Sequence Diagrams

Sequence diagrams illustrate the temporal sequence of interactions between system actors, client components, backend controllers, and cloud database services.

\`\`\`
User submits email & password on React login form
                       ↓
Axios dispatches POST request to '/api/auth/login'
                       ↓
Express backend intercepts request & queries user record from Firestore
                       ↓
Bcrypt compares candidate password with salted database hash (10 rounds)
                       ↓
Server signs 7-day JWT bearer token with user credentials and claims
                       ↓
Response returned & client updates AuthContext to render personalized Dashboard
\`\`\`

<div align="center"><i>Figure 3.3: CalmSpace User Authentication Sequence Flow</i></div>

\`\`\`
User sends message to CalmBot AI companion
                       ↓
Layer 1: Express forwards prompt to Google Gemini 3.5 Flash Lite API
                       ↓
Layer 2 (Failover): If backend times out, client attempts direct Gemini API query
                       ↓
Layer 3 (Offline): If network offline, local 11-scenario heuristic engine responds
                       ↓
Empathetic advice displayed in chat bubble & +20 XP awarded to user
\`\`\`

<div align="center"><i>Figure 3.4: CalmBot Resilient Conversational AI Sequence Flow</i></div>

<div style="page-break-before: always;"></div>

# CHAPTER 4 — IMPLEMENTATION AND TESTING

## 4.1 Database Design

CalmSpace utilizes **Google Cloud Firestore** as its primary cloud NoSQL database, structured through modular document collections and sub-collections. The schema supports user accounts, daily mood records, reflective journal entries, conversational chat threads, wellness goals, community affirmations, and gamification state.

### 4.1.1 Conceptual Entities and Relationships

| Entity / Collection | Purpose | Conceptual Relationship |
|:---|:---|:---|
| **User** | Stores identity, login credentials, role, and creation metadata. | 1 User owns 1 Profile; 1 User logs many Moods, Journals, Goals. |
| **MoodEntry** | Stores daily emotional rating (1–5), factor tags, and notes. | Belongs to 1 User; indexed uniquely by date string (YYYY-MM-DD). |
| **JournalEntry** | Captures reflective thought text and AI sentiment insights. | Belongs to 1 User; contains embedded sentiment analysis object. |
| **ChatSession** | Tracks conversational turn history for CalmBot context. | Belongs to 1 User; maintains array of message objects. |
| **Goal** | Stores personal wellness intentions, priority, and streak days. | Belongs to 1 User; updated daily for habit consistency. |
| **CommunityPost** | Stores peer affirmations shared on the community support wall. | Authored by 1 User; visible globally to all community members. |
| **GamificationData** | Tracks accumulated XP, level (1–5), and earned badge IDs. | 1-to-1 relationship with User; updated on wellness completions. |

<div style="page-break-before: always;"></div>

\`\`\`
User 1 ———— 1 Profile
         ↓
User 1 ———— Many MoodEntries (Indexed by Date)
         ↓
User 1 ———— Many JournalEntries (With AI Sentiment Analysis)
         ↓
User 1 ———— Many Wellness Goals (With Streaks)
         ↓
User 1 ———— 1 Gamification Record (XP, Level 1–5, 13 Badges)
         ↓
User Many ———— Many Community Affirmations
\`\`\`

<div align="center"><i>Figure 4.1: Conceptual ER Relationship Summary</i></div>

### 4.1.2 Data Validation and Integrity

- **Password Security:** Plaintext passwords are never stored; they are hashed via bcrypt using 10 salt rounds before saving.
- **Firestore Security Rules:** Access constraints ensure that authenticated users can only read and mutate their own private documents ('request.auth.uid == resource.data.userId').
- **Optimistic Concurrency & Offline Caching:** Client-side state updates immediately upon user action and caches to localStorage, synchronizing with Firestore in the background.
- **Idempotent Mood Logging:** Document IDs formatted as 'userId_YYYY-MM-DD' ensure that users cannot duplicate daily check-ins on the same calendar date.

## 4.2 Class Diagram and Component Explanation

CalmSpace is implemented across a decoupled architecture: React functional components and Context providers on the frontend; Express controllers, authentication middleware, and service modules on the backend.

<div style="page-break-before: always;"></div>

| Component / Module | Responsibility | Input / Output |
|:---|:---|:---|
| **React Pages & UI** | Render user views, navbar, mood calendar, journal inputs, and breath visualizer. | User interaction → Context state updates and Axios API dispatches. |
| **GamificationContext** | Maintains cumulative XP, calculates levels (1–5), and unlocks 13 milestone badges. | Action events → State update and major pentatonic audio chimes. |
| **SoundscapeEngine** | Procedurally synthesizes 16 ambient soundscapes using native Web Audio API graph. | Soundscape ID & volume → Hardware-synthesized analog audio output. |
| **Auth Middleware** | Validates incoming JWT bearer tokens in HTTP authorization headers. | 'req.headers.authorization' → Verified 'req.user' claims. |
| **AuthController** | Manages user registration, login verification, and stateless JWT token issuance. | Email/password inputs → Signed JWT bearer tokens and user profile objects. |
| **GeminiService** | Orchestrates Google Gemini 3.5 Flash Lite for CalmBot and journal sentiment analysis. | Psychological system prompt + user text → Empathetic response & sentiment scores. |
| **BreathingEngine** | Controls dynamic SVG circular timers for 4 clinical breathwork patterns. | Selected pattern & duration → Paced visual expansion and contraction. |

## 4.3 Test Cases

The following test cases describe the functional testing baseline conducted across the deployed application on Render:

<div style="page-break-before: always;"></div>

| Test ID | Feature / Scenario | Test Input / Action | Expected Result | Result |
|:---|:---|:---|:---|:---:|
| **TC-01** | User Registration | Submit valid user name, email, and password. | User created; password hashed via bcrypt; JWT issued. | **PASS** |
| **TC-02** | Invalid Registration | Enter invalid email or password &lt; 6 characters. | Validation rejects submission; error alert displayed. | **PASS** |
| **TC-03** | Login Success | Enter valid email and correct password. | JWT issued; authentication state populated; dashboard opens. | **PASS** |
| **TC-04** | Login Failure | Enter incorrect password for existing account. | HTTP 401 returned; "Invalid credentials" alert shown. | **PASS** |
| **TC-05** | Guest Exploration | Click "Continue as Guest" on landing view. | Anonymous session instantiated; local state accessible. | **PASS** |
| **TC-06** | Mood Logging | Select mood "Good", factor "Sleep", add note. | Record saved to Firestore; calendar updates; +50 XP. | **PASS** |
| **TC-07** | Streak Calculation | Log mood across consecutive calendar days. | Streak counter increments correctly without gaps. | **PASS** |
| **TC-08** | Journal Sentiment | Submit reflective writing and click "Analyze". | Gemini returns sentiment, positivity %, and insight card. | **PASS** |
| **TC-09** | CalmBot Chat | Send: "Mujhe exam ki bohot tension hai". | Bot returns empathetic advice in Hinglish; +20 XP. | **PASS** |
| **TC-10** | Offline Fallback | Disconnect backend API; send chat message. | Local 11-scenario engine delivers therapeutic answer. | **PASS** |
| **TC-11** | Breathing Timer | Select Box Breathing (4-4-4-4) and click Start. | SVG circle scales smoothly through inhale/hold/exhale. | **PASS** |

<div style="page-break-before: always;"></div>

| Test ID | Feature / Scenario | Test Input / Action | Expected Result | Result |
|:---|:---|:---|:---|:---:|
| **TC-12** | Soundscape Audio | Select "Tibetan Bowl 432Hz" and set volume. | Web Audio oscillators synthesize pure 432Hz sine tone. | **PASS** |
| **TC-13** | Badge Unlock | Complete 7th consecutive daily mood check-in. | "Weekly Zen Master" unlocks; pentatonic chime sounds. | **PASS** |
| **TC-14** | Community Post | Submit positive affirmation to support wall. | Affirmation stored in Firestore and visible instantly. | **PASS** |

## Testing Techniques Applied:

- **Positive Testing:** Submitting valid credentials, mood check-ins, journal reflections, and audio commands to confirm normal expected workflows execute cleanly.
- **Negative Testing:** Submitting invalid passwords, short phrases, malformed tokens, and unauthorized endpoints to verify robust error handling.
- **Integration Testing:** Verifying end-to-end communication between the React frontend, Express backend, Firebase Firestore, and Google Gemini AI services.
- **Resilience & Offline Testing:** Simulating network dropouts to verify that Layer 2 client-direct and Layer 3 local heuristic engines activate seamlessly without app crashes.

<div style="page-break-before: always;"></div>

# CHAPTER 5 — CONCLUSION

## 5.1 Conclusion

**CalmSpace** demonstrates the end-to-end engineering of a full-stack, cloud-native mental wellness web platform built upon the modern decoupled web architecture. The project successfully unifies daily mood tracking, expressive cognitive journaling, generative conversational empathy, evidence-based breathwork, hardware-synthesized procedural soundscapes, and behavioral gamification into a single responsive web application.

By replacing heavy audio media streaming with native Web Audio API mathematical sound synthesis, the platform achieves zero audio bandwidth overhead while delivering soothing therapeutic soundscapes. Implementing a 3-layer resilient AI fallback ensures that users receive continuous emotional support even during network instability. Decoupling the frontend SPA from the Express backend and utilizing Firebase Firestore delivers optimal performance, horizontal scalability, and low-latency interaction for all users without paywalls or app store friction.

## 5.2 Achievements and Learning

- Engineered a full-stack Single Page Application (SPA) utilizing React 18, Vite 5, and responsive glassmorphism UI principles.
- Implemented secure, stateless authentication using JSON Web Tokens (JWT), role-based middleware, and bcrypt password hashing.
- Designed modular NoSQL collections on Firebase Firestore linking users, mood entries, journals, goals, and community posts.
- Engineered a procedural soundscape engine leveraging the browser native Web Audio API, generating 16 distinct nature and meditative tracks.
- Integrated Google Gemini 3.5 Flash Lite with custom psychological prompt engineering supporting English, Hindi, and Hinglish dialogue.
- Architected a robust 3-layer AI failover mechanism guaranteeing uninterrupted conversational assistance during network severance.
- Implemented a clinically anchored gamification system featuring 13 achievement badges and 5 level tiers based on the BJ Fogg Behavior Model.
- Gained hands-on DevOps experience configuring production cloud deployments on Render with environment variable management.

<div style="page-break-before: always;"></div>

## 5.3 Limitations

- **Non-Clinical Scope:** CalmSpace is engineered for preventative self-care and emotional regulation; it cannot diagnose psychological disorders or replace licensed clinical psychotherapy.
- **Network Dependency for Generative AI:** While basic fallback scenarios execute offline, optimal conversational nuance and personalized sentiment insights require internet connectivity to reach the Gemini API.
- **Browser Autoplay Policies:** Modern browser security standards require an initial user click gesture before the Web Audio API context can begin sound playback.
- **Subjective Metric Dependence:** Emotional tracking depends on self-reported user inputs rather than objective real-time physiological markers (such as heart-rate variability).

## 5.4 Future Enhancements

- **Professional Teletherapy Integration:** In-app appointment booking and secure video conferencing with certified Indian clinical psychologists and counselors.
- **Proactive Crisis Pattern Detection:** Advanced natural language analysis to detect acute distress patterns in real time and automatically trigger emergency contact alerts.
- **Progressive Web App (PWA):** Service worker caching and offline manifest to allow native mobile installation and offline functionality on iOS and Android.
- **Biometric Wearable Integration:** Connecting with Google Health Connect and Apple HealthKit to correlate heart rate, sleep duration, and activity levels with reported mood trends.
- **Predictive Wellness Analytics:** Machine learning algorithms analyzing longitudinal mood and journaling data to forecast stress cycles and suggest proactive interventions.

<div style="page-break-before: always;"></div>

# REFERENCES

[1] A. Weil, *Spontaneous Happiness: A New Way to Emotional Well-Being*, 1st ed. New York, NY, USA: Little, Brown and Company, 2015.

[2] M. E. P. Seligman, *Flourish: A Visionary New Understanding of Happiness and Well-being*, 1st ed. New York, NY, USA: Free Press, 2011.

[3] F. Shapiro, *Eye Movement Desensitization and Reprocessing (EMDR) Therapy: Basic Principles, Protocols, and Procedures*, 3rd ed. New York, NY, USA: Guilford Press, 2018.

[4] B. J. Fogg, "A behavior model for persuasive design," in *Proceedings of the 4th International Conference on Persuasive Technology*, ACM, 2009, pp. 1–7.

[5] J. Linardon, M. Fuller-Tyszkiewicz, and D. Messer, "The efficacy of app-supported smartphone interventions for mental health problems: a meta-analysis of randomized controlled trials," *World Psychiatry*, vol. 19, no. 3, pp. 325–336, Oct. 2020.

[6] M. D. Lieberman, N. I. Eisenberger, M. J. Crockett, S. M. Tom, J. H. Pfeifer, and B. M. Way, "Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli," *Psychological Science*, vol. 18, no. 5, pp. 421–428, May 2007.

[7] R. F. Voss and J. Clarke, "1/f noise in music: Music from 1/f noise," *Journal of the Acoustical Society of America*, vol. 63, no. 1, pp. 258–263, Jan. 1978.

[8] World Health Organization, "World Mental Health Report: Transforming Mental Health for All," WHO Guidelines Approved by the Guidelines Review Committee, Geneva, Jun. 2022.

[9] M. Jones, J. Bradley, and N. Sakimura, "JSON Web Token (JWT)," Internet Engineering Task Force (IETF), RFC 7519, May 2015.

[10] Meta Open Source, "React Documentation: The Library for Web Interfaces," https://react.dev/ (accessed Nov. 2026).

[11] Vite Core Team, "Vite: Next Generation Frontend Tooling Guide," https://vite.dev/ (accessed Nov. 2026).

[12] OpenJS Foundation, "Node.js Documentation," https://nodejs.org/docs/ (accessed Nov. 2026).

<div style="page-break-before: always;"></div>

[13] OpenJS Foundation, "Express.js Documentation," https://expressjs.com/ (accessed Nov. 2026).

[14] Google LLC, "Cloud Firestore Documentation & Guides," https://firebase.google.com/docs/firestore (accessed Nov. 2026).

[15] Google DeepMind, "Google Gemini API Developer Documentation," https://ai.google.dev/ (accessed Nov. 2026).

[16] Mozilla Developer Network, "Web Audio API Specification & MDN Reference," https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API (accessed Nov. 2026).

[17] Render Services Inc., "Render Web Services Documentation," https://render.com/docs (accessed Nov. 2026).

[18] Ministry of Health & Family Welfare, "Tele-MANAS: National Tele Mental Health Programme of India," https://telemanas.mohfw.gov.in (accessed Nov. 2026).

<div style="page-break-before: always;"></div>

<div align="center">

<br><br><br><br><br><br><br><br>

# APPENDIX

<br><br><br><br><br><br><br><br>

</div>

<div style="page-break-before: always;"></div>

# APPENDIX

## A. List of Abbreviations

| Abbreviation | Meaning |
|:---|:---|
| **API** | Application Programming Interface |
| **CBT** | Cognitive Behavioral Therapy |
| **CDN** | Content Delivery Network |
| **CORS** | Cross-Origin Resource Sharing |
| **CRUD** | Create, Read, Update, Delete |
| **CSS** | Cascading Style Sheets |
| **DAVV** | Devi Ahilya Vishwavidyalaya |
| **DOM** | Document Object Model |
| **EMDR** | Eye Movement Desensitization and Reprocessing |
| **ER** | Entity-Relationship |
| **HMR** | Hot Module Replacement |
| **HTTP / HTTPS** | Hypertext Transfer Protocol / Secure Hypertext Transfer Protocol |
| **IET** | Institute of Engineering and Technology |
| **JSON** | JavaScript Object Notation |
| **JWT** | JSON Web Token |
| **LLM** | Large Language Model |
| **MVC** | Model-View-Controller |
| **NLP** | Natural Language Processing |
| **NoSQL** | Not Only Structured Query Language |
| **OAuth** | Open Authorization |
| **REST** | Representational State Transfer |
| **SDLC** | Software Development Life Cycle |
| **SPA** | Single Page Application |
| **SVG** | Scalable Vector Graphics |
| **UI / UX** | User Interface / User Experience |
| **WHO** | World Health Organization |
| **XP** | Experience Points |

<div style="page-break-before: always;"></div>

## B. Short User Manual

1. **Access Platform:** Open the deployed URL in any web browser: [https://calmspace-therapy-app.onrender.com](https://calmspace-therapy-app.onrender.com).
2. **Authentication:** Click "Sign In". Choose "Register" to create an account, sign in via Google OAuth, or click "Continue as Guest" for anonymous instant access.
3. **Daily Mood Tracking:** Open the Mood Tracker, select an emotional score (1–5) and factor tags, add an optional note, and click "Save Mood" to earn +50 XP.
4. **Mindful Journaling:** Navigate to Journal, enter reflective writing, and click "Analyze with AI" to receive real-time sentiment analysis and clinical suggestions.
5. **CalmBot Dialogue:** Open CalmBot, select a starter chip or type your thoughts in English, Hindi, or Hinglish for empathetic psychological guidance.
6. **Guided Breathing:** Open the Breathing Timer, choose between Box, 4-7-8, Calm, or Energizing patterns, and synchronize breaths with the expanding visual circle.
7. **Ambient Soundscapes:** Click the floating soundscape icon, select from 16 nature and meditative tracks (e.g. 432Hz bowl, rainfall), and adjust the volume.
8. **Wellness Goals:** Open the Goal Tracker to add daily intentions, mark completed habits, and maintain consecutive day streaks.
9. **Achievements & Badges:** Visit the Achievements screen to monitor XP level progression (1–5) and view unlocked mindfulness milestone badges.
10. **Crisis Helplines:** In urgent distress, access verified national emergency helplines permanently displayed on the platform: Tele-MANAS (14416) or KIRAN (1800-599-0019).

## C. Production Cloud Endpoints

- **Frontend Production (Render Web Service):** [https://calmspace-therapy-app.onrender.com](https://calmspace-therapy-app.onrender.com)
- **Backend REST API (Render Node Service):** [https://calmspace-therapy-app.onrender.com](https://calmspace-therapy-app.onrender.com)
- **API Gateway Root:** [https://calmspace-therapy-app.onrender.com/api](https://calmspace-therapy-app.onrender.com/api)
- **GitHub Repository:** [https://github.com/Anuj-pratap-singh-bhadauriya/CalmSpace_Therapy_App](https://github.com/Anuj-pratap-singh-bhadauriya/CalmSpace_Therapy_App)
`;

fs.writeFileSync(path.join(__dirname, 'CalmSpace_Project_Report.md'), md, 'utf8');
console.log('Successfully updated CalmSpace_Project_Report.md');
