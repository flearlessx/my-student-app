// My Study App - BCA Semester 1
// Content is bilingual. PYQ section is clearly separated from exam-practice questions.

const subjects = {
  "Fundamental of Computer": [
    "Introduction to Computer","Characteristics of Computer","Generations of Computer","Types of Computer",
    "Computer Hardware and Software","Input Devices","Output Devices","Memory and Storage",
    "Computer Network","Operating System","Internet and WWW"
  ],
  "C Language": [
    "Introduction to C","C Character Set","Delimiters","C Keywords","Identifiers","Constants",
    "Variables","Data Types","Declaration of Variables","Initializing Variables","Type Conversion",
    "Operators and Expressions","Decision Making Statements","Loops","Arrays","Functions","Pointers",
    "Structures and Unions"
  ],
  "Management of Computer": [
    "Introduction to Management","Nature of Management","Principles of Management","Planning",
    "Organizing","Staffing","Directing","Leadership","Motivation","Communication","Controlling"
  ],
  "MS Office": [
    "Introduction to MS Office","MS Word","Text Formatting","Tables and Mail Merge","MS Excel",
    "Formulas and Functions","Charts in Excel","MS PowerPoint","Presentation Design","MS Access"
  ],
  "Mathematics": [
    "Sets","Relations and Functions","Matrices","Determinants","Limits","Continuity",
    "Differentiation","Integration","Probability","Statistics"
  ]
};

const icons = {
  "Fundamental of Computer":"🖥️","C Language":"💻","Management of Computer":"📊",
  "MS Office":"📝","Mathematics":"📐"
};

let currentSubject = "";
let currentChapter = "";
let currentSection = "notes";
let mcqAnswers = {};

