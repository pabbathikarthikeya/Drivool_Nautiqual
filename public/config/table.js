import { fetched, user, appType, tenant } from "../js/app.js";
import { functionUrl } from "../config/config.js";

export default function tableFrame(a, page, row) {
  if (page === "crew-directory") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
   <thead>
  <tr>
    <th>ID</th>
    <th>Crew No</th>
    <th>Crew Name</th>
    <th>Date of Birth</th>
    <th>Status</th>
    <th>Position</th>
    <th>Vessel</th>
    <th>Group</th>
    <th>Address</th>
  </tr>
</thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
      <td>${row.id || ""}</td>
   <td> <a href="./seafarer-profile.html?uid=${
     user.auth.uid
   }&tenant=${tenant}&appType=shipping&page=crew-profile&id=${
        row.id
      }" target="_blank" rel="noopener noreferrer">
    ${row.crewNo}
  </a></td>
      <td>${row.crewName || ""}</td>
      <td>${row.dob || ""}</td>
      <td>${row.status || ""}</td>
      <td>${row.position || ""}</td>
      <td>${row.vessel || ""}</td>
      <td>${row.group || ""}</td>
      <td>${row.address || ""}</td>
    </tr>`;
    }
    if (a === "sorting") {
      var sort = [
        [1, "dsc"],
        [0, "asc"],
      ];
      return sort;
    }
  }
  if (page === "candidate-pool") {
    if (a === "header") {
      return `
      <table id="dataTable" class="display cell-border">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Rank</th>
            <th>Nationality</th>
            <th>Status</th>
            <th>Stage</th>
            <th>Office Code</th>
          </tr>
        </thead>
        <tbody>
          <!-- Rows will be dynamically inserted -->
        </tbody>
      </table>`;
    }

    if (a === "row") {
      return `<tr>
      <td>${row.candidateId || ""}</td>
      <td>
        <a href="./seafarer-profile.html?uid=${
          user.auth.uid
        }&tenant=${tenant}&appType=shipping&page=crew-profile&id=${
        row.candidateId
      }" target="_blank" rel="noopener noreferrer">
          ${row.name || ""}
        </a>
      </td>
      <td>${row.rank || ""}</td>
      <td>${row.nationality || ""}</td>
      <td>${row.status || ""}</td>
      <td>${row.currentStage || ""}</td>
      <td>${row.officeCode || ""}</td>
    </tr>`;
    }

    if (a === "sorting") {
      var sort = [
        [0, "asc"], // Sort by ID ascending
      ];
      $("#dataTable").DataTable({
        dom: "Bfrtip", // 'B' for Buttons, 'f' for search, 'r' for processing display, 't' for table, 'i' for information, 'p' for pagination
        buttons: [
          "csvHtml5", // Button for CSV download
          "pdfHtml5", // Button for PDF download
        ],
        order: sort, // Apply your sorting
        // ... any other DataTables options you have
      });
      return sort;
    }
  }

  if (page === "vessel-listings") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
      <tr>
        <th>ID</th>
        <th>Ship Name</th>
        <th>Type</th>
        <th>Flag</th>
        <th>Length (m)</th>
        <th>Beam (m)</th>
        <th>Draft (m)</th>
        <th>DWT (mt)</th>
        <th>GT</th>
        <th>Max Speed (knots)</th>
        <th>Built</th>
        <th>Home Port</th>
        <th>Crew</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
    </tbody>
    </table>`;
    }
    if (a === "row") {
      // Assuming 'row' is a vessel object like the one you provided:
      // {
      //   "id": "IMO9020020",
      //   "shipname": "Deep Sea Salvage",
      //   "type": "Salvage Tug",
      //   "flag": "Germany",
      //   "length_overall_m": 75.0,
      //   "beam_m": 16.0,
      //   "draft_m": 7.0,
      //   "deadweight_tonnage_mt": 1000,
      //   "gross_tonnage_gt": 2500,
      //   "max_speed_knots": 16.0,
      //   "year_built": 2009,
      //   "home_port": "Hamburg",
      //   "number_of_crew": 18,
      //   "current_status": "Responding to Incident"
      // }
      return `<tr>
      <td>${row.id || ""}</td>
      <td>
        <a href="./vessel-profile.html?uid=${
          user.auth.uid
        }&tenant=${tenant}&appType=shipping&page=vessel-profile&id=${
        row.id
      }" target="_blank" rel="noopener noreferrer">
          ${row.shipname || ""}
        </a>
      </td>
      <td>${row.type || ""}</td>
      <td>${row.flag || ""}</td>
      <td>${row.length_overall_m || ""}</td>
      <td>${row.beam_m || ""}</td>
      <td>${row.draft_m || ""}</td>
      <td>${row.deadweight_tonnage_mt || ""}</td>
      <td>${row.gross_tonnage_gt || ""}</td>
      <td>${row.max_speed_knots || ""}</td>
      <td>${row.year_built || ""}</td>
      <td>${row.home_port || ""}</td>
      <td>${row.number_of_crew || ""}</td>
      <td>${row.current_status || ""}</td>
    </tr>`;
    }
    if (a === "sorting") {
      // Default sorting by Ship Name (ascending) and ID (ascending)
      var sort = [
        [1, "asc"], // Sort by "Ship Name" (index 1) in ascending order
        [0, "asc"], // Then by "ID" (index 0) in ascending order
      ];
      return sort;
    }
  }

  if (page === "logged-tags") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Logged Tag</th>
      <th>Scan Time</th>
      <th>Operation</th>
      <th>Entry/Exit</th>
      <th>BBC ID</th>
      <th>Gate No#</th>
      <th>Reader No#</th>
      <th>Tag Status</th>
      <th>Select</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.rfid_no || ""}</td>
              <td>${epochToReadable(row.timestamp, "ddmmmyyhm") || ""}</td>
              <td>${
                row.operated === 0
                  ? "Manual"
                  : row.operated === 1
                  ? "Automatic"
                  : "Check"
              }</td>
               <td>${
                 row.dir === 0
                   ? "Exit"
                   : row.operated === 1
                   ? "Entry"
                   : "Configure"
               }</td>
              <td>${row.hardware || ""}</td>
              <td>${row.boom_barrier_no || ""}</td>
              <td>${row.rfid_reader_no || ""}</td>   
               <td>${
                 row.validation === 1
                   ? '<b style="color:green;">Active</b>'
                   : row.validation === 2
                   ? '<b style="color:red;">Inactive</b>'
                   : ""
               }</td>
              <td><input type="checkbox" class="row-select" value="${
                row.rfid_no || ""
              }" /></td> 
              
          </tr>`;
    }
    if (a === "sorting") {
      var sort = [[1, "dsc"]];
      return sort;
    }
  }
  if (page === "validated-tags") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Tag ID</th>
      <th>Name</th>
      <th>Registered on App</th>
      <th>Status</th>
      <th>Category</th>
      <th>Charge Status</th>
      <th>Contact Number</th>
      <th>Email ID</th>
      <th>Flat Number</th>
      <th>Tag Expiry</th>
      <th>Tag Lock Feature</th>
      <th>Tag Lost</th>
      <th>Tag Type</th>
      <th>Vehicle Number</th>
      <th>Vehicle Type</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.Tag_Id || ""}</td>
              <td>${row.Name || ""}</td>
              <td>${row.Registerd_on_app || ""}</td>
              <td>${row.Status || ""}</td>
              <td>${row.Category || ""}</td>
              <td>${row.Charge_Status || ""}</td>
              <td>${row.Contact_Number || ""}</td>
              <td>${row.Email_id || ""}</td>
              <td>${row.Flat_Number || ""}</td>
              <td>${row.Tag_Expiry || ""}</td>
              <td>${row.Tag_Lock_Feature || ""}</td>
              <td>${row.Tag_Lost || ""}</td>
              <td>${row.Tag_Type || ""}</td>
              <td>${row.Vehicle_Number || ""}</td>
              <td>${row.Vehicle_Type || ""}</td>
          </tr>`;
    }
    if (a === "sorting") {
      var sort = [
        [1, "dsc"],
        [0, "asc"],
      ];
      return sort;
    }
  }
  if (page === "vehicles") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
