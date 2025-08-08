const gradePoints = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0,
  'B-': 2.7, 'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'F': 0.0
};

const courseCodes = [
  "APS4002", "APS4018", "APS4022", "APS4031", "APS4042", "APS4092", "APS4102", "BIO1002", "BIO1012", "BIO1022", "BIO1032", "BIO1072", "BIO1152", "BIO1162", "BIO1182", "BIO1192", "BMS3012", "BMS3022", "BMS3032", "BMS3042", "BMS3052", "BMS3062", "BMS3072", "BMS3083", "BMS3093", "BMS3122", "BMS3142", "BMS3163", "BMS4013", "BMS4031", "BMS4063", "BMS4082", "BMS4092", "BMS4122", "BMS4998", "BOT2012", "BOT2022", "BOT2042", "BOT2062", "BOT3022", "BOT3032", "BOT3042", "BOT3072", "BOT3082", "BOT3142", "BOT4151", "BOT4998", "CHE1013", "CHE1023", "CHE1081", "CHE1091", "CHE2112", "CHE2181", "CHE2212", "CHE2282", "CHE2312", "CHE2313", "CHE2381", "CHE3112", "CHE3122", "CHE3192", "CHE3212", "CHE3222", "CHE3232", "CHE3282", "CHE3292", "CHE3303", "CHE3313", "CHE3381", "CHE3392", "CHE3413", "CHE3481", "CHE3491", "CHE3512", "CHE4112", "CHE4122", "CHE4213", "CHE4222", "CHE4312", "CHE4322", "CHE4412", "CHE4512", "CHE4911", "CHE4921", "CHE4998", "CSC1002", "CSC1013", "CSC1023", "CSC1041", "CSC1051", "CSC2012", "CSC2021", "CSC2032", "CSC2041", "CSC2052", "CSC2112", "CSC3033", "CSC3073", "CSC3081", "CSC3103", "CSC3112", "CSC3152", "CSC3173", "CSC3213", "CSC3252", "CSC4996", "DSC3013", "DSC3023", "DSC3032", "DSC3091", "DSC3101", "DSC3152", "DSC3163", "DSC3173", "DSC3192", "DSC3252", "DSC3263", "DSC4013", "DSC4173", "DSC4213", "DSC4996", "ECN101", "ECN102", "ECN2001", "ECN2002", "ECN324", "ENG1002", "ENG2002", "ENS3013", "ENS3022", "ENS3033", "ENS3042", "ENS3052", "ENS3213", "ENS3223", "ENS3312", "ENS3512", "ENS4022", "ENS4032", "ENS4212", "ENS4233", "ENS4292", "ENS4912", "ENS4921", "ENS4998", "FNA1001", "GEO1013", "GEO1021", "GEO1033", "GEO1041", "GEO2013", "GEO2023", "GEO2052", "GEO2092", "GEO3022", "GEO3032", "GEO3042", "GEO3052", "GEO3083", "GEO3152", "GEO4042", "GEO4052", "GEO4103", "GEO4113", "GEO4123", "GEO4998", "MAT1002", "MAT1013", "MAT1023", "MAT1073", "MAT1083", "MAT1092", "MAT1202", "MAT1213", "MAT1223", "MAT2013", "MAT2023", "MAT2043", "MAT2063", "MAT2072", "MAT2113", "MAT2123", "MAT2132", "MAT2213", "MAT3013", "MAT3023", "MAT3053", "MAT3073", "MAT3083", "MAT3103", "MAT3113", "MAT3122", "MAT3133", "MAT3143", "MAT3152", "MAT3163", "MAT3213", "MAT3991", "MAT4006", "MAT4013", "MAT4023", "MAT4033", "MAT4043", "MAT4063", "MAT4083", "MAT4112", "MAT4123", "MAT4132", "MAT4996", "MBB2013", "MBB2161", "MBB2212", "MBB2263", "MBB3012", "MBB3063", "MBB3113", "MBB3162", "MBB3222", "MBB3263", "MBB3332", "MBB3353", "MBB3372", "MBB4012", "MBB4122", "MBB4162", "MBB4413", "MBB4723", "MBB4913", "MBB4951", "MBB4998", "MGT101", "MGT103", "MGT206", "MGT207", "MGT208", "MGT209", "MGT211", "MGT301", "MGT304", "MGT305", "MGT307", "MGT421", "MGT423", "MGT424", "MGT438", "MIC3012", "MIC3022", "MIC3042", "MIC3052", "MIC3062", "MIC3162", "MIC3172", "MIC3182", "MIC4132", "MIC4998", "PHY1103", "PHY1203", "PHY1911", "PHY1921", "PHY2102", "PHY2302", "PHY2402", "PHY2852", "PHY2911", "PHY2921", "PHY2931", "PHY3102", "PHY3112", "PHY3202", "PHY3212", "PHY3302", "PHY3502", "PHY3602", "PHY3703", "PHY3911", "PHY3932", "PHY3942", "PHY3992", "PHY4202", "PHY4302", "PHY4402", "PHY4502", "PHY4602", "PHY4912", "PHY4922", "PHY4996", "PSC101", "SCI4003", "SED1013", "STA1013", "STA1023", "STA1031", "STA1041", "STA2013", "STA2033", "STA2042", "STA2102", "STA3013", "STA3033", "STA3052", "STA3072", "STA3093", "STA3113", "STA3131", "STA3141", "STA3252", "STA4023", "STA4043", "STA4053", "STA4073", "STA4996", "ZOO2012", "ZOO2192", "ZOO2212", "ZOO2222", "ZOO2232", "ZOO3022", "ZOO3072", "ZOO3142", "ZOO3222", "ZOO3232", "ZOO3262", "ZOO3272", "ZOO3312", "ZOO3322", "ZOO3332", "ZOO3353", "ZOO4212", "ZOO4242", "ZOO4282", "ZOO4998"
];

