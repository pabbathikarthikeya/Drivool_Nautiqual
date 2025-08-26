import { auth } from "./auth.js";
import { config } from "../config/config.js";
import { pageContent } from "../config/content.js";
import tableFrame, {
  pushTagstoBBC,
  toggleAllSelections,
} from "../config/table.js";
import { initM } from "./opration.js";
window.initM = initM;
import Auth from "./auth.js";
import { sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/9.19.1/firebase-auth.js";
const authInstance = new Auth();

document.addEventListener("DOMContentLoaded", async () => {
  const inlet = document.getElementById("inlet");

  // Check if the user is logged in
  if (authInstance.currentUser) {
    // Load the dashboard if user is authenticated

    renderDashboard(inlet);
  } else {
    // Load the login form if no user is logged in
    document.getElementById("inlet").style.justifyContent = "center";
    renderLoginForm(inlet);
  }
});

// Function to render the login form
function renderLoginForm(container) {
  container.innerHTML = `
        <div class="login-container">
            <div class="login-card">
                <h1>Welcome Back</h1>
                <p>Sign in to continue to Nautiqal</p>
                <form class="login-form" id="loginForm" autocomplete="on">
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" required>
                         <span id="togglePassword" style="position: relative; right: -372px;top: -39px; cursor: pointer;user-select: none;">
                    👁️
                </span>
                    </div>
                    <button type="submit" class="btn-login">Sign In</button>
                     <a id="resetPasswordButton" style="color:blue; cursor: pointer; text-align: center;">Forgot password?</a>
                      
                </form>
            </div>
        </div>
    `;

  // Reset Password Functionality
  const emailInput = document.getElementById("email");
  const resetPasswordButton = document.getElementById("resetPasswordButton");
  resetPasswordButton.addEventListener("click", async () => {
    const email = emailInput.value.trim();

    if (!email) {
      alert("Please enter a valid email address.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      alert(`A password reset link has been sent to ${email}.`);
    } catch (error) {
      console.error("Error sending password reset email:", error);
      alert(`Failed to send reset link. ${error.message}`);
    }
  });

  //Password Visibility Toggle Button:

  const togglePassword = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("password");

  togglePassword.addEventListener("click", () => {
    // Toggle the type attribute
    const type =
      passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);

    // Change the button text/icon
    togglePassword.textContent = type === "password" ? "👁️" : "🙈";
  });
  // Login form utility
  const loginForm = document.getElementById("loginForm");
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const loggedIn = await authInstance.login(email, password);

    if (loggedIn) {
      renderDashboard(document.getElementById("inlet"));
    } else {
      alert("Login failed. Please check your credentials.");
    }
  });
}

// Function to render the dashboard
function renderDashboard(container) {
  const fetched = JSON.parse(localStorage.getItem("apiData"));
  const meta = fetched.tenantData.meta;
  document.getElementById("inlet").style.justifyContent = "normal";
  document.getElementById("title").innerHTML = config.title;
  container.innerHTML = `
        <aside id="sidebar" class="sidebar">
            <div class="sidebar-header">
                <img src="${meta.logo}" id="logo" class="logo" alt="Logo">
                <h2 id="name">${meta.name}</h2>
                <button id="toggle-btn" class="toggle-btn">&#9776;</button>
            </div>
           <div class="menu-item" data-submenu-id="submenu-0" onclick="initM('switch_account')"><i class="fas fa-home"  style="color:red;"></i>
          <span>${meta.account}</span></div>
         
            <nav id="menu"></nav>
        </aside>
        <main class="main-content">
            <div class="page-header">
              <div class="page-header-left">
                <div id="page-header-icon" class="page-header-icon">
                  <i class="${config.icon}"></i>
                </div>
                <div class="page-header-content">
                  <h1 class="page-title" id="page-title">Analytics Dashboard</h1>
                  <p class="page-subtitle" id="page-subtitle">Real-time System Overview</p>
                </div>
              </div>
              <button id="upload-btn" class="upload-btn hide">Upload</button>
            </div>
            <div class="page-container" id="page-container"></div>
            <button id="btn-logout" class="btn-logout">Logout</button>
        </main>
    <div id="mainModal" class="modal">
        <div id="modalContent" class="modal-content">
        </div>
    </div>
    `;

  renderSidebar(authInstance.currentUser);
  renderUserProfile(authInstance.currentUser);
  loadPage("dashboard");
}

function renderSidebar(currentUser) {
  // document.getElementById("user-name").textContent = currentUser.name;
  // document.getElementById("user-role").textContent = currentUser.role;
  // document.getElementById("user-avatar").src = currentUser.img;

  const menuContainer = document.getElementById("menu");
  menuContainer.innerHTML = ""; // Clear the menu
  const fetched = JSON.parse(localStorage.getItem("apiData"));
  const menuData = fetched.menuStructure;
  menuData.forEach((item, index) => {
    if (currentUser.permissions.includes(item.link)) {
      // Create the main menu item
      let menuItem = document.createElement("div");
      menuItem.classList.add("menu-item");
      menuItem.dataset.submenuId = `submenu-${index}`; // Link submenu by ID
      menuItem.innerHTML = `<i class="${item.icon}"></i>
          <span>${item.title}</span>
          ${
            item.submenu
              ? '<i class="submenu-icon fas fa-chevron-down"></i>'
              : ""
          }
        `;
      menuContainer.appendChild(menuItem);

      // Check if the item has a submenu and user has permissions for submenu items
      if (item.submenu) {
        let submenu = document.createElement("div");
        submenu.classList.add("submenu");
        submenu.id = `submenu-${index}`; // ID to link with menu item

        // Add submenu items based on user permissions
        item.submenu.forEach((sub) => {
          if (currentUser.permissions.includes(sub.link)) {
            let subItem = document.createElement("div");
            subItem.classList.add("menu-item");
            subItem.textContent = sub.title;
            subItem.onclick = () => loadPage(sub.link);
            submenu.appendChild(subItem);
          }
        });

        // Append the submenu only if it has accessible items
        if (submenu.children.length > 0) {
          menuContainer.appendChild(submenu);
          menuItem.classList.add("has-submenu"); // Optional styling
          // menuItem.onclick = () => toggleSubmenu(menuItem, submenu); // Toggle event
        }
      } else {
        // Load the page directly if there's no submenu
        menuItem.onclick = () => loadPage(item.link);
      }
    }
  });
  initMenu();
}

function renderUserProfile(currentUser) {
  const fetched = JSON.parse(localStorage.getItem("apiData"));
  const profileSection = document.createElement("div");
  profileSection.classList.add("user-profile");
  profileSection.innerHTML = `
      <img class="user-avatar" src="${currentUser.img}" alt="${currentUser.name}" />
      <div class="user-info">
        <span class="user-name">${currentUser.name}</span>
        <span class="user-role">${fetched.menuProfileData}</span>
      </div>
      <button id="btn-logout" class="btn-logout">
       <i class="fas fa-sign-out-alt"></i>
       </button>
    `;
  document.getElementById("sidebar").appendChild(profileSection);
  // Logout function
  document
    .getElementById("btn-logout")
    .addEventListener("click", async function () {
      try {
        await authInstance.logout();
        renderLoginForm(document.getElementById("inlet"));
      } catch (error) {
        console.error("Logout failed:", error.message);
      }
    });
}
export let fetched, user, appType, tenant;

