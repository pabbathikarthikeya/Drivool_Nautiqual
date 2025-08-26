// Enhanced data with ship changes and promotions
// Set date range for visualization (3 months back and 12 months forward)
const today = new Date();
const startDate = new Date();
startDate.setMonth(today.getMonth() - 3);
const endDate = new Date();
endDate.setMonth(today.getMonth() + 12);

// Create timeline
const timeline = d3.select("#timeline");
const monthNames = [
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
];

// Calculate total days in our date range
const totalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));

// Add month markers to timeline
let currentDate = new Date(startDate);
while (currentDate <= endDate) {
  const daysFromStart = Math.ceil(
    (currentDate - startDate) / (1000 * 60 * 60 * 24)
  );
  const position = (daysFromStart / totalDays) * 100;

  timeline
    .append("div")
    .classed("timeline-marker", true)
    .style("left", `${position}%`);

  timeline
    .append("div")
    .classed("timeline-label", true)
    .style("left", `${position}%`)
    .text(`${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`);

  // Move to next month
  currentDate.setMonth(currentDate.getMonth() + 1);
}

// Add today marker
const daysFromStartToday = Math.ceil(
  (today - startDate) / (1000 * 60 * 60 * 24)
);
const todayPosition = (daysFromStartToday / totalDays) * 100;

timeline
  .append("div")
  .classed("today-marker", true)
  .style("left", `${todayPosition}%`);

timeline
  .append("div")
  .classed("today-label", true)
  .style("left", `${todayPosition}%`)
  .style("top", `13px`)
  .text("Today");

// Populate ship filter
const shipFilter = d3.select("#shipFilter");
ships.forEach((ship) => {
  shipFilter.append("option").attr("value", ship.id).text(ship.name);
});

// Populate rank filter
const rankFilter = d3.select("#rankFilter");
const ranks = [
  ...new Set(
    crew.flatMap((member) =>
      member.onboard ? member.onboard.map((period) => period.rank) : []
    )
  ),
].sort();
ranks.forEach((rank) => {
  rankFilter.append("option").attr("value", rank).text(rank);
});

// Tooltip setup
const tooltip = d3.select("#tooltip");

// Get scroll containers
const timelineContainer = document.getElementById("timelineContainer");
const chartContainer = document.getElementById("chartContainer");

// Timeline indicator elements
const timelineIndicator = document.getElementById("timelineIndicator");
const timelineIndicatorLabel = document.getElementById(
  "timelineIndicatorLabel"
);

// Calculate the width of the timeline in pixels
const timelineWidth = 2000; // Should match the min-width in CSS

// Function to update the timeline indicator position
function updateTimelineIndicator(scrollLeft) {
  // Calculate the percentage scrolled
  const scrollPercentage =
    scrollLeft /
    (timelineContainer.scrollWidth - timelineContainer.clientWidth);

  // Calculate the corresponding date
  const daysFromStart = scrollPercentage * totalDays;
  const indicatorDate = new Date(startDate);
  indicatorDate.setDate(indicatorDate.getDate() + daysFromStart);

  // Format the date for display
  const formattedDate = `${
    monthNames[indicatorDate.getMonth()]
  } ${indicatorDate.getDate()}, ${indicatorDate.getFullYear()}`;

  // Position the indicator
  const indicatorPosition = (daysFromStart / totalDays) * 100;
  timelineIndicator.style.left = `${indicatorPosition}%`;
  timelineIndicatorLabel.style.left = `${indicatorPosition}%`;
  timelineIndicatorLabel.textContent = formattedDate;

  // Update crew information based on this date
  updateCrewInfoForDate(indicatorDate);
}

// Function to get current ship based on date
function getCurrentShip(member, date) {
  if (!member.onboard || member.onboard.length === 0) {
    return null;
  }

  const checkDate = new Date(date);

  // Only check onboard array for current assignments
  for (const period of member.onboard) {
    const start = new Date(period.startDate);
    const end = new Date(period.endDate);

    if (checkDate >= start && checkDate <= end) {
      return period.ship;
    }
  }

  return null;
}

// Function to get current rank based on date
function getCurrentRank(member, date) {
  const checkDate = new Date(date);
  let currentRank = member.rank; // Default to member's current rank

  // First check promotions to see their most recent rank
  if (member.promotions && member.promotions.length > 0) {
    // Sort promotions by date
    const sortedPromotions = [...member.promotions].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    // Find the last promotion before the check date
    for (let i = sortedPromotions.length - 1; i >= 0; i--) {
      if (new Date(sortedPromotions[i].date) <= checkDate) {
        currentRank = sortedPromotions[i].to;
        break;
      }
    }
  }

  return currentRank;
}

// Function to check if crew is in training on a specific date
function isInTraining(member, date) {
  if (!member.training || member.training.length === 0) {
    return false;
  }

  const checkDate = new Date(date);

  for (const training of member.training) {
    const start = new Date(training.start);
    const end = new Date(training.end);

    if (checkDate >= start && checkDate <= end) {
      return true;
    }
  }

  return false;
}

