import { functionUrl } from "../config/config.js";
export const pageContent = {
  shipping: {
    dashboard: {
      title: "ERP Dashboard",
      subtitle: "Maritime Workforce Management Overview",
      categories: [
        {
          id: "crewDatabase",
          header: "Crew Database",
          stats: [
            {
              id: "totalSeafarers",
              title: "Total Seafarers",
              subtitle: "Active seafarers in database",
              value: "1,250",
              icon: "fas fa-user-tie",
              background: "linear-gradient(135deg, #1a73e8 0%, #4285f4 100%)",
            },
            {
              id: "expiringDocs",
              title: "Expiring Documents",
              subtitle: "Certificates expiring in 30 days",
              value: "87",
              icon: "fas fa-file-contract",
              background: "linear-gradient(135deg, #ea4335 0%, #f28b82 100%)",
            },
            {
              id: "crewOnLeave",
              title: "Crew On Leave",
              subtitle: "Currently available for assignment",
              value: "320",
              icon: "fas fa-umbrella-beach",
              background: "linear-gradient(135deg, #34a853 0%, #81c995 100%)",
            },
            {
              id: "newHires",
              title: "New Hires",
              subtitle: "Added this month",
              value: "45",
              icon: "fas fa-user-plus",
              background: "linear-gradient(135deg, #8b5cf6 0%, #d8b4fe 100%)",
            },
          ],
        },
        {
          id: "crewPlanning",
          header: "Crew Planning",
          stats: [
            {
              id: "activeAssignments",
              title: "Active Assignments",
              subtitle: "Crew currently onboard vessels",
              value: "780",
              icon: "fas fa-ship",
              background: "linear-gradient(135deg, #1a73e8 0%, #4285f4 100%)",
            },
            {
              id: "upcomingReliefs",
              title: "Upcoming Reliefs",
              subtitle: "Crew changes in next 14 days",
              value: "112",
              icon: "fas fa-exchange-alt",
              background: "linear-gradient(135deg, #fbbc05 0%, #ffcc80 100%)",
            },
            {
              id: "unfilledPositions",
              title: "Unfilled Positions",
              subtitle: "Critical vacancies needing crew",
              value: "23",
              icon: "fas fa-exclamation-triangle",
              background: "linear-gradient(135deg, #ea4335 0%, #f28b82 100%)",
            },
            {
              id: "standbyPool",
              title: "Standby Pool",
              subtitle: "Crew ready for immediate deployment",
              value: "95",
              icon: "fas fa-user-clock",
              background: "linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)",
            },
          ],
        },
        {
          id: "compliance",
          header: "Compliance",
          stats: [
            {
              id: "stcwCompliant",
              title: "STCW Compliant",
              subtitle: "Percentage of compliant crew",
              value: "98%",
              icon: "fas fa-check-circle",
              background: "linear-gradient(135deg, #34a853 0%, #81c995 100%)",
            },
            {
              id: "visaIssues",
              title: "Visa Issues",
              subtitle: "Pending visa applications",
              value: "15",
              icon: "fas fa-passport",
              background: "linear-gradient(135deg, #fbbc05 0%, #ffcc80 100%)",
            },
            {
              id: "medicalExpired",
              title: "Medical Expired",
              subtitle: "Crew with expired medicals",
              value: "8",
              icon: "fas fa-file-medical",
              background: "linear-gradient(135deg, #ea4335 0%, #f28b82 100%)",
            },
            {
              id: "auditFindings",
              title: "Audit Findings",
              subtitle: "Open compliance findings",
              value: "5",
              icon: "fas fa-clipboard-list",
              background: "linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)",
            },
          ],
        },
        {
          id: "operations",
          header: "Operations",
          stats: [
            {
              id: "travelPending",
              title: "Travel Pending",
              subtitle: "Crew awaiting travel arrangements",
              value: "64",
              icon: "fas fa-plane",
              background: "linear-gradient(135deg, #1a73e8 0%, #4285f4 100%)",
            },
            {
              id: "embarkingToday",
              title: "Embarking Today",
              subtitle: "Crew joining vessels",
              value: "28",
              icon: "fas fa-anchor",
              background: "linear-gradient(135deg, #34a853 0%, #81c995 100%)",
            },
            {
              id: "disembarkingToday",
              title: "Disembarking Today",
              subtitle: "Crew leaving vessels",
              value: "22",
              icon: "fas fa-home",
              background: "linear-gradient(135deg, #fbbc05 0%, #ffcc80 100%)",
            },
            {
              id: "incidentsReported",
              title: "Incidents Reported",
              subtitle: "This month",
              value: "3",
              icon: "fas fa-exclamation-triangle",
              background: "linear-gradient(135deg, #ea4335 0%, #f28b82 100%)",
            },
          ],
        },
        {
          id: "financial",
          header: "Financial",
          stats: [
            {
              id: "payrollProcessed",
              title: "Payroll Processed",
              subtitle: "This month's payroll runs",
              value: "1,250",
              icon: "fas fa-money-bill-wave",
              background: "linear-gradient(135deg, #34a853 0%, #81c995 100%)",
            },
            {
              id: "allotments",
              title: "Allotments",
              subtitle: "Monthly family payments",
              value: "890",
              icon: "fas fa-hand-holding-usd",
              background: "linear-gradient(135deg, #1a73e8 0%, #4285f4 100%)",
            },
            {
              id: "travelCosts",
              title: "Travel Costs",
              subtitle: "This month's expenses",
              value: "$48,750",
              icon: "fas fa-plane-departure",
              background: "linear-gradient(135deg, #fbbc05 0%, #ffcc80 100%)",
            },
            {
              id: "trainingCosts",
              title: "Training Costs",
              subtitle: "This month's expenses",
              value: "$32,400",
              icon: "fas fa-graduation-cap",
              background: "linear-gradient(135deg, #8b5cf6 0%, #d8b4fe 100%)",
            },
          ],
        },
        {
          id: "recruitment",
          header: "Recruitment",
          stats: [
            {
              id: "openPositions",
              title: "Open Positions",
              subtitle: "Currently recruiting for",
              value: "42",
              icon: "fas fa-bullhorn",
              background: "linear-gradient(135deg, #1a73e8 0%, #4285f4 100%)",
            },
            {
              id: "applicants",
              title: "New Applicants",
              subtitle: "This month",
              value: "156",
              icon: "fas fa-users",
              background: "linear-gradient(135deg, #34a853 0%, #81c995 100%)",
            },
            {
              id: "interviews",
              title: "Interviews Scheduled",
              subtitle: "Next 7 days",
              value: "27",
              icon: "fas fa-handshake",
              background: "linear-gradient(135deg, #fbbc05 0%, #ffcc80 100%)",
            },
            {
              id: "hiringRate",
              title: "Hiring Rate",
              subtitle: "Offers to interviews",
              value: "38%",
              icon: "fas fa-percentage",
              background: "linear-gradient(135deg, #8b5cf6 0%, #d8b4fe 100%)",
            },
          ],
        },
      ],
      displayType: "Dashboard",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
              headers: {
                Accept: "application/json",
              },
            }
          );

          if (response.ok) {
            const data = await response.json();
            console.log("Content-Type:", response.headers.get("content-type"));
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "fleet-insight": {
      title: "ERP Dashboard", // Not used directly in current display, but kept for structure
      subtitle: "Maritime Workforce Management Overview", // Not used directly
      categories: [], // No static categories now, but could be added back
      displayType: "Fleet-Insight", // Indicative of dashboard type
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const functionUrl = {
            fetch: "https://fetch-f26bf2kkyq-as.a.run.app/",
          };
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            {
              method: "GET",
              headers: {
                Accept: "application/json",
              },
            }
          );

          if (response.ok) {
            const data = await response.json();
            console.log(`Fetched data for ${appType}/${page}:`, data);
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            const statusElement = document.getElementById("mainDashboardTitle");
            if (statusElement) {
              statusElement.textContent = "Error fetching data!";
              statusElement.style.color = "red";
            }
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          const statusElement = document.getElementById("mainDashboardTitle");
          if (statusElement) {
            statusElement.textContent = "An unexpected error occurred.";
            statusElement.style.color = "red";
          }
          return null;
        }
      },
    },
    "recruitment-insight": {
      title: "Recruitment Insight", // Not used directly in current display, but kept for structure
      subtitle: "Recruitment Overview", // Not used directly
      categories: [], // No static categories now, but could be added back
      displayType: "Recruitment-Insight", // Indicative of dashboard type
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const functionUrl = {
            fetch: "https://fetch-f26bf2kkyq-as.a.run.app/",
          };
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            {
              method: "GET",
              headers: {
                Accept: "application/json",
              },
            }
          );

          if (response.ok) {
            const data = await response.json();
            console.log(`Fetched data for ${appType}/${page}:`, data);
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            const statusElement = document.getElementById("mainDashboardTitle");
            if (statusElement) {
              statusElement.textContent = "Error fetching data!";
              statusElement.style.color = "red";
            }
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          const statusElement = document.getElementById("mainDashboardTitle");
          if (statusElement) {
            statusElement.textContent = "An unexpected error occurred.";
            statusElement.style.color = "red";
          }
          return null;
        }
      },
    },
    "crew-directory": {
      title: "Crew Directory",
      subtitle: "Manage seafarer profiles and documents",
      icon: "fas fa-user-tie",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "crew-profiles": {
      title: "Crew Profiles",
      subtitle: "View and manage seafarer records",
      icon: "fas fa-id-card",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "vessel-listings": {
      title: "Vessel Listing",
      subtitle: "consolidated vessel listings and crew roster",
      icon: "fas fa-users-cog",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "candidate-pool": {
      title: "Candidate Pool",
      subtitle: "Candidate Pool to recruit from",
      icon: "fas fa-user-tie",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "document-management": {
      title: "Document Management",
      subtitle: "Manage certificates and credentials",
      icon: "fas fa-file-contract",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "crew-planning": {
      title: "Crew Planning",
      subtitle: "Manage crew assignments and rotations",
      icon: "fas fa-calendar-alt",
      stats: [],
      displayType: "none",
    },
    assignments: {
      title: "Assignments",
      subtitle: "Current vessel assignments",
      icon: "fas fa-ship",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "rotation-planning": {
      title: "Rotation Planning",
      subtitle: "Manage crew change schedules",
      icon: "fas fa-exchange-alt",
      uploadbtn: "t",
      stats: [],
      displayType: "Calendar",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    compliance: {
      title: "Compliance",
      subtitle: "Certification and regulatory compliance",
      icon: "fas fa-clipboard-check",
      stats: [],
      displayType: "none",
    },
    "certification-tracker": {
      title: "Certification Tracker",
      subtitle: "Monitor document expirations",
      icon: "fas fa-certificate",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "audit-reports": {
      title: "Audit Reports",
      subtitle: "Compliance audit records",
      icon: "fas fa-file-alt",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    recruitment: {
      title: "Recruitment",
      subtitle: "Crew hiring and selection",
      icon: "fas fa-user-plus",
      stats: [],
      displayType: "none",
    },
    "applicant-tracking": {
      title: "Applicant Tracking",
      subtitle: "Manage recruitment pipeline",
      icon: "fas fa-users",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    training: {
      title: "Training",
      subtitle: "Crew training and development",
      icon: "fas fa-graduation-cap",
      stats: [],
      displayType: "none",
    },
    "training-matrix": {
      title: "Training Matrix",
      subtitle: "Required training by position",
      icon: "fas fa-table",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    payroll: {
      title: "Payroll",
      subtitle: "Crew wages and compensation",
      icon: "fas fa-money-bill-wave",
      stats: [],
      displayType: "none",
    },
    "wage-management": {
      title: "Wage Management",
      subtitle: "Process crew payments",
      icon: "fas fa-calculator",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "travel-logistics": {
      title: "Travel & Logistics",
      subtitle: "Crew movement coordination",
      icon: "fas fa-plane",
      stats: [],
      displayType: "none",
    },
    "flight-bookings": {
      title: "Flight Bookings",
      subtitle: "Manage crew travel arrangements",
      icon: "fas fa-ticket-alt",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    reporting: {
      title: "Reporting",
      subtitle: "Analytics and business intelligence",
      icon: "fas fa-chart-bar",
      stats: [],
      displayType: "none",
    },
    "crew-analytics": {
      title: "Crew Analytics",
      subtitle: "Performance and retention metrics",
      icon: "fas fa-chart-line",
      uploadbtn: "t",
      stats: [],
      displayType: "Dashboard",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "system-admin": {
      title: "System Administration",
      subtitle: "Configure system settings",
      icon: "fas fa-cog",
      stats: [],
      displayType: "none",
    },
    "user-management": {
      title: "User Management",
      subtitle: "Manage system users and roles",
      icon: "fas fa-users-cog",
      uploadbtn: "t",
      stats: [],
      displayType: "Table",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            {
              method: "GET",
            }
          );
          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error fetching data!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
  },
  admin: {
    dashboard: {
      title: "Analytics Dashboard",
      subtitle: "Real-time System Overview",
      categories: [
        {
          id: "prospect",
          header: "Prospect to Sale",
          stats: [
            {
              id: "totalProspects",
              title: "Total Prospects",
              subtitle: "Total prospects currently in the system",
              value: "80",
              icon: "fas fa-users",
              background: "linear-gradient(135deg, #1a73e8 0%, #4285f4 100%)",
            },
            {
              id: "deadLeads",
              title: "Dead Leads",
              subtitle: "Leads that are no longer active",
              value: "30",
              icon: "fas fa-user-times",
              background: "linear-gradient(135deg, #fbbc05 0%, #ffcc80 100%)",
            },
            {
              id: "activeLeads",
              title: "Active Leads",
              subtitle: "Leads currently showing interest",
              value: "50",
              icon: "fas fa-user-check",
              background: "linear-gradient(135deg, #34a853 0%, #81c995 100%)",
            },
            {
              id: "contractsInProcess",
              title: "Contract in Process",
              subtitle: "Leads in the process of signing contracts",
              value: "25",
              icon: "fas fa-handshake",
              background: "linear-gradient(135deg, #fbbc05 0%, #ffcc80 100%)",
            },
            {
              id: "activeCustomers",
              title: "Active Customers",
              subtitle: "Leads with active contracts",
              value: "15",
              icon: "fas fa-users",
              background: "linear-gradient(135deg, #ea4335 0%, #f28b82 100%)",
            },
          ],
        },
        {
          id: "order",
          header: "Fulfillment Management",
          stats: [
            {
              id: "openOrders",
              title: "Open Orders",
              subtitle: "Orders currently pending fulfillment",
              value: "10",
              icon: "fas fa-box-open",
              background: "linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)",
            },
            {
              id: "fulfilledUninvoiced",
              title: "Fulfilled & Uninvoiced",
              subtitle: "Orders fulfilled but not yet invoiced",
              value: "7",
              icon: "fas fa-truck-loading",
              background: "linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)",
            },
            {
              id: "invoiced",
              title: "Invoiced",
              subtitle: "Orders that have been invoiced",
              value: "15",
              icon: "fas fa-file-invoice-dollar",
              background: "linear-gradient(135deg, #8b5cf6 0%, #d8b4fe 100%)",
            },
            {
              id: "tenants",
              title: "Tenants",
              subtitle: "Orders fulfilled for tenants",
              value: "5",
              icon: "fas fa-building",
              background: "linear-gradient(135deg, #8b5cf6 0%, #d8b4fe 100%)",
            },
          ],
        },
        {
          id: "tag",
          header: "Invoicing",
          stats: [
            {
              id: "totalTagsIssued",
              title: "Total Tags Issued",
              subtitle: "Tags issued for invoicing purposes",
              value: "500",
              icon: "fas fa-id-badge",
              background: "linear-gradient(135deg, #4caf50 0%, #81c784 100%)",
            },
            {
              id: "tagsActive",
              title: "Tags Active",
              subtitle: "Active tags currently in use",
              value: "450",
              icon: "fas fa-check-circle",
              background: "linear-gradient(135deg, #1a73e8 0%, #4285f4 100%)",
            },
            {
              id: "tagsPending",
              title: "Tags Pending Activation",
              subtitle: "Tags that are awaiting activation",
              value: "50",
              icon: "fas fa-clock",
              background: "linear-gradient(135deg, #fbbc05 0%, #ffcc80 100%)",
            },
            {
              id: "tagsDeactivated",
              title: "Tags Deactivated",
              subtitle: "Tags that were deactivated today",
              value: "5",
              icon: "fas fa-ban",
              background: "linear-gradient(135deg, #ea4335 0%, #f28b82 100%)",
            },
          ],
        },
        {
          id: "user",
          header: "User Management",
          stats: [
            {
              id: "totalUsers",
              title: "Total Users",
              subtitle: "Total users in the system",
              value: "300",
              icon: "fas fa-users",
              background: "linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)",
            },
            {
              id: "activeUsers",
              title: "Active Users",
              subtitle: "Users currently logged in",
              value: "120",
              icon: "fas fa-user-check",
              background: "linear-gradient(135deg, #34a853 0%, #81c995 100%)",
            },
            {
              id: "newRegistrations",
              title: "New Registrations",
              subtitle: "Users registered today",
              value: "10",
              icon: "fas fa-user-plus",
              background: "linear-gradient(135deg, #8b5cf6 0%, #d8b4fe 100%)",
            },
            {
              id: "blockedUsers",
              title: "Blocked Users",
              subtitle: "Users blocked from the system",
              value: "3",
              icon: "fas fa-user-lock",
              background: "linear-gradient(135deg, #ea4335 0%, #f28b82 100%)",
            },
          ],
        },
      ],

      displayType: "Dashboard",
      fetchData: async (a, b, c, d) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${a}&tenant=${b}&page=${c}&uid=${d}`,
            // `http://localhost:5001/Amposyssense/asia-southeast1/csv?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            {
              method: "GET",
            }
          );

          if (response.ok) {
            // status.textContent = "File uploaded successfully!";
            // status.style.color = "green";
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            status.textContent = "Error uploading file!";
            status.style.color = "red";
          }
        } catch (error) {
          console.error("Network error:", error);
          status.textContent = "An unexpected error occurred.";
          status.style.color = "red";
        }
      },
    },
    "Amposys-email-marketing": {
      title: "Email Marketing",
      subtitle: "Send Email",
      icon: "fas fa-envelope",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "Amposys-whatsapp-marketing": {
      title: "Whatsapp Marketing",
      subtitle: "Send & manage Whatsapp Messages",
      icon: "fab fa-whatsapp",
      stats: [],
      displayType: "Form",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "email-marketing": {
      title: "Email Marketing",
      subtitle: "Send Email",
      icon: "fas fa-envelope",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "whatsapp-marketing": {
      title: "Whatsapp Marketing",
      subtitle: "Send & manage Whatsapp Messages",
      icon: "fab fa-whatsapp",
      stats: [],
      displayType: "Form",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "sales-leads": {
      title: "Sales Leads",
      subtitle: "View and manage sales leads",
      icon: "fas fa-chart-line",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "lead-qualification": {
      title: "Lead Qualification",
      subtitle: "Qualify potential sales leads",
      icon: "fas fa-check-circle",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "sales-closure": {
      title: "Sales Closure",
      subtitle: "Close the sales with the customer",
      icon: "fas fa-handshake",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "post-sales": {
      title: "Post Sales",
      subtitle: "Handle customer service after the sale",
      icon: "fas fa-headset",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "manage-customers": {
      title: "Manage Customers",
      subtitle: "Add, edit or view customers",
      icon: "fas fa-users",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "manage-offerings": {
      title: "Manage Offerings",
      subtitle:
        "Manage products and offerings for customers, with access available in the Invoicing, Quoting, and Order Management modules.",
      icon: "fas fa-users",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "customer-quote": {
      title: "Customer Quote",
      subtitle: "Create and manage customer quotes",
      icon: "fas fa-file-invoice",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "contract-management": {
      title: "Contract Management",
      subtitle: "Manage contracts with customers",
      icon: "fas fa-file-signature",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "order-acknowledgment": {
      title: "Order Acknowledgment",
      subtitle: "Confirm orders with customers",
      icon: "fas fa-check-circle",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "create-tenant": {
      title: "Create Tenant",
      subtitle: "Create a new tenant for the system",
      icon: "fas fa-building",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "issue-hardware": {
      title: "Issue Hardware",
      subtitle: "Manage hardware issuance",
      icon: "fas fa-laptop",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "issue-cards": {
      title: "Issue Cards",
      subtitle: "Manage card issuance",
      icon: "fas fa-id-card",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "manage-invoices": {
      title: "Invoicing",
      subtitle: "Generate invoices for customers",
      icon: "fas fa-file-invoice-dollar",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            localStorage.setItem(
              "InvoiceHeader",
              JSON.stringify(data["HEADER"])
            );
            delete data["HEADER"];
            localStorage.setItem("Invoice", JSON.stringify(data));
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "bank-reconciliation": {
      title: "Bank Reconciliation",
      subtitle: "Reconcile bank statements with system data",
      icon: "fas fa-university",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "quote-reports": {
      title: "Quote Reports",
      subtitle: "Generate reports for customer quotes",
      icon: "fas fa-chart-line",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "invoice-reports": {
      title: "Invoice Reports",
      subtitle: "Generate reports for invoices",
      icon: "fas fa-chart-bar",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "payment-reports": {
      title: "Payment Reports",
      subtitle: "Generate payment reports",
      icon: "fas fa-dollar-sign",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    "reconciliation-reports": {
      title: "Reconciliation Reports",
      subtitle: "Generate reconciliation reports",
      icon: "fas fa-sync-alt",
      stats: [],
      displayType: "Table",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
    settings: {
      title: "Settings",
      subtitle: "Manage system settings",
      icon: "fas fa-cogs",
      stats: [],
      displayType: "Form",
      fetchData: async (appType, tenant, page, uid) => {
        try {
          const response = await fetch(
            `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
            { method: "GET" }
          );

          if (response.ok) {
            const data = await response.json();
            return data;
          } else {
            const errorText = await response.text();
            console.error("Server error:", errorText);
            return null;
          }
        } catch (error) {
          console.error("Network error:", error);
          return null;
        }
      },
    },
  },
};