let courseCounter = 0;

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('calculator')) {
    renderCalculatorUI();
  }
});

function renderCalculatorUI() {
  const container = document.getElementById('calculator');

  const table = document.createElement('table');
  table.className = "w-full border text-sm";
  table.innerHTML = `
    <thead class="bg-gray-200">
      <tr>
        <th class="border p-2">Course Code</th>
        <th class="border p-2">Grade</th>
        <th class="border p-2">Credit</th>
        <th class="border p-2">Year</th>
        <th class="border p-2">Action</th>
      </tr>
    </thead>
    <tbody id="courseTableBody"></tbody>
  `;

  const controls = document.createElement('div');
  controls.className = "mt-4 space-x-2";

  const addBtn = document.createElement('button');
  addBtn.textContent = "Add Course";
  addBtn.className = "bg-blue-600 text-white px-4 py-2 rounded";
  addBtn.onclick = () => addRow();

  const calcBtn = document.createElement('button');
  calcBtn.textContent = "Calculate GPA";
  calcBtn.className = "bg-green-600 text-white px-4 py-2 rounded";
  calcBtn.onclick = () => calculateGPA();

  const output = document.createElement('div');
  output.id = "gpaOutput";
  output.className = "mt-6";

  controls.appendChild(addBtn);
  controls.appendChild(calcBtn);

  container.appendChild(table);
  container.appendChild(controls);
  container.appendChild(output);

  for (let i = 0; i < 3; i++) addRow();
}