// Function to check if crew is on leave on a specific date
function isOnLeave(member, date) {
  if (!member.leave || member.leave.length === 0) {
    return false;
  }

  const checkDate = new Date(date);

  for (const leave of member.leave) {
    const start = new Date(leave.start);
    const end = new Date(leave.end);

    if (checkDate >= start && checkDate <= end) {
      return true;
    }
  }

  return false;
}

// // Function to check if crew is onboard on a specific date
// function isOnboard(member, date) {
//   if (!member.onboard || member.onboard.length === 0) {
//     return false;
//   }

//   const checkDate = new Date(date);

//   for (const period of member.onboard) {
//     const start = new Date(period.startDate);
//     const end = new Date(period.endDate);

//     if (checkDate >= start && checkDate <= end) {
//       return true;
//     }
//   }

//   return false;
// }

// Store filtered crew for use in update function
let filteredCrew = [];

function renderChart(filterShipId = "all", filterRank = "all") {
  const fixedCrewInfo = d3.select("#fixedCrewInfo").html("");
  const scrollableCrewInfo = d3.select("#scrollableCrewInfo").html("");

  filteredCrew = crew.filter((member) => {
    const shipMatch =
      filterShipId === "all" ||
      (member.onboard &&
        member.onboard.some((period) => period.ship === filterShipId)) ||
      (member.pastVoyage &&
        member.pastVoyage.some((period) => period.ship === filterShipId));

    const rankMatch =
      filterRank === "all" ||
      (member.onboard &&
        member.onboard.some((period) => period.rank === filterRank)) ||
      (member.pastVoyage &&
        member.pastVoyage.some((period) => period.rank === filterRank));

    return shipMatch && rankMatch;
  });

  filteredCrew.forEach((member) => {
    const currentShip = getCurrentShip(member, today);
    const currentRank = getCurrentRank(member, today);
    const ship = ships.find((s) => s.id === currentShip);

    // Fixed columns (name, rank, ship)
    const fixedRow = fixedCrewInfo.append("div").classed("crew-row", true);

    fixedRow.append("div").classed("crew-name", true).text(member.name);

    fixedRow.append("div").classed("crew-rank", true).text(currentRank);

    fixedRow
      .append("div")
      .classed("ship-name", true)
      .text(ship ? ship.name : "Not onboard");

    // Scrollable columns (timeline, duration)
    const scrollableRow = scrollableCrewInfo
      .append("div")
      .classed("crew-row", true);
    const barContainer = scrollableRow
      .append("div")
      .classed("tenure-bar-container", true);

    // Add current onboard periods
    if (member.onboard && member.onboard.length > 0) {
      member.onboard.forEach((period) => {
        const start = new Date(period.startDate);
        const end = new Date(period.endDate);

        const startDays = Math.max(
          0,
          Math.ceil((start - startDate) / (1000 * 60 * 60 * 24))
        );
        const endDays = Math.min(
          totalDays,
          Math.ceil((end - startDate) / (1000 * 60 * 60 * 24))
        );
        const tenureDays = endDays - startDays;

        const startPercent = (startDays / totalDays) * 100;
        const widthPercent = (tenureDays / totalDays) * 100;

        if (startDays < totalDays && endDays > 0) {
          const isFuture = start > today;
          const isOverstay = isOverstaying(member, today);
          const isApproaching = isApproachingSignoff(member, today);

          let barClass = "tenure-current"; // Current assignments
          if (isFuture) {
            barClass = "tenure-future";
          } else if (isOverstay) {
            barClass = "tenure-overstay";
          } else if (isApproaching) {
            barClass = "tenure-approaching-signoff";
          }

          const tenureBar = barContainer
            .append("div")
            .classed("tenure-bar", true)
            .classed(barClass, true)
            .style("left", `${startPercent}%`)
            .style("width", `${widthPercent}%`);

          // Enhanced tooltip with status info
          let tooltipContent = `<strong>Current Assignment</strong><br>
                            ${member.name}<br>
                            Ship: ${getShipName(period.ship)}<br>
                            Rank: ${period.rank}<br>
                            ${period.startDate} to ${period.endDate}`;

          if (isOverstay) {
            const overstayDays = Math.floor(
              (today - end) / (1000 * 60 * 60 * 24)
            );
            tooltipContent += `<br><strong style="color:#e53e3e">OVERSTAYING by ${overstayDays} days</strong>`;
          } else if (isApproaching) {
            const remainingDays = Math.floor(
              (end - today) / (1000 * 60 * 60 * 24)
            );
            tooltipContent += `<br><strong style="color:#dd6b20">SIGNOFF IN ${remainingDays} days</strong>`;
          } else if (isFuture) {
            tooltipContent += `<br><strong style="color:#38a169">FUTURE ASSIGNMENT</strong>`;
          }

          tenureBar
            .on("mouseover", function (event) {
              tooltip
                .style("display", "block")
                .html(tooltipContent)
                .style("left", event.pageX + 10 + "px")
                .style("top", event.pageY - 10 + "px");
            })
            .on("mouseout", function () {
              tooltip.style("display", "none");
            });
        }
      });
    }

    // Add past voyage periods
    if (member.pastVoyage && member.pastVoyage.length > 0) {
      member.pastVoyage.forEach((period) => {
        const start = new Date(period.startDate);
        const end = new Date(period.endDate);

        const startDays = Math.max(
          0,
          Math.ceil((start - startDate) / (1000 * 60 * 60 * 24))
        );
        const endDays = Math.min(
          totalDays,
          Math.ceil((end - startDate) / (1000 * 60 * 60 * 24))
        );
        const tenureDays = endDays - startDays;

        const startPercent = (startDays / totalDays) * 100;
        const widthPercent = (tenureDays / totalDays) * 100;

        if (startDays < totalDays && endDays > 0) {
          const pastVoyageBar = barContainer
            .append("div")
            .classed("tenure-bar", true)
            .classed("tenure-past", true)
            .style("left", `${startPercent}%`)
            .style("width", `${widthPercent}%`);

          pastVoyageBar
            .on("mouseover", function (event) {
              tooltip
                .style("display", "block")
                .html(
                  `<strong>Past Voyage</strong><br>
                   ${member.name}<br>
                   Ship: ${getShipName(period.ship)}<br>
                   Rank: ${period.rank}<br>
                   ${period.startDate} to ${period.endDate}`
                )
                .style("left", event.pageX + 10 + "px")
                .style("top", event.pageY - 10 + "px");
            })
            .on("mouseout", function () {
              tooltip.style("display", "none");
            });
        }
      });
    }

    // Add training periods
    if (member.training) {
      member.training.forEach((training) => {
        const trainingStart = new Date(training.start);
        const trainingEnd = new Date(training.end);

        const trainingStartDays = Math.max(
          0,
          Math.ceil((trainingStart - startDate) / (1000 * 60 * 60 * 24))
        );
        const trainingEndDays = Math.min(
          totalDays,
          Math.ceil((trainingEnd - startDate) / (1000 * 60 * 60 * 24))
        );
        const trainingDays = trainingEndDays - trainingStartDays;

        const trainingStartPercent = (trainingStartDays / totalDays) * 100;
        const trainingWidthPercent = (trainingDays / totalDays) * 100;

        if (trainingStartDays < totalDays && trainingEndDays > 0) {
          const trainingBar = barContainer
            .append("div")
            .classed("tenure-bar tenure-training", true)
            .style("left", `${trainingStartPercent}%`)
            .style("width", `${trainingWidthPercent}%`);

          trainingBar
            .on("mouseover", function (event) {
              tooltip
                .style("display", "block")
                .html(
                  `<strong>Training Period</strong><br>${member.name}<br>${training.start} to ${training.end}`
                )
                .style("left", event.pageX + 10 + "px")
                .style("top", event.pageY - 10 + "px");
            })
            .on("mouseout", function () {
              tooltip.style("display", "none");
            });
        }
      });
    }

    // Add leave periods
    if (member.leave) {
      member.leave.forEach((leave) => {
        const leaveStart = new Date(leave.start);
        const leaveEnd = new Date(leave.end);

        const leaveStartDays = Math.max(
          0,
          Math.ceil((leaveStart - startDate) / (1000 * 60 * 60 * 24))
        );
        const leaveEndDays = Math.min(
          totalDays,
          Math.ceil((leaveEnd - startDate) / (1000 * 60 * 60 * 24))
        );
        const leaveDays = leaveEndDays - leaveStartDays;

        const leaveStartPercent = (leaveStartDays / totalDays) * 100;
        const leaveWidthPercent = (leaveDays / totalDays) * 100;

        if (leaveStartDays < totalDays && leaveEndDays > 0) {
          const leaveBar = barContainer
            .append("div")
            .classed("tenure-bar tenure-leave", true)
            .style("left", `${leaveStartPercent}%`)
            .style("width", `${leaveWidthPercent}%`);

          leaveBar
            .on("mouseover", function (event) {
              tooltip
                .style("display", "block")
                .html(
                  `<strong>Leave Period</strong><br>${member.name}<br>${leave.start} to ${leave.end}`
                )
                .style("left", event.pageX + 10 + "px")
                .style("top", event.pageY - 10 + "px");
            })
            .on("mouseout", function () {
              tooltip.style("display", "none");
            });
        }
      });
    }

    // Add promotions
    if (member.promotions) {
      member.promotions.forEach((promo) => {
        const promoDate = new Date(promo.date);
        const promoDays = Math.ceil(
          (promoDate - startDate) / (1000 * 60 * 60 * 24)
        );
        const promoPercent = (promoDays / totalDays) * 100;

        if (promoDays >= 0 && promoDays <= totalDays) {
          const promoMarker = barContainer
            .append("div")
            .classed("tenure-promotion", true)
            .style("left", `${promoPercent}%`);

          promoMarker
            .on("mouseover", function (event) {
              tooltip
                .style("display", "block")
                .html(
                  `<strong>Promotion</strong><br>${member.name}<br>From ${promo.from} to ${promo.to}<br>${promo.date}`
                )
                .style("left", event.pageX + 10 + "px")
                .style("top", event.pageY - 10 + "px");
            })
            .on("mouseout", function () {
              tooltip.style("display", "none");
            });
        }
      });
    }

    // Calculate total onboard days for duration label (both current and past)
    let totalOnboardDays = 0;
    if (member.onboard) {
      member.onboard.forEach((period) => {
        const start = new Date(period.startDate);
        const end = new Date(period.endDate);
        totalOnboardDays += Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      });
    }
    if (member.pastVoyage) {
      member.pastVoyage.forEach((period) => {
        const start = new Date(period.startDate);
        const end = new Date(period.endDate);
        totalOnboardDays += Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      });
    }

    // Add tenure label
    scrollableRow
      .append("div")
      .classed("tenure-label", true)
      .text(`${Math.round(totalOnboardDays / 30.44)} months`);
  });

  // Initialize the timeline indicator
  updateTimelineIndicator(timelineContainer.scrollLeft);
}

// Function to get ship name by ID
function getShipName(shipId) {
  const ship = ships.find((s) => s.id === shipId);
  return ship ? ship.name : "Unknown";
}

// Function to update crew information based on a specific date
function updateCrewInfoForDate(date) {
  const crewRows = document.querySelectorAll("#fixedCrewInfo .crew-row");

  crewRows.forEach((row, index) => {
    const member = filteredCrew[index];
    if (!member) return;

    const currentShip = getCurrentShip(member, date);
    const currentRank = getCurrentRank(member, date);
    const ship = ships.find((s) => s.id === currentShip);

    // Update the rank and ship columns
    row.querySelector(".crew-rank").textContent = currentRank;
    row.querySelector(".ship-name").textContent = ship
      ? ship.name
      : "Not onboard";
  });
}

// // Function to check if crew is overstaying
// function isOverstaying(member, date) {
//   if (!member.onboard || member.onboard.length === 0) {
//     return false;
//   }

//   const checkDate = new Date(date);
//   let isOverstaying = false;

//   for (const period of member.onboard) {
//     const end = new Date(period.endDate);

//     // If check date is after end date but crew is still marked as onboard
//     if (checkDate > end && isOnboard(member, checkDate)) {
//       isOverstaying = true;
//       break;
//     }
//   }

//   return isOverstaying;
// }

function isOnboard(member) {
  // Simply check if there are any onboard records
  return member.onboard && member.onboard.length > 0;
}

function isOverstaying(member, date) {
  if (!isOnboard(member)) {
    return false;
  }

  const checkDate = new Date(date);
  let overstaying = false;

  // Check all onboard periods (though typically there should be only one current one)
  for (const period of member.onboard) {
    const plannedEndDate = new Date(period.endDate);

    // If current date is after planned end date, they're overstaying
    if (checkDate > plannedEndDate) {
      overstaying = true;
      break;
    }
  }

  return overstaying;
}

// Utility function to check if crew is in last 2 months of contract
function isApproachingSignoff(member, checkDate) {
  if (!member.onboard || member.onboard.length === 0) return false;

  const date = new Date(checkDate);
  const twoMonthsInMs = 60 * 24 * 60 * 60 * 1000; // ~60 days in milliseconds

  for (const period of member.onboard) {
    const end = new Date(period.endDate);
    if (
      date >= new Date(period.startDate) &&
      date <= end &&
      end - date < twoMonthsInMs &&
      !isOverstaying(member, date)
    ) {
      return true;
    }
  }
  return false;
}

// Initial render
renderChart();

// Filter events
shipFilter.on("change", function () {
  renderChart(this.value, document.getElementById("rankFilter").value);
});

rankFilter.on("change", function () {
  renderChart(document.getElementById("shipFilter").value, this.value);
});

// Synchronize scrolling and update timeline indicator
timelineContainer.addEventListener("scroll", function () {
  chartContainer.scrollLeft = this.scrollLeft;
  updateTimelineIndicator(this.scrollLeft);
});

chartContainer.addEventListener("scroll", function () {
  timelineContainer.scrollLeft = this.scrollLeft;
  updateTimelineIndicator(timelineContainer.scrollLeft);
});

// Forecast button event
document.getElementById("forecastBtn").addEventListener("click", function () {
  const forecastResults = d3.select("#forecastResults");
  const isVisible = forecastResults.style("display") === "block";

  if (isVisible) {
    forecastResults.style("display", "none");
    this.textContent = "Show Forecast Requirements";
  } else {
    showForecast();
    forecastResults.style("display", "block");
    this.textContent = "Hide Forecast Requirements";
  }
});

// // Forecast function
// function showForecast() {
//   const forecastChart = d3.select("#forecastChart").html("");

//   // Create a date 2 months from today for our forecast limit
//   const forecastEndDate = new Date();
//   forecastEndDate.setMonth(today.getMonth() + 2);

//   // Group by rank for forecast - consider both onboard and pastVoyage
//   const rankGroups = {};

//   crew.forEach((member) => {
//     // Check current assignments (onboard)
//     if (member.onboard) {
//       member.onboard.forEach((period) => {
//         if (!rankGroups[period.rank]) {
//           rankGroups[period.rank] = [];
//         }
//         rankGroups[period.rank].push({
//           member: member,
//           endDate: period.endDate,
//           isCurrent: true,
//         });
//       });
//     }

//     // Check past assignments (pastVoyage)
//     if (member.pastVoyage) {
//       member.pastVoyage.forEach((period) => {
//         if (!rankGroups[period.rank]) {
//           rankGroups[period.rank] = [];
//         }
//         rankGroups[period.rank].push({
//           member: member,
//           endDate: period.endDate,
//           isCurrent: false,
//         });
//       });
//     }
//   });

//   // For each rank, calculate when contracts end
//   Object.keys(rankGroups)
//     .sort()
//     .forEach((rank) => {
//       const members = rankGroups[rank];

//       // Count by month
//       const monthCounts = {};

//       // Initialize monthCounts
//       let currentDate = new Date(startDate);
//       while (currentDate <= forecastEndDate) {
//         const monthKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}`;
//         monthCounts[monthKey] = {
//           date: new Date(currentDate),
//           count: 0,
//           label: `${
//             monthNames[currentDate.getMonth()]
//           } ${currentDate.getFullYear()}`,
//         };
//         currentDate.setMonth(currentDate.getMonth() + 1);
//       }

//       // Count crew ending each month (within our 2-month window)
//       members.forEach((item) => {
//         const endDate = new Date(item.endDate);
//         // Only count if it falls within our forecast period
//         if (endDate <= forecastEndDate) {
//           const monthKey = `${endDate.getFullYear()}-${endDate.getMonth()}`;
//           if (monthCounts[monthKey]) {
//             monthCounts[monthKey].count++;
//           }
//         }
//       });

//       // Convert to array and filter months with count > 0
//       const forecastData = Object.values(monthCounts).filter(
//         (d) => d.count > 0
//       );

//       if (forecastData.length > 0) {
//         const forecastItem = forecastChart
//           .append("div")
//           .classed("forecast-item", true);

//         forecastItem.append("h3").text(rank);

//         forecastData.forEach((month) => {
//           const monthDiv = forecastItem
//             .append("div")
//             .classed("forecast-month", true);

//           monthDiv
//             .append("div")
//             .classed("forecast-month-label", true)
//             .text(month.label);

//           monthDiv
//             .append("div")
//             .classed("forecast-month-count", true)
//             .text(month.count);

//           monthDiv
//             .append("div")
//             .classed("forecast-month-bar", true)
//             .style("width", `${month.count * 30}px`);
//         });

//         forecastItem
//           .append("div")
//           .classed("forecast-total", true)
//           .text(
//             `Total ${rank}s to replace in next 2 months: ${forecastData.reduce(
//               (sum, month) => sum + month.count,
//               0
//             )}`
//           );
//       }
//     });
// }

// function showForecast() {
//   const forecastChart = d3.select("#forecastChart").html("");

//   // Create a date 2 months from today for our forecast limit
//   const forecastEndDate = new Date();
//   forecastEndDate.setMonth(today.getMonth() + 2);

//   // Group by rank and ship for forecast
//   const forecastGroups = {};

//   crew.forEach((member) => {
//     // Check current assignments (onboard)
//     if (member.onboard) {
//       member.onboard.forEach((period) => {
//         const endDate = new Date(period.endDate);
//         if (endDate <= forecastEndDate) {
//           const key = `${period.rank}|${period.ship}`;
//           if (!forecastGroups[key]) {
//             forecastGroups[key] = {
//               rank: period.rank,
//               ship: period.ship,
//               members: [],
//             };
//           }
//           forecastGroups[key].members.push({
//             name: member.name,
//             endDate: period.endDate,
//             currentRank: period.rank,
//           });
//         }
//       });
//     }
//   });

//   // Convert to array and sort by rank then ship
//   const forecastData = Object.values(forecastGroups).sort((a, b) => {
//     return (
//       a.rank.localeCompare(b.rank) ||
//       getShipName(a.ship).localeCompare(getShipName(b.ship))
//     );
//   });

//   if (forecastData.length > 0) {
//     forecastData.forEach((group) => {
//       const forecastItem = forecastChart
//         .append("div")
//         .classed("forecast-item", true);

//       // Header with rank and ship
//       forecastItem
//         .append("h3")
//         .text(`${group.rank} - ${getShipName(group.ship)}`)
//         .style("color", "#2c5282");

