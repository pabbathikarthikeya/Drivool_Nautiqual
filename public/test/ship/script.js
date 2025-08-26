// main-script.js (or directly in the <script> tag)

const appData = {
  vesselName: "MV Ocean Explorer",
  lastUpdated: "Nov 15, 2023 14:45 UTC",
  nextCrewChange: {
    date: "Dec 1, 2023",
    pendingCount: 2,
  },
  crewStatusOverview: {
    compliant: "Fully Compliant",
    alerts: 2,
    critical: 1,
  },
  crewCounts: {
    onboard: {
      count: 8,
      description: "Active crew members",
      gradient: "linear-gradient(135deg, #00cc66, #66ff99)",
    },
    pendingRelief: {
      count: 2,
      description: "Due for crew change",
      gradient: "linear-gradient(135deg, #ffaa00, #ffcc66)",
    },
    vacantPositions: {
      count: 1,
      description: "2nd Engineer required",
      gradient: "linear-gradient(135deg, #ff3300, #ff6666)",
    },
  },
  chartsData: {
    nationalityDistribution: {
      labels: [
        "British",
        "American",
        "Singaporean",
        "Canadian",
        "Australian",
        "Filipino",
        "Mexican",
        "Russian",
        "Egyptian",
        "Spanish",
      ],
      data: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      backgroundColors: [
        "#0066cc",
        "#00cc66",
        "#ff3300",
        "#ffaa00",
        "#00ccff",
        "#9900cc",
        "#cc0066",
        "#009999",
        "#663300",
        "#996600",
      ],
    },
    ageDistribution: {
      labels: ["20-29", "30-39", "40-49", "50+"],
      data: [2, 4, 3, 1],
      backgroundColor: "#0066cc",
    },
    rankExperienceDistribution: {
      labels: [
        "Master",
        "Chief Officer",
        "Second Officer",
        "Chief Engineer",
        "First Engineer",
        "Electrician",
        "Bosun",
        "AB Seaman",
        "Cook",
      ],
      datasets: [
        {
          label: "Junior (<3y)",
          data: [0, 0, 0, 0, 0, 0, 0, 1, 0],
          backgroundColor: "#0066cc",
        },
        {
          label: "Mid (3-7y)",
          data: [0, 0, 1, 0, 0, 0, 0, 1, 1],
          backgroundColor: "#00cc66",
        },
        {
          label: "Senior (7-15y)",
          data: [0, 1, 0, 0, 1, 1, 1, 0, 0],
          backgroundColor: "#ffaa00",
        },
        {
          label: "Expert (15y+)",
          data: [1, 0, 0, 1, 0, 0, 0, 0, 0],
          backgroundColor: "#ff3300",
        },
      ],
      crewDetails: {
        Master: ["John Smith (15y)"],
        "Chief Officer": ["Michael Johnson (8y)"],
        "Second Officer": ["Robert Chen (5y)"],
        "Chief Engineer": ["David Wilson (20y)"],
        "First Engineer": ["James Brown (10y)"],
        Electrician: ["Thomas Lee (7y)"],
        Bosun: ["Carlos Mendez (12y)"],
        "AB Seaman": ["Mohammed Ali (2y)", "Ivan Petrov (4y)"],
        Cook: ["Luis Garcia (6y)"],
      },
    },
    deptExperience: {
      labels: [
        "Deck Officers",
        "Engine Officers",
        "Deck Ratings",
        "Engine Ratings",
        "Catering",
      ],
      data: [9.3, 8.5, 3, 7, 6],
    },
  },
  kpiMetrics: [
    {
      title: "Crew Retention Rate",
      value: "87%",
      trend: {
        text: "↑ 5% from last quarter",
        type: "up",
      },
      details: "Target: ≥85% | Industry avg: 82%",
    },
    {
      title: "Contract Compliance",
      value: "91%",
      trend: {
        text: "↓ 2% from last month",
        type: "down",
      },
      details: "1 expired contract | Target: ≥95%",
    },
    {
      title: "Training Completion",
      value: "94%",
      trend: {
        text: "↑ 8% from last quarter",
        type: "up",
      },
      details: "2 courses pending | Target: ≥90%",
    },
    {
      title: "Average Tenure",
      value: "2.8 yrs",
      trend: {
        text: "↑ 0.3 yrs",
        type: "up",
      },
      details: "Stability index: 8.2/10 | Target: ≥2.5 yrs",
    },
    {
      title: "Crew Change Cost",
      value: "$4,200",
      trend: {
        text: "↓ $600 from last quarter",
        type: "down",
      },
      details: "Target: ≤$4,500 | Last quarter: $4,800",
    },
    {
      title: "Medical Incidents",
      value: "1",
      trend: {
        text: "↓ 2 from last quarter",
        type: "down",
      },
      details: "This quarter | Last quarter: 3",
    },
  ],
  crewList: {
    alerts: {
      overdue: 2,
      critical: 1,
      totalCrew: 10,
    },
    members: [
      {
        rank: "Master",
        name: "John Smith",
        nationality: "British",
        age: 48,
        experienceYears: 15,
        experienceLevel: "Expert",
        contractEnd: "2024-02-15",
        daysOnboard: 76,
        rotationStatus: "On schedule",
        statusClass: "status-onboard",
      },
      {
        rank: "Chief Officer",
        name: "Michael Johnson",
        nationality: "American",
        age: 36,
        experienceYears: 8,
        experienceLevel: "Senior",
        contractEnd: "2024-01-30",
        daysOnboard: 32,
        rotationStatus: "On schedule",
        statusClass: "status-onboard",
      },
      {
        rank: "Second Officer",
        name: "Robert Chen",
        nationality: "Singaporean",
        age: 29,
        experienceYears: 5,
        experienceLevel: "Mid",
        contractEnd: "2023-12-20",
        daysOnboard: 88,
        rotationStatus: "Flight booked",
        statusClass: "status-pending",
      },
      {
        rank: "Chief Engineer",
        name: "David Wilson",
        nationality: "Canadian",
        age: 52,
        experienceYears: 20,
        experienceLevel: "Expert",
        contractEnd: "2024-03-10",
        daysOnboard: 67,
        rotationStatus: "On schedule",
        statusClass: "status-onboard",
      },
      {
        rank: "First Engineer",
        name: "James Brown",
        nationality: "Australian",
        age: 41,
        experienceYears: 10,
        experienceLevel: "Senior",
        contractEnd: "2024-01-15",
        daysOnboard: 15,
        rotationStatus: "On schedule",
        statusClass: "status-onboard",
      },
      {
        rank: "Electrician",
        name: "Thomas Lee",
        nationality: "Filipino",
        age: 38,
        experienceYears: 7,
        experienceLevel: "Senior",
        contractEnd: "2024-02-01",
        daysOnboard: 124,
        rotationStatus: "Delayed (visa)",
        statusClass: "status-overdue",
      },
      {
        rank: "Bosun",
        name: "Carlos Mendez",
        nationality: "Mexican",
        age: 45,
        experienceYears: 12,
        experienceLevel: "Senior",
        contractEnd: "2024-01-05",
        daysOnboard: 46,
        rotationStatus: "On schedule",
        statusClass: "status-onboard",
      },
      {
        rank: "AB Seaman",
        name: "Ivan Petrov",
        nationality: "Russian",
        age: 33,
        experienceYears: 4,
        experienceLevel: "Mid",
        contractEnd: "2023-12-15",
        daysOnboard: 92,
        rotationStatus: "Recruiting",
        statusClass: "status-overdue",
      },
      {
        rank: "AB Seaman",
        name: "Mohammed Ali",
        nationality: "Egyptian",
        age: 27,
        experienceYears: 2,
        experienceLevel: "Junior",
        contractEnd: "2024-02-28",
        daysOnboard: 98,
        rotationStatus: "On schedule",
        statusClass: "status-onboard",
      },
      {
        rank: "Cook",
        name: "Luis Garcia",
        nationality: "Spanish",
        age: 39,
        experienceYears: 6,
        experienceLevel: "Mid",
        contractEnd: "2024-02-10",
        daysOnboard: 10,
        rotationStatus: "On schedule",
        statusClass: "status-onboard",
      },
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Header Information
  document.getElementById("docTitle").textContent =
    appData.vesselName + " - Crew Analytics Dashboard";
  document.getElementById("vesselName").textContent = appData.vesselName;
  document.getElementById("lastUpdated").textContent = appData.lastUpdated;
  document.getElementById("nextCrewChangeDate").textContent =
    appData.nextCrewChange.date;
  document.getElementById(
    "nextCrewChangeBadge"
  ).textContent = `${appData.nextCrewChange.pendingCount} pending`;

  // 2. Crew Status Overview Badges
  const crewStatusBadgesDiv = document.getElementById("crewStatusBadges");
  crewStatusBadgesDiv.innerHTML = `
        <span class="badge badge-success">${appData.crewStatusOverview.compliant}</span>
        <span class="badge badge-warning">${appData.crewStatusOverview.alerts} Alerts</span>
        <span class="badge badge-danger">${appData.crewStatusOverview.critical} Critical</span>
    `;

  // 3. Crew Status Cards
  const crewStatusCardsDiv = document.getElementById("crewStatusCards");
  crewStatusCardsDiv.innerHTML = ""; // Clear existing content
  for (const key in appData.crewCounts) {
    const cardData = appData.crewCounts[key];
    const cardHtml = `
            <div class="status-card" style="background: ${cardData.gradient};">
                <h3>${key
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (str) => str.toUpperCase())}</h3>
                <div class="count">${cardData.count}</div>
                <p>${cardData.description}</p>
            </div>
        `;
    crewStatusCardsDiv.insertAdjacentHTML("beforeend", cardHtml);
  }

  // 4. KPI Performance Metrics
  const kpiOverviewBadgesDiv = document.getElementById("kpiOverviewBadges");
  kpiOverviewBadgesDiv.innerHTML = `
        <span class="badge badge-success">4/6 KPIs Met</span>
        <span class="badge badge-info">Updated today</span>
    `;

  const kpiContainerDiv = document.getElementById("kpiContainer");
  kpiContainerDiv.innerHTML = ""; // Clear existing content
  appData.kpiMetrics.forEach((kpi) => {
    const trendClass = kpi.trend.type === "up" ? "trend-up" : "trend-down";
    const kpiHtml = `
            <div class="kpi-card">
                <div class="kpi-title">${kpi.title}</div>
                <div class="kpi-value">${kpi.value}</div>
                <div class="kpi-trend">
                    <span class="${trendClass}">${kpi.trend.text}</span>
                </div>
                <p>${kpi.details}</p>
            </div>
        `;
    kpiContainerDiv.insertAdjacentHTML("beforeend", kpiHtml);
  });

  // 5. Crew List & Rotation Schedule Badges
  const crewListBadgesDiv = document.getElementById("crewListBadges");
  crewListBadgesDiv.innerHTML = `
        <span class="badge badge-warning">${appData.crewList.alerts.overdue} Overdue</span>
        <span class="badge badge-danger">${appData.crewList.alerts.critical} Critical</span>
        <span class="badge badge-info">${appData.crewList.alerts.totalCrew} Total Crew</span>
    `;

  // 6. Crew Table
  const crewTableBody = document.getElementById("crewTableBody");
  crewTableBody.innerHTML = ""; // Clear existing rows
  appData.crewList.members.forEach((crew) => {
    const row = `
            <tr>
                <td>${crew.rank}</td>
                <td>${crew.name}</td>
                <td>${crew.nationality}</td>
                <td>${crew.age}</td>
                <td><span class="experience-level ${crew.experienceLevel.toLowerCase()}">${
      crew.experienceLevel
    } (${crew.experienceYears}y)</span></td>
                <td>${crew.contractEnd}</td>
                <td>${crew.daysOnboard}</td>
                <td><span class="status-badge ${crew.statusClass}">${
      crew.rotationStatus
    }</span></td>
            </tr>
        `;
    crewTableBody.insertAdjacentHTML("beforeend", row);
  });

  // 7. Chart.js Configurations (Updated to use appData)

  // Nationality Distribution Chart
  const nationalityCtx = document
    .getElementById("nationalityChart")
    .getContext("2d");
  new Chart(nationalityCtx, {
    type: "doughnut",
    data: {
      labels: appData.chartsData.nationalityDistribution.labels,
      datasets: [
        {
          data: appData.chartsData.nationalityDistribution.data,
          backgroundColor:
            appData.chartsData.nationalityDistribution.backgroundColors,
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "right",
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return `${context.label}: ${context.raw} crew member`;
            },
          },
        },
      },
      cutout: "65%",
    },
  });

  // Age Distribution Chart
  const ageCtx = document.getElementById("ageChart").getContext("2d");
  new Chart(ageCtx, {
    type: "bar",
    data: {
      labels: appData.chartsData.ageDistribution.labels,
      datasets: [
        {
          label: "Number of Crew",
          data: appData.chartsData.ageDistribution.data,
          backgroundColor: appData.chartsData.ageDistribution.backgroundColor,
          borderWidth: 1,
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
      },
    },
  });

  // Rank Distribution by Experience Level Chart
  const rankExperienceCtx = document
    .getElementById("rankExperienceChart")
    .getContext("2d");
  new Chart(rankExperienceCtx, {
    type: "bar",
    data: {
      labels: appData.chartsData.rankExperienceDistribution.labels,
      datasets: appData.chartsData.rankExperienceDistribution.datasets.map(
        (dataset) => ({
          label: dataset.label,
          data: dataset.data,
          backgroundColor: dataset.backgroundColor,
          borderWidth: 1,
          borderRadius: 4,
        })
      ),
    },
    options: {
      responsive: true,
      scales: {
        x: {
          stacked: true,
        },
        y: {
          stacked: true,
          beginAtZero: true,
          ticks: {
            stepSize: 1,
          },
        },
      },
      plugins: {
        legend: {
          position: "top",
        },
        tooltip: {
          callbacks: {
            afterLabel: function (context) {
              const rank =
                appData.chartsData.rankExperienceDistribution.labels[
                  context.dataIndex
                ];
              const datasetLabel =
                appData.chartsData.rankExperienceDistribution.datasets[
                  context.datasetIndex
                ].label;
              const crewNames =
                appData.chartsData.rankExperienceDistribution.crewDetails[rank];

              if (crewNames && crewNames.length > 0) {
                // Filter crew names by the current experience level
                const matchingCrew = crewNames.filter((name) => {
                  const years = parseInt(name.match(/\((\d+)y\)/)[1]);
                  if (datasetLabel === "Junior (<3y)") return years < 3;
                  if (datasetLabel === "Mid (3-7y)")
                    return years >= 3 && years < 7;
                  if (datasetLabel === "Senior (7-15y)")
                    return years >= 7 && years < 15;
                  if (datasetLabel === "Expert (15y+)") return years >= 15;
                  return false;
                });
                if (matchingCrew.length > 0) {
                  return ["Crew: " + matchingCrew.join(", ")];
                }
              }
              return "";
            },
          },
        },
      },
    },
  });

  // Average Experience by Department Chart
  const deptExperienceCtx = document
    .getElementById("deptExperienceChart")
    .getContext("2d");
  new Chart(deptExperienceCtx, {
    type: "radar",
    data: {
      labels: appData.chartsData.deptExperience.labels,
      datasets: [
        {
          label: "Average Experience (years)",
          data: appData.chartsData.deptExperience.data,
          backgroundColor: "rgba(0, 102, 204, 0.2)",
          borderColor: "#0066cc",
          pointBackgroundColor: "#0066cc",
          pointBorderColor: "#fff",
          pointHoverBackgroundColor: "#fff",
          pointHoverBorderColor: "#0066cc",
          pointRadius: 5,
          pointHoverRadius: 7,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        r: {
          angleLines: {
            display: true,
          },
          suggestedMin: 0,
          suggestedMax: 15,
          ticks: {
            stepSize: 3,
          },
        },
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: function (context) {
              return `${context.label}: ${context.raw} years`;
            },
          },
        },
      },
    },
  });

  // 8. Footer
  document.getElementById(
    "footerText1"
  ).textContent = `© 2023 Global Shipping Ltd. - Crew Management System | Version 2.2`;
  document.getElementById(
    "footerText2"
  ).textContent = `Data refreshes every 30 minutes | Next update: 15:15 UTC`;
});
