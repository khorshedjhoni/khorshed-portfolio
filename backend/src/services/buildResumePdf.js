import PDFDocument from "pdfkit";

const COLORS = {
  ink: "#172033",
  muted: "#475569",
  accent: "#0369A1",
  rule: "#CBD5E1",
};

function sectionTitle(doc, title) {
  doc.moveDown(0.45);
  doc.font("Helvetica-Bold").fontSize(10.5).fillColor(COLORS.ink).text(title.toUpperCase());
  const y = doc.y + 3;
  doc.moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.width - doc.page.margins.right, y)
    .lineWidth(0.6)
    .strokeColor(COLORS.rule)
    .stroke();
  doc.moveDown(0.5);
}

function labelValue(doc, label, value) {
  doc.font("Helvetica-Bold").fontSize(8.8).fillColor(COLORS.ink).text(label, { continued: true });
  doc.font("Helvetica").fillColor(COLORS.muted).text(value);
}

function bullet(doc, text) {
  doc.font("Helvetica").fontSize(8.6).fillColor(COLORS.muted)
    .text(`- ${text}`, { indent: 8, hanging: 3, paragraphGap: 2, lineGap: 1 });
}

export function buildResumePdf() {
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 38, right: 45, bottom: 38, left: 45 },
    info: {
      Title: "Md Khorshedul Alam - Full Stack Developer Resume",
      Author: "Md Khorshedul Alam",
      Subject: "Full Stack Developer and SDET Practitioner Resume",
    },
  });

  const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

  doc.font("Helvetica-Bold").fontSize(19).fillColor(COLORS.ink).text("Md Khorshedul Alam");
  doc.moveDown(0.12);
  doc.font("Helvetica-Bold").fontSize(10).fillColor(COLORS.accent)
    .text("Full Stack Developer | SDET Practitioner");
  doc.moveDown(0.25);
  doc.font("Helvetica").fontSize(8.3).fillColor(COLORS.muted)
    .text("Hathazari, Chattogram, Bangladesh  |  +880 1521-400100  |  khorshedjhoni@gmail.com", { width: contentWidth });
  doc.font("Helvetica").fontSize(8.3).fillColor(COLORS.accent)
    .text("Portfolio: ", { continued: true })
    .text("my-portfolio-nine-phi-44.vercel.app", { continued: true, link: "https://my-portfolio-nine-phi-44.vercel.app/" })
    .fillColor(COLORS.muted).text("  |  GitHub: ", { continued: true })
    .fillColor(COLORS.accent).text("github.com/khorshedjhoni", { continued: true, link: "https://github.com/khorshedjhoni" })
    .fillColor(COLORS.muted).text("  |  LinkedIn: ", { continued: true })
    .fillColor(COLORS.accent).text("linkedin.com/in/khorshedul-alam", { link: "https://linkedin.com/in/khorshedul-alam" });

  sectionTitle(doc, "Career Objective");
  doc.font("Helvetica").fontSize(8.7).fillColor(COLORS.muted).text(
    "Entry-level Full Stack Developer and SDET practitioner with hands-on project experience building web applications using React.js, Next.js, Node.js, Express.js, and MongoDB. Practical work includes role-based authentication, REST API integration, Stripe subscription workflows, and Playwright end-to-end automation. Seeking a junior software development or QA automation opportunity to contribute implementation, testing, and debugging skills while continuing to grow as an engineer.",
    { width: contentWidth, lineGap: 1.5 },
  );

  sectionTitle(doc, "Technical Skills");
  labelValue(doc, "Frontend: ", "React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, shadcn/ui, DaisyUI");
  labelValue(doc, "Backend & Databases: ", "Node.js, Express.js, MongoDB, RESTful APIs");
  labelValue(doc, "Authentication & Payments: ", "JWT, Better Auth, Stripe Checkout, Stripe Webhooks");
  labelValue(doc, "Testing & Tools: ", "Playwright, Security Testing (Burp Suite), Apache JMeter, Postman, Git, GitHub, VS Code, Vercel");

  sectionTitle(doc, "Projects");
  doc.font("Helvetica-Bold").fontSize(9).fillColor(COLORS.ink).text("PizzaHub - Pizza Ordering & Restaurant Management Platform");
  bullet(doc, "Built customer, vendor, and admin workflows for restaurant discovery, menu management, order placement, and order status tracking.");
  bullet(doc, "Implemented Better Auth/JWT authentication and role-protected REST API access with Express.js and MongoDB.");
  bullet(doc, "Integrated Stripe Checkout and webhook-based subscription confirmation for vendor Premium plans. Technologies: Next.js, TypeScript, Node.js, Express.js, MongoDB, Stripe.");

  doc.moveDown(0.2);
  doc.font("Helvetica-Bold").fontSize(9).fillColor(COLORS.ink).text("EduCare - Community Event & Book Distribution Platform");
  bullet(doc, "Implemented event creation, editing, deletion, and participant registration workflows for community organizers.");
  bullet(doc, "Connected a Next.js frontend to Express.js and MongoDB APIs and added JWT-based HTTP-only cookie authentication.");

  doc.moveDown(0.2);
  doc.font("Helvetica-Bold").fontSize(9).fillColor(COLORS.ink).text("DMoney Portal - End-to-End Test Automation");
  bullet(doc, "Created Playwright and TypeScript E2E scenarios for registration, OTP verification, deposit, balance validation, and cash-in workflows.");
  bullet(doc, "Structured automation with the Page Object Model and used Postman and Apache JMeter for API and performance testing practice.");

  sectionTitle(doc, "Education");
  doc.font("Helvetica-Bold").fontSize(8.8).fillColor(COLORS.ink).text("Master of Science (M.Sc.) in Information Technology");
  doc.font("Helvetica").fontSize(8.5).fillColor(COLORS.muted).text("Jahangirnagar University, Dhaka | Department of Information Technology | 2024 - Present");
  doc.moveDown(0.18);
  doc.font("Helvetica-Bold").fontSize(8.8).fillColor(COLORS.ink).text("Bachelor of Science (B.Sc.) in Physics");
  doc.font("Helvetica").fontSize(8.5).fillColor(COLORS.muted).text("Chittagong College, National University | Passing Year: 2021 | CGPA: 3.19 / 4.00");

  sectionTitle(doc, "Certifications & Training");
  bullet(doc, "Full Stack QA Engineer (SDET Training) - Road to SDET | Completed July 2026");
  bullet(doc, "Complete Web Development Course - Programming Hero | Six-month intensive program");
  bullet(doc, "Aptis English Proficiency Test - British Council | Reading: B2, Writing: B2");

  sectionTitle(doc, "Languages");
  doc.font("Helvetica").fontSize(8.6).fillColor(COLORS.muted)
    .text("Bengali - Native  |  English - Proficient (Reading, Writing, Speaking)");

  return doc;
}