//       // Member details table
//       const table = forecastItem
//         .append("table")
//         .classed("forecast-table", true);

//       // Table header
//       table
//         .append("thead")
//         .append("tr")
//         .selectAll("th")
//         .data(["Name", "Sign-off Date", "Current Rank"])
//         .enter()
//         .append("th")
//         .text((d) => d);

//       // Table body with member rows
//       const tbody = table.append("tbody");

//       group.members.forEach((member) => {
//         const row = tbody.append("tr");

//         row.append("td").text(member.name).classed("crew-name", true);

//         row.append("td").text(formatDate(member.endDate));

//         row.append("td").text(member.currentRank);
//       });

//       // Total count
//       forecastItem
//         .append("div")
//         .classed("forecast-total", true)
//         .text(
//           `Total ${group.rank}s to replace on ${getShipName(group.ship)}: ${
//             group.members.length
//           }`
//         );
//     });
//   } else {
//     forecastChart
//       .append("div")
//       .classed("no-forecast", true)
//       .text("No crew replacements forecasted in the next 2 months");
//   }
// }

// // Helper function to format date
// function formatDate(dateString) {
//   const date = new Date(dateString);
//   return `${date.getDate()} ${
//     monthNames[date.getMonth()]
//   } ${date.getFullYear()}`;
// }

function showForecast() {
  const forecastChart = d3.select("#forecastChart").html("");

  // Create a date 2 months from today for our forecast limit
  const forecastEndDate = new Date();
  forecastEndDate.setMonth(today.getMonth() + 2);

  // Group by rank and ship for forecast
  const forecastGroups = {};

  crew.forEach((member) => {
    // Check current assignments (onboard)
    if (member.onboard) {
      member.onboard.forEach((period) => {
        const endDate = new Date(period.endDate);
        if (endDate <= forecastEndDate) {
          const key = `${period.rank}|${period.ship}`;
          if (!forecastGroups[key]) {
            forecastGroups[key] = {
              rank: period.rank,
              ship: period.ship,
              members: [],
            };
          }

          // Get the latest rank considering promotions
          const latestRank = getLatestRank(member, endDate);

          forecastGroups[key].members.push({
            name: member.name,
            endDate: period.endDate,
            currentRank: period.rank,
            latestRank: latestRank,
            hasPromotion: latestRank !== period.rank,
          });
        }
      });
    }
  });

  // Convert to array and sort by rank then ship
  const forecastData = Object.values(forecastGroups).sort((a, b) => {
    return (
      a.rank.localeCompare(b.rank) ||
      getShipName(a.ship).localeCompare(getShipName(b.ship))
    );
  });

  if (forecastData.length > 0) {
    forecastData.forEach((group) => {
      const forecastItem = forecastChart
        .append("div")
        .classed("forecast-item", true);

      // Header with rank and ship
      //   forecastItem
      //     .append("h3")
      //     .text(`${group.rank} - ${getShipName(group.ship)}`)
      //     .style("color", "#2c5282");
      forecastItem
        .append("h3")
        .html(() => {
          // Get all unique latest ranks for this group
          const latestRanks = [
            ...new Set(group.members.map((m) => m.latestRank)),
          ];

          // If all members have the same latest rank and it's different from group rank
          if (latestRanks.length === 1 && latestRanks[0] !== group.rank) {
            return `${group.rank} → <span class="latest-rank">${
              latestRanks[0]
            }</span> - ${getShipName(group.ship)}`;
          }
          // If multiple latest ranks in this group
          else if (latestRanks.length > 1) {
            return `${
              group.rank
            } → <span class="latest-rank">Multiple</span> - ${getShipName(
              group.ship
            )}`;
          }
          // No promotions
          else {
            return `${group.rank} - ${getShipName(group.ship)}`;
          }
        })
        .style("color", "#2c5282");

      // Member details table
      const table = forecastItem
        .append("table")
        .classed("forecast-table", true);

      // Table header
      table
        .append("thead")
        .append("tr")
        .selectAll("th")
        .data(["Name", "Sign-off Date", "Previous Rank", "Latest Rank"])
        .enter()
        .append("th")
        .text((d) => d);

      // Table body with member rows
      const tbody = table.append("tbody");

      group.members.forEach((member) => {
        const row = tbody.append("tr");

        row.append("td").text(member.name).classed("crew-name", true);

        row.append("td").text(formatDate(member.endDate));

        row.append("td").text(member.currentRank);

        const latestRankCell = row.append("td");
        latestRankCell.text(member.latestRank);

        if (member.hasPromotion) {
          latestRankCell
            .classed("promoted-rank", true)
            .append("span")
            .classed("promotion-badge", true)
            .text("↑ Promoted");
        }
      });

      // Total count
      forecastItem
        .append("div")
        .classed("forecast-total", true)
        .text(
          `Total ${group.rank}s to replace on ${getShipName(group.ship)}: ${
            group.members.length
          }`
        );
    });
  } else {
    forecastChart
      .append("div")
      .classed("no-forecast", true)
      .text("No crew replacements forecasted in the next 2 months");
  }
}

