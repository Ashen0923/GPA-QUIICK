function handleCSVUpload() {
  const fileInput = document.getElementById('csvFileInput');
  const file = fileInput.files[0];
  const output = document.getElementById('csvOutput');

  if (!file) {
    alert("Please select a CSV file.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const text = e.target.result;
    parseCSVAndCalculate(text);
  };
  reader.readAsText(file);
}

function parseCSVAndCalculate(data) {
  const lines = data.trim().split("\n");
  const header = lines[0].split(",");
  const courseIndex = header.findIndex(h => h.trim().toLowerCase() === 'course code');
  const gradeIndex = header.findIndex(h => h.trim().toLowerCase() === 'grade');

  if (courseIndex === -1 || gradeIndex === -1) {
    alert("CSV must contain 'Course Code' and 'Grade' columns.");
    return;
  }

  const courses = [];

  for (let i = 1; i < lines.length; i++) {
    const cells = lines[i].split(",");
    const courseCode = cells[courseIndex].trim().toUpperCase();
    const grade = cells[gradeIndex].trim().toUpperCase();

    if (!/^[A-Z]{3}\d{4}$/.test(courseCode) || !gradePoints[grade]) continue;

    const year = parseInt(courseCode[3]);
    const credit = courseCode.startsWith("ENG") ? 0 : parseInt(courseCode[6]);

    if (![1, 2, 3, 4].includes(year)) continue;

    courses.push({ courseCode, grade, credit, year });
  }

  displayCSVGPA(courses);
}

function displayCSVGPA(courses) {
  const output = document.getElementById('csvOutput');
  const yearWeights = { 1: 0.8, 2: 0.8, 3: 1.2, 4: 1.2 };
  const results = { 1: [], 2: [], 3: [], 4: [] };
  let totalWeightedPoints = 0;
  let totalWeight = 0;
  let totalCreditsAllYears = 0;

  courses.forEach(c => results[c.year].push(c));

  output.innerHTML = '';

  for (const year of [1, 2, 3, 4]) {
    const coursesInYear = results[year];
    if (coursesInYear.length === 0) continue;

    const totalCredits = coursesInYear.reduce((sum, c) => sum + c.credit, 0);
    const totalPoints = coursesInYear.reduce((sum, c) => sum + (gradePoints[c.grade] * c.credit), 0);
    const gpa = totalCredits === 0 ? 0 : totalPoints / totalCredits;
    const weight = yearWeights[year];
    const scaledGPA = gpa * (weight / 4);

    totalWeightedPoints += scaledGPA;
    totalWeight += weight;
    totalCreditsAllYears += totalCredits;

    output.innerHTML += `
      <div class="year-output">
        <h3>📘 Year ${year}</h3>
        <p><strong>Courses:</strong> ${coursesInYear.map(c => c.courseCode).join(", ")}</p>
        <p><strong>Total Credits:</strong> ${totalCredits}</p>
        <p><strong>GPA:</strong> ${gpa.toFixed(5)} (out of 4.00)</p>
        <p><strong>Scaled GPA:</strong> ${scaledGPA.toFixed(5)} / ${weight}</p>
      </div>
    `;
  }

  if (totalWeight > 0) {
    const finalGPA = totalWeightedPoints;
    const progressPercent = Math.min((finalGPA / totalWeight) * 100, 100).toFixed(1);

    output.innerHTML += `
      <div class="year-output" style="border-left-color:#1976D2;">
        <h3>🎯 Final Weighted GPA</h3>
        <p><strong>Total Credits (All Years):</strong> ${totalCreditsAllYears}</p>
        <p><strong>Weighted GPA (out of ${totalWeight.toFixed(1)}):</strong> ${finalGPA.toFixed(5)}</p>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${progressPercent}%"></div>
        </div>
        <p class="progress-text">${progressPercent}% of maximum ${totalWeight.toFixed(1)} achieved</p>
      </div>
    `;
  } else {
    output.innerHTML = `<p>No valid records found in uploaded CSV.</p>`;
  }

 
}





async function downloadGpaPdf() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const output = document.getElementById('csvOutput');
  if (!output.innerText.trim()) {
    alert("Please calculate GPA first.");
    return;
  }

  const marginLeft = 15;
  const pageWidth = 210;
  let y = 20;
  const lineHeight = 8;

  // === Add University Logo ===
  // If you have a base64 image string, replace below string.
  // Or load image externally (CORS issues may apply)
  // For demo, skip or add your own Base64 string
  // Example: doc.addImage(base64Img, 'PNG', x, y, width, height);
  // doc.addImage(base64Logo, 'PNG', marginLeft, y, 30, 30);
  // y += 35;

  // === Header ===
  doc.setFontSize(22);
  doc.setTextColor('#003366'); // dark blue
  doc.setFont("helvetica", "bold");
  doc.text("Your University Name", marginLeft, y);
  y += lineHeight;

  doc.setFontSize(16);
  doc.setTextColor('#555555');
  doc.setFont("helvetica", "normal");
  doc.text("Science Faculty - GPA Summary Report", marginLeft, y);
  y += lineHeight * 2;

  // Draw line below header
  doc.setDrawColor('#003366');
  doc.setLineWidth(1);
  doc.line(marginLeft, y, pageWidth - marginLeft, y);
  y += lineHeight;

  // === Content ===
  const sections = output.querySelectorAll("div.year-output");

  sections.forEach((section, index) => {
    if (y > 270) { // page break
      addFooter(doc, pageWidth, y);
      doc.addPage();
      y = 20;
    }

    // Section title
    const title = section.querySelector("h3")?.innerText || "";
    doc.setFontSize(16);
    doc.setTextColor('#003366');
    doc.setFont("helvetica", "bold");
    doc.text(title, marginLeft, y);
    y += lineHeight + 2;

    // Prepare table data: label & value from <p>
    const paragraphs = Array.from(section.querySelectorAll("p"));
    const tableData = paragraphs.map(p => {
      // Example: "Total Credits: 15" → ["Total Credits", "15"]
      const splitIndex = p.innerText.indexOf(":");
      if (splitIndex === -1) return [p.innerText, ""];
      const label = p.innerText.slice(0, splitIndex).trim();
      const value = p.innerText.slice(splitIndex + 1).trim();
      return [label, value];
    });

    // Draw table
    y = drawTable(doc, marginLeft, y, pageWidth - 2 * marginLeft, lineHeight * 1.5, tableData);

    // Draw separator line except last section
    if (index !== sections.length - 1) {
      y += 5;
      doc.setDrawColor('#cccccc');
      doc.setLineWidth(0.5);
      doc.line(marginLeft, y, pageWidth - marginLeft, y);
      y += lineHeight;
    }
  });

  // === Footer on last page ===
  addFooter(doc, pageWidth, y);

  // Save PDF
  doc.save("GPA_Summary.pdf");
}

