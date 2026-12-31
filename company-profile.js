document.addEventListener("DOMContentLoaded", () => {
  const link = document.getElementById("downloadCompanyProfile");
  if (!link) return;
  const ORANGE = [232, 91, 42], DARK = [23, 32, 25], MID = [83, 96, 83], PALE = [241, 244, 239], LINE = [217, 222, 214];
  const create = () => {
    if (!window.jspdf || !window.jspdf.jsPDF) throw new Error("PDF library unavailable");
    const doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4", compress: true });
    const W = 210, H = 297, L = 18, R = 192;
    let y = 22, pageNo = 1;
    const logo = (x, yy, scale=1) => {
      doc.setFillColor(...ORANGE); doc.rect(x, yy, 2.4*scale, 7.5*scale, "F");
      doc.setFillColor(...DARK); doc.rect(x+3.8*scale, yy-2.3*scale, 2.4*scale, 9.8*scale, "F");
      doc.setFillColor(138,148,136); doc.rect(x+7.6*scale, yy+2*scale, 2.4*scale, 5.5*scale, "F");
    };
    const headerFooter = () => {
      if (pageNo > 1) {
        doc.setFillColor(...DARK); doc.rect(0,0,W,13,"F"); logo(L,4.2,.6);
        doc.setTextColor(255,255,255); doc.setFont("helvetica","bold"); doc.setFontSize(8);
        doc.text("RADHEY  /  INDUSTRIAL SERVICES", 34, 8.5);
        doc.setFont("helvetica","normal"); doc.setFontSize(7); doc.setTextColor(215,221,213);
        doc.text("COMPANY PROFILE & HSEQ POLICY", R, 8.5, {align:"right"});
      }
      doc.setDrawColor(...LINE); doc.line(L,H-14,R,H-14);
      doc.setFont("helvetica","normal"); doc.setFontSize(6.5); doc.setTextColor(...MID);
      doc.text("CONTROLLED REFERENCE - CHECK CURRENT REVISION BEFORE USE", L, H-9);
      doc.text(String(pageNo).padStart(2,"0"), R, H-9, {align:"right"});
    };
    const addPage = () => { doc.addPage(); pageNo++; y=23; headerFooter(); };
    const textBlock = (txt, size=9, color=[48,58,49], leading=4.5) => {
      doc.setFont("helvetica","normal"); doc.setFontSize(size); doc.setTextColor(...color);
      const lines=doc.splitTextToSize(txt, 174);
      const need=lines.length*leading+2;
      if(y+need>H-22) addPage();
      doc.text(lines,L,y); y+=need;
    };
    const heading = (txt, kicker) => {
      if(kicker){doc.setFont("helvetica","bold");doc.setFontSize(8);doc.setTextColor(...ORANGE);doc.text(kicker,L,y);y+=7;}
      doc.setFont("helvetica","bold");doc.setFontSize(19);doc.setTextColor(...DARK);
      const lines=doc.splitTextToSize(txt,174);doc.text(lines,L,y);y+=lines.length*8+5;
    };
    const sub = txt => { if(y>H-35)addPage(); doc.setFont("helvetica","bold");doc.setFontSize(11);doc.setTextColor(...DARK);doc.text(txt,L,y);y+=6; };
    const bullets = arr => arr.forEach(t=>textBlock("- "+t,8.5,[48,58,49],4.3));
    // Cover
    logo(L,23,1.4); doc.setFont("helvetica","bold");doc.setFontSize(25);doc.setTextColor(...DARK);doc.text("RADHEY",34,29);
    doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(...MID);doc.text("INDUSTRIAL SERVICES",34,35);
    doc.setDrawColor(...ORANGE);doc.setLineWidth(1);doc.line(L,45,R,45);
    doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(...ORANGE);doc.text("COMPANY PROFILE  /  POLICY FRAMEWORK",L,66);
    doc.setFontSize(29);doc.setTextColor(...DARK);doc.text(["INDUSTRIAL SERVICES","SAFE, PLANNED","EXECUTION."],L,91);
    doc.setFont("helvetica","normal");doc.setFontSize(11);doc.setTextColor(...MID);doc.text("Capability statement and management policy overview",L,122);
    doc.setFillColor(...PALE);doc.roundedRect(L,143,174,39,2,2,"F");doc.setFillColor(...ORANGE);doc.rect(L,143,2,39,"F");
    doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(...DARK);doc.text("OUR PURPOSE",L+8,154);
    doc.setFont("helvetica","normal");doc.setFontSize(9);doc.setTextColor(...MID);
    doc.text(doc.splitTextToSize("To support industrial operations with planned manpower, mechanical assistance and shutdown services, delivered through coordinated supervision and a safety-conscious work approach.",158),L+8,162);
    const meta=[["DOCUMENT","Company Profile & HSEQ Policy Overview"],["REVISION","1.0"],["ISSUE DATE","31 December 2026"],["APPLICABILITY","Company operations and project engagements"],["DOCUMENT OWNER","RADHEY Industrial Services"]];
    let my=201; meta.forEach((r,i)=>{doc.setFont("helvetica","bold");doc.setFontSize(7);doc.setTextColor(...ORANGE);doc.text(r[0],L,my);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(...DARK);doc.text(r[1],L+43,my);doc.setDrawColor(...LINE);doc.line(L,my+3,R,my+3);my+=13;});
    doc.setFont("helvetica","bold");doc.setFontSize(7.5);doc.setTextColor(...MID);doc.text("RAJASTHAN, INDIA  -  MANPOWER  -  MECHANICAL SUPPORT  -  SHUTDOWN SERVICES",L,279);
    headerFooter();
    // Page 2
    addPage(); heading("Built around industrial requirements.","01 / COMPANY OVERVIEW");
    textBlock("RADHEY Industrial Services presents this profile to outline its service areas and the management principles intended to guide project support. Each engagement is assessed against the client's requirement, site conditions, available resources, technical scope and applicable statutory obligations.");
    sub("OUR SERVICE APPROACH");
    [["INDUSTRIAL MANPOWER","Workforce planning, trade and skill mapping, mobilisation coordination and deployment administration based on approved requirements."],["MECHANICAL SUPPORT","Maintenance assistance, inspection coordination, fabrication or installation support and industrial equipment workfront assistance within agreed scope."],["SHUTDOWN & TURNAROUND","Resource planning, shift coordination, workfront communication and progress tracking for planned, time-bound shutdown activities."]].forEach((a,i)=>{
      doc.setFillColor(...PALE);doc.roundedRect(L,y,174,28,1.5,1.5,"F");doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(...DARK);doc.text(a[0],L+5,y+8);
      doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(...MID);doc.text(doc.splitTextToSize(a[1],162),L+5,y+15);y+=33;
    });
    sub("OPERATING PRINCIPLES");
    textBlock("PLAN THE WORK - Confirm requirement, scope, resources, schedule and interfaces before mobilisation.\nWORK SAFELY - Follow client/site rules, applicable law, task risk controls and authorised permits.\nSUPERVISE AND COMMUNICATE - Maintain workfront coordination, progress reporting and escalation.\nVERIFY AND CLOSE OUT - Review completed work against agreed acceptance criteria and retain relevant records.");
    // Page 3
    addPage(); heading("People, plant and project support.","02 / SERVICE CAPABILITIES");
    sub("A. INDUSTRIAL MANPOWER");
    textBlock("RADHEY's manpower support framework is intended to align workforce availability and skill requirements with the approved job scope. Deployment decisions should consider trade competency, experience, fitness-for-task requirements where applicable, site induction and client approval.");
    bullets(["Review manpower request, trades, headcount, shifts and duration.","Map available personnel against required skills and experience.","Verify identity, qualification and training documents as required by the assignment.","Coordinate mobilisation, reporting instructions, attendance and deployment records.","Monitor attendance, replacement needs and demobilisation / exit formalities."]);
    sub("B. MECHANICAL MAINTENANCE AND PROJECT SUPPORT");
    textBlock("Mechanical support may include maintenance assistance and workfront coordination for industrial assets such as mills, kilns, crushers, conveyors and material-handling systems, subject to technical review, competency, equipment isolation and client-approved work methods.");
    bullets(["Review scope, drawings, work packs and applicable method statements.","Coordinate tools, consumables, manpower and workfront readiness.","Support planned maintenance, breakdown response, erection or fabrication activities where agreed.","Record inspections, observations, progress and outstanding issues.","Escalate technical deviations and obtain authorised direction before proceeding."]);
    sub("C. SHUTDOWN AND TURNAROUND SUPPORT");
    textBlock("Shutdown work requires disciplined preparation and coordination within a defined operating window. The actual plan is developed with the client and depends on approved scope, access, permits, isolation status, resource availability and site constraints.");
    bullets(["Establish work packages, manpower mix, shift plan and mobilisation schedule.","Confirm induction, access, tools, PPE and permit prerequisites before work starts.","Coordinate daily progress, interfaces, constraints and priority changes.","Track work completion and outstanding punch points.","Support close-out and demobilisation records in line with client procedures."]);
    // Page 4
    addPage(); heading("Safety is a condition of work.","03 / HEALTH, SAFETY & ENVIRONMENT");
    sub("POLICY COMMITMENT");
    textBlock("RADHEY Industrial Services intends that work under its coordination is planned and performed with due regard to the health and safety of personnel, client employees, contractors and other affected persons. Applicable legislation, client/site rules and approved task controls must be followed. No schedule or production pressure should override a safety requirement.");
    sub("PPE AND SITE COMPLIANCE");
    textBlock("PPE is selected according to the task risk assessment, site rules and competent guidance. Depending on the activity, this may include:");
    bullets(["Industrial safety helmet and safety footwear.","High-visibility clothing or reflective vest.","Suitable gloves and eye / face protection.","Hearing protection and respiratory protection where exposure assessment requires.","Full-body harness, lanyard and approved fall-protection arrangements for work at height.","Task-specific protective equipment for welding, cutting, chemical handling or confined-space work."]);
    sub("PRE-START SAFETY CONTROLS");
    bullets(["Complete required site induction and verify access authorisation.","Conduct toolbox talks and communicate task hazards and controls.","Confirm permits, isolation / lockout-tagout, gas testing, barricading and emergency arrangements where applicable.","Check tools, equipment and PPE before use.","Stop and report unsafe conditions; resume only when authorised controls are in place."]);
    sub("TRAINING, COMPETENCE AND EMERGENCY READINESS");
    textBlock("Personnel should receive role-appropriate induction, task instruction and safety briefings before assigned work. Specialist or high-risk activities must be undertaken only by personnel with the required competence, authorisation and supervision. Incidents, near misses and unsafe conditions should be reported promptly through the applicable site process. Personnel must know site emergency contacts, alarms, muster points and response arrangements before commencing work.");
    // Page 5
    addPage(); heading("Verify the work. Record the outcome.","04 / QUALITY, INSPECTION & SUPERVISION");
    sub("WORK QUALITY APPROACH");
    textBlock("Work quality is managed against the agreed scope, approved drawings or specifications, applicable method statements and client acceptance criteria. Inspection and testing must be carried out by competent or authorised persons where required. Any deviation is to be raised for review rather than informally accepted.");
    sub("INSPECTION AND SUPERVISION FRAMEWORK");
    const tableRows=[["CONTROL POINT","EXPECTED PRACTICE","RECORD / EVIDENCE"],["Before work","Review scope, drawings, risks, permits, resources and workfront readiness.","Briefing, permit and readiness records"],["During work","Monitor method compliance, workmanship, progress and site conditions; escalate issues.","Supervisor log, inspection checklist, progress report"],["Issue control","Record observations or non-conformances, assign action owners and follow up closure.","Observation / corrective-action register"],["Completion","Review deliverables, punch points, client acceptance and handover requirements.","Completion report and sign-off where applicable"]];
    let ty=y;
    const widths=[31,78,65], rowH=[10,24,29,24,24];
    tableRows.forEach((r,ri)=>{
      let x=L, h=rowH[ri];
      r.forEach((cell,ci)=>{
        if(ri===0){doc.setFillColor(...DARK);doc.setTextColor(255,255,255);doc.setFont("helvetica","bold");doc.setFontSize(7);}
        else{doc.setFillColor(ri%2? ...PALE : 255,ri%2? ...PALE : 255,ri%2? ...PALE : 255);doc.setTextColor(...MID);doc.setFont("helvetica","normal");doc.setFontSize(7);}
        doc.rect(x,ty,widths[ci],h,"F");doc.setDrawColor(...LINE);doc.rect(x,ty,widths[ci],h,"S");
        doc.text(doc.splitTextToSize(cell,widths[ci]-4),x+2,ty+5);x+=widths[ci];
      });ty+=h;
    });
    y=ty+9;
    sub("SUPERVISION RESPONSIBILITIES");
    textBlock("Supervisors are expected to communicate the approved work scope, coordinate personnel and workfronts, monitor attendance and progress, reinforce safety requirements, identify constraints and escalate matters outside their authority. Changes to scope, method, sequence or acceptance criteria require the appropriate client / management approval.");
    sub("RECORDS AND CONTINUAL IMPROVEMENT");
    textBlock("Relevant records may include induction and toolbox-talk attendance, manpower deployment, permits, inspection checklists, progress reports, equipment checks, observations, corrective actions and completion records. Lessons learned and client feedback should be reviewed to improve future planning and execution.");
    // Page 6
    addPage(); heading("Clear roles. Responsible delivery.","05 / MANAGEMENT & DOCUMENT CONTROL");
    sub("RESPONSIBILITIES");
    textBlock("MANAGEMENT: Review capability, resources and contractual obligations; appoint responsible personnel; provide direction and support for safety and quality controls.\nPROJECT / SITE SUPERVISOR: Coordinate daily activities, brief the workforce, monitor compliance and progress, maintain records and escalate issues.\nWORKFORCE: Follow induction, instructions, PPE and site rules; use equipment correctly; report hazards, incidents and defects.\nCLIENT / SITE AUTHORITY: Provide applicable site rules, scope approvals, permits, isolations, technical direction and acceptance requirements as defined by contract.");
    sub("DOCUMENT CONTROL");
    textBlock("This profile is a general company capability and policy overview. Project-specific plans, risk assessments, method statements, inspection and test plans, emergency procedures and statutory records must be prepared or adopted separately where required. The latest approved revision should be used for operational decisions.");
    sub("IMPORTANT LIMITATIONS");
    textBlock("Service descriptions are indicative and do not constitute a guarantee that every listed service, trade, resource or specialist capability is available for every assignment. Each requirement is subject to assessment, personnel competency, equipment availability, statutory compliance, client/site approval and a mutually agreed contract. This document does not claim any certification, licence, client endorsement, project completion or accreditation unless separately verified and formally documented.");
    sub("COMPANY PROFILE INFORMATION");
    textBlock("RADHEY Industrial Services | Rajasthan, India. For project enquiries, use the Request a Quotation or Contact section on the official website.");
    doc.setFillColor(...PALE);doc.roundedRect(L,y+3,174,22,1.5,1.5,"F");doc.setFont("helvetica","bold");doc.setFontSize(8);doc.setTextColor(...DARK);doc.text("DOCUMENT OWNER",L+5,y+11);doc.text("REVISION",L+72,y+11);doc.text("REVIEW",L+112,y+11);
    doc.setFont("helvetica","normal");doc.setFontSize(7);doc.setTextColor(...MID);doc.text("RADHEY Industrial Services",L+5,y+18);doc.text("1.0",L+72,y+18);doc.text("Periodic / upon material change",L+112,y+18);
    // Reapply footer to all pages
    const total=doc.internal.getNumberOfPages();
    for(let i=1;i<=total;i++){doc.setPage(i);if(i>1){doc.setDrawColor(...LINE);doc.line(L,H-14,R,H-14);doc.setFont("helvetica","normal");doc.setFontSize(6.5);doc.setTextColor(...MID);doc.text("CONTROLLED REFERENCE - CHECK CURRENT REVISION BEFORE USE",L,H-9);doc.text(String(i).padStart(2,"0"),R,H-9,{align:"right"});}}
    return doc;
  };
  link.addEventListener("click", event => {
    event.preventDefault();
    const old=link.innerHTML;
    link.innerHTML="PREPARING PROFILE...";
    link.setAttribute("aria-busy","true");
    try { create().save("RADHEY-Industrial-Services-Company-Profile-Policy-Rev1.pdf"); }
    catch(err) { window.print(); }
    finally { link.innerHTML=old; link.removeAttribute("aria-busy"); }
  });
});