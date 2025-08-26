import { functionUrl } from "../config/config.js";
import { fetched, user, appType, tenant } from "./app.js";

//manage Modal

// function initM(flag) {
//   const data = JSON.parse(localStorage.getItem("apiData"));
//   if (flag === "upload") {
//     $("#modalContent").html(`<span class="close" id="closeModal">&times;</span>
//     <h2 id="modalHeader"></h2>
//     <p id="modalBody"></p>
//     <input type="file" id="csvFileInput" accept=".csv" />
//     <p id="status"></p>
//     <div class="modal-footer">
//         <button id="modalBtn1" >Cancel</button>
//         <button id="modalBtn2" >Save</button>
//     </div>`);
//     const modalHeader = document.getElementById("modalHeader");
//     const modalBody = document.getElementById("modalBody");
//     const modalBtn1 = document.getElementById("modalBtn1");
//     const modalBtn2 = document.getElementById("modalBtn2");
//     // Save button event
//     modalBtn1.addEventListener("click", () => {
//       alert("Changes saved!");
//       modal.classList.remove("show");
//     });

//     // Cancel button event
//     modalBtn2.addEventListener("click", () => {
//       processCSV();
//       // modal.classList.remove("show");
//     });
//   }
//   if (flag === "switch_account") {
//     const accounts = Object.keys(data.adminData.accounts);
//     if (accounts.length === 1) {
//       return null;
//     }
//     var html = "";
//     accounts.forEach((i, index) => {
//       // const randomNumber = 1;

//       html += `<span class="close" id="closeModal">&times;</span>
//       <div value="${i}" class="stat-card" style="z-index:1;background:linear-gradient(135deg, #B71C1C 0%, #F44336 100%); display: flex;justify-content: center;
//       height:150px;color:#fff ; font-weight: 500;">${i
//         .toUpperCase()
//         .replace(/_/g, " ")}</div>`;
//     });
//     $("#modalContent").html(`<div class="stats-row" style="padding:30px;" >
//     ${html}</div>
// `);
//   }
//   // Get modal and related elements
//   const modal = document.getElementById("mainModal");
//   //   const openModalButton = document.getElementById("openModal");
//   const closeModalButton = document.getElementById("closeModal");

//   //   // Open modal when button is clicked

//   modal.classList.add("show");

//   const statCard = document.querySelector(".stat-card");

//   // Add a click event listener
//   statCard.addEventListener("click", function (event) {
//     // Get the value attribute of the clicked element
//     const value = event.target.getAttribute("value");
//     // Make a request to the API
//     fetch(`${functionUrl.fetch}?uid=${d}&change=${value}`, {
//       method: "GET", // Change to 'POST' if necessary
//       headers: {
//         "Content-Type": "application/json",
//       },
//     })
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`);
//         }
//         return response.json();
//       })
//       .then((data) => {
//         console.log("API Response:", data);
//         alert("Data fetched successfully!");
//       })
//       .catch((error) => {
//         console.error("Error fetching data:", error);
//         alert("Failed to fetch data.");
//       });
//   });

//   // Close modal when clicking outside of the modal content
//   window.addEventListener("click", (event) => {
//     if (event.target === modal) {
//       modal.classList.remove("show");
//     }
//   });

//   // Close modal when 'X' is clicked
//   closeModalButton.addEventListener("click", () => {
//     modal.classList.remove("show");
//   });

//   //   // Change modal content dynamically
//   //   changeContentButton.addEventListener("click", () => {
//   //     modalHeader.textContent = "Dynamic Header";
//   //     modalBody.textContent =
//   //       "This is the new body content of the modal, dynamically updated!";
//   //     modalSave.textContent = "Confirm";
//   //     modalCancel.textContent = "Discard";
//   //   });
// }

export function initM(flag) {
  const data = JSON.parse(localStorage.getItem("apiData"));
  const modal = document.getElementById("mainModal");
  const modalContent = document.getElementById("modalContent");

  // Helper: Clear and inject modal content
  const setModalContent = (html) => {
    modalContent.innerHTML = html;
    modal.classList.add("show");
  };

  if (flag === "upload") {
    setModalContent(`
      <span class="close" id="closeModal">&times;</span>
      <h2 id="modalHeader">Upload CSV</h2>
      <p id="modalBody">Please upload a CSV file below:</p>
      <input type="file" id="csvFileInput" accept=".csv" />
      <p id="status"></p>
      <div class="modal-footer">
          <button id="modalBtn1">Cancel</button>
          <button id="modalBtn2">Save</button>
      </div>
    `);

    const modalBtn1 = document.getElementById("modalBtn1");
    const modalBtn2 = document.getElementById("modalBtn2");

    modalBtn1.addEventListener("click", () => modal.classList.remove("show"));
    modalBtn2.addEventListener("click", processCSV);
  } else if (flag === "switch_account") {
    if (!data || !data.adminData || !data.adminData.accounts) return;
    const accounts = Object.keys(data.adminData.accounts);
    if (accounts.length <= 1) return;

    const accountCards = accounts
      .map(
        (account) =>
          `<div value="${account}" class="stat-card" style="cursor: pointer; z-index:1;background:linear-gradient(135deg, #B71C1C 0%, #F44336 100%); display: flex;justify-content: center; height:150px;color:#fff ; font-weight: 500;">${account
            .toUpperCase()
            .replace(/_/g, " ")}</div>`
      )
      .join("");

    setModalContent(`
      <span class="close" id="closeModal">&times;</span>
      <div class="stats-row" style="padding:30px;">${accountCards}</div>
    `);

    document.querySelectorAll(".stat-card").forEach((card) => {
      card.addEventListener("click", (event) => {
        const value = event.target.getAttribute("value");
        fetch(
          `${functionUrl.switchaccount}?uid=${user.auth.uid}&change=${value}`
        )
          .then((response) => {
            localStorage.clear();
            window.location.reload();
            return null;
          })
          .catch((error) => {
            // Handle any errors that occur during the fetch
            console.error("Error:", error);
          });
      });
    });
  }

  // Common modal actions
  const closeModalButton = document.getElementById("closeModal");
  closeModalButton?.addEventListener("click", () =>
    modal.classList.remove("show")
  );
  window.addEventListener("click", (event) => {
    if (event.target === modal) modal.classList.remove("show");
  });
}

export function initModule(data, invoice) {
  $("#modalContent").html(`<span class="close" id="closeModal">&times;</span>
    <h2 id="modalHeader"></h2>
    <p id="modalBody"></p>
    <input type="file" id="csvFileInput" accept=".csv" />
    <p id="status"></p>
    <div class="modal-footer">
        <button id="modalBtn1" >Cancel</button>
        <button id="modalBtn2" >Save</button>
    </div>`);

  const modal = document.getElementById("mainModal");
  modal.classList.add("show");
}

export function processCSV() {
  const fetched = JSON.parse(localStorage.getItem("apiData"));
  const auth = JSON.parse(localStorage.getItem("currentUser")).auth;

  const appType = fetched.tenantData.type;
  const tenant = fetched.adminData.lastLogin;
  const page = localStorage.getItem("page");
  const uid = auth.uid;

  const fileInput = document.getElementById("csvFileInput");
  const status = document.getElementById("status");

  if (!fileInput.files.length) {
    status.textContent = "Please select a file!";
    status.style.color = "red";
    return;
  }

  const file = fileInput.files[0];
  const reader = new FileReader();

  reader.onload = async function (e) {
    const csvData = e.target.result;
    const jsonData = csvToFirebaseJson(csvData);

    if (!jsonData) {
      status.textContent = "Invalid CSV format.";
      status.style.color = "red";
      return;
    }

    try {
      status.textContent = "Uploading...";
      status.style.color = "black";
      console.log(jsonData);
      const response = await fetch(
        `${functionUrl.csv}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
        // `http://localhost:5001/Amposyssense/asia-southeast1/csv?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
        {
          method: "POST",
          dataType: "json",
          body: JSON.stringify(jsonData),
        }
      );

      if (response.ok) {
        status.textContent = "File uploaded successfully!";
        status.style.color = "green";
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
  };

  reader.readAsText(file);
}

// function csvToFirebaseJson(csv) {
//   const lines = csv.split("\n").map((line) => line.trim());
//   const headers = lines[0].split(",");

//   if (!headers.includes("busId")) {
//     console.error("CSV must contain a 'busId' column.");
//     return null; // Invalid CSV format
//   }

//   const json = {};
//   lines.slice(1).forEach((row) => {
//     const values = row.split(",");
//     const entry = {};
//     let tagId = null;

//     headers.forEach((header, index) => {
//       const key = header.trim();
//       const value = values[index]?.trim() || null;

//       if (key === "busId") {
//         Id = value;
//         entry[key] = value; // Include tag_id in the value set
//       } else {
//         entry[key] = value;
//       }
//     });

//     if (Id) {
//       json[Id] = entry; // Use tag_id as key
//     }
//   });

//   return json;
// }
// function csvToFirebaseJson(csv) {
//   const parseCSVRow = (row) => {
//     return row.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g).map((value) => {
//       if (value.startsWith('"') && value.endsWith('"')) {
//         value = value.slice(1, -1);
//         value = value.replace(/'/g, '"'); // Replace single quotes with double quotes
//         value = value.replace(/(\w+):/g, '"$1":'); // Add double quotes around key // Remove surrounding quotes
//       }
//       // Try to parse JSON if it looks like JSON
//       try {
//         const x = JSON.parse(value);
//         return x;
//       } catch (e) {
//         return value.trim(); // Return as-is if not JSON
//       }
//     });
//   };
//   // Split rows and filter out empty lines
//   const rows = csv.split("\n").filter((row) => row.trim() !== "");

//   // Extract headers
//   const headers = parseCSVRow(rows.shift());

//   const result = {};

//   // Process each row
//   rows.forEach((row) => {
//     const values = parseCSVRow(row);
//     const key = values[0]; // First column is the unique key

//     // Map headers to values
//     const data = headers.reduce((acc, header, index) => {
//       acc[header] = values[index] || ""; // Include all fields
//       return acc;
//     }, {});

//     // Determine parent-child relationship
//     const parentKey = data.parent || null; // Assume a column named "parent" for hierarchy
//     delete data.parent;

//     if (parentKey && result[parentKey]) {
//       // Add as child if parent exists
//       result[parentKey].children = result[parentKey].children || [];
//       result[parentKey].children.push(data);
//     } else {
//       // Add as root entry
//       result[key] = { ...data };
//     }
//   });

//   return result;
// }

export function csvToFirebaseJson(csv) {
  // const parseCSVRow = (row) => {
  //   // This regular expression splits the row by commas, while preserving quoted values
  //   return row.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g).map((value) => {
  //     if (value.startsWith('"') && value.endsWith('"')) {
  //       value = value.slice(1, -1); // Remove the surrounding quotes
  //     }
  //     return value.trim(); // Ensure no extra spaces
  //   });
  // };

  // function parseCSVRow(row) {
  //   const regex = /(".*?"|[^",\s]+)(?=\s*,|\s*$)/g;
  //   const values = [];
  //   let match;

  //   // Use regex to find all values in the row
  //   while ((match = regex.exec(row)) !== null) {
  //     let value = match[0].trim();

  //     // Remove surrounding quotes if present
  //     if (value.startsWith('"') && value.endsWith('"')) {
  //       value = value.slice(1, -1); // Remove quotes
  //     }

  //     // Handle any other custom logic, such as trimming values
  //     values.push(value);
  //   }

  //   return values;
  // }

  function parseCSVRow(row) {
    const values = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < row.length; i++) {
      const char = row[i];

      if (char === '"') {
        // Toggle the inQuotes flag
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        // If we hit a comma outside of quotes, push the current value and reset
        values.push(current.trim());
        current = "";
      } else {
        // Add the character to the current value
        current += char;
      }
    }

    // Push the last value
    if (current) {
      values.push(current.trim());
    }

    // Remove surrounding quotes from each value
    return values.map((value) => {
      if (value.startsWith('"') && value.endsWith('"')) {
        return value.slice(1, -1).replace(/""/g, '"'); // Unescape double quotes
      }
      return value;
    });
  }

  // Split rows by newline and filter out empty lines
  const rows = csv.split("\n").filter((row) => row.trim() !== "");

  // Extract headers (first row)
  const headers = parseCSVRow(rows.shift());

  const result = {};

  // Process each row
  rows.forEach((row) => {
    const values = parseCSVRow(row);
    const key = values[0]; // Use the Tag_Id as the unique identifier

    // Map headers to values for the current row
    const data = headers.reduce((acc, header, index) => {
      acc[header] = values[index] || ""; // Include all fields, default to empty string if no value
      return acc;
    }, {});

    // Add the data to the result object using Tag_Id as the key
    result[key] = { ...data };
  });

  return result;
}