// Draw footer with page number and date
function addFooter(doc, pageWidth, yPos) {
  const pageCount = doc.internal.getNumberOfPages();
  const page = doc.internal.getCurrentPageInfo().pageNumber;
  const dateStr = new Date().toLocaleDateString();

  doc.setFontSize(10);
  doc.setTextColor('#888888');
  doc.setFont("helvetica", "italic");

  doc.text(`Generated on: ${dateStr}`, 15, 290);
  doc.text(`Page ${page} of ${pageCount}`, pageWidth - 40, 290);
}

// Draw a simple 2-column table with label & value
function drawTable(doc, x, y, width, rowHeight, data) {
  const col1Width = width * 0.6;
  const col2Width = width * 0.4;

  doc.setFontSize(12);
  doc.setTextColor('#000000');
  doc.setFont("helvetica", "normal");

  data.forEach(([label, value]) => {
    // Add page break if near bottom
    if (y + rowHeight > 280) {
      addFooter(doc, 210, y);
      doc.addPage();
      y = 20;
    }

    // Draw label (bold)
    doc.setFont("helvetica", "bold");
    doc.text(label, x + 2, y + rowHeight - 4);

    // Draw value
    doc.setFont("helvetica", "normal");
    doc.text(value, x + col1Width + 5, y + rowHeight - 4);

    // Draw horizontal line
    doc.setDrawColor('#eeeeee');
    doc.setLineWidth(0.5);
    doc.line(x, y + rowHeight, x + width, y + rowHeight);

    y += rowHeight;
  });

  return y;
}