function el(id){ return document.getElementById(id); }
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function showHome(){
  currentSubject=""; currentChapter="";
  el("study-content").innerHTML = `<div class="empty-state"><div class="big-icon">📖</div><h2>Choose a Subject</h2><p>ऊपर दिए गए विषयों में से कोई एक चुनें।</p></div>`;
  renderSubjects();
}
function renderSubjects(filter=""){
  const grid=el("subjectGrid");
  const q=filter.toLowerCase();
  const matches=[];
  Object.entries(subjects).forEach(([subject,chapters])=>{
    const found=chapters.filter(ch=>`${subject} ${ch}`.toLowerCase().includes(q));
    if(!q || subject.toLowerCase().includes(q) || found.length) matches.push({subject,chapters:(!q||subject.toLowerCase().includes(q))?chapters:found});
  });
  grid.innerHTML=matches.length?matches.map(item=>`
    <button class="subject-card" onclick="showSubject('${escapeHTML(item.subject)}')">
      <strong>${icons[item.subject]} ${escapeHTML(item.subject)}</strong>
      <small>${subjects[item.subject].length} Chapters • BCA Semester 1</small>
    </button>`).join(""):`<p class="muted">कोई Subject या Chapter नहीं मिला।</p>`;
}
function searchStudy(){
  const q=el("searchBox").value.trim().toLowerCase();
  if(!q){renderSubjects();return;}
  const hits=[];
  Object.entries(subjects).forEach(([s,chs])=>chs.forEach((c,i)=>{
    if(s.toLowerCase().includes(q)||c.toLowerCase().includes(q)) hits.push({s,c,i});
  }));
  el("subjectGrid").innerHTML=hits.length?hits.map(h=>`
    <button class="subject-card" onclick="showSubject('${escapeHTML(h.s)}');showChapter(${h.i})">
      <strong>${icons[h.s]} ${escapeHTML(h.c)}</strong><small>${escapeHTML(h.s)}</small>
    </button>`).join(""):`<p class="muted">कोई परिणाम नहीं मिला।</p>`;
}
function showSubject(subject){
  currentSubject=subject; currentChapter="";
  const chapters=subjects[subject];
  el("study-content").innerHTML=`
    <div class="section-heading"><div><h2>${icons[subject]} ${escapeHTML(subject)}</h2><p>BCA Semester 1 • ${chapters.length} Chapters</p></div></div>
    <div class="chapter-list">${chapters.map((ch,i)=>`
      <button class="chapter-card" onclick="showChapter(${i})"><span class="chapter-number">${String(i+1).padStart(2,"0")}</span><strong>${escapeHTML(ch)}</strong></button>`).join("")}</div>`;
}
function showChapter(index){
  currentChapter=subjects[currentSubject][index];
  mcqAnswers={};
  renderChapter("notes");
}
function renderChapter(section){
  currentSection=section;
  const index=subjects[currentSubject].indexOf(currentChapter);
  const tabs=[["notes","📘 Notes"],["questions","✍️ Question Answers"],["pyq","📄 PYQ"],["mcq","📝 MCQ Test"],["practice","🎯 Practice"],["syllabus","📚 Chapter Info"]];
  let html=`<div class="section-heading"><div><h2>${escapeHTML(currentChapter)}</h2><p>${escapeHTML(currentSubject)} • Chapter ${index+1}</p></div></div>
  <div class="tabs">${tabs.map(([key,label])=>`<button class="${section===key?"active":""}" onclick="renderChapter('${key}')">${label}</button>`).join("")}</div>`;
  if(section==="notes") html+=notesHTML();
  if(section==="questions") html+=questionsHTML();
  if(section==="pyq") html+=pyqHTML();
  if(section==="mcq") html+=mcqHTML();
  if(section==="practice") html+=practiceHTML();
  if(section==="syllabus") html+=`<div class="study-card"><h3>Chapter Information</h3><p><b>Course:</b> BCA Semester 1</p><p><b>Subject:</b> ${escapeHTML(currentSubject)}</p><p><b>Chapter:</b> ${escapeHTML(currentChapter)}</p><p class="muted">यह अध्ययन-सहायता के लिए तैयार chapter list है। अपने कॉलेज/TMBU की नवीनतम आधिकारिक syllabus copy से मिलान करें।</p></div>`;
  html+=`<div class="back-row"><button class="light-btn" onclick="showSubject('${escapeHTML(currentSubject)}')">← Back to Chapters</button></div>`;
  el("study-content").innerHTML=html;
}
function topicWords(){
  const ch=currentChapter, s=currentSubject;
  const map={
    "Fundamental of Computer":["computer system","data processing","hardware and software","input, processing, output and storage","speed, accuracy, diligence and automation","education, business, banking and communication"],
    "C Language":["C programming language","program structure and syntax","compiler, source code and execution","variables, data types and operators","decision making, loops and functions","system programming and application development"],
    "Management of Computer":["management process","organizational goals and resources","planning, organizing, staffing, directing and controlling","managerial levels and skills","coordination, decision making and communication","business and information-technology organizations"],
    "MS Office":["Microsoft Office productivity suite","documents, spreadsheets and presentations","ribbon, tabs, commands and file operations","formatting, editing, formulas and visual communication","office automation and data presentation","education, administration and business work"],
    "Mathematics":["mathematical concept","definitions, notation and fundamental properties","rules, formulae and stepwise methods","worked examples and logical reasoning","problem solving and quantitative analysis","computer science, data analysis and everyday applications"]
  };
  return map[s] || map["Fundamental of Computer"];
}
function notesHTML(){
  const [topic,structure,parts,properties,uses]=topicWords();
  const ch=currentChapter;
  return `
  <div class="study-card"><span class="tag">Detailed Notes • English</span><h3>1. Introduction and Meaning</h3>
  <p><b>${escapeHTML(ch)}</b> is an important topic in ${escapeHTML(currentSubject)}. It helps students understand ${escapeHTML(topic)} and how the ideas in this chapter are used in practical situations.</p>
  <p>In simple terms, this chapter explains the basic meaning, purpose, important terms and methods related to ${escapeHTML(ch.toLowerCase())}. A clear understanding of these fundamentals makes advanced topics easier to learn.</p></div>
  <div class="study-card"><h3>2. Main Concepts</h3><p>The main areas connected with this chapter include ${escapeHTML(structure)}. Each concept should be studied with its definition, purpose, characteristics and a suitable example.</p>
  <p>While preparing notes, identify the key terms, understand the relationship between them and practise explaining each point in your own words.</p></div>
  <div class="study-card"><h3>3. Important Elements / Steps</h3><p>The topic can be studied through the following broad elements:</p><ol>${[...parts.split(", "), "examples and practical applications","limitations and precautions"].map(x=>`<li>${escapeHTML(x.charAt(0).toUpperCase()+x.slice(1))}</li>`).join("")}</ol></div>
  <div class="study-card"><h3>4. Characteristics and Importance</h3><ul><li>Builds a foundation for related chapters.</li><li>Improves conceptual understanding and problem-solving.</li><li>Connects theoretical knowledge with practical work.</li><li>Helps answer definition, explanation and comparison questions.</li><li>Encourages correct use of subject terminology.</li></ul></div>
  <div class="study-card"><h3>5. Applications</h3><p>Common areas of application include ${escapeHTML(uses)}. The exact application depends on the concept being studied and the problem being solved.</p></div>
  <div class="study-card"><h3>6. Advantages and Limitations</h3><p><b>Advantages:</b> It provides a systematic way to understand the topic, improves accuracy in study and supports further learning.</p><p><b>Limitations:</b> A general definition alone is not enough for every problem. Students should also learn chapter-specific rules, examples, diagrams, formulae or program syntax wherever applicable.</p></div>
  <div class="study-card"><h3>7. Exam Preparation Points</h3><ol><li>Learn the exact definition of ${escapeHTML(ch)}.</li><li>Prepare at least five key points.</li><li>Practise one suitable example or diagram.</li><li>Prepare differences from related concepts, if applicable.</li><li>Write answers with a short introduction, headings and conclusion.</li></ol></div>
  <div class="study-card"><span class="tag">विस्तृत नोट्स • हिंदी</span><h3>8. परिचय और अर्थ</h3><p><b>${escapeHTML(ch)}</b>, ${escapeHTML(currentSubject)} का एक महत्वपूर्ण अध्याय है। इसमें इस विषय से जुड़े मूल अर्थ, मुख्य शब्दों, उद्देश्य और उपयोग को समझाया जाता है। यह ज्ञान आगे के अध्यायों को समझने में मदद करता है।</p><p>सरल शब्दों में, इस अध्याय को पढ़ते समय परिभाषा, मुख्य अवधारणाएँ, विशेषताएँ, कार्य-विधि और उदाहरण समझना आवश्यक है।</p></div>
  <div class="study-card"><h3>9. मुख्य अवधारणाएँ</h3><p>इस अध्याय के अध्ययन में ${escapeHTML(structure)} जैसे पहलुओं पर ध्यान देना चाहिए। हर अवधारणा के लिए उसका अर्थ, उद्देश्य, विशेषताएँ और उदाहरण तैयार करें।</p><p>महत्वपूर्ण शब्दों को अलग से लिखें और उनके बीच का संबंध समझें। केवल रटने के बजाय अपने शब्दों में समझाने का अभ्यास करें।</p></div>
  <div class="study-card"><h3>10. महत्व और उपयोग</h3><ul><li>यह संबंधित अध्यायों की मजबूत नींव बनाता है।</li><li>सैद्धांतिक और व्यावहारिक ज्ञान को जोड़ता है।</li><li>समस्या हल करने और सही निर्णय लेने में सहायता करता है।</li><li>परीक्षा में परिभाषा, लघु और दीर्घ उत्तरीय प्रश्नों के लिए उपयोगी है।</li></ul></div>
  <div class="study-card"><h3>11. परीक्षा के लिए कैसे तैयार करें?</h3><ol><li>अध्याय की परिभाषा अच्छी तरह याद करें।</li><li>मुख्य बिंदुओं को headings में लिखें।</li><li>जहाँ जरूरी हो, diagram, formula या program का अभ्यास करें।</li><li>उदाहरण सहित उत्तर लिखने का अभ्यास करें।</li><li>अंत में पूरे अध्याय का revision करें।</li></ol><p class="muted">नोट: ये chapter-wise study framework notes हैं। हर अध्याय के विशिष्ट तथ्य, सूत्र, syntax और diagrams को आधिकारिक पुस्तक/कक्षा नोट्स से मिलाकर पूरा करें।</p></div>`;
}
function questionBank(){
 const s=currentSubject, ch=currentChapter;
 const templates=[
 ["Short Answer","Define the term related to this chapter.","Write any two important features of this topic.","State the main purpose of this concept.","Give one example related to this chapter.","Mention two areas where this concept is used."],
 ["Long Answer","Explain the meaning, objectives and importance of this chapter.","Describe the main concepts and explain each with examples.","Discuss the characteristics, advantages and limitations of this topic.","Explain the working or steps involved, with a suitable diagram/example.","Write a detailed note on the practical applications of this chapter."],
 ["Exam Important","What is the central idea of this chapter? Explain briefly.","Differentiate between the two major concepts discussed in this chapter.","Explain the role and importance of this topic in the subject.","Describe the process or method associated with this chapter.","Write an exam-oriented note with definition, features and applications."]
 ];
 return templates.flatMap(([type,...qs])=>qs.map((q,i)=>({type,q:q.replaceAll("this chapter",ch).replaceAll("this topic",ch),a:`${ch} is a topic in ${s}. A complete answer should begin with its definition, explain its main points, include a relevant example and end with its importance or application.`,hi:`${ch}, ${s} का एक महत्वपूर्ण विषय है। उत्तर में पहले इसकी परिभाषा लिखें, फिर मुख्य बिंदुओं को समझाएँ, उचित उदाहरण दें और अंत में इसका महत्व या उपयोग लिखें।` })));
}
function questionsHTML(){
 const qs=questionBank(); let out="";
 ["Short Answer","Long Answer","Exam Important"].forEach(type=>{
  out+=`<h3>${type} Questions</h3>`;
  qs.filter(x=>x.type===type).forEach((x,i)=>out+=`<div class="study-card"><b>Q${i+1}. ${escapeHTML(x.q)}</b><div class="answer"><p><b>Answer (English):</b> ${escapeHTML(x.a)}</p><p class="hi"><b>हिंदी उत्तर:</b> ${escapeHTML(x.hi)}</p></div></div>`);
 });
 return `<p class="muted">नीचे 15 practice-style प्रश्न दिए गए हैं। उत्तरों को अपने chapter-specific facts और examples से विस्तार दें।</p>${out}`;
}
function pyqHTML(){
 return `<div class="study-card"><h3>Previous Year Questions (PYQ)</h3><p>इस समय इस विषय/अध्याय के प्रमाणित TMBU पुराने प्रश्नपत्र उपलब्ध नहीं हैं। इसलिए नीचे दिए गए प्रश्नों को वास्तविक PYQ नहीं कहा जा रहा है।</p><p>पुराने प्रश्नपत्र मिलने पर उन्हें यहाँ वर्ष और परीक्षा के अनुसार जोड़ा जा सकता है।</p><h3>PYQ Preparation Checklist</h3><ul><li>पिछले वर्षों के प्रश्नपत्र से प्रश्न मिलाएँ।</li><li>बार-बार पूछे गए प्रश्नों को चिह्नित करें।</li><li>उत्तर में परिभाषा, मुख्य बिंदु और उदाहरण दें।</li><li>अपने शिक्षक द्वारा बताए गए महत्वपूर्ण प्रश्न भी जोड़ें।</li></ul></div>`;
}
const mcqSeed=[
 ["The best first step to study a new topic is:",["Memorise without understanding","Understand its definition and purpose","Skip examples","Only read questions"],1],
 ["A good descriptive answer should usually include:",["Only one word","Definition, explanation and example","Unrelated facts","No headings"],1],
 ["Which is useful for checking understanding?",["Practice questions","Avoiding revision","Skipping examples","Copying only titles"],0],
 ["Chapter notes should be:",["Organised and clear","Unrelated","Without key terms","Only copied headings"],0],
 ["For an accurate PYQ label, we need:",["A verified past paper","A guessed question","Any practice question","A random website title"],0],
 ["A chapter example helps to:",["Clarify the concept","Hide the meaning","Replace all definitions","Remove the need to study"],0],
 ["Which is a useful revision method?",["Self-testing","Never reviewing","Ignoring mistakes","Reading only once"],0],
 ["An exam answer is clearer when it has:",["Logical headings","Random order","No explanation","Unclear terms"],0],
 ["Bilingual notes can help a learner:",["Connect terminology across languages","Avoid learning concepts","Skip the subject","Remove the need for practice"],0],
 ["When a fact is uncertain, a student should:",["Verify it from a reliable textbook or teacher","Present a guess as fact","Ignore the syllabus","Invent a source"],0]
];
function mcqHTML(){
 return `<form id="mcqForm" onsubmit="checkMCQ(event)"><p>10 questions • 1 mark each</p>${mcqSeed.map((m,i)=>`<div class="study-card"><b>Q${i+1}. ${escapeHTML(m[0])}</b>${m[1].map((o,j)=>`<label class="option"><input type="radio" name="m${i}" value="${j}" required> ${escapeHTML(o)}</label>`).join("")}</div>`).join("")}<button type="submit">Submit Test</button></form><div id="mcqResult"></div>`;
}
function checkMCQ(event){
 event.preventDefault();let score=0;const form=event.target;
 mcqSeed.forEach((m,i)=>{const chosen=form.querySelector(`input[name="m${i}"]:checked`);if(chosen&&Number(chosen.value)===m[2])score++;});
 el("mcqResult").innerHTML=`<div class="result">Your Score: ${score} / ${mcqSeed.length}<br>${score>=7?"Great work!":"Keep practising and revise the notes."}</div>`;
}
function practiceHTML(){
 return `<div class="study-card"><h3>Practice Questions</h3><ol><li>Write the definition of ${escapeHTML(currentChapter)}.</li><li>Explain its main concepts in your own words.</li><li>Write five important points related to this chapter.</li><li>Give two suitable examples or applications.</li><li>Prepare one long answer with headings and conclusion.</li><li>Write a short revision summary in Hindi and English.</li></ol></div>`;
}
renderSubjects();