<tr>
    <th>Vehicle Number</th>
    <th>Tag ID</th>
    <th>Vehicle Type</th>
    <th>Name</th>
    <th>Contact Number</th>
    <th>Email ID</th>
    <th>Vehicle Status</th>
    <th>Slot Allocation Type</th>
    <th>Sync Status</th>
    <th>FASTag Mapping Status</th>
    <th>Registered on App</th>
    <th>Flat Number</th>
    <th>Parking Slot</th>
    <th>Created</th>
</tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
        <td>${row.vehicle_number || ""}</td>
        <td>${row.tag_id || ""}</td>
        <td>${row.vehicle_type || ""}</td>
        <td>${row.name || ""}</td>
        <td>${row.contact_number || ""}</td>
        <td>${row.email_id || ""}</td>
        <td>${row.vehicle_status || ""}</td>
        <td>${row.slot_allocation_type || ""}</td>
        <td>${row.sync_status || ""}</td>
        <td>${row.fastag_mapping_status || ""}</td>
        <td>${row.registered_on_app || ""}</td>
        <td>${row.flat_number || ""}</td>
        <td>${row.parking_slot || ""}</td>
        <td>${row.created || ""}</td>
    </tr>`;
    }
    if (a === "sorting") {
      var sort = [
        [1, "dsc"],
        [0, "asc"],
      ];
      return sort;
    }
  }
  if (page === "billing") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Order Id</th>
      <th>Invoice #</th>
      <th>Invoice Date</th>
      <th>Due Date</th>
      <th>Payment Date</th>
      <th>Net Payble</th>
      <th>Payment Amount</th>
      <th>Due Amount</th>
      <th>Action</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.order || ""}</a></td>
              <td>${row.invoiceNumber || ""}</td>
              <td>${row.invoiceDate || ""}</td>
              <td>${row.dueDate || ""}</td> 
              <td>${row.paymentDate || ""}</td>  
              <td>${row.netPayable || ""}</td>  
              <td>${row.paymentAmount || ""}</td>  
              <td>${row.netPayable - row.paymentAmount || ""}</td>   
              <td>
<div class="badge" onclick="fnInvoice('${row.order || ""}', 'view')">View</div>
<div class="badge" onclick="fnInvoice('${
        row.order || ""
      }', 'download')">Download</div>
<div class="badge" onclick="fnInvoice('${
        row.order || ""
      }', 'email')">Email</div>
              </td>  
              
          </tr>`;
    }
    if (a === "sorting") {
      var sort = [[1, "dsc"]];
      return sort;
    }
  }
  if (page === "manage-customers") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Customer #</th>
      <th>Name</th>
      <th>Segmentation</th>
      <th>Financing</th>
      <th>City</th>
      <th>Active Contract</th>
      <th>Active Prospect</th>
      <th>Edit/Create</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.id || ""}</td>
              <td>${row.customerName || ""}</td>
              <td>${row.customerType || ""}</td>
              <td>${row.financingOption || ""}</td>  
              <td>${row.city || ""}</td> 
              <td>${row.activeContract || ""}</td> 
              <td>${row.activeProspect || ""}</td>  
              <td><div class="badge table-action-btn" onclick="fnCustomer('edit','${
                row.id || ""
              }')">Edit</div></td>

          </tr>`;
    }
    if (a === "sorting") {
      const sort = [[0, "dsc"]];
      return sort;
    }
  }
  if (page === "manage-offerings") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Item No.</th>
      <th>Description</th>
      <th>Make & Model</th>
      <th>Unit Price</th>
      <th>Edit/Create</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.id || ""}</td>
              <td><strong>${row.title || ""}</strong>
              <br>${row.sdescription || ""}</td>
              <td>${row.makeModal || ""}</td>  
              <td>${row.unitPrice || ""}</td> 
              <td><div class="badge table-action-btn" onclick="fnItems('edit','${
                row.id || ""
              }')">Edit</div></td>

          </tr>`;
    }
    if (a === "sorting") {
      const sort = [[0, "dsc"]];
      return sort;
    }
  }
  if (page === "manage-invoices") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Customer ID</th>
      <th>Customer Name</th>
      <th>Invoice No</th>
      <th>Invoice Date</th>
      <th>Due Date</th>
      <th>Payment Date</th>
      <th>Payment Status</th>
      <th>Net Payable</th>
      <th>Due Amount</th>
      <th>Actions</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.custId || ""}</td>
              <td>${row.customerName || ""}</td>
              <td>${row.id || ""}</td>
              <td>${row.creationDate || ""}</td>  
              <td>${row.dateDue || ""}</td> 
              <td>${row.datePayment || ""}</td> 
              <td>${row.paymentStatus || ""}</td> 
              <td>${row.total || ""}</td> 
              <td>${row.dueAmount || ""}</td> 
              <td><div class="badge table-action-btn" onclick="fnInvoice('edit','${
                row.invoiceId || ""
              }')">Edit</div>           
              </td>

          </tr>`;
    }
    if (a === "sorting") {
      const sort = [[0, "dsc"]];
      return sort;
    }
  }
  if (page === "create-tenant") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Name</th>
      <th>Branding</th>
      <th>Tenant</th>
      <th>Type</th>
      <th>Account</th>
      <th>Action</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.name || ""}</td>
              <td>${
                `<img src="${row.logo}" id="logo" class="logo" alt="Logo">` ||
                ""
              }</td>
              <td>${row.tenant || ""}</td>
              <td>${row.type || ""}</td>  
              <td>${row.account || ""}</td> 
              <td><div class="badge table-action-btn" onclick="fnTenant('edit','${
                row.tenant || ""
              }')">Edit</div>  
              <div class="badge table-action-btn" onclick="fnTenant('login','${
                row.tenant || ""
              }')">Login</div>         
              </td>

          </tr>`;
    }
    if (a === "sorting") {
      const sort = [[0, "dsc"]];
      return sort;
    }
  }
  if (page === "Amposys-email-marketing") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Compaign ID</th>
      <th>Compaign Name</th>
      <th>Subject</th>
      <th>Sent Count</th>
      <th>Open Count</th>
      <th>Action</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.id || ""}</td>
              <td>${row.campaignName || ""}</td>
              <td>${row.subject || ""}</td>  
              <td>${row.sentCount || ""}</td> 
               <td>${row.open || ""}</td> 
              <td><div class="badge table-action-btn" onclick="fnTenant('edit','${
                row.tenant || ""
              }')">Edit</div>  
              <div class="badge table-action-btn" onclick="fnTenant('login','${
                row.tenant || ""
              }')">Login</div>         
              </td>

          </tr>`;
    }
    if (a === "sorting") {
      const sort = [[0, "dsc"]];
      return sort;
    }
  }
  if (page === "email-marketing") {
    if (a === "header") {
      return `
    <table id="dataTable" class="display cell-border">
    <thead>
    <tr>
      <th>Name</th>
      <th>Branding</th>
      <th>Tenant</th>
      <th>Type</th>
      <th>Account</th>
      <th>Action</th>
  </tr>
  </thead>
  <tbody>
  <!-- Rows will be dynamically inserted -->
  </tbody>
  </table>`;
    }
    if (a === "row") {
      return `<tr>
              <td>${row.name || ""}</td>
              <td>${
                `<img src="${row.logo}" id="logo" class="logo" alt="Logo">` ||
                ""
              }</td>
              <td>${row.tenant || ""}</td>
              <td>${row.type || ""}</td>  
              <td>${row.account || ""}</td> 
              <td><div class="badge table-action-btn" onclick="fnTenant('edit','${
                row.tenant || ""
              }')">Edit</div>  
              <div class="badge table-action-btn" onclick="fnTenant('login','${
                row.tenant || ""
              }')">Login</div>         
              </td>

          </tr>`;
    }
    if (a === "sorting") {
      const sort = [[0, "dsc"]];
      return sort;
    }
  }
}

function epochToReadable(T, flag) {
  var date = new Date(parseInt(T));
  var year = date.getFullYear();
  var month = date.getMonth();
  var day = date.getDate();
  var hours = date.getHours();
  var minutes = date.getMinutes();
  var seconds = date.getSeconds();
  var months = new Array(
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
    "Dec"
  );
  if (flag === "ddmmyyhm") {
    return `${day}. ${month}. ${year}  ${hours}:${minutes}`;
  } else if (flag === "ddmmyy") {
    return `${day}. ${month}. ${year}`;
  } else if (flag === "ddmmmyy") {
    return `${day} ${months[month]} ${year}`;
  } else if (flag === "ddmmmyyhm") {
    return `${day} - ${months[month]} - ${year} - ${hours}:${minutes}`;
  } else if (flag === "ddmmmhm") {
    return `${day}-${months[month]} ${hours}:${minutes}`;
  }
}

function getShortCurrentDate() {
  var d = new Date();
  var date = d.getDate();
  var month = d.getMonth();
  var year = d.getFullYear();

  return date + "-" + month + "-" + year;
}

export function toggleAllSelections() {
  const checkboxes = document.querySelectorAll(".row-select");
  const allSelected = Array.from(checkboxes).every((cb) => cb.checked);

  // Toggle: If all are selected, uncheck them; otherwise, check them all
  checkboxes.forEach((cb) => {
    cb.checked = !allSelected;
  });
}

// export function selectAll() {
//   toggleAllSelections();
//   const selectedItems = Array.from(
//     document.querySelectorAll(".row-select:checked")
//   ).map((cb) => cb.value);

//   if (selectedItems.length === 0) {
//     alert("No items selected!");
//     return;
//   }
// }

export function pushTagstoBBC(flag) {
  const selectedItems = Array.from(
    document.querySelectorAll(".row-select:checked")
  ).map((cb) => cb.value);

  if (selectedItems.length === 0) {
    alert("No items selected!");
    return;
  } else {
    const value = flag === "activate" ? 1 : flag === "inActivate" ? 2 : null;
    if (value === null) {
      console.error("Invalid flag provided");
      return;
    }
    const resultJson = selectedItems
      .filter((key) => key.length >= 2)
      .reduce((json, key) => {
        json[key] = value;
        return json;
      }, {});
    fnPushTagsToBBC(appType, tenant, flag, user.auth.uid, resultJson);
  }
}

const fnPushTagsToBBC = async (a, b, c, d, e) => {
  try {
    const response = await fetch(
      `${functionUrl.pushtobbc}?appType=${a}&tenant=${b}&action=${c}&uid=${d}`,
      {
        method: "POST",
        dataType: "json",
        body: JSON.stringify(e),
      }
    );
    // Parse the response
    const result = await response.json();
    const value =
      c === "activate" ? "activated" : c === "inActivate" ? "blocked" : null;
    alert(
      Object.keys(JSON.parse(result["updatedData"])).length +
        " Tags " +
        value +
        " in Boom Barrier Controller."
    );

    return result; // Return the response data if needed
  } catch (error) {
    alert(error);
  }
};

// document.addEventListener("DOMContentLoaded", function () {
//   window.fnInvoice = function (order, action) {
//     initModule(order, action);
//   };
// });

export function openMinimalWindow(relativePath) {
  const url = window.location.origin + "/" + relativePath; // Construct the full URL
  const windowFeatures = `
    toolbar=no,
    location=no,
    status=no,
    menubar=no,
    scrollbars=no,
    resizable=no,
    width=800,
    height=600,
    left=100,
    top=100
  `.replace(/\s+/g, ""); // Ensure no extra spaces in the string

  window.open(url, "_blank", windowFeatures);
}

window.fnCustomer = (flag, id) => {
  let url;
  const page = "details-customer";
  const uid = user.auth.uid;
  // Change URL based on the flag
  if (flag === "edit") {
    url = `./Manage/p/customer.html?url=${functionUrl.fetch}&appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}&action=${flag}&id=${id}`;
  } else if (flag === "create") {
    url = `./Manage/p/customer.html?url=${functionUrl.fetch}&appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}&action=${flag}`;
  } // Open in a minimal window
  openMinimalWindow(url);
};

window.fnInvoice = (flag, id) => {
  let url;
  let page;
  const uid = user.auth.uid;
  // Change URL based on the flag
  if (flag === "edit") {
    url = `./Manage/p/invoice.html?url=${functionUrl.fetch}&appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}&action=${flag}&id=${id}`;
  } else if (flag === "create") {
    (async () => {
      const pages = ["manage-customers", "manage-offerings"]; // The two pages to fetch data for
      for (const page of pages) {
        try {
          const result = await (async (appType, tenant, page, uid) => {
            try {
              const response = await fetch(
                `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
                { method: "GET" }
              );
              if (response.ok) {
                const data = await response.json();
                localStorage.setItem(page, JSON.stringify(data)); // Use dynamic key for localStorage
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
          })(appType, tenant, page, uid); // Call the function immediately for each page

          // Handle the result
          if (result) {
            console.log(`Fetched data for ${page}:`, result);
          } else {
            console.log(`Failed to fetch data for ${page}.`);
          }
        } catch (error) {
          console.error(`Error during function execution for ${page}:`, error);
        }
      }
    })();
    page = "details-customer";
    url = `./Manage/p/invoice.html?url=${functionUrl.fetch}&appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}&action=${flag}`;
  } // Open in a minimal window
  openMinimalWindow(url);
};