function addRow() {
  const tbody = document.getElementById('courseTableBody');
  const row = document.createElement('tr');
  const id = courseCounter++;

  row.id = `row-${id}`;
  const courseOptions = courseCodes.map(c => `<option value="${c}">${c}</option>`).join('');

  row.innerHTML = `
    <td class="border p-2">
      <select id="code-${id}" class="course-select w-full p-1 border">${courseOptions}</select>
    </td>
    <td class="border p-2">
      <select id="grade-${id}" class="w-full p-1 border">
        ${Object.keys(gradePoints).map(g => `<option value="${g}">${g}</option>`).join('')}
      </select>
    </td>
    <td class="border p-2"><input id="credit-${id}" type="number" readonly class="w-full p-1 border bg-gray-100"></td>
    <td class="border p-2"><input id="year-${id}" type="number" readonly class="w-full p-1 border bg-gray-100"></td>
    <td class="border p-2 text-center">
      <button onclick="deleteRow(${id})" class="text-red-500">Delete</button>
    </td>
  `;

  tbody.appendChild(row);

  // Initialize Selectize for the new dropdown
  const selectEl = row.querySelector('.course-select');
  $(selectEl).selectize({
    create: false,
    sortField: 'text',
    onChange: () => autoFill(id)
  });
}

function deleteRow(id) {
  const row = document.getElementById(`row-${id}`);
  if (row) row.remove();
}

function autoFill(id) {
  const code = document.getElementById(`code-${id}`).value.toUpperCase().trim();
  const creditInput = document.getElementById(`credit-${id}`);
  const yearInput = document.getElementById(`year-${id}`);

  if (/^[A-Z]{3}\d{4}$/.test(code)) {
    const prefix = code.slice(0, 3);
    const year = parseInt(code[3]);
    const credit = prefix === 'ENG' ? 0 : parseInt(code[6]);

    if ([1, 2, 3, 4].includes(year)) {
      yearInput.value = year;
      creditInput.value = credit;
    } else {
      yearInput.value = '';
      creditInput.value = '';
    }
  } else {
    yearInput.value = '';
    creditInput.value = '';
  }
}

function calculateGPA() {
  const results = { 1: [], 2: [], 3: [], 4: [] };
  const yearWeights = { 1: 0.8, 2: 0.8, 3: 1.2, 4: 1.2 };
  const output = document.getElementById('gpaOutput');
  output.innerHTML = "";

  let totalWeightedPoints = 0;
  let totalWeight = 0;
  let totalCreditsAllYears = 0;

  for (let i = 0; i < courseCounter; i++) {
    const codeEl = document.getElementById(`code-${i}`);
    const gradeEl = document.getElementById(`grade-${i}`);
    const creditEl = document.getElementById(`credit-${i}`);
    const yearEl = document.getElementById(`year-${i}`);

    if (!codeEl || !gradeEl || !creditEl || !yearEl) continue;

    const code = codeEl.value.trim();
    const grade = gradeEl.value;
    const credit = parseInt(creditEl.value);
    const year = parseInt(yearEl.value);

    if (!code || isNaN(credit) || isNaN(year)) continue;
    if (!gradePoints.hasOwnProperty(grade)) continue;
    if (![1, 2, 3, 4].includes(year)) continue;

    results[year].push({ grade, credit });
  }

  for (const [year, courses] of Object.entries(results)) {
    const yr = parseInt(year);
    if (courses.length === 0) continue;

    const totalCredits = courses.reduce((sum, c) => sum + c.credit, 0);
    const totalPoints = courses.reduce((sum, c) => sum + (gradePoints[c.grade] * c.credit), 0);
    const gpa = totalCredits === 0 ? 0 : totalPoints / totalCredits;
    const weight = yearWeights[yr];
    const scaledGPA = gpa * (weight / 4);

    totalWeightedPoints += scaledGPA;
    totalWeight += weight;
    totalCreditsAllYears += totalCredits;

    output.innerHTML += `
      <div class="year-output">
        <h3>📘 Year ${yr}</h3>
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
    output.innerHTML += `
      <div class="year-output" style="border-left-color:#e53935;">
        <h3>⚠️ No Valid Data</h3>
        <p>Please enter valid course data to calculate GPA.</p>
      </div>
    `;
  }
}
