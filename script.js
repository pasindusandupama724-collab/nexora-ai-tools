const tools=[
{id:"text",icon:"✍️",name:"AI Text Generator",desc:"Create useful text from a topic or idea.",placeholder:"Enter a topic or idea...",fn:generateText},
{id:"summary",icon:"📝",name:"Text Summarizer",desc:"Turn long text into a short summary.",placeholder:"Paste text to summarize...",fn:generateSummary},
{id:"email",icon:"📧",name:"Email Writer",desc:"Generate a clear email from a few details.",placeholder:"What is the email about?",fn:generateEmail},
{id:"ideas",icon:"💡",name:"Idea Generator",desc:"Get content and project ideas quickly.",placeholder:"Enter a topic...",fn:generateIdeas},
{id:"prompt",icon:"🎯",name:"Prompt Generator",desc:"Build better prompts for AI tools.",placeholder:"What do you want AI to create?",fn:generatePrompt}
];
const grid=document.getElementById("toolGrid"), modal=document.getElementById("modal"), body=document.getElementById("modalBody");
function render(list=tools){grid.innerHTML=list.map(t=>`<article class="card"><div class="emoji">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p><button class="tool-btn" onclick="openTool('${t.id}')">Open Tool →</button></article>`).join("")}
render();
document.getElementById("search").addEventListener("input",e=>render(tools.filter(t=>(t.name+t.desc).toLowerCase().includes(e.target.value.toLowerCase()))));
function openTool(id){const t=tools.find(x=>x.id===id);body.innerHTML=`<p class="eyebrow">FREE TOOL</p><h2>${t.icon} ${t.name}</h2><p>${t.desc}</p><textarea id="input" rows="7" placeholder="${t.placeholder}"></textarea><button class="tool-btn generate" onclick="runTool('${id}')">Generate →</button><div class="result" id="result"></div>`;modal.classList.remove("hidden")}
document.getElementById("close").onclick=()=>modal.classList.add("hidden");
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.add("hidden")});
function getInput(){return document.getElementById("input").value.trim()}
function setResult(x){document.getElementById("result").textContent=x}
function runTool(id){let x=getInput();if(!x)return setResult("Please enter some text first.");setResult(tools.find(t=>t.id===id).fn(x))}
function generateText(x){return `Here is a starter draft about "${x}":\n\n${x} is an interesting topic with many useful possibilities. Start with the main idea, explain the key points clearly, and finish with a practical takeaway.\n\nTip: Connect an AI API to this tool to generate fully personalized content.`}
function generateSummary(x){let words=x.split(/\s+/).filter(Boolean);return words.length<30?`Short summary:\n${x}`:`Summary:\n${words.slice(0,Math.min(45,Math.ceil(words.length*.35))).join(" ")}…`}
function generateEmail(x){return `Subject: ${x}\n\nHello,\n\nI’m writing regarding ${x}. I wanted to share the key information and ask for your feedback when convenient.\n\nThank you,\n[Your Name]`}
function generateIdeas(x){return `Ideas for "${x}":\n\n1. Beginner's guide\n2. Top 10 tips\n3. Common mistakes to avoid\n4. Step-by-step tutorial\n5. FAQ / frequently asked questions\n6. Case study or real-world example\n7. Tools and resources comparison\n8. Quick checklist`}
function generatePrompt(x){return `Create a high-quality result about "${x}".\n\nRequirements:\n- Clear and useful output\n- Well-structured sections\n- Simple language\n- Include examples where helpful\n- Avoid unnecessary repetition\n\nReturn the final answer in a clean, professional format.`}
document.getElementById("themeBtn").onclick=()=>{document.body.classList.toggle("dark");document.getElementById("themeBtn").textContent=document.body.classList.contains("dark")?"☀":"☾"}