window.fnItems = (flag, id) => {
  let url;
  const page = "details-offerings";
  const uid = user.auth.uid;
  // Change URL based on the flag
  if (flag === "edit") {
    url = `./Manage/p/items.html?url=${functionUrl.fetch}&appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}&action=${flag}&id=${id}`;
  } else if (flag === "create") {
    url = `./Manage/p/items.html?url=${functionUrl.fetch}&appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}&action=${flag}`;
  } // Open in a minimal window
  openMinimalWindow(url);
};

window.fnTenant = (flag, id) => {
  let url;
  const uid = user.auth.uid;
  (async () => {
    const pages = ["manage-customers"]; // The two pages to fetch data for
    for (const page of pages) {
      try {
        const result = await (async (appType, tenant, page, uid) => {
          try {
            const response = await fetch(
              `${functionUrl.fetch}?appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}`,
              { method: "GET" }
            );
            if (response.ok) {
              const data = await response.json();
              localStorage.setItem(page, JSON.stringify(data)); // Use dynamic key for localStorage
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
        })(appType, tenant, page, uid); // Call the function immediately for each page

        // Handle the result
        if (result) {
          console.log(`Fetched data for ${page}:`, result);
        } else {
          console.log(`Failed to fetch data for ${page}.`);
        }
      } catch (error) {
        console.error(`Error during function execution for ${page}:`, error);
      }
    }
  })();
  const page = "create-tenant";

  // Change URL based on the flag
  if (flag === "edit") {
    url = `./Manage/p/tenant.html?url=${functionUrl.fetch}&appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}&action=${flag}&id=${id}`;
  } else if (flag === "create") {
    url = `./Manage/p/tenant.html?url=${functionUrl.fetch}&appType=${appType}&tenant=${tenant}&page=${page}&uid=${uid}&action=${flag}`;
  } // Open in a minimal window
  openMinimalWindow(url);
};