// Helper function to get the latest rank considering promotions
function getLatestRank(member, asOfDate) {
  let latestRank = member.rank;
  const checkDate = new Date(asOfDate);

  if (member.promotions && member.promotions.length > 0) {
    // Sort promotions by date (oldest first)
    const sortedPromotions = [...member.promotions].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    // Find all promotions that happened before the check date
    for (const promo of sortedPromotions) {
      if (new Date(promo.date) <= checkDate) {
        latestRank = promo.to;
      }
    }
  }

  return latestRank;
}

// Helper function to format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return `${date.getDate()} ${
    monthNames[date.getMonth()]
  } ${date.getFullYear()}`;
}

// Modal functionality
const modal = document.getElementById("crewModal");
const addCrewBtn = document.getElementById("addCrewBtn");
const closeBtn = document.querySelector(".close");
const cancelBtn = document.getElementById("cancelBtn");
const crewForm = document.getElementById("crewForm");

// Open modal for new crew
addCrewBtn.addEventListener("click", () => {
  document.getElementById("modalTitle").textContent = "Add New Crew Member";
  document.getElementById("crewId").value = "";
  document.getElementById("crewForm").reset();
  document.getElementById("onboardPeriods").innerHTML = "";
  document.getElementById("pastVoyagePeriods").innerHTML = "";
  document.getElementById("trainingPeriods").innerHTML = "";
  modal.style.display = "block";
});

// Close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

cancelBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Add onboard period
document.getElementById("addOnboardPeriod").addEventListener("click", () => {
  const div = document.createElement("div");
  div.className = "period-row";
  div.innerHTML = `
    <select class="ship-select">
      ${ships
        .map((ship) => `<option value="${ship.id}">${ship.name}</option>`)
        .join("")}
    </select>
    <input type="text" class="rank-input" placeholder="Rank">
    <input type="date" class="start-date">
    <input type="date" class="end-date">
    <textarea class="notes-input" placeholder="Notes"></textarea>
    <button type="button" class="delete-period">Delete</button>
  `;
  document.getElementById("onboardPeriods").appendChild(div);

  // Add delete functionality
  div.querySelector(".delete-period").addEventListener("click", () => {
    div.remove();
  });
});

// Add past voyage period
document.getElementById("addPastVoyagePeriod").addEventListener("click", () => {
  const div = document.createElement("div");
  div.className = "period-row";
  div.innerHTML = `
    <select class="ship-select">
      ${ships
        .map((ship) => `<option value="${ship.id}">${ship.name}</option>`)
        .join("")}
    </select>
    <input type="text" class="rank-input" placeholder="Rank">
    <input type="date" class="start-date">
    <input type="date" class="end-date">
    <textarea class="notes-input" placeholder="Notes"></textarea>
    <button type="button" class="delete-period">Delete</button>
  `;
  document.getElementById("pastVoyagePeriods").appendChild(div);

  // Add delete functionality
  div.querySelector(".delete-period").addEventListener("click", () => {
    div.remove();
  });
});

// Add training period
document.getElementById("addTrainingPeriod").addEventListener("click", () => {
  const div = document.createElement("div");
  div.className = "period-row";
  div.innerHTML = `
    <input type="text" class="course-input" placeholder="Course">
    <input type="text" class="institution-input" placeholder="Institution">
    <input type="date" class="start-date">
    <input type="date" class="end-date">
    <button type="button" class="delete-period">Delete</button>
  `;
  document.getElementById("trainingPeriods").appendChild(div);

  // Add delete functionality
  div.querySelector(".delete-period").addEventListener("click", () => {
    div.remove();
  });
});

// Form submission
crewForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = document.getElementById("crewId").value || `c${crew.length + 1}`;
  const name = document.getElementById("name").value;
  const nationality = document.getElementById("nationality").value;
  const dob = document.getElementById("dob").value;
  const rank = document.getElementById("rank").value;
  const license = document.getElementById("license").value;

  // Collect onboard periods (current assignments)
  const onboardPeriods = [];
  document.querySelectorAll("#onboardPeriods .period-row").forEach((row) => {
    onboardPeriods.push({
      ship: row.querySelector(".ship-select").value,
      rank: row.querySelector(".rank-input").value,
      startDate: row.querySelector(".start-date").value,
      endDate: row.querySelector(".end-date").value,
      notes: row.querySelector(".notes-input").value,
    });
  });

  // Collect past voyage periods
  const pastVoyagePeriods = [];
  document.querySelectorAll("#pastVoyagePeriods .period-row").forEach((row) => {
    pastVoyagePeriods.push({
      ship: row.querySelector(".ship-select").value,
      rank: row.querySelector(".rank-input").value,
      startDate: row.querySelector(".start-date").value,
      endDate: row.querySelector(".end-date").value,
      notes: row.querySelector(".notes-input").value,
    });
  });

  // Collect training periods
  const trainingPeriods = [];
  document.querySelectorAll("#trainingPeriods .period-row").forEach((row) => {
    trainingPeriods.push({
      course: row.querySelector(".course-input").value,
      institution: row.querySelector(".institution-input").value,
      start: row.querySelector(".start-date").value,
      end: row.querySelector(".end-date").value,
    });
  });

  // Create or update crew member
  const existingIndex = crew.findIndex((m) => m.id === id);
  const newCrew = {
    id,
    name,
    nationality,
    dateOfBirth: dob,
    rank,
    licenseNumber: license,
    onboard: onboardPeriods,
    pastVoyage: pastVoyagePeriods,
    training: trainingPeriods,
  };

  if (existingIndex >= 0) {
    // Update existing
    crew[existingIndex] = newCrew;
  } else {
    // Add new
    crew.push(newCrew);
  }

  // Update the UI
  renderChart(
    document.getElementById("shipFilter").value,
    document.getElementById("rankFilter").value
  );

  // Close modal
  modal.style.display = "none";
});

// Function to edit crew member
function editCrewMember(id) {
  const member = crew.find((m) => m.id === id);
  if (!member) return;

  document.getElementById("modalTitle").textContent = "Edit Crew Member";
  document.getElementById("crewId").value = member.id;
  document.getElementById("name").value = member.name;
  document.getElementById("nationality").value = member.nationality || "";
  document.getElementById("dob").value = member.dateOfBirth || "";
  document.getElementById("rank").value = member.rank;
  document.getElementById("license").value = member.licenseNumber || "";

  // Clear existing periods
  document.getElementById("onboardPeriods").innerHTML = "";
  document.getElementById("pastVoyagePeriods").innerHTML = "";
  document.getElementById("trainingPeriods").innerHTML = "";

  // Add onboard periods (current assignments)
  if (member.onboard) {
    member.onboard.forEach((period) => {
      const div = document.createElement("div");
      div.className = "period-row";
      div.innerHTML = `
        <select class="ship-select">
          ${ships
            .map(
              (ship) =>
                `<option value="${ship.id}" ${
                  ship.id === period.ship ? "selected" : ""
                }>${ship.name}</option>`
            )
            .join("")}
        </select>
        <input type="text" class="rank-input" placeholder="Rank" value="${
          period.rank || ""
        }">
        <input type="date" class="start-date" value="${period.startDate || ""}">
        <input type="date" class="end-date" value="${period.endDate || ""}">
        <textarea class="notes-input" placeholder="Notes">${
          period.notes || ""
        }</textarea>
        <button type="button" class="delete-period">Delete</button>
      `;
      document.getElementById("onboardPeriods").appendChild(div);

      div.querySelector(".delete-period").addEventListener("click", () => {
        div.remove();
      });
    });
  }

  // Add past voyage periods
  if (member.pastVoyage) {
    member.pastVoyage.forEach((period) => {
      const div = document.createElement("div");
      div.className = "period-row";
      div.innerHTML = `
        <select class="ship-select">
          ${ships
            .map(
              (ship) =>
                `<option value="${ship.id}" ${
                  ship.id === period.ship ? "selected" : ""
                }>${ship.name}</option>`
            )
            .join("")}
        </select>
        <input type="text" class="rank-input" placeholder="Rank" value="${
          period.rank || ""
        }">
        <input type="date" class="start-date" value="${period.startDate || ""}">
        <input type="date" class="end-date" value="${period.endDate || ""}">
        <textarea class="notes-input" placeholder="Notes">${
          period.notes || ""
        }</textarea>
        <button type="button" class="delete-period">Delete</button>
      `;
      document.getElementById("pastVoyagePeriods").appendChild(div);

      div.querySelector(".delete-period").addEventListener("click", () => {
        div.remove();
      });
    });
  }

  // Add training periods
  if (member.training) {
    member.training.forEach((training) => {
      const div = document.createElement("div");
      div.className = "period-row";
      div.innerHTML = `
        <input type="text" class="course-input" placeholder="Course" value="${
          training.course || ""
        }">
        <input type="text" class="institution-input" placeholder="Institution" value="${
          training.institution || ""
        }">
        <input type="date" class="start-date" value="${training.start || ""}">
        <input type="date" class="end-date" value="${training.end || ""}">
        <button type="button" class="delete-period">Delete</button>
      `;
      document.getElementById("trainingPeriods").appendChild(div);

      div.querySelector(".delete-period").addEventListener("click", () => {
        div.remove();
      });
    });
  }

  modal.style.display = "block";
}

// Function to delete crew member
function deleteCrewMember(id) {
  if (confirm("Are you sure you want to delete this crew member?")) {
    const index = crew.findIndex((m) => m.id === id);
    if (index >= 0) {
      crew.splice(index, 1);
      renderChart(
        document.getElementById("shipFilter").value,
        document.getElementById("rankFilter").value
      );
    }
  }
}