export function renderCampaignMaker(data) {
  $("#page-container").empty();
  var html = `
    <style>
        /* General Reset */
     

        .custom-container {
            display: flex;
            flex: 1;
        }

        .custom-pane {
            flex: 1;
            padding: 20px;
            box-sizing: border-box;
            overflow: hidden;
        }

        /* Mockup */
        .custom-mockup {
            margin: 0 auto;
            border: 12px solid #2d3748;
            border-radius: 15px;
            background-color: #fff;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
            position: relative;
            overflow: hidden;
        }

        .custom-mockup-screen {
            width: 100%;
            height: 100%;
            overflow: hide
            // padding: 15px;
            font-size: 14px;
            line-height: 1.6;
            color: #4a5568;
        }

        /* Editor and Controls */
        .custom-editor {
            border-left: 2px solid #edf2f7;
            display: flex;
            flex-direction: column;
            gap: 15px;
        }

        .custom-controls {
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 10px 0;
        }

        .custom-controls input,
        .custom-controls select,
        .custom-controls button {
            font-size: 16px;
            padding: 10px;
            border: 1px solid #e2e8f0;
            border-radius: 25px;
            transition: all 0.2s ease;
            cursor: pointer;
        }

        .custom-controls input:focus,
        .custom-controls select:focus,
        .custom-controls button:hover {
            border-color:rgb(83, 47, 169);
            outline: none;
            box-shadow: 0 0 8px rgba(48, 130, 206, 0.5);
        }

        .custom-button {
            background: #5936a8;
            color: white;
            border: none;
        }

        .custom-button:hover {
            background: rgb(83, 47, 169);
        }

        .custom-textarea {
            flex: 1;
            padding: 15px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            font-size: 14px;
            font-family: 'Courier New', monospace;
            background: #fafafa;
            resize: none;
            outline: none;
            transition: border-color 0.2s;
            color: #4a5568;
        }

        .custom-textarea:focus {
            border-color: #3182ce;
        }

        /* Custom Dimensions Styling */
        .custom-dimensions {
            grid-column: span 2;
        }

        .custom-dimensions input {
            padding: 8px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
        }

        .custom-dimensions button {
            background: #38b2ac;
            color: white;
            border-radius: 8px;
            border: none;
        }

        .custom-dimensions button:hover {
            background: #319795;
        }

        /* Campaign List Styling */
        .custom-select {
            padding: 10px;
            border-radius: 8px;
            border: 1px solid #e2e8f0;
            font-size: 16px;
        }

        .custom-select:focus {
            border-color: #3182ce;
            outline: none;
            box-shadow: 0 0 8px rgba(48, 130, 206, 0.5);
        }
        .tab-button.active {
        background-color: #fff !important;
        border-bottom: 2px solid #007bff;
        font-weight: bold;
    }
    </style>

    <div class="custom-container">
        <!-- Left Pane -->
        <div class="custom-pane">
        <div id="customDimensions"  style="display: flex;flex-direction: row;justify-content: space-between; grid-column: span 2;">
            <select id="deviceSelector" class="custom-select" style="margin-bottom: 10px; border-radius:25px; padding: 8px; font-size: 14px;">
                <option value="iPhone">iPhone (375 x 812)</option>
                <option value="Galaxy">Galaxy (360 x 740)</option>
                <option value="Pixel">Pixel (411 x 731)</option>
                <option value="iPad">iPad (768 x 1024)</option>
             
            </select>
              <!-- Custom Dimensions Section (2 Inputs + Apply Button) -->
                
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 5px; margin-bottom: 5px;">
                    </div>
                    <button id="applyCustomDimensions" class="custom-button"
                        style="font-size: 14px; padding: 6px;font-size: 14px; padding: 4px 50px; height: 31px; border-radius: 25px;">Publish</button>
                </div>
            <div class="custom-mockup" id="mockup">
                <div class="custom-mockup-screen" id="output">Your content will appear here...</div>
            </div>
        </div>

        <!-- Right Pane -->
        <div class="custom-pane custom-editor">
            <div class="custom-controls" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
                <!-- Campaign Name -->
                <input type="text" id="campaignName" class="custom-input" placeholder="Enter Campaign Name"
                    style="font-size: 14px; padding: 6px;">

                <!-- Save Campaign Button -->
                <button id="saveCampaign" class="custom-button" style="font-size: 14px; padding: 6px; width: 100%;">Save Campaign</button>

                <!-- Campaign List -->
                <select id="campaignList" class="custom-select" style="font-size: 14px; padding: 6px;">
                    <option value="" disabled selected>Select a Campaign</option>
                </select>

                <!-- Delete Campaign Button -->
                <button id="deleteCampaign" class="custom-button" style="font-size: 14px; padding: 6px; width: 100%;">Delete Selected</button>
            </div>

  <div class="custom-container" style="padding: 10px; width:100%; margin: auto;flex-direction: column;">
    <!-- Tabs -->
    <div class="custom-tabs" style="display: flex; border-bottom: 1px solid #ccc; margin-bottom: 10px; flex-direction: row;">
        <button id="simpleTab" class="tab-button active"  style="flex: 1; padding: 10px; border: none; background: #f1f1f1; cursor: pointer; font-size: 14px;">Simple</button>
        <button id="advancedTab" class="tab-button" style="flex: 1; padding: 10px; border: none; background: #f9f9f9; cursor: pointer; font-size: 14px;">Advanced</button>
    </div>

    <!-- Simple Mode -->
    <div id="simpleMode" style="display: block;">
        <div style="margin-bottom: 10px;">
            <label for="titleField" style="display: block; font-size: 14px; margin-bottom: 5px;">Title</label>
            <input type="text" id="titleField" style="width: 100%; padding: 8px; font-size: 14px;" placeholder="Enter title" />
        </div>
        <div style="margin-bottom: 10px;">
            <label for="headerField" style="display: block; font-size: 14px; margin-bottom: 5px;">Header</label>
            <input type="text" id="headerField" style="width: 100%; padding: 8px; font-size: 14px;" placeholder="Enter header" />
        </div>
        <div style="margin-bottom: 10px;">
            <label for="pictureField" style="display: block; font-size: 14px; margin-bottom: 5px;">Picture URL</label>
            <input type="text" id="pictureField" style="width: 100%; padding: 8px; font-size: 14px;" placeholder="Enter picture URL" />
        </div>
        <div style="margin-bottom: 10px;">
            <label for="bodyField" style="display: block; font-size: 14px; margin-bottom: 5px;">Body</label>
            <textarea id="bodyField" style="width: 100%; padding: 8px; font-size: 14px;" placeholder="Enter body content"></textarea>
        </div>
    </div>

    <!-- Advanced Mode -->
    <div id="advancedMode" style="display: none;">
        <textarea id="htmlEditor" class="custom-textarea" style="width: 100%; height: 300px; padding: 10px; font-size: 14px;" placeholder="Type your HTML content here..."></textarea>
    </div>
</div>
        </div>
    </div>`;

  $("#page-container").append(html);

  const editor = document.getElementById("htmlEditor");
  const output = document.getElementById("output");
  const campaignNameInput = document.getElementById("campaignName");
  const saveCampaignButton = document.getElementById("saveCampaign");
  const campaignList = document.getElementById("campaignList");
  const deleteCampaignButton = document.getElementById("deleteCampaign");
  const deviceSelector = document.getElementById("deviceSelector");
  const mockup = document.getElementById("mockup");
  const customDimensions = document.getElementById("customDimensions");
  const customWidth = document.getElementById("customWidth");
  const customHeight = document.getElementById("customHeight");
  const applyCustomDimensions = document.getElementById(
    "applyCustomDimensions"
  );

  document
    .getElementById("simpleTab")
    .addEventListener("click", () => switchTab("simple"));
  document
    .getElementById("advancedTab")
    .addEventListener("click", () => switchTab("advanced"));
  function switchTab(mode) {
    const simpleTab = document.getElementById("simpleTab");
    const advancedTab = document.getElementById("advancedTab");
    const simpleMode = document.getElementById("simpleMode");
    const advancedMode = document.getElementById("advancedMode");

    if (mode === "simple") {
      simpleTab.classList.add("active");
      advancedTab.classList.remove("active");
      simpleMode.style.display = "block";
      advancedMode.style.display = "none";
    } else if (mode === "advanced") {
      advancedTab.classList.add("active");
      simpleTab.classList.remove("active");
      advancedMode.style.display = "block";
      simpleMode.style.display = "none";
    }
  }

  // Initial active tab styling
  document.querySelector(".tab-button.active").style.backgroundColor = "#fff";

  const campaigns = data;

  // Populate the campaign list dropdown with initial data
  Object.keys(campaigns).forEach((campaignName) => {
    const option = document.createElement("option");
    option.value = data[campaignName].id;
    option.textContent = data[campaignName].title;
    campaignList.appendChild(option);
  });
  // $("#htmlEditor").val(Object.values(campaigns)[0].body);

  // Function to load a campaign
  function loadCampaign(campaignName) {
    if (campaignName && campaigns[campaignName]) {
      editor.value = data[campaignName].body;
      output.innerHTML = data[campaignName].body;
    } else {
      editor.value = "";
      output.innerHTML = "Your content will appear here...";
    }
  }

  // Preload the first campaign in the dropdown if available
  if (campaignList.options.length > 1) {
    campaignList.selectedIndex = 1; // Skip the "Select a Campaign" option
    loadCampaign(campaignList.value);
  }

  // Predefined device dimensions
  const devices = {
    iPhone: { width: Math.round(375 * 0.7), height: Math.round(812 * 0.7) }, // { width: 300, height: 650 }
    Galaxy: { width: Math.round(360 * 0.7), height: Math.round(740 * 0.7) }, // { width: 288, height: 592 }
    Pixel: { width: Math.round(411 * 0.7), height: Math.round(731 * 0.7) }, // { width: 329, height: 585 }
    iPad: { width: Math.round(768 * 0.6), height: Math.round(1024 * 0.6) }, // { width: 614, height: 819 }
  };

  // Update the mockup screen in real-time
  editor.addEventListener("input", () => {
    output.innerHTML = editor.value;
    const selectedCampaign = campaignList.value;
    if (selectedCampaign) {
      campaigns[selectedCampaign] = editor.value;
    }
  });

  // Save a new campaign
  saveCampaignButton.addEventListener("click", () => {
    const campaignName = campaignNameInput.value.trim();
    if (!campaignName) {
      alert("Please enter a campaign name.");
      return;
    }
    if (campaigns[campaignName]) {
      alert("A campaign with this name already exists.");
      return;
    }
    campaigns[campaignName] = editor.value || "";
    const option = document.createElement("option");
    option.value = campaignName;
    option.textContent = campaignName;
    campaignList.appendChild(option);
    campaignNameInput.value = "";
    campaignList.value = campaignName;

    // Auto-load the new campaign
    loadCampaign(campaignName);
  });

  // Load selected campaign into editor and mockup
  campaignList.addEventListener("change", () => {
    const selectedCampaign = campaignList.value;
    loadCampaign(selectedCampaign);
  });

  // Delete the selected campaign
  deleteCampaignButton.addEventListener("click", () => {
    const selectedCampaign = campaignList.value;
    if (!selectedCampaign) {
      alert("Please select a campaign to delete.");
      return;
    }
    delete campaigns[selectedCampaign];
    Array.from(campaignList.options).forEach((option) => {
      if (option.value === selectedCampaign) {
        option.remove();
      }
    });
    editor.value = "";
    output.innerHTML = "";
    campaignList.value = "";
  });

  // Change mockup dimensions based on selected device
  deviceSelector.addEventListener("change", () => {
    const device = deviceSelector.value;
    if (device === "Custom") {
      customDimensions.style.display = "flex";
    } else {
      customDimensions.style.display = "none";
      setMockupDimensions(devices[device].width, devices[device].height);
    }
  });

  // Apply custom dimensions
  applyCustomDimensions.addEventListener("click", () => {
    const width = parseInt(customWidth.value);
    const height = parseInt(customHeight.value);
    if (width && height) {
      setMockupDimensions(width, height);
    }
  });

  // Helper function to set mockup dimensions
  function setMockupDimensions(width, height) {
    mockup.style.width = `${width}px`;
    mockup.style.height = `${height}px`;
  }

  // Initialize with default device
  setMockupDimensions(devices.iPhone.width, devices.iPhone.height);
}