// Load a specific page
async function loadPage(page) {
  $("#page-container").html(pageLoader);
  localStorage.setItem("page", page);
  fetched = JSON.parse(localStorage.getItem("apiData"));
  user = JSON.parse(localStorage.getItem("currentUser"));
  appType = fetched.tenantData.type;
  tenant = fetched.adminData.lastLogin;

  if (pageContent[appType][page] && pageContent[appType][page]["uploadbtn"]) {
    const uploadBtn = document.getElementById("upload-btn");
    if (uploadBtn) {
      uploadBtn.classList.remove("hide");
      // Attach event listener to the upload button
      uploadBtn.addEventListener("click", () => {
        fnUploadBtn();
        initM("upload");
      });
    }
  }

  const content = pageContent[appType][page];

  if (content) {
    // Set page title
    const pageTitle = document.getElementById("page-title");
    if (pageTitle) {
      pageTitle.textContent = content.title;
    }

    // Set page subtitle
    const pageSubtitle = document.getElementById("page-subtitle");
    if (pageSubtitle) {
      pageSubtitle.textContent = content.subtitle;
    }

    const pageIcon = document.getElementById("page-header-icon");
    if (pageIcon) {
      pageIcon.innerHTML = `<i class="${content.icon}"></i>`;
    }

    // Update stats container
    if (content.displayType === "Dashboard") {
      const statsContainer = document.getElementById("page-container");
      if (statsContainer) {
        statsContainer.innerHTML = ""; // Clear previous content
        const categoryWrapper = document.createElement("div");
        categoryWrapper.classList.add("category-wrapper");

        try {
          const dynamicValues = await content.fetchData(
            appType,
            tenant,
            page,
            user.auth.uid
          );
          function mergeDashboardData(template, dynamicValues) {
            const mergedCategories = template.categories.map((category) => {
              const updatedStats = category.stats.map((stat) => {
                const dynamicCategory = dynamicValues[category.id]; // Match category dynamically
                return {
                  ...stat,
                  value: dynamicCategory?.[stat.id] || "N/A", // Use dynamic value or fallback
                };
              });
              return { ...category, stats: updatedStats };
            });
            return { ...template, categories: mergedCategories };
          }
          const dashboardData = mergeDashboardData(content, dynamicValues);
          renderAnalyticsDashboard(dashboardData);
          // renderAnalyticsDashboard(data);
        } catch (error) {
          console.error("Error fetching data:", error);
          dataTableContainer.innerHTML = "Failed to load data.";
        }
        function renderAnalyticsDashboard(dashboardData) {
          dashboardData.categories.forEach((category) => {
            // Create category container
            const categoryContainer = document.createElement("div");
            categoryContainer.classList.add("category-container");

            // Create category header
            const categoryHeader = document.createElement("h3");
            categoryHeader.textContent = category.header;
            categoryHeader.classList.add("category-header");
            categoryContainer.appendChild(categoryHeader);

            // Create stats row
            const statsRow = document.createElement("div");
            statsRow.classList.add("stats-row");

            category.stats.forEach((stat) => {
              const statCard = document.createElement("div");
              statCard.classList.add("stat-card");
              statCard.style.background = stat.background || "#ccc"; // Default background if missing
              statCard.innerHTML = `
            <div class="icon">
              <i class="${stat.icon || ""}"></i>
            </div>
            <div class="details">
              <div class="title">${stat.title || "N/A"}</div>
              <hr>
              <div class="subtitle">${stat.subtitle || ""}</div>
              <div class="value">${stat.value || "0"}</div>
            </div>
          `;
              statsRow.appendChild(statCard);
            });

            categoryContainer.appendChild(statsRow);
            categoryWrapper.appendChild(categoryContainer);
          });
        }
        statsContainer.appendChild(categoryWrapper);
      }
    }
    if (content.displayType === "Fleet-Insight") {
      let shipData = [];

      // Define a set of consistent colors for charts
      const chartColors = [
        "#3498db",
        "#2ecc71",
        "#f1c40f",
        "#e74c3c",
        "#9b59b6", // Primary colors
        "#1abc9c",
        "#d35400",
        "#c0392b",
        "#7f8c8d",
        "#f39c12", // Secondary colors
        "#8e44ad",
        "#27ae60",
        "#c8d6e5",
        "#ff6b6b",
        "#ffa502", // Additional colors
      ];

      // Global chart instances to destroy and recreate on resize
      let fleetCompositionChart,
        crewDonutChart,
        statusDonutChart,
        ageBarChart,
        flagDonutChart,
        scatterPlotChart;

      /**
       * Renders the Fleet Composition by Ship Type as a Pie Chart using Chart.js.
       */
      function renderFleetCompositionPieChart() {
        const canvas = document.getElementById("pieChart");
        if (!canvas) return;
        if (fleetCompositionChart) fleetCompositionChart.destroy();

        const typeCounts = {};
        shipData.forEach((ship) => {
          typeCounts[ship.type] = (typeCounts[ship.type] || 0) + 1;
        });

        const ctx = canvas.getContext("2d");
        fleetCompositionChart = new Chart(ctx, {
          type: "pie",
          data: {
            labels: Object.keys(typeCounts),
            datasets: [
              {
                data: Object.values(typeCounts),
                backgroundColor: chartColors,
                hoverOffset: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "top",
                labels: {
                  font: {
                    family: "Inter",
                  },
                },
              },
              tooltip: {
                callbacks: {
                  label: function (context) {
                    let label = context.label || "";
                    if (label) {
                      label += ": ";
                    }
                    if (context.parsed !== null) {
                      label += context.parsed;
                    }
                    const total = context.dataset.data.reduce(
                      (sum, val) => sum + val,
                      0
                    );
                    const percentage =
                      ((context.parsed / total) * 100).toFixed(1) + "%";
                    return label + " (" + percentage + ")";
                  },
                },
                bodyFont: {
                  family: "Inter",
                },
                titleFont: {
                  family: "Inter",
                },
              },
            },
          },
        });
      }

      /**
       * Renders the Crew Size Distribution by Vessel Type as a Donut Chart using Chart.js.
       */
      function renderCrewDonutChart() {
        const canvas = document.getElementById("crewDonutChart");
        if (!canvas) return;
        if (crewDonutChart) crewDonutChart.destroy();

        const crewSizeByType = {};
        shipData.forEach((ship) => {
          crewSizeByType[ship.type] =
            (crewSizeByType[ship.type] || 0) + ship.number_of_crew;
        });

        const ctx = canvas.getContext("2d");
        crewDonutChart = new Chart(ctx, {
          type: "doughnut",
          data: {
            labels: Object.keys(crewSizeByType),
            datasets: [
              {
                data: Object.values(crewSizeByType),
                backgroundColor: chartColors,
                hoverOffset: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "top",
                labels: {
                  font: {
                    family: "Inter",
                  },
                },
              },
              tooltip: {
                callbacks: {
                  label: function (context) {
                    let label = context.label || "";
                    if (label) {
                      label += ": ";
                    }
                    if (context.parsed !== null) {
                      label += context.parsed;
                    }
                    const total = context.dataset.data.reduce(
                      (sum, val) => sum + val,
                      0
                    );
                    const percentage =
                      ((context.parsed / total) * 100).toFixed(1) + "%";
                    return label + " (" + percentage + ")";
                  },
                },
                bodyFont: {
                  family: "Inter",
                },
                titleFont: {
                  family: "Inter",
                },
              },
            },
          },
        });
      }

      /**
       * Renders the Current Operational Status as a Donut Chart using Chart.js.
       */
      function renderOperationalStatusDonutChart() {
        const canvas = document.getElementById("statusDonutChart");
        if (!canvas) return;
        if (statusDonutChart) statusDonutChart.destroy();

        const statusCounts = {};
        shipData.forEach((ship) => {
          statusCounts[ship.current_status] =
            (statusCounts[ship.current_status] || 0) + 1;
        });

        const ctx = canvas.getContext("2d");
        statusDonutChart = new Chart(ctx, {
          type: "doughnut",
          data: {
            labels: Object.keys(statusCounts),
            datasets: [
              {
                data: Object.values(statusCounts),
                backgroundColor: ["#2ecc71", "#f1c40f", "#e74c3c", "#3498db"], // Specific colors for status
                hoverOffset: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "top",
                labels: {
                  font: {
                    family: "Inter",
                  },
                },
              },
              tooltip: {
                callbacks: {
                  label: function (context) {
                    let label = context.label || "";
                    if (label) {
                      label += ": ";
                    }
                    if (context.parsed !== null) {
                      label += context.parsed;
                    }
                    const total = context.dataset.data.reduce(
                      (sum, val) => sum + val,
                      0
                    );
                    const percentage =
                      ((context.parsed / total) * 100).toFixed(1) + "%";
                    return label + " (" + percentage + ")";
                  },
                },
                bodyFont: {
                  family: "Inter",
                },
                titleFont: {
                  family: "Inter",
                },
              },
            },
          },
        });
      }

      /**
       * Renders the Fleet Age Distribution as a Bar Chart using Chart.js.
       */
      function renderFleetAgeBarChart() {
        const canvas = document.getElementById("ageBarChart");
        if (!canvas) return;
        if (ageBarChart) ageBarChart.destroy();

        const currentYear = new Date().getFullYear();
        const ageCounts = {};
        shipData.forEach((ship) => {
          const age = currentYear - ship.year_built;
          ageCounts[age] = (ageCounts[age] || 0) + 1;
        });

        const sortedAges = Object.keys(ageCounts).sort(
          (a, b) => parseInt(a) - parseInt(b)
        );
        const sortedCounts = sortedAges.map((age) => ageCounts[age]);

        const ctx = canvas.getContext("2d");
        ageBarChart = new Chart(ctx, {
          type: "bar",
          data: {
            labels: sortedAges.map((age) => `${age} Years`),
            datasets: [
              {
                label: "Number of Ships",
                data: sortedCounts,
                backgroundColor: "#9b59b6",
                borderColor: "#7f8c8d",
                borderWidth: 1,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                title: {
                  display: true,
                  text: "Ship Age (Years)",
                  font: {
                    family: "Inter",
                    size: 14,
                  },
                },
                ticks: {
                  font: {
                    family: "Inter",
                  },
                },
              },
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: "Number of Ships",
                  font: {
                    family: "Inter",
                    size: 14,
                  },
                },
                ticks: {
                  precision: 0,
                  font: {
                    family: "Inter",
                  },
                },
              },
            },
            plugins: {
              legend: {
                display: false,
              },
              tooltip: {
                bodyFont: {
                  family: "Inter",
                },
                titleFont: {
                  family: "Inter",
                },
              },
            },
          },
        });
      }

      /**
       * Renders the Flag State Distribution as a Donut Chart using Chart.js.
       */
      function renderFlagDonutChart() {
        const canvas = document.getElementById("flagDonutChart");
        if (!canvas) return;
        if (flagDonutChart) flagDonutChart.destroy();

        const flagCounts = {};
        shipData.forEach((ship) => {
          flagCounts[ship.flag] = (flagCounts[ship.flag] || 0) + 1;
        });

        const ctx = canvas.getContext("2d");
        flagDonutChart = new Chart(ctx, {
          type: "doughnut",
          data: {
            labels: Object.keys(flagCounts),
            datasets: [
              {
                data: Object.values(flagCounts),
                backgroundColor: chartColors,
                hoverOffset: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "top",
                labels: {
                  font: {
                    family: "Inter",
                  },
                },
              },
              tooltip: {
                callbacks: {
                  label: function (context) {
                    let label = context.label || "";
                    if (label) {
                      label += ": ";
                    }
                    if (context.parsed !== null) {
                      label += context.parsed;
                    }
                    const total = context.dataset.data.reduce(
                      (sum, val) => sum + val,
                      0
                    );
                    const percentage =
                      ((context.parsed / total) * 100).toFixed(1) + "%";
                    return label + " (" + percentage + ")";
                  },
                },
                bodyFont: {
                  family: "Inter",
                },
                titleFont: {
                  family: "Inter",
                },
              },
            },
          },
        });
      }

      /**
       * Renders the Crew Size vs. Deadweight as a Scatter Plot using Chart.js.
       */
      function renderScatterPlot() {
        const canvas = document.getElementById("scatterPlot");
        if (!canvas) return;
        if (scatterPlotChart) scatterPlotChart.destroy();

        const scatterData = shipData.map((ship) => ({
          x: ship.deadweight_tonnage_mt,
          y: ship.number_of_crew,
          r:
            5 +
            (ship.gross_tonnage_gt /
              Math.max(...shipData.map((d) => d.gross_tonnage_gt))) *
              15, // Scale radius based on GT
          shipname: ship.shipname,
          type: ship.type,
          gross_tonnage_gt: ship.gross_tonnage_gt,
        }));

        // Group data by ship type for different datasets
        const datasets = [];
        const types = [...new Set(shipData.map((ship) => ship.type))];
        types.forEach((type, index) => {
          datasets.push({
            label: type,
            data: scatterData.filter((d) => d.type === type),
            backgroundColor: chartColors[index % chartColors.length],
            borderColor: "white",
            borderWidth: 1,
            pointStyle: "circle",
          });
        });

        const ctx = canvas.getContext("2d");
        scatterPlotChart = new Chart(ctx, {
          type: "scatter",
          data: {
            datasets: datasets,
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                type: "linear",
                position: "bottom",
                title: {
                  display: true,
                  text: "Deadweight Tonnage (MT)",
                  font: {
                    family: "Inter",
                    size: 14,
                  },
                },
              },
              y: {
                type: "linear",
                position: "left",
                beginAtZero: true,
                title: {
                  display: true,
                  text: "Number of Crew",
                  font: {
                    family: "Inter",
                    size: 14,
                  },
                },
              },
            },
            plugins: {
              legend: {
                position: "top",
                labels: {
                  font: {
                    family: "Inter",
                  },
                },
              },
              tooltip: {
                callbacks: {
                  label: function (context) {
                    const dataPoint = context.raw;
                    return [
                      `Ship: ${dataPoint.shipname}`,
                      `Type: ${dataPoint.type}`,
                      `Deadweight: ${dataPoint.x} MT`,
                      `Crew: ${dataPoint.y}`,
                      `Gross Tonnage: ${dataPoint.gross_tonnage_gt}`,
                    ];
                  },
                },
                bodyFont: {
                  family: "Inter",
                },
                titleFont: {
                  family: "Inter",
                },
              },
            },
          },
        });
      }

      /**
       * Fetches ship data using dashboardContent.fetchData and then renders the charts.
       */
      async function fetchAndRenderFleetCharts() {
        try {
          // Use dashboardContent.fetchData to get the ship data
          // Assuming 'shipping' appType, 'fleet_management' tenant, and 'vessel-listings' page for fleet data
          const fetchedData = await content.fetchData(
            "shipping",
            "fleet_management",
            "vessel-listings",
            "hA7DjPQIuaSky4Ye92kIFM5n4j33" // Assuming fixed UID for this fetch
          );

          if (fetchedData) {
            shipData = fetchedData; // Assign fetched data to global shipData variable

            // Once data is fetched, render all charts
            renderFleetCompositionPieChart();
            renderCrewDonutChart();
            renderOperationalStatusDonutChart();
            renderFleetAgeBarChart();
            renderFlagDonutChart();
            renderScatterPlot();
          }
        } catch (error) {
          console.error("Error fetching ship data for charts:", error);
          // The dashboardContent.fetchData already handles displaying a general error message
          // You might want to add a specific message for chart data loading here if needed.
        }
      }

      // Main function to render the Fleet Insights Dashboard
      async function renderFleetInsightsDashboard() {
        const pageContainer = document.getElementById("page-container");
        // const mainDashboardTitle = document.getElementById("page-title");
        // const mainDashboardSubtitle = document.getElementById("page-subtitle");

        // Update main title and subtitle for Fleet Analytics
        // mainDashboardTitle.textContent = "Ship Fleet Analytics Dashboard";
        // mainDashboardSubtitle.textContent =
        //   "Insights into Your Vessel Operations";
        pageContainer.innerHTML = ""; // Clear previous content

        // --- Add Fleet Insights Charts Category ---
        const fleetInsightsCategoryContainer = document.createElement("div");
        // fleetInsightsCategoryContainer.classList.add("category-container");

        const fleetInsightsHeader = document.createElement("h3");
        fleetInsightsHeader.textContent = "Fleet Insights";
        fleetInsightsHeader.classList.add("category-header");
        fleetInsightsCategoryContainer.appendChild(fleetInsightsHeader);

        const fleetChartsRow = document.createElement("div");
        fleetChartsRow.classList.add("dashboard-row"); // Use dashboard-row for charts

        // Append canvas elements for charts
        fleetChartsRow.innerHTML = `
                <div class="chart-container">
                    <h3 class="chart-title">Fleet Composition by Ship Type</h3>
                    <canvas id="pieChart"></canvas>
                </div>
                <div class="chart-container">
                    <h3 class="chart-title">Crew Size Distribution by Vessel Type</h3>
                    <canvas id="crewDonutChart"></canvas>
                </div>
                <div class="chart-container">
                    <h3 class="chart-title">Current Operational Status</h3>
                    <canvas id="statusDonutChart"></canvas>
                </div>
                <div class="chart-container">
                    <h3 class="chart-title">Fleet Age Distribution</h3>
                    <canvas id="ageBarChart"></canvas>
                </div>
                <div class="chart-container">
                    <h3 class="chart-title">Flag State Distribution</h3>
                    <canvas id="flagDonutChart"></canvas>
                </div>
                <div class="chart-container">
                    <h3 class="chart-title">Crew Size vs. Deadweight</h3>
                    <canvas id="scatterPlot"></canvas>
                </div>
            `;
        fleetInsightsCategoryContainer.appendChild(fleetChartsRow);
        pageContainer.appendChild(fleetInsightsCategoryContainer);

        // Now, fetch and render the charts after their canvases are in the DOM
        fetchAndRenderFleetCharts();
      }

      // Initial rendering when the DOM is fully loaded
      // document.addEventListener(
      //   "DOMContentLoaded",
      //   renderFleetInsightsDashboard
      // );
      renderFleetInsightsDashboard();
      // Re-render all parts of the dashboard on window resize
      // This will destroy and recreate all charts and adjust to new sizes
      window.addEventListener("resize", renderFleetInsightsDashboard);
    }
    // if (content.displayType === "Recruitment-Insight") {
    //   let dataFromEndpoint = [];
    //   const dashboardGrid = document.getElementById("page-container");
    //   dashboardGrid.innerHTML = "";
    //   const chartStructure = {
    //     recruitmentFunnel: {
    //       title: "Recruitment Funnel",
    //       type: "bar",
    //       labels: [
    //         "Newly Reg",
    //         "Screening",
    //         "Available",
    //         "Shortlisted",
    //         "Test/Interview",
    //         "Approved",
    //         "Offered Sent",
    //         "Off. Accepted",
    //       ],
    //       datasets: [
    //         {
    //           label: "New Applicants",
    //           backgroundColor: "#004c97",
    //         },
    //         {
    //           label: "Existing Seafarers",
    //           backgroundColor: "#e30613",
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: {
    //           legend: { position: "top" },
    //         },
    //         scales: {
    //           x: { stacked: true },
    //           y: { stacked: true },
    //         },
    //       },
    //     },
    //     rankDistribution: {
    //       title: "Approved Candidates by Rank",
    //       type: "doughnut",
    //       labels: ["Captain", "Chief Engineer", "Officer", "ETO", "Others"],
    //       datasets: [
    //         {
    //           backgroundColor: [
    //             "#42a5f5",
    //             "#66bb6a",
    //             "#ffa726",
    //             "#ab47bc",
    //             "#ef5350",
    //           ],
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: {
    //           legend: { position: "right" },
    //           tooltip: {
    //             callbacks: {
    //               label: function (ctx) {
    //                 const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
    //                 const val = ctx.raw;
    //                 const pct = ((val / total) * 100).toFixed(1);
    //                 return `${ctx.label}: ${val} (${pct}%)`;
    //               },
    //             },
    //           },
    //         },
    //       },
    //     },
    //     crewDistribution: {
    //       title: "Funnel Distribution by Sourcing Center",
    //       type: "doughnut",
    //       labels: ["India", "Philippines", "Russia", "Bangladesh", "Thailand"],
    //       datasets: [
    //         {
    //           backgroundColor: [
    //             "#1f77b4",
    //             "#ff7f0e",
    //             "#2ca02c",
    //             "#d62728",
    //             "#9467bd",
    //           ],
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: {
    //           legend: { position: "right" },
    //           tooltip: {
    //             callbacks: {
    //               label: function (ctx) {
    //                 const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
    //                 const val = ctx.raw;
    //                 const pct = ((val / total) * 100).toFixed(1);
    //                 return `${ctx.label}: ${val} (${pct}%)`;
    //               },
    //             },
    //           },
    //         },
    //       },
    //     },
    //     crewAnniversaries: {
    //       title: "Retention by Nationality",
    //       type: "bar",
    //       labels: ["India", "Philippines", "Russia", "Bangladesh", "Thailand"],
    //       datasets: [
    //         {
    //           label: "0–5 Years",
    //           backgroundColor: "#b2df8a",
    //         },
    //         {
    //           label: "5–10 Years",
    //           backgroundColor: "#33a02c",
    //         },
    //         {
    //           label: "10+ Years",
    //           backgroundColor: "#1b5e20",
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: { legend: { position: "top" } },
    //         scales: { x: { stacked: true }, y: { stacked: true } },
    //       },
    //     },
    //     crewDetails: {
    //       title: "Crew Status by Country",
    //       type: "bar",
    //       labels: ["India", "Philippines", "Russia", "Bangladesh", "Thailand"],
    //       datasets: [
    //         {
    //           label: "Active",
    //           backgroundColor: "#42a5f5",
    //         },
    //         {
    //           label: "On Leave",
    //           backgroundColor: "#66bb6a",
    //         },
    //         {
    //           label: "Terminated",
    //           backgroundColor: "#ef5350",
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: { legend: { position: "top" } },
    //         scales: { x: { stacked: true }, y: { stacked: true } },
    //       },
    //     },
    //     recruitmentCost: {
    //       title: "Recruitment Cost by Sourcing Center",
    //       type: "doughnut",
    //       labels: ["India", "Philippines", "Russia", "Bangladesh", "Thailand"],
    //       datasets: [
    //         {
    //           label: "Recruitment Cost (USD)",
    //           backgroundColor: [
    //             "#1f77b4",
    //             "#ff7f0e",
    //             "#2ca02c",
    //             "#d62728",
    //             "#9467bd",
    //           ],
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: {
    //           legend: { position: "right" },
    //           tooltip: {
    //             callbacks: {
    //               label: function (context) {
    //                 const total = context.dataset.data.reduce(
    //                   (a, b) => a + b,
    //                   0
    //                 );
    //                 const value = context.parsed;
    //                 const percentage = ((value / total) * 100).toFixed(1);
    //                 return `${context.label}: $${value} (${percentage}%)`;
    //               },
    //             },
    //           },
    //         },
    //       },
    //     },
    //     requirementByRank: {
    //       title: "Crew Requirement by Rank",
    //       type: "bar",
    //       labels: [
    //         "Captain",
    //         "Chief Officer",
    //         "2nd Officer",
    //         "3rd Officer",
    //         "Chief Engineer",
    //         "2nd Engineer",
    //         "3rd Engineer",
    //         "ETO",
    //         "Wiper",
    //         "Others",
    //       ],
    //       datasets: [
    //         {
    //           label: "Required",
    //           backgroundColor: "#42a5f5",
    //         },
    //         {
    //           label: "Shortlisted",
    //           backgroundColor: "#66bb6a",
    //         },
    //         {
    //           label: "Approved",
    //           backgroundColor: "#ef5350",
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: {
    //           legend: { position: "top" },
    //         },
    //         scales: { x: { stacked: true }, y: { stacked: true } },
    //       },
    //     },
    //     requirementByMonth: {
    //       title: "Crew Requirement by Month",
    //       type: "bar",
    //       labels: [
    //         "Jan",
    //         "Feb",
    //         "Mar",
    //         "Apr",
    //         "May",
    //         "Jun",
    //         "Jul",
    //         "Aug",
    //         "Sep",
    //         "Oct",
    //         "Nov",
    //         "Dec",
    //       ],
    //       datasets: [
    //         {
    //           label: "Captain",
    //           backgroundColor: "#1f77b4",
    //         },
    //         {
    //           label: "Chief Officer",
    //           backgroundColor: "#ff7f0e",
    //         },
    //         {
    //           label: "2nd Officer",
    //           backgroundColor: "#2ca02c",
    //         },
    //         {
    //           label: "Chief Engineer",
    //           backgroundColor: "#d62728",
    //         },
    //         {
    //           label: "2nd Engineer",
    //           backgroundColor: "#9467bd",
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: { legend: { position: "top" } },
    //         scales: { x: { stacked: true }, y: { stacked: true } },
    //       },
    //     },
    //     requirementByVessel: {
    //       title: "Crew Requirement by Vessel Type",
    //       type: "bar",
    //       labels: [
    //         "Bulk Carrier",
    //         "Oil Tanker",
    //         "LNG Carrier",
    //         "Chemical Tanker",
    //         "Container Ship",
    //       ],
    //       datasets: [
    //         {
    //           label: "Officers",
    //           backgroundColor: "#1f77b4",
    //         },
    //         {
    //           label: "Ratings",
    //           backgroundColor: "#ff7f0e",
    //         },
    //       ],
    //       options: {
    //         responsive: true,
    //         plugins: {
    //           legend: { position: "top" },
    //         },
    //         scales: {
    //           x: {
    //             stacked: true,
    //           },
    //           y: {
    //             stacked: true,
    //           },
    //         },
    //       },
    //     },
    //   };
    //   /**
    //    * Creates a chart card element and appends it to the dashboard grid.
    //    * @param {string} chartId - The ID for the canvas element.
    //    * @param {string} chartTitle - The title to display on the card.
    //    * @returns {HTMLCanvasElement} The created canvas element.
    //    */
    //   function createChartCard(chartId, chartTitle) {
    //     const card = document.createElement("div");
    //     card.classList.add("card");

    //     const h3 = document.createElement("h3");
    //     h3.textContent = chartTitle;
    //     card.appendChild(h3);

    //     const canvas = document.createElement("canvas");
    //     canvas.id = chartId;
    //     card.appendChild(canvas);

    //     dashboardGrid.appendChild(card);
    //     return canvas;
    //   }
    //   /**
    //    * Renders all charts based on the combined chart structure and data from endpoint.
    //    */
    //   function renderCharts() {
    //     // Iterate through each chart definition in chartStructure
    //     for (const key in chartStructure) {
    //       // Ensure both the structure and corresponding data exist
    //       if (
    //         chartStructure.hasOwnProperty(key) &&
    //         dataFromEndpoint.hasOwnProperty(key)
    //       ) {
    //         const config = chartStructure[key]; // Get chart configuration (title, type, options, labels, static dataset props)
    //         const rawData = dataFromEndpoint[key]; // Get dynamic data (numerical values)

    //         // Map over the structural datasets to combine them with their corresponding data values.
    //         // This ensures that the label and backgroundColor from chartStructure are applied,
    //         // and the 'data' array comes from dataFromEndpoint.
    //         const combinedDatasets = config.datasets.map(
    //           (structuralDataset, index) => {
    //             // Get the first (and only) key from the rawData.datasets[index] object.
    //             // This key is the descriptive name (e.g., 'new_applicants').
    //             const dataKey = Object.keys(rawData.datasets[index])[0];

    //             return {
    //               ...structuralDataset, // Spread to include 'label' and 'backgroundColor'
    //               data: rawData.datasets[index][dataKey], // Assign the actual data array from the dynamically named key
    //             };
    //           }
    //         );

    //         // Create and render the Chart.js chart
    //         new Chart(createChartCard(key + "Chart", config.title), {
    //           type: config.type,
    //           data: {
    //             labels: config.labels, // Use labels from the chart structure
    //             datasets: combinedDatasets, // Use the combined datasets with data and styling
    //           },
    //           options: config.options, // Use options from the chart structure
    //         });
    //       }
    //     }
    //   }
    //   /**
    //    * Fetches ship data using dashboardContent.fetchData and then renders the charts.
    //    */
    //   async function fetchAndRenderFleetCharts() {
    //     try {
    //       // Use dashboardContent.fetchData to get the ship data
    //       // Assuming 'shipping' appType, 'fleet_management' tenant, and 'vessel-listings' page for fleet data
    //       const fetchedData = await content.fetchData(
    //         "shipping",
    //         "fleet_management",
    //         "recruitment-insight",
    //         "hA7DjPQIuaSky4Ye92kIFM5n4j33" // Assuming fixed UID for this fetch
    //       );
    //       if (fetchedData) {
    //         dataFromEndpoint = fetchedData; // Assign fetched data to global shipData variable

    //         // Once data is fetched, render all charts
    //         renderCharts();
    //       }
    //     } catch (error) {
    //       console.error("Error fetching ship data for charts:", error);
    //       // The dashboardContent.fetchData already handles displaying a general error message
    //       // You might want to add a specific message for chart data loading here if needed.
    //     }
    //   }
    //   fetchAndRenderFleetCharts();
    // }
    if (content.displayType === "Recruitment-Insight") {
      let dataFromEndpoint = [];
      const dashboardGrid = document.getElementById("page-container");
      dashboardGrid.innerHTML = "";

      // Add the main dashboard title and subtitle
      // const mainTitle = document.createElement("h1");
      // mainTitle.classList.add("dashboard-main-title");
      // mainTitle.textContent = "Recruitment Insights Dashboard"; // You can make this dynamic if needed
      // dashboardGrid.appendChild(mainTitle);

      // const subTitle = document.createElement("p");
      // subTitle.classList.add("dashboard-main-subtitle");
      // subTitle.textContent =
      //   "Detailed analytics of recruitment funnel and crew statistics."; // You can make this dynamic if needed
      // dashboardGrid.appendChild(subTitle);

      // Create the category wrapper
      const categoryWrapper = document.createElement("div");
      // categoryWrapper.classList.add("category-wrapper");
      dashboardGrid.appendChild(categoryWrapper);

      // Create the category container
      const categoryContainer = document.createElement("div");
      // categoryContainer.classList.add("category-container");
      categoryWrapper.appendChild(categoryContainer);

      // Add the category header (e.g., Fleet Insights)
      const categoryHeader = document.createElement("h2");
      categoryHeader.classList.add("category-header");
      categoryHeader.textContent = "Recruitmenet Funnel Analytics"; // Adjust this title as appropriate for your dashboard
      categoryContainer.appendChild(categoryHeader);

      // Create the dashboard row to hold the charts
      const dashboardRow = document.createElement("div");
      dashboardRow.classList.add("dashboard-row");
      categoryContainer.appendChild(dashboardRow); // Append the row to the category container

      const chartStructure = {
        recruitmentFunnel: {
          title: "Recruitment Funnel",
          type: "bar",
          labels: [
            "Newly Reg",
            "Screening",
            "Available",
            "Shortlisted",
            "Test/Interview",
            "Approved",
            "Offered Sent",
            "Off. Accepted",
          ],
          datasets: [
            {
              label: "New Applicants",
              backgroundColor: "#004c97",
            },
            {
              label: "Existing Seafarers",
              backgroundColor: "#e30613",
            },
          ],
          options: {
            responsive: true,
            plugins: {
              legend: { position: "top" },
            },
            scales: {
              x: { stacked: true },
              y: { stacked: true },
            },
          },
        },
        rankDistribution: {
          title: "Approved Candidates by Rank",
          type: "doughnut",
          labels: ["Captain", "Chief Engineer", "Officer", "ETO", "Others"],
          datasets: [
            {
              backgroundColor: [
                "#42a5f5",
                "#66bb6a",
                "#ffa726",
                "#ab47bc",
                "#ef5350",
              ],
            },
          ],
          options: {
            responsive: true,
            plugins: {
              legend: { position: "right" },
              tooltip: {
                callbacks: {
                  label: function (ctx) {
                    const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                    const val = ctx.raw;
                    const pct = ((val / total) * 100).toFixed(1);
                    return `${ctx.label}: ${val} (${pct}%)`;
                  },
                },
              },
            },
          },
        },
        crewDistribution: {
          title: "Funnel Distribution by Sourcing Center",
          type: "doughnut",
          labels: ["India", "Philippines", "Russia", "Bangladesh", "Thailand"],
          datasets: [
            {
              backgroundColor: [
                "#1f77b4",
                "#ff7f0e",
                "#2ca02c",
                "#d62728",
                "#9467bd",
              ],
            },
          ],
          options: {
            responsive: true,
            plugins: {
              legend: { position: "right" },
              tooltip: {
                callbacks: {
                  label: function (ctx) {
                    const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                    const val = ctx.raw;
                    const pct = ((val / total) * 100).toFixed(1);
                    return `${ctx.label}: ${val} (${pct}%)`;
                  },
                },
              },
            },
          },
        },
        crewAnniversaries: {
          title: "Retention by Nationality",
          type: "bar",
          labels: ["India", "Philippines", "Russia", "Bangladesh", "Thailand"],
          datasets: [
            {
              label: "0–5 Years",
              backgroundColor: "#b2df8a",
            },
            {
              label: "5–10 Years",
              backgroundColor: "#33a02c",
            },
            {
              label: "10+ Years",
              backgroundColor: "#1b5e20",
            },
          ],
          options: {
            responsive: true,
            plugins: { legend: { position: "top" } },
            scales: { x: { stacked: true }, y: { stacked: true } },
          },
        },
        crewDetails: {
          title: "Crew Status by Country",
          type: "bar",
          labels: ["India", "Philippines", "Russia", "Bangladesh", "Thailand"],
          datasets: [
            {
              label: "Active",
              backgroundColor: "#42a5f5",
            },
            {
              label: "On Leave",
              backgroundColor: "#66bb6a",
            },
            {
              label: "Terminated",
              backgroundColor: "#ef5350",
            },
          ],
          options: {
            responsive: true,
            plugins: { legend: { position: "top" } },
            scales: { x: { stacked: true }, y: { stacked: true } },
          },
        },
        recruitmentCost: {
          title: "Recruitment Cost by Sourcing Center",
          type: "doughnut",
          labels: ["India", "Philippines", "Russia", "Bangladesh", "Thailand"],
          datasets: [
            {
              label: "Recruitment Cost (USD)",
              backgroundColor: [
                "#1f77b4",
                "#ff7f0e",
                "#2ca02c",
                "#d62728",
                "#9467bd",
              ],
            },
          ],
          options: {
            responsive: true,
            plugins: {
              legend: { position: "right" },
              tooltip: {
                callbacks: {
                  label: function (context) {
                    const total = context.dataset.data.reduce(
                      (a, b) => a + b,
                      0
                    );
                    const value = context.parsed;
                    const percentage = ((value / total) * 100).toFixed(1);
                    return `${context.label}: $${value} (${percentage}%)`;
                  },
                },
              },
            },
          },
        },
        requirementByRank: {
          title: "Crew Requirement by Rank",
          type: "bar",
          labels: [
            "Captain",
            "Chief Officer",
            "2nd Officer",
            "3rd Officer",
            "Chief Engineer",
            "2nd Engineer",
            "3rd Engineer",
            "ETO",
            "Wiper",
            "Others",
          ],
          datasets: [
            {
              label: "Required",
              backgroundColor: "#42a5f5",
            },
            {
              label: "Shortlisted",
              backgroundColor: "#66bb6a",
            },
            {
              label: "Approved",
              backgroundColor: "#ef5350",
            },
          ],
          options: {
            responsive: true,
            plugins: {
              legend: { position: "top" },
            },
            scales: { x: { stacked: true }, y: { stacked: true } },
          },
        },
        requirementByMonth: {
          title: "Crew Requirement by Month",
          type: "bar",
          labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          datasets: [
            {
              label: "Captain",
              backgroundColor: "#1f77b4",
            },
            {
              label: "Chief Officer",
              backgroundColor: "#ff7f0e",
            },
            {
              label: "2nd Officer",
              backgroundColor: "#2ca02c",
            },
            {
              label: "Chief Engineer",
              backgroundColor: "#d62728",
            },
            {
              label: "2nd Engineer",
              backgroundColor: "#9467bd",
            },
          ],
          options: {
            responsive: true,
            plugins: { legend: { position: "top" } },
            scales: { x: { stacked: true }, y: { stacked: true } },
          },
        },
        requirementByVessel: {
          title: "Crew Requirement by Vessel Type",
          type: "bar",
          labels: [
            "Bulk Carrier",
            "Oil Tanker",
            "LNG Carrier",
            "Chemical Tanker",
            "Container Ship",
          ],
          datasets: [
            {
              label: "Officers",
              backgroundColor: "#1f77b4",
            },
            {
              label: "Ratings",
              backgroundColor: "#ff7f0e",
            },
          ],
          options: {
            responsive: true,
            plugins: {
              legend: { position: "top" },
            },
            scales: {
              x: {
                stacked: true,
              },
              y: {
                stacked: true,
              },
            },
          },
        },
      };
      /**
       * Creates a chart card element and appends it to the dashboard grid.
       * @param {string} chartId - The ID for the canvas element.
       * @param {string} chartTitle - The title to display on the card.
       * @returns {HTMLCanvasElement} The created canvas element.
       */
      function createChartCard(chartId, chartTitle) {
        const chartContainer = document.createElement("div"); // Use chart-container
        chartContainer.classList.add("chart-container");

        const chartTitleElement = document.createElement("h3"); // Use chart-title
        chartTitleElement.classList.add("chart-title");
        chartTitleElement.textContent = chartTitle;
        chartContainer.appendChild(chartTitleElement);

        const canvas = document.createElement("canvas");
        canvas.id = chartId;
        chartContainer.appendChild(canvas);

        // Append the chart container to the dashboardRow, not directly to dashboardGrid
        dashboardRow.appendChild(chartContainer);
        return canvas;
      }
      /**
       * Renders all charts based on the combined chart structure and data from endpoint.
       */
      function renderCharts() {
        // Iterate through each chart definition in chartStructure
        for (const key in chartStructure) {
          // Ensure both the structure and corresponding data exist
          if (
            chartStructure.hasOwnProperty(key) &&
            dataFromEndpoint.hasOwnProperty(key)
          ) {
            const config = chartStructure[key]; // Get chart configuration (title, type, options, labels, static dataset props)
            const rawData = dataFromEndpoint[key]; // Get dynamic data (numerical values)

            // Map over the structural datasets to combine them with their corresponding data values.
            // This ensures that the label and backgroundColor from chartStructure are applied,
            // and the 'data' array comes from dataFromEndpoint.
            const combinedDatasets = config.datasets.map(
              (structuralDataset, index) => {
                // Get the first (and only) key from the rawData.datasets[index] object.
                // This key is the descriptive name (e.g., 'new_applicants').
                const dataKey = Object.keys(rawData.datasets[index])[0];

                return {
                  ...structuralDataset, // Spread to include 'label' and 'backgroundColor'
                  data: rawData.datasets[index][dataKey], // Assign the actual data array from the dynamically named key
                };
              }
            );

            // Create and render the Chart.js chart
            new Chart(createChartCard(key + "Chart", config.title), {
              type: config.type,
              data: {
                labels: config.labels, // Use labels from the chart structure
                datasets: combinedDatasets, // Use the combined datasets with data and styling
              },
              options: config.options, // Use options from the chart structure
            });
          }
        }
      }
      /**
       * Fetches ship data using dashboardContent.fetchData and then renders the charts.
       */
      async function fetchAndRenderFleetCharts() {
        try {
          // Use dashboardContent.fetchData to get the ship data
          // Assuming 'shipping' appType, 'fleet_management' tenant, and 'vessel-listings' page for fleet data
          const fetchedData = await content.fetchData(
            "shipping",
            "fleet_management",
            "recruitment-insight",
            "hA7DjPQIuaSky4Ye92kIFM5n4j33" // Assuming fixed UID for this fetch
          );
          if (fetchedData) {
            dataFromEndpoint = fetchedData; // Assign fetched data to global shipData variable

            // Once data is fetched, render all charts
            renderCharts();
          }
        } catch (error) {
          console.error("Error fetching ship data for charts:", error);
          // The dashboardContent.fetchData already handles displaying a general error message
          // You might want to add a specific message for chart data loading here if needed.
        }
      }
      fetchAndRenderFleetCharts();
    }
    if (content.displayType === "Table") {
      // Handle datatable if enabled
      function loadScript(src, callback) {
        const script = document.createElement("script");
        script.src = src;
        script.type = "text/javascript";
        script.onload = callback; // Trigger callback once script is loaded
        document.head.appendChild(script);
      }
      loadScript(
        "https://cdn.datatables.net/buttons/2.4.1/js/dataTables.buttons.min.js",
        function () {
          console.log("Buttons script loaded!");
        }
      );
      try {
        let data = await content.fetchData(
          appType,
          tenant,
          page,
          user.auth.uid
        );

        if (page === "create-tenant") {
          localStorage.setItem("tenants", JSON.stringify(data));
          function transformTenants(data) {
            return Object.entries(data).map(([tenantKey, tenantData]) => ({
              tenant: tenantKey,
              account: tenantData.meta?.account || null,
              logo: tenantData.meta?.logo || null,
              name: tenantData.meta?.name || null,
              type: tenantData.type || null,
              tagline: tenantData.meta?.tagline || null,
            }));
          }
          data = transformTenants(data);
        }
        if (page === "crew-directory") {
          localStorage.setItem("crew-directory", JSON.stringify(data));
          function transformCrewData(data) {
            return Object.entries(data).map(([crewKey, crewData]) => ({
              id: crewKey,
              address: crewData["Address"] || null,
              crewName: crewData["Crew Name"] || null,
              crewNo: crewData["Crew No"] || null,
              dob: crewData["Date of Birth"] || null,
              group: crewData["Group"] || null,
              position: crewData["Position"] || null,
              status: crewData["Status"] || null,
              vessel: crewData["Vessel"] || null,
            }));
          }
          data = transformCrewData(data);
          renderDataTable(page, data);
        }
        if (page === "candidate-pool") {
          localStorage.setItem("crew-candidate-pool", JSON.stringify(data));
          function transformCandidateData(data) {
            return Object.entries(data).map(([candidateId, candidate]) => ({
              id: candidateId,
              candidateId: candidate.candidateId || null,
              name: candidate.name || null,
              rank: candidate.rank || null,
              nationality: candidate.nationality || null,
              status: candidate.status || null,
              currentStage: candidate.currentStage || null,
              officeCode: candidate.officeCode || null,
            }));
          }
          data = transformCandidateData(data);
          renderDataTable(page, data);
        }
        if (page === "vessel-listings") {
          localStorage.setItem("crew-directory", JSON.stringify(data));
          function transformVesselData(data) {
            return Object.entries(data).map(([vesselId, vesselData]) => ({
              id: vesselId, // This will be the IMO number from the key
              shipname: vesselData.shipname || null,
              type: vesselData.type || null,
              flag: vesselData.flag || null,
              length_overall_m: vesselData.length_overall_m || null,
              beam_m: vesselData.beam_m || null,
              draft_m: vesselData.draft_m || null,
              deadweight_tonnage_mt: vesselData.deadweight_tonnage_mt || null,
              gross_tonnage_gt: vesselData.gross_tonnage_gt || null,
              max_speed_knots: vesselData.max_speed_knots || null,
              year_built: vesselData.year_built || null,
              home_port: vesselData.home_port || null,
              number_of_crew: vesselData.number_of_crew || null,
              current_status: vesselData.current_status || null,
            }));
          }
          data = transformVesselData(data);
          renderDataTable(page, data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        dataTableContainer.innerHTML = "Failed to load data.";
      }
      // } else if (dataTableContainer) {
      //   dataTableContainer.innerHTML = ""; // Clear datatable if not required
    }
    if (content.displayType === "PISvehiclesmap") {
    }
    if (content.displayType === "campaignForm") {
      try {
        const dynamicValues = await content.xchangeCampaignData(
          appType,
          tenant,
          "read",
          user.auth.uid
        );
        renderCampaignMaker(dynamicValues);
      } catch (error) {
        console.error("Error fetching data:", error);
        dataTableContainer.innerHTML = "Failed to load data.";
      }
    }
    if (content.displayType === "routesVisualfromDVTrack") {
      try {
        // `${functionUrl.vehicle}?uid=${a}&action=${b}&tenant=${c}&node=${d}`,
        const data = await content.getDataFromeDvTrack(
          user.auth.uid,
          "Read",
          tenant,
          "BusStops"
        );
        renderRoutesVisual(data);
      } catch (error) {
        console.error("Error fetching data:", error);
        dataTableContainer.innerHTML = "Failed to load data.";
      }
      // } else if (dataTableContainer) {
      //   dataTableContainer.innerHTML = ""; // Clear datatable if not required
    }
  } else {
    console.error(`Page "${page}" not found in pageContent.`);
  }
}

// Helper to render a datatable
function renderDataTable(page, data) {
  // Ensure the container is clear before appending new content
  $("#page-container").empty();

  // Append the table structure
  const html = tableFrame("header", page, data); // tableFrame is defined in table.js
  const sort = tableFrame("sorting", page, data); // tableFrame is defined in table.js
  $("#page-container").append(html);
  // Populate the table rows dynamically
  const tbody = $("#dataTable tbody");
  Object.values(data).forEach((row) => {
    const tr = tableFrame("row", page, row); // tableFrame is defined in table.js
    tbody.append(tr);
  });

  const buttonsConfig = [
    {
      text: "Select All",
      className: "table-action-btn",
      action: function (e, dt, node, config) {
        toggleAllSelections();
      },
      pages: ["logged-tags", "page3"], // Define pages where this button should appear
    },
    {
      text: "Activate Tags",
      className: "table-action-btn",
      action: function (e, dt, node, config) {
        pushTagstoBBC("activate");
      },
      pages: ["logged-tags", "page3"], // Define pages where this button should appear
    },
    {
      text: "In-Activate Tags",
      className: "table-action-btn",
      action: function (e, dt, node, config) {
        pushTagstoBBC("inActivate");
      },
      pages: ["logged-tags"], // Define pages where this button should appear
    },
    {
      text: "Create Customer",
      className: "table-action-btn",
      action: function (e, dt, node, config) {
        fnCustomer("create");
      },
      pages: ["manage-customers"], // Define pages where this button should appear
    },
    {
      text: "Raise Invoice",
      className: "table-action-btn",
      action: function (e, dt, node, config) {
        fnInvoice("create");
      },
      pages: ["manage-invoices"], // Define pages where this button should appear
    },
    {
      text: "Create Tenant",
      className: "table-action-btn",
      action: function (e, dt, node, config) {
        fnTenant("create");
      },
      pages: ["create-tenant"], // Define pages where this button should appear
    },
    {
      text: "Add item",
      className: "table-action-btn",
      action: function (e, dt, node, config) {
        fnItems("create");
      },
      pages: ["manage-offerings"], // Define pages where this button should appear
    },
    // --- NEW: Add CSV and PDF download buttons ---
    {
      extend: "csvHtml5", // Use the built-in CSV export functionality
      text: `<i class="fa-solid fa-file-csv"></i> <i class="fa-solid fa-download"></i>`, // Custom text for the button
      className: "table-action-btn", // Apply your existing button styling
      exportOptions: {
        columns: ":visible", // Only export visible columns
      },
      pages: ["candidate-pool", "crew-directory", "vessel-listings"], // Add this button only for 'candidate-pool' page
    },
    {
      extend: "pdfHtml5", // Use the built-in PDF export functionality
      text: `<i class="fa-solid fa-file-pdf"></i> <i class="fa-solid fa-download"></i>`, // Custom text for the button
      className: "table-action-btn", // Apply your existing button styling
      exportOptions: {
        columns: ":visible", // Only export visible columns
      },
      pages: ["candidate-pool", "crew-directory", "vessel-listings"], // Add this button only for 'candidate-pool' page
      // Optional: Customize PDF layout
      // customize: function (doc) {
      //   doc.content[1].table.widths = Array(
      //     doc.content[1].table.body[0].length + 1
      //   )
      //     .join("*")
      //     .split("");
      // },
    },
  ];

  // Filter buttons based on the current page
  const filteredButtons = buttonsConfig
    .filter((button) => button.pages.includes(page))
    .map(({ pages, ...button }) => button); // Exclude `pages` property

  // Initialize DataTable
  $("#dataTable").DataTable({
    // pageLength: 5,
    iDisplayLength: 100,
    responsive: true,
    scrollX: true,
    scrollY: 400,
    order: [[0, "asc"]],
    // order: sort,
    autoWidth: false,
    dom: "Bfrtip", // Defines where buttons are added
    buttons: filteredButtons,
  });
}

function initMenu() {
  const toggleButton = document.getElementById("toggle-btn");

  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      const sidebar = document.querySelector(".sidebar");
      const mainContent = document.querySelector(".main-content");
      const logo = document.getElementById("logo");
      const userAvatars = document.querySelectorAll(".user-avatar");
      const userProfiles = document.querySelectorAll(".user-profile");
      const sidebarHeader = document.querySelectorAll(".sidebar-header");

      // Toggle classes
      if (sidebar) sidebar.classList.toggle("collapsed");
      if (mainContent) mainContent.classList.toggle("collapsed");
      if (sidebar.classList.contains("collapsed")) {
        sidebar.style.padding = "1rem 0";
        logo.style.display = "none";
        userAvatars.forEach((avatar) => {
          avatar.style.display = "none";
        });
        userProfiles.forEach((profile) => {
          profile.style.padding = "1rem 0";
        });
        sidebarHeader.forEach((header) => {
          header.style.justifyContent = "center";
        });
      } else {
        sidebar.style.padding = "1rem";
        logo.style.display = "block";
        userAvatars.forEach((avatar) => {
          avatar.style.display = "block";
        });
        sidebarHeader.forEach((header) => {
          header.style.justifyContent = "space-between";
        });
        userProfiles.forEach((profile) => {
          profile.style.padding = "1rem";
        });
      }
    });
  } else {
    console.error(
      "Toggle button not found. Ensure the element with ID 'toggle-btn' exists."
    );
  }

  // Get all menu items with a submenu
  const menuItems = document.querySelectorAll(".menu-item.has-submenu");

  menuItems.forEach((menuItem) => {
    menuItem.addEventListener("click", function () {
      const submenuId = menuItem.dataset.submenuId;
      const submenu = document.getElementById(submenuId);
      const icon = menuItem.querySelector(".submenu-icon");

      if (submenu) {
        // Toggle the submenu's active state
        const isActive = submenu.style.height && submenu.style.height !== "0px";

        if (isActive) {
          submenu.style.height = "0";
          if (icon) icon.classList.remove("rotated");
        } else {
          submenu.style.height = submenu.scrollHeight + "px"; // Smooth height adjustment
          if (icon) icon.classList.add("rotated");
        }

        // Close other open submenus
        menuItems.forEach((item) => {
          const otherSubmenuId = item.dataset.submenuId;
          const otherSubmenu = document.getElementById(otherSubmenuId);
          const otherIcon = item.querySelector(".submenu-icon");

          if (otherSubmenu && otherSubmenu !== submenu) {
            otherSubmenu.style.height = "0";
            if (otherIcon) otherIcon.classList.remove("rotated");
          }
        });
      }
    });
  });
}

function fnUploadBtn() {
  const page = localStorage.getItem("username");
}

var pageLoader = `  <div class="loader-container" id="loader">
        <div class="loader">
            <div class="circle"></div>
            <div class="circle"></div>
            <div class="circle"></div>
        </div>
        <div class="loader-text">Loading...</div>
    </div>`;