export function renderRoutesVisual(data) {
  $("#page-container").empty();
  var html = `
 <style>
        .left-pane {
            width: 70%;
            overflow-y: auto;
            padding: 10px;
            background-color: #f9f9f9;
            border-right: 1px solid #ccc;
        }

        .right-pane {
            flex: 1;
            position: relative;
            left:-30%;
            width: 130%;
        }

        .bus-block {
            background-color: #eeeeee;
            color: #455A64;
            margin-bottom: 15px;
            padding: 15px;
            border-radius: 8px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
            cursor: pointer;
        }

        .bus-block:hover {
            background-color: #e1e1e1
        }

        .bus-header {
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 10px;
        }

        .stop-container {
            margin-left: 10px;
        }

        .stop-block {
            background-color: #2196F3;
            color: white;
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
        }

        .stop-block:hover {
            background-color: #1E88E5;
        }

        .stop-details {
            display: flex;
            flex-direction: column;
        }

        .stop-tag {
            font-size: 1rem;
            font-weight: bold;
        }

        .stop-arrival {
            font-size: 0.9rem;
        }

        .map {
            height: 100%;
        }

    </style>
  
  <div class="left-pane" id="bus-list"></div>
  <div class="right-pane">
  <div id="map" class="map"></div>
  </div>`;
  $("#page-container").append(html);

  function formatTime(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const ampm = hours >= 12 ? "PM" : "AM";
    const adjustedHours = hours % 12 || 12;
    return `${adjustedHours}:${mins.toString().padStart(2, "0")} ${ampm}`;
  }

  function renderMap(stops) {
    const mapElement = document.getElementById("map");
    mapElement.innerHTML = "";

    map = new google.maps.Map(mapElement, {
      center: { lat: stops[0].lat, lng: stops[0].lng },
      zoom: 13,
    });

    stops.forEach((stop, index) => {
      const marker = new google.maps.Marker({
        position: { lat: stop.lat, lng: stop.lng },
        map: map,
        draggable: true,
        title: stop.tag,
      });

      const infoWindow = new google.maps.InfoWindow({
        content: `<b>${stop.tag}</b><br>Arrival: ${formatTime(stop.arrival)}`,
      });

      marker.addListener("click", () => {
        infoWindow.open(map, marker);
        map.setCenter(marker.getPosition());
      });

      marker.addListener("dragend", (event) => {
        alert(`New location: ${event.latLng.lat()}, ${event.latLng.lng()}`);
      });
    });
  }

  function renderBusList() {
    const busListElement = document.getElementById("bus-list");

    data.buses.forEach((bus) => {
      const stops = Object.values(data[bus.id] || {});

      const busBlock = document.createElement("div");
      busBlock.className = "bus-block";

      const busHeader = document.createElement("div");
      busHeader.className = "bus-header";
      busHeader.textContent = bus.route;

      busHeader.addEventListener("click", () => renderMap(stops));
      busBlock.appendChild(busHeader);

      const stopContainer = document.createElement("div");
      stopContainer.className = "stop-container";

      stops.forEach((stop) => {
        const stopBlock = document.createElement("div");
        stopBlock.className = "stop-block";

        const stopDetails = document.createElement("div");
        stopDetails.className = "stop-details";

        const stopTag = document.createElement("div");
        stopTag.className = "stop-tag";
        stopTag.textContent = stop.tag;

        const stopArrival = document.createElement("div");
        stopArrival.className = "stop-arrival";
        stopArrival.textContent = `Arrival: ${formatTime(stop.arrival)}`;

        stopDetails.appendChild(stopTag);
        stopDetails.appendChild(stopArrival);
        stopBlock.appendChild(stopDetails);

        stopBlock.addEventListener("click", () => {
          map.setCenter(new google.maps.LatLng(stop.lat, stop.lng));
          map.setZoom(15);
        });

        stopContainer.appendChild(stopBlock);
      });

      busBlock.appendChild(stopContainer);
      busListElement.appendChild(busBlock);
    });
  }

  function initializeMap() {
    renderBusList();
    const defaultBusStops = Object.values(data[data.buses[0].id] || {});
    renderMap(defaultBusStops);
  }

  function loadGoogleMapsAPI() {
    if (!$("#googleMapsScript").length) {
      $("<script>", {
        id: "googleMapsScript",
        src: `https://maps.googleapis.com/maps/api/js?key=AIzaSyAbL03-QMdcvcmXANf0A-pruMK9NVy3dcA&callback=onGoogleMapsLoaded`,
        async: true,
        defer: true,
      }).appendTo("body");
    }
  }
  window.onGoogleMapsLoaded = initializeMap;
  loadGoogleMapsAPI("initializeMap");
}
