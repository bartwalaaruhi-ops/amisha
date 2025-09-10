document.addEventListener("DOMContentLoaded", function () {
    // Sidebar toggle
    const toggleBtn = document.getElementById("toggleButton");
    const sidebar = document.getElementById("sidebar");

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener("click", () => {
            if (sidebar.style.display === "block") {
                sidebar.style.display = "none";   // Hide sidebar
            } else {
                sidebar.style.display = "block";  // Show sidebar
            }
        });
    }

});


// Dynamic Data Storage
let dashboardData = {
    organization: {
        name: "COMPANY",
        count: 4546334,
        title: "Main Branch",
        color: "#9271c2ff",
        children: [
            {
                name: "COMPANY A",
                title: "Sub-Branch 1",
                color: "#af4c4cff",
                children: [
                    {
                        name: "Karyn Borbas",
                        title: "CEO",
                        color: "#523b21ff",
                        children: [
                            {
                                name: "Departments",
                                children: [
                                    {
                                        name: "Management",
                                        color: "#e76f51",
                                        children: [
                                            { name: "Sales", color: "#e76f51" },
                                            { name: "Marketing", color: "#e76f51" },
                                            { name: "Finance", color: "#e76f51" }
                                        ]
                                    }
                                ]
                            },
                            {
                                name: "HR",
                                color: "#e9c46a",
                                children: [
                                    {
                                        name: "Olivia Taylor",
                                        title: "H.O.D",
                                        color: "#71c6dbff",
                                        children: [
                                            { name: "Jane Smith", title: "Manager", color: "#71c6dbff" }
                                        ]
                                    }
                                ]
                            },
                            {
                                name: "IT",
                                color: "#264653",
                                children: [
                                    { name: "Developer", color: "#264653" },
                                    { name: "Administration", color: "#264653" },
                                    { name: "Support", color: "#264653" }
                                ]
                            }
                        ]
                    }
                ]
            },
            {
                name: "COMPANY B",
                title: "Sub-Branch 2",
                color: "#af4c4cff",
                children: [
                    {
                        name: "Karyn Borbas",
                        title: "CEO",
                        color: "#523b21ff",
                        children: [
                            {
                                name: "Departments",
                                children: [
                                    {
                                        name: "Management",
                                        color: "#e76f51",
                                        children: [
                                            { name: "Sales", color: "#e76f51" },
                                            { name: "Marketing", color: "#e76f51" },
                                            { name: "Finance", color: "#e76f51" }
                                        ]
                                    }
                                ]
                            },
                            {
                                name: "HR",
                                color: "#e9c46a",
                                children: [
                                    {
                                        name: "Amili Young",
                                        title: "H.O.D",
                                        color: "#71c6dbff",
                                        children: [
                                            { name: "Mike Johnson", title: "Manager", color: "#71c6dbff" }
                                        ]
                                    }
                                ]
                            },
                            {
                                name: "IT",
                                color: "#264653",
                                children: [
                                    { name: "Developer", color: "#264653" },
                                    { name: "Administration", color: "#264653" },
                                    { name: "Support", color: "#264653" }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    },
    ageData: [
        { age: "18-25", count: 30, img: "images/mb2.png", w: 100, h: 140 },
        { age: "26-35", count: 45, img: "images/mb1.png", w: 100, h: 120 },
        { age: "36-45", count: 25, img: "images/mb7.png", w: 100, h: 120 },
        { age: "46-60", count: 20, img: "images/mb6.png", w: 100, h: 120 },
        { age: "60+", count: 10, img: "images/mb4.png", w: 90, h: 120 }
    ],
    attendanceData: [
        { name: 'Present', value: 40, color: '#18FFFF' },
        { name: 'Half Day', value: 26, color: '#0288D1' },
        { name: 'Absent', value: 13, color: '#F4511E' },
        { name: 'Leave', value: 19, color: '#F9A825' }
    ]
};

// Configuration Variables
let config = {
    animationsEnabled: true,
    currentTheme: 'blue',
    darkMode: false,
    autoRefresh: false,
    tooltipsEnabled: true,
    debugMode: false,
    liveFeedEnabled: true,
    liveFeedPaused: false
};

// Global state variables
let globalSvgZoom = null;
let autoRefreshInterval = null;
let liveDataInterval = null;
let currentModal = null;

// Color schemes for different chart types
const colorSchemes = {
    blue: ['#4cc9f0', '#4361ee'],
    green: ['#52b788', '#2d6a4f'],
    red: ['#f72585', '#b5179e'],
    purple: ['#7209b7', '#480ca8'],
    orange: ['#fb8500', '#ff8500'],
    teal: ['#06ffa5', '#007f73']
};

// ===== INITIALIZATION =====

document.addEventListener("DOMContentLoaded", function () {
    showLoadingOverlay();

    setTimeout(() => {
        initializeDashboard();
        hideLoadingOverlay();
        addToLiveFeed("Dashboard initialized successfully", 'success');
    }, 1000);
});

function initializeDashboard() {
    try {
        setupSidebar();
        populateDropdowns();
        generatePersonIcons();
        renderAllCharts();
        setupEventListeners();
        updateStatistics();
        updateRangeDisplays();

        // Start auto-refresh if enabled
        if (config.autoRefresh) {
            startAutoRefresh();
        }

        // Start live data simulation
        startLiveDataSimulation();

        addToLiveFeed("All systems operational");

    } catch (error) {
        console.error('Dashboard initialization error:', error);
        showNotification('Initialization Error', error.message, 'error');
    }
}

// ===== SIDEBAR FUNCTIONALITY =====

function setupSidebar() {
    const toggleBtn = document.getElementById("toggleButton");
    const sidebar = document.getElementById("sidebar");

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener("click", () => {
            sidebar.classList.toggle("active");
            addToLiveFeed(`Sidebar ${sidebar.classList.contains('active') ? 'opened' : 'closed'}`);
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 &&
                !sidebar.contains(e.target) &&
                !toggleBtn.contains(e.target) &&
                sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    }
}

// ===== DROPDOWN POPULATION =====

function populateDropdowns() {
    populateParentDropdown();
}

function populateParentDropdown() {
    const select = document.getElementById('newEmployeeParent');
    if (!select) return;

    select.innerHTML = '<option value="">Select Parent</option>';

    function addOptions(node, prefix = '') {
        if (node.name) {
            const option = document.createElement('option');
            option.value = node.name;
            option.textContent = prefix + node.name;
            select.appendChild(option);
        }

        if (node.children) {
            node.children.forEach(child => addOptions(child, prefix + '  '));
        }
    }

    addOptions(dashboardData.organization);
}

// ===== ORGANIZATION CHART FUNCTIONS =====

function updateOrgChart() {
    try {
        const companyName = document.getElementById('companyName').value;
        const employeeCount = parseInt(document.getElementById('employeeCount').value);
        const layout = document.getElementById('orgLayout').value;

        dashboardData.organization.name = companyName;
        dashboardData.organization.count = employeeCount;

        renderOrgChart(layout);
        updateStatistics();
        animateChart('#treemap');

        addToLiveFeed(`Organization chart updated (${layout} layout)`);
        showNotification('Success', 'Organization chart updated successfully', 'success');

    } catch (error) {
        console.error('Error updating org chart:', error);
        showNotification('Error', 'Failed to update organization chart', 'error');
    }
}

function addEmployee() {
    const name = document.getElementById('newEmployeeName').value.trim();
    const title = document.getElementById('newEmployeeTitle').value.trim();
    const parentName = document.getElementById('newEmployeeParent').value;

    if (!name || !title) {
        showNotification('Validation Error', 'Please fill in both name and title', 'error');
        return;
    }

    try {
        const newEmployee = {
            name: name,
            title: title,
            color: generateRandomColor(),
            children: []
        };

        if (parentName) {
            const parent = findNodeByName(dashboardData.organization, parentName);
            if (parent) {
                if (!parent.children) parent.children = [];
                parent.children.push(newEmployee);
            }
        } else {
            if (!dashboardData.organization.children) dashboardData.organization.children = [];
            dashboardData.organization.children.push(newEmployee);
        }

        // Clear inputs
        document.getElementById('newEmployeeName').value = '';
        document.getElementById('newEmployeeTitle').value = '';
        document.getElementById('newEmployeeParent').value = '';

        populateParentDropdown();
        updateOrgChart();

        addToLiveFeed(`New employee added: ${name} (${title})`);
        showNotification('Success', `Employee ${name} added successfully`, 'success');

    } catch (error) {
        console.error('Error adding employee:', error);
        showNotification('Error', 'Failed to add employee', 'error');
    }
}

function clearOrgChart() {
    if (confirm('Are you sure you want to clear the organization chart? This will remove all employees except the root company.')) {
        dashboardData.organization.children = [];
        populateParentDropdown();
        updateOrgChart();
        addToLiveFeed('Organization chart cleared', 'warning');
        showNotification('Warning', 'Organization chart cleared', 'warning');
    }
}

function findNodeByName(node, name) {
    if (node.name === name) return node;
    if (node.children) {
        for (let child of node.children) {
            const found = findNodeByName(child, name);
            if (found) return found;
        }
    }
    return null;
}

function renderOrgChart(layout = 'tree') {
    d3.select("#treemap").selectAll("*").remove();

    const container = document.getElementById('treemap');
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const width = Math.max(containerRect.width, 800);
    const height = Math.max(600, Math.min(900, window.innerHeight * 0.6));

    const svg = d3.select("#treemap")
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .attr("viewBox", `0 0 ${width} ${height}`)
        .style("max-width", "100%")
        .style("height", "auto");

    const g = svg.append("g");

    // Add zoom behavior
    const zoom = d3.zoom()
        .extent([[0, 0], [width, height]])
        .scaleExtent([0.1, 4])
        .on("zoom", function (event) {
            g.attr("transform", event.transform);
        });

    svg.call(zoom);
    globalSvgZoom = zoom;

    const treeLayout = layout === 'cluster'
        ? d3.cluster().size([width - 200, height - 200])
        : d3.tree().size([width - 200, height - 200]);

    treeLayout.separation((a, b) => (a.parent === b.parent ? 2 : 3));

    const root = d3.hierarchy(dashboardData.organization);
    treeLayout(root);

    // Draw links with animation
    const links = g.selectAll(".org-link")
        .data(root.links())
        .enter()
        .append("path")
        .attr("class", "org-link")
        .attr("d", d3.linkVertical()
            .x(d => d.x + 60)
            .y(d => d.y + 30)
        )
        .attr("fill", "none")
        .attr("stroke", "#ccc")
        .attr("stroke-width", 2)
        .style("opacity", 0);

    if (config.animationsEnabled) {
        links.transition()
            .duration(800)
            .style("opacity", 1);
    } else {
        links.style("opacity", 1);
    }

    // Draw nodes
    const nodes = g.selectAll(".org-node")
        .data(root.descendants())
        .enter()
        .append("g")
        .attr("class", "org-node")
        .attr("transform", d => `translate(${d.x},${d.y})`)
        .style("opacity", 0)
        .on("click", function (event, d) {
            editNode(d);
        })
        .on("mouseover", function (event, d) {
            if (config.tooltipsEnabled) {
                showTooltip(event, `${d.data.name}${d.data.title ? `\n${d.data.title}` : ''}`);
            }
        })
        .on("mouseout", hideTooltip);

    // Animate nodes
    if (config.animationsEnabled) {
        nodes.transition()
            .duration(1000)
            .delay((d, i) => i * 100)
            .style("opacity", 1);
    } else {
        nodes.style("opacity", 1);
    }

    // Add rectangles
    nodes.append("rect")
        .attr("width", 90)
        .attr("height", 50)
        .attr("rx", 5)
        .attr("fill", d => d.data.color || generateRandomColor())
        .attr("stroke", "#333")
        .attr("stroke-width", 2)
        .style("cursor", "pointer");

    // Add names
    nodes.append("text")
        .attr("x", 45)
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .attr("font-weight", "bold")
        .attr("fill", "#fff")
        .text(d => d.data.name);

    // Add titles
    nodes.append("text")
        .attr("x", 45)
        .attr("y", 40)
        .attr("text-anchor", "middle")
        .attr("font-size", "10px")
        .attr("font-weight", "normal")
        .attr("fill", "#f5f5f5")
        .text(d => d.data.title || '');
}

function editNode(d) {
    const newName = prompt("Edit name:", d.data.name);
    const newTitle = prompt("Edit title:", d.data.title || '');

    if (newName !== null && newName.trim() !== '') {
        d.data.name = newName.trim();
        if (newTitle !== null) d.data.title = newTitle.trim();
        updateOrgChart();
        addToLiveFeed(`Node edited: ${d.data.name}`);
    }
}

function resetZoom(chartId) {
    if (globalSvgZoom && chartId === 'treemap') {
        d3.select(`#${chartId} svg`)
            .transition()
            .duration(750)
            .call(globalSvgZoom.transform, d3.zoomIdentity);
        addToLiveFeed('Organization chart zoom reset');
    }
}

function expandAll() {
    // This would expand all collapsed nodes if we had collapse/expand functionality
    addToLiveFeed('All nodes expanded');
    showNotification('Info', 'All nodes are already expanded', 'info');
}

function collapseAll() {
    // This would collapse all expandable nodes if we had collapse/expand functionality
    addToLiveFeed('All nodes collapsed');
    showNotification('Info', 'Collapse functionality not implemented yet', 'info');
}

// ===== BAR CHART FUNCTIONS =====

function updateBarChart() {
    try {
        const chartType = document.getElementById('barChartType').value;
        const animationSpeed = parseInt(document.getElementById('animationSpeed').value);
        const colorScheme = document.getElementById('chartColorScheme').value;

        renderBarChart(chartType, animationSpeed, colorScheme);
        updateStatistics();
        addToLiveFeed(`Bar chart updated (${chartType} type)`);

    } catch (error) {
        console.error('Error updating bar chart:', error);
        showNotification('Error', 'Failed to update bar chart', 'error');
    }
}

function addAgeGroup() {
    const ageGroup = document.getElementById('newAgeGroup').value.trim();
    const count = parseInt(document.getElementById('newAgeCount').value);

    if (!ageGroup || !count || count < 0) {
        showNotification('Validation Error', 'Please fill in valid age group and count', 'error');
        return;
    }

    // Check if age group already exists
    if (dashboardData.ageData.find(d => d.age === ageGroup)) {
        showNotification('Validation Error', 'Age group already exists', 'error');
        return;
    }

    try {
        dashboardData.ageData.push({
            age: ageGroup,
            count: count,
            img: generatePersonIcon()
        });

        document.getElementById('newAgeGroup').value = '';
        document.getElementById('newAgeCount').value = '';

        updateBarChart();
        addToLiveFeed(`Age group added: ${ageGroup} (${count})`);
        showNotification('Success', `Age group ${ageGroup} added successfully`, 'success');

    } catch (error) {
        console.error('Error adding age group:', error);
        showNotification('Error', 'Failed to add age group', 'error');
    }
}

function clearAgeData() {
    if (confirm('Are you sure you want to clear all age data?')) {
        dashboardData.ageData = [];
        updateBarChart();
        updateStatistics();
        addToLiveFeed('Age data cleared', 'warning');
        showNotification('Warning', 'Age data cleared', 'warning');
    }
}

function sortAgeData() {
    dashboardData.ageData.sort((a, b) => b.count - a.count);
    updateBarChart();
    addToLiveFeed('Age data sorted by count');
    showNotification('Info', 'Age data sorted by count', 'info');
}

function renderBarChart(type = 'bar', animationSpeed = 500, colorScheme = 'blue') {
    d3.select("#chart").selectAll("*").remove();

    if (dashboardData.ageData.length === 0) {
        d3.select("#chart").append("div")
            .attr("class", "text-center")
            .style("padding", "50px")
            .style("color", "#666")
            .html("<h3>No Age Data Available</h3><p>Add some age groups to see the chart</p>");
        return;
    }

    const container = document.getElementById('chart');
    const containerRect = container.getBoundingClientRect();
    const margin = { top: 20, right: 20, bottom: 60, left: 60 };
    const width = Math.max(containerRect.width - margin.left - margin.right, 400);
    const height = Math.max(600, Math.min(500, window.innerHeight * 0.4)) - margin.top - margin.bottom;

    const svg = d3.select("#chart")
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
        .style("max-width", "100%")
        .style("height", "auto");

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // Create tooltip
    const tooltip = createTooltip();

    // Scales
    const x = d3.scaleBand()
        .domain(dashboardData.ageData.map(d => d.age))
        .range([0, width])
        .padding(0.3);

    const y = d3.scaleLinear()
        .domain([0, d3.max(dashboardData.ageData, d => d.count) + 5])
        .range([height, 0]);

    // Color gradient
    const colors = colorSchemes[colorScheme] || colorSchemes.blue;
    const defs = svg.append("defs");
    const gradient = defs.append("linearGradient")
        .attr("id", `gradient-${colorScheme}`)
        .attr("x1", "0%").attr("x2", "0%")
        .attr("y1", "0%").attr("y2", "100%");
    gradient.append("stop").attr("offset", "0%").attr("stop-color", colors[0]);
    gradient.append("stop").attr("offset", "100%").attr("stop-color", colors[1]);

    if (type === 'bar') {
        renderBarElements(g, x, y, height, tooltip, animationSpeed, colorScheme);
    } else if (type === 'line') {
        renderLineElements(g, x, y, tooltip, animationSpeed, colors[1]);
    } else if (type === 'area') {
        renderAreaElements(g, x, y, height, tooltip, animationSpeed, colorScheme);
    }

    // Add axes
    const xAxis = g.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x))
        .style("opacity", 0);

    const yAxis = g.append("g")
        .call(d3.axisLeft(y))
        .style("opacity", 0);

    // Add axis labels
    g.append("text")
        .attr("transform", "rotate(-90)")
        .attr("y", 0 - margin.left)
        .attr("x", 0 - (height / 2))
        .attr("dy", "1em")
        .style("text-anchor", "middle")
        .style("font-size", "12px")
        .style("fill", "#666")
        .text("Employee Count");

    g.append("text")
        .attr("transform", `translate(${width / 2}, ${height + margin.bottom - 10})`)
        .style("text-anchor", "middle")
        .style("font-size", "12px")
        .style("fill", "#666")
        .text("Age Groups");

    // Animate axes
    if (config.animationsEnabled) {
        xAxis.transition().duration(animationSpeed).style("opacity", 1);
        yAxis.transition().duration(animationSpeed).style("opacity", 1);
    } else {
        xAxis.style("opacity", 1);
        yAxis.style("opacity", 1);
    }
}

function renderBarElements(g, x, y, height, tooltip, animationSpeed, colorScheme) {
    // Bars
    const bars = g.selectAll(".bar")
        .data(dashboardData.ageData)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => x(d.age))
        .attr("y", height)
        .attr("width", x.bandwidth())
        .attr("height", 0)
        .attr("fill", `url(#gradient-${colorScheme})`)
        .style("cursor", "pointer")
        .on("mouseover", function (event, d) {
            if (config.tooltipsEnabled) {
                tooltip.style("opacity", 1)
                    .html(`<strong>Age: ${d.age}</strong><br/>Count: ${d.count}<br/>Click to edit`)
                    .style("left", (event.pageX + 10) + "px")
                    .style("top", (event.pageY - 28) + "px");
            }
        })
        .on("mouseleave", function () {
            tooltip.style("opacity", 0);
        })
        .on("click", function (event, d) {
            editAgeGroup(d);
        });

    if (config.animationsEnabled) {
        bars.transition()
            .duration(animationSpeed)
            .delay((d, i) => i * 100)
            .attr("y", d => y(d.count))
            .attr("height", d => height - y(d.count));
    } else {
        bars.attr("y", d => y(d.count))
            .attr("height", d => height - y(d.count));
    }

    // Person icons
    const icons = g.selectAll(".figure")
        .data(dashboardData.ageData)
        .enter()
        .append("image")
        .attr("class", "figure")
        .attr("x", d => x(d.age) + (x.bandwidth() / 2) - (d.w / 2)) // center based on width
        .attr("y", d => y(d.count) + (height - y(d.count) - d.h) / 2) // place above bar
        .attr("width", d => d.w)
        .attr("height", d => d.h)
        .attr("href", d => d.img)
        .style("opacity", 0)
        .style("pointer-events", "none");


    if (config.animationsEnabled) {
        icons.transition()
            .duration(animationSpeed)
            .delay((d, i) => i * 150)
            .style("opacity", 1);
    } else {
        icons.style("opacity", 1);
    }
}

function renderLineElements(g, x, y, tooltip, animationSpeed, color) {
    const line = d3.line()
        .x(d => x(d.age) + x.bandwidth() / 2)
        .y(d => y(d.count))
        .curve(d3.curveMonotoneX);

    const path = g.append("path")
        .datum(dashboardData.ageData)
        .attr("fill", "none")
        .attr("stroke", color)
        .attr("stroke-width", 3)
        .attr("d", line)
        .style("filter", "drop-shadow(0 2px 4px rgba(0,0,0,0.1))");

    if (config.animationsEnabled) {
        const totalLength = path.node().getTotalLength();
        path.attr("stroke-dasharray", totalLength + " " + totalLength)
            .attr("stroke-dashoffset", totalLength)
            .transition()
            .duration(animationSpeed * 2)
            .attr("stroke-dashoffset", 0);
    }

    // Add points
    const circles = g.selectAll(".dot")
        .data(dashboardData.ageData)
        .enter().append("circle")
        .attr("class", "dot")
        .attr("cx", d => x(d.age) + x.bandwidth() / 2)
        .attr("cy", d => y(d.count))
        .attr("r", 0)
        .attr("fill", color)
        .style("cursor", "pointer")
        .on("mouseover", function (event, d) {
            if (config.tooltipsEnabled) {
                tooltip.style("opacity", 1)
                    .html(`<strong>Age: ${d.age}</strong><br/>Count: ${d.count}`)
                    .style("left", (event.pageX + 10) + "px")
                    .style("top", (event.pageY - 28) + "px");
            }
        })
        .on("mouseleave", function () {
            tooltip.style("opacity", 0);
        })
        .on("click", function (event, d) {
            editAgeGroup(d);
        });

    if (config.animationsEnabled) {
        circles.transition()
            .duration(animationSpeed)
            .delay((d, i) => i * 100)
            .attr("r", 6);
    } else {
        circles.attr("r", 6);
    }
}

function renderAreaElements(g, x, y, height, tooltip, animationSpeed, colorScheme) {
    const area = d3.area()
        .x(d => x(d.age) + x.bandwidth() / 2)
        .y0(height)
        .y1(d => y(d.count))
        .curve(d3.curveMonotoneX);

    const areaPath = g.append("path")
        .datum(dashboardData.ageData)
        .attr("fill", `url(#gradient-${colorScheme})`)
        .attr("opacity", 0.7)
        .attr("d", area)
        .style("cursor", "pointer")
        .style("opacity", 0)
        .on("mouseover", function (event) {
            if (config.tooltipsEnabled) {
                const [mouseX] = d3.pointer(event, this);
                const bisectAge = d3.bisector(d => x(d.age) + x.bandwidth() / 2).left;
                const i = Math.min(bisectAge(dashboardData.ageData, mouseX), dashboardData.ageData.length - 1);
                const d = dashboardData.ageData[i];

                tooltip.style("opacity", 1)
                    .html(`<strong>Age: ${d.age}</strong><br/>Count: ${d.count}`)
                    .style("left", (event.pageX + 10) + "px")
                    .style("top", (event.pageY - 28) + "px");
            }
        })
        .on("mouseleave", function () {
            tooltip.style("opacity", 0);
        });

    if (config.animationsEnabled) {
        areaPath.transition()
            .duration(animationSpeed)
            .style("opacity", 0.7);
    } else {
        areaPath.style("opacity", 0.7);
    }
}

function editAgeGroup(d) {
    const newCount = prompt("Edit count:", d.count);
    if (newCount !== null && !isNaN(newCount) && newCount >= 0) {
        d.count = parseInt(newCount);
        updateBarChart();
        addToLiveFeed(`Age group edited: ${d.age} = ${d.count}`);
        showNotification('Success', 'Age group updated successfully', 'success');
    }
}

function animateSequence() {
    // Re-render chart with animation
    updateBarChart();
    addToLiveFeed('Chart animation sequence triggered');
}

// ===== DONUT CHART FUNCTIONS =====

function updateDonutChart() {
    try {
        const size = parseInt(document.getElementById('donutSize').value);
        const innerRadius = parseInt(document.getElementById('innerRadius').value);
        renderDonutChart(size, innerRadius);
        updateStatistics();
        addToLiveFeed('Donut chart updated');

    } catch (error) {
        console.error('Error updating donut chart:', error);
        showNotification('Error', 'Failed to update donut chart', 'error');
    }
}

function addAttendanceStatus() {
    const name = document.getElementById('newStatusName').value.trim();
    const value = parseInt(document.getElementById('newStatusValue').value);
    const color = document.getElementById('newStatusColor').value;

    if (!name || !value || value < 0) {
        showNotification('Validation Error', 'Please fill in valid name and value', 'error');
        return;
    }

    // Check if status already exists
    if (dashboardData.attendanceData.find(d => d.name === name)) {
        showNotification('Validation Error', 'Status name already exists', 'error');
        return;
    }

    try {
        dashboardData.attendanceData.push({ name, value, color });

        document.getElementById('newStatusName').value = '';
        document.getElementById('newStatusValue').value = '';
        document.getElementById('newStatusColor').value = '#4361ee';

        updateDonutChart();
        addToLiveFeed(`Attendance status added: ${name} (${value})`);
        showNotification('Success', `Status ${name} added successfully`, 'success');

    } catch (error) {
        console.error('Error adding attendance status:', error);
        showNotification('Error', 'Failed to add attendance status', 'error');
    }
}

function clearAttendanceData() {
    if (confirm('Are you sure you want to clear all attendance data?')) {
        dashboardData.attendanceData = [];
        updateDonutChart();
        updateStatistics();
        addToLiveFeed('Attendance data cleared', 'warning');
        showNotification('Warning', 'Attendance data cleared', 'warning');
    }
}

function togglePercentages() {
    // This would toggle between showing values and percentages
    addToLiveFeed('Percentage toggle activated');
    showNotification('Info', 'Percentage toggle not fully implemented yet', 'info');
}

function renderDonutChart(size = 190, thickness = 50) {
    d3.select("#donutChart").selectAll("*").remove();

    if (dashboardData.attendanceData.length === 0) {
        d3.select("#donutChart").append("div")
            .attr("class", "text-center")
            .style("padding", "50px")
            .style("color", "#666")
            .html("<h3>No Attendance Data Available</h3><p>Add some status types to see the chart</p>");
        return;
    }

    const data = dashboardData.attendanceData.sort((a, b) => b.value - a.value);
    const viewWidth = size;
    const viewHeight = size;
    const radius = Math.min(viewWidth, viewHeight) / 2;
    const color = d3.scaleOrdinal().range(data.map(d => d.color));

    const svg = d3.select('#donutChart')
        .append('svg')
        .attr('viewBox', `0 0 ${viewWidth + 200} ${viewHeight + 100}`)
        .attr('class', 'pie')
        .style("max-width", "100%")
        .style("height", "auto");

    const g = svg.append('g')
        .attr('transform', `translate(${viewWidth / 2}, ${viewHeight / 2 + 50})`);

    const arc = d3.arc().innerRadius(radius - thickness).outerRadius(radius);
    const arcHover = d3.arc().innerRadius(radius - (thickness + 5)).outerRadius(radius + 8);
    const pie = d3.pie().value(d => d.value).sort(null);

    let activeSegment;
    const max = d3.max(data, d => d.value);
    const tooltip = createTooltip();

    const segments = g.selectAll('path')
        .data(pie(data))
        .enter()
        .append('g')
        .attr('class', 'data-group')
        .each(function (pathData) {
            const group = d3.select(this);

            // Add value text
            group.append('text')
                .text(`${pathData.data.value}`)
                .attr('class', 'data-text data-text__value')
                .attr('text-anchor', 'middle')
                .attr('dy', '0.3em')
                .style('font-size', '18px')
                .style('font-weight', '800')
                .style('fill', '#333')
                .style('opacity', 0);

            // Add name text
            group.append('text')
                .text(`${pathData.data.name}`)
                .attr('class', 'data-text data-text__name')
                .attr('text-anchor', 'middle')
                .attr('dy', '2em')
                .style('font-size', '14px')
                .style('font-weight', '600')
                .style('fill', '#666')
                .style('opacity', 0);

            if (pathData.value === max) {
                group.select('.data-text__value').style('opacity', 1);
                group.select('.data-text__name').style('opacity', 1);
            }
        })
        .append('path')
        .attr('d', arc)
        .attr('fill', d => color(d.data.name))
        .attr('class', 'data-path')
        .style('cursor', 'pointer')
        .style('opacity', 0)
        .on('mouseover', function (event, d) {
            const thisPath = this;
            const parentNode = thisPath.parentNode;

            if (thisPath !== activeSegment) {
                activeSegment = thisPath;

                // Hide all text
                g.selectAll('.data-text').style('opacity', 0);

                // Reset all paths
                g.selectAll('.data-path')
                    .transition()
                    .duration(250)
                    .attr('d', arc);

                // Expand hovered path
                d3.select(thisPath)
                    .transition()
                    .duration(250)
                    .attr('d', arcHover);

                // Show text for hovered segment
                d3.select(parentNode).select('.data-text__value').style('opacity', 1);
                d3.select(parentNode).select('.data-text__name').style('opacity', 1);
            }

            if (config.tooltipsEnabled) {
                tooltip.style("opacity", 1)
                    .html(`<strong>${d.data.name}</strong><br/>Value: ${d.data.value}<br/>Percentage: ${((d.data.value / d3.sum(data, d => d.value)) * 100).toFixed(1)}%`)
                    .style("left", (event.pageX + 10) + "px")
                    .style("top", (event.pageY - 28) + "px");
            }
        })
        .on('mouseleave', function () {
            tooltip.style("opacity", 0);
        })
        .on('click', function (event, d) {
            editAttendanceStatus(d.data);
        })
        .each(function (v) {
            if (v.value === max) {
                d3.select(this).attr('d', arcHover);
                activeSegment = this;
            }
            this._current = v;
        });

    // Animate segments
    if (config.animationsEnabled) {
        segments.transition()
            .duration(800)
            .delay((d, i) => i * 200)
            .style('opacity', 1);
    } else {
        segments.style('opacity', 1);
    }

    // Legend
    const legendRectSize = 15;
    const legendSpacing = 25;
    const legend = svg.selectAll('.legend')
        .data(color.domain())
        .enter()
        .append('g')
        .attr('class', 'legend')
        .attr('transform', (d, i) => {
            const itemHeight = legendRectSize + legendSpacing;
            const offset = legendRectSize * color.domain().length;
            const horz = viewWidth + 30;
            const vert = (i * itemHeight) + legendRectSize + (viewHeight - offset) / 2;
            return `translate(${horz}, ${vert})`;
        });

    legend.append('circle')
        .attr('r', legendRectSize / 2)
        .style('fill', color)
        .style('opacity', 0);

    legend.append('text')
        .attr('x', legendRectSize + 10)
        .attr('y', legendRectSize / 2)
        .attr('dy', '0.35em')
        .attr('class', 'legend-text')
        .style('font-size', '13px')
        .style('fill', '#666')
        .style('font-weight', '500')
        .text(d => d)
        .style('opacity', 0);

    if (config.animationsEnabled) {
        legend.selectAll('circle, text')
            .transition()
            .duration(1000)
            .delay((d, i) => i * 100)
            .style('opacity', 1);
    } else {
        legend.selectAll('circle, text').style('opacity', 1);
    }
}

function editAttendanceStatus(data) {
    const newValue = prompt("Edit value:", data.value);
    if (newValue !== null && !isNaN(newValue) && newValue >= 0) {
        data.value = parseInt(newValue);
        updateDonutChart();
        addToLiveFeed(`Attendance status edited: ${data.name} = ${data.value}`);
        showNotification('Success', 'Attendance status updated successfully', 'success');
    }
}

function animateDonut() {
    updateDonutChart();
    addToLiveFeed('Donut chart animation triggered');
}

// ===== THEME FUNCTIONS =====

function changeTheme() {
    const theme = document.getElementById('themeSelector').value;
    document.body.className = document.body.className.replace(/theme-\w+/, '') + ` theme-${theme}`;
    config.currentTheme = theme;

    // Update CSS custom properties
    document.documentElement.style.setProperty('--primary-color', getThemeColor(theme));

    // Update button colors
    const buttons = document.querySelectorAll('.btn:not(.btn-danger):not(.btn-success)');
    buttons.forEach(btn => {
        btn.style.background = getThemeColor(theme);
    });

    // Update background
    document.body.style.background = getThemeGradient(theme);

    renderAllCharts();
    addToLiveFeed(`Theme changed to ${theme}`);
    showNotification('Success', `Theme changed to ${theme}`, 'success');
}

function getThemeColor(theme) {
    const colors = {
        blue: '#4361ee',
        green: '#28a745',
        red: '#dc3545',
        purple: '#6f42c1',
        orange: '#fd7e14',
        teal: '#20c997'
    };
    return colors[theme] || colors.blue;
}

function getThemeGradient(theme) {
    const gradients = {
        blue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        green: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        red: 'linear-gradient(135deg, #ee5a6f 0%, #f29263 100%)',
        purple: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        orange: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        teal: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    };
    return gradients[theme] || gradients.blue;
}

function toggleAnimations() {
    config.animationsEnabled = document.getElementById('enableAnimations').checked;
    addToLiveFeed(`Animations ${config.animationsEnabled ? 'enabled' : 'disabled'}`);
    showNotification('Info', `Animations ${config.animationsEnabled ? 'enabled' : 'disabled'}`, 'info');
}

function toggleDarkMode() {
    config.darkMode = document.getElementById('darkMode').checked;
    document.body.classList.toggle('dark-mode', config.darkMode);
    addToLiveFeed(`Dark mode ${config.darkMode ? 'enabled' : 'disabled'}`);
    showNotification('Info', `Dark mode ${config.darkMode ? 'enabled' : 'disabled'}`, 'info');
}

function toggleAutoRefresh() {
    config.autoRefresh = document.getElementById('autoRefresh').checked;

    if (config.autoRefresh) {
        startAutoRefresh();
        addToLiveFeed('Auto refresh enabled');
        showNotification('Info', 'Auto refresh enabled (30s intervals)', 'info');
    } else {
        stopAutoRefresh();
        addToLiveFeed('Auto refresh disabled');
        showNotification('Info', 'Auto refresh disabled', 'info');
    }
}

function startAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
    }

    autoRefreshInterval = setInterval(() => {
        renderAllCharts();
        addToLiveFeed('Auto refresh triggered');
    }, 30000); // 30 seconds
}

function stopAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
        autoRefreshInterval = null;
    }
}

// ===== UTILITY FUNCTIONS =====

function generateRandomColor() {
    const colors = ['#4361ee', '#e76f51', '#e9c46a', '#264653', '#71c6dbff', '#af4c4cff', '#523b21ff', '#f72585', '#7209b7', '#06ffa5'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function generatePersonIcon() {
    const colors = ['#4361ee', '#e9c46a', '#e76f51', '#264653', '#71c6dbff'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    return `data:image/svg+xml;base64,${btoa(`
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="15" cy="15" r="15" fill="${color}"/>
            <path d="M15 2C16.1 2 17 2.9 17 4C17 5.1 16.1 6 15 6C13.9 6 13 5.1 13 4C13 2.9 13.9 2 15 2ZM24 9V22H6V9H8V7.5H22V9H24ZM16 17H18V11H16V17Z" fill="white" transform="translate(-3, 4) scale(0.8)"/>
        </svg>
    `)}`;
}

function generatePersonIcons() {
    dashboardData.ageData.forEach(item => {
        if (!item.img) {
            item.img = generatePersonIcon();
        }
    });
}

function animateChart(selector) {
    if (config.animationsEnabled) {
        d3.select(selector).select('svg')
            .style('transform', 'scale(0.95)')
            .style('opacity', '0.8')
            .transition()
            .duration(600)
            .style('transform', 'scale(1)')
            .style('opacity', '1');
    }
}

function createTooltip() {
    let tooltip = d3.select("body").select(".chart-tooltip");

    if (tooltip.empty()) {
        tooltip = d3.select("body")
            .append("div")
            .attr("class", "chart-tooltip")
            .style("position", "absolute")
            .style("background", "rgba(0, 0, 0, 0.8)")
            .style("color", "#fff")
            .style("padding", "8px 12px")
            .style("border-radius", "6px")
            .style("font-size", "12px")
            .style("pointer-events", "none")
            .style("opacity", 0)
            .style("z-index", 2000)
            .style("box-shadow", "0 4px 12px rgba(0,0,0,0.2)")
            .style("backdrop-filter", "blur(10px)")
            .style("border", "1px solid rgba(255,255,255,0.1)");
    }

    return tooltip;
}

function showTooltip(event, text) {
    if (!config.tooltipsEnabled) return;

    const tooltip = createTooltip();
    tooltip.style("opacity", 1)
        .html(text)
        .style("left", (event.pageX + 10) + "px")
        .style("top", (event.pageY - 28) + "px");
}

function hideTooltip() {
    d3.select(".chart-tooltip").style("opacity", 0);
}

// ===== DATA MANAGEMENT FUNCTIONS =====

function exportData() {
    try {
        const exportFormat = document.getElementById('exportFormat').value;

        if (exportFormat === 'json') {
            const dataStr = JSON.stringify(dashboardData, null, 2);
            downloadFile(dataStr, 'dashboard_data.json', 'application/json');
        } else if (exportFormat === 'csv') {
            exportToCSV();
        } else if (exportFormat === 'svg') {
            exportChartsAsSVG();
        }

        addToLiveFeed(`Data exported as ${exportFormat.toUpperCase()}`);
        showNotification('Success', `Data exported successfully as ${exportFormat.toUpperCase()}`, 'success');

    } catch (error) {
        console.error('Export error:', error);
        showNotification('Error', 'Failed to export data', 'error');
    }
}

function exportToCSV() {
    let csvContent = "data:text/csv;charset=utf-8,";

    // Export age data
    csvContent += "Age Group,Count\n";
    dashboardData.ageData.forEach(item => {
        csvContent += `${item.age},${item.count}\n`;
    });

    csvContent += "\n\nAttendance Status,Value\n";
    dashboardData.attendanceData.forEach(item => {
        csvContent += `${item.name},${item.value}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    downloadFile(encodedUri, 'dashboard_data.csv', 'text/csv');
}

function exportChartsAsSVG() {
    const charts = ['treemap', 'chart', 'donutChart'];
    charts.forEach(chartId => {
        const svg = document.querySelector(`#${chartId} svg`);
        if (svg) {
            const svgData = new XMLSerializer().serializeToString(svg);
            downloadFile(svgData, `${chartId}_chart.svg`, 'image/svg+xml');
        }
    });
}

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const importedData = JSON.parse(e.target.result);

            // Validate imported data
            if (validateImportedData(importedData)) {
                dashboardData = importedData;
                populateDropdowns();
                generatePersonIcons();
                renderAllCharts();
                updateFormValues();
                updateStatistics();

                addToLiveFeed('Data imported successfully', 'success');
                showNotification('Success', 'Data imported successfully!', 'success');
            } else {
                throw new Error('Invalid data format');
            }
        } catch (error) {
            console.error('Import error:', error);
            addToLiveFeed('Data import failed', 'error');
            showNotification('Error', 'Failed to import data: ' + error.message, 'error');
        }
    };
    reader.readAsText(file);
}

function validateImportedData(data) {
    // Basic validation
    return data &&
        data.organization &&
        Array.isArray(data.ageData) &&
        Array.isArray(data.attendanceData);
}

function loadSampleData() {
    // Add more sample data
    dashboardData.ageData.push(
        { age: "61-70", count: 8, img: generatePersonIcon() },
        { age: "71+", count: 3, img: generatePersonIcon() }
    );

    dashboardData.attendanceData.push(
        { name: 'Late', value: 5, color: '#FF6B35' },
        { name: 'Early Leave', value: 7, color: '#F7931E' }
    );

    renderAllCharts();
    updateStatistics();
    addToLiveFeed('Sample data loaded');
    showNotification('Info', 'Sample data loaded successfully', 'info');
}

function generateRandomData() {
    // Generate random age data
    const ageGroups = ['18-25', '26-35', '36-45', '46-60', '60+'];
    dashboardData.ageData = ageGroups.map(age => ({
        age,
        count: Math.floor(Math.random() * 50) + 10,
        img: generatePersonIcon()
    }));

    // Generate random attendance data
    const statuses = ['Present', 'Absent', 'Half Day', 'Leave'];
    const colors = ['#18FFFF', '#F4511E', '#0288D1', '#F9A825'];
    dashboardData.attendanceData = statuses.map((name, i) => ({
        name,
        value: Math.floor(Math.random() * 30) + 10,
        color: colors[i]
    }));

    renderAllCharts();
    updateStatistics();
    addToLiveFeed('Random data generated');
    showNotification('Info', 'Random data generated successfully', 'info');
}

function updateFormValues() {
    document.getElementById('companyName').value = dashboardData.organization.name;
    document.getElementById('employeeCount').value = dashboardData.organization.count;
}

function resetAllData() {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
        location.reload();
    }
}

// ===== STATISTICS AND UPDATES =====

function updateStatistics() {
    // Update organization node count
    const nodeCount = countNodes(dashboardData.organization);
    document.getElementById('orgNodeCount').textContent = nodeCount;

    // Update age group count
    document.getElementById('ageGroupCount').textContent = dashboardData.ageData.length;

    // Update status type count
    document.getElementById('statusTypeCount').textContent = dashboardData.attendanceData.length;

    // Update chart info displays
    updateChartInfo();
}

function countNodes(node) {
    let count = 1; // Count current node
    if (node.children) {
        node.children.forEach(child => {
            count += countNodes(child);
        });
    }
    return count;
}

function updateChartInfo() {
    // Update bar chart info
    const totalEmployees = dashboardData.ageData.reduce((sum, d) => sum + d.count, 0);
    const averageAge = totalEmployees > 0 ?
        dashboardData.ageData.reduce((sum, d, i) => sum + d.count * (i * 10 + 25), 0) / totalEmployees : 0;

    const totalEmployeesEl = document.getElementById('totalEmployees');
    const averageAgeEl = document.getElementById('averageAge');

    if (totalEmployeesEl) totalEmployeesEl.textContent = totalEmployees;
    if (averageAgeEl) averageAgeEl.textContent = Math.round(averageAge);

    // Update donut chart info
    const totalAttendance = dashboardData.attendanceData.reduce((sum, d) => sum + d.value, 0);
    const presentData = dashboardData.attendanceData.find(d => d.name === 'Present');
    const presentRate = totalAttendance > 0 && presentData ?
        Math.round((presentData.value / totalAttendance) * 100) : 0;

    const totalAttendanceEl = document.getElementById('totalAttendance');
    const presentRateEl = document.getElementById('presentRate');

    if (totalAttendanceEl) totalAttendanceEl.textContent = totalAttendance;
    if (presentRateEl) presentRateEl.textContent = presentRate + '%';
}

function updateRangeDisplays() {
    // Update animation speed display
    const speedSlider = document.getElementById('animationSpeed');
    const speedValue = document.getElementById('speedValue');
    if (speedSlider && speedValue) {
        speedSlider.addEventListener('input', (e) => {
            speedValue.textContent = e.target.value + 'ms';
        });
    }

    // Update donut size display
    const sizeSlider = document.getElementById('donutSize');
    const sizeValue = document.getElementById('sizeValue');
    if (sizeSlider && sizeValue) {
        sizeSlider.addEventListener('input', (e) => {
            sizeValue.textContent = e.target.value + 'px';
        });
    }

    // Update inner radius display
    const radiusSlider = document.getElementById('innerRadius');
    const radiusValue = document.getElementById('radiusValue');
    if (radiusSlider && radiusValue) {
        radiusSlider.addEventListener('input', (e) => {
            radiusValue.textContent = e.target.value + 'px';
        });
    }
}

// ===== LIVE DATA FEED =====

function addToLiveFeed(message, type = 'info') {
    if (!config.liveFeedEnabled || config.liveFeedPaused) return;

    const feed = document.getElementById('liveDataFeed');
    if (!feed) return;

    const timestamp = new Date().toLocaleTimeString();
    const feedItem = document.createElement('div');
    feedItem.className = `feed-item ${type}`;
    feedItem.textContent = `[${timestamp}] ${message}`;

    feed.appendChild(feedItem);

    // Keep only last 50 items
    const items = feed.querySelectorAll('.feed-item');
    if (items.length > 50) {
        feed.removeChild(items[0]);
    }

    // Scroll to bottom
    feed.scrollTop = feed.scrollHeight;
}

function pauseLiveFeed() {
    config.liveFeedPaused = !config.liveFeedPaused;
    const button = document.querySelector('[onclick="pauseLiveFeed()"]');
    if (button) {
        button.textContent = config.liveFeedPaused ? '▶️ Resume' : '⏸️ Pause';
    }
    addToLiveFeed(`Live feed ${config.liveFeedPaused ? 'paused' : 'resumed'}`);
}

function clearLiveFeed() {
    const feed = document.getElementById('liveDataFeed');
    if (feed) {
        feed.innerHTML = '<div class="feed-item">Live feed cleared...</div>';
    }
}

// ===== NOTIFICATION SYSTEM =====

function showNotification(title, message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;

    notification.innerHTML = `
        <div class="notification-title">${title}</div>
        <div class="notification-message">${message}</div>
        <button class="notification-close" onclick="this.parentElement.remove()">&times;</button>
    `;

    container.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);

    // Add to live feed
    addToLiveFeed(`${title}: ${message}`, type);
}

// ===== HEADER CONTROLS =====

function refreshAllCharts() {
    renderAllCharts();
    addToLiveFeed('All charts refreshed');
    showNotification('Success', 'All charts refreshed successfully', 'success');
}

function toggleFullscreen() {
    if (document.fullscreenElement) {
        document.exitFullscreen();
        addToLiveFeed('Exited fullscreen mode');
    } else {
        document.documentElement.requestFullscreen();
        addToLiveFeed('Entered fullscreen mode');
    }
}

// ===== ADVANCED SETTINGS =====

function toggleTooltips() {
    config.tooltipsEnabled = document.getElementById('enableTooltips').checked;
    addToLiveFeed(`Tooltips ${config.tooltipsEnabled ? 'enabled' : 'disabled'}`);
    showNotification('Info', `Tooltips ${config.tooltipsEnabled ? 'enabled' : 'disabled'}`, 'info');
}

function toggleDebugMode() {
    config.debugMode = document.getElementById('debugMode').checked;

    if (config.debugMode) {
        console.log('Debug mode enabled');
        console.log('Dashboard data:', dashboardData);
        console.log('Config:', config);
    }

    addToLiveFeed(`Debug mode ${config.debugMode ? 'enabled' : 'disabled'}`);
    showNotification('Info', `Debug mode ${config.debugMode ? 'enabled' : 'disabled'}`, 'info');
}

// ===== CHART EXPORT FUNCTIONS =====

function exportChart(chartId, format) {
    try {
        const svg = document.querySelector(`#${chartId} svg`);
        if (!svg) {
            showNotification('Error', 'Chart not found', 'error');
            return;
        }

        if (format === 'svg') {
            const svgData = new XMLSerializer().serializeToString(svg);
            downloadFile(svgData, `${chartId}_export.svg`, 'image/svg+xml');
        } else if (format === 'png') {
            // Convert SVG to PNG (would need additional canvas processing)
            showNotification('Info', 'PNG export not implemented yet', 'info');
        }

        addToLiveFeed(`Chart exported: ${chartId} as ${format.toUpperCase()}`);
        showNotification('Success', `Chart exported successfully`, 'success');

    } catch (error) {
        console.error('Export error:', error);
        showNotification('Error', 'Failed to export chart', 'error');
    }
}

// ===== MODAL SYSTEM =====

function openModal(title, content) {
    const modal = document.getElementById('editModal');
    if (!modal) return;

    modal.querySelector('.modal-header h3').textContent = title;
    modal.style.display = 'flex';
    currentModal = modal;

    // Add click outside to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.style.display = 'none';
        currentModal = null;
    }
}

function saveModalChanges() {
    // This would save changes from the modal
    closeModal();
    showNotification('Success', 'Changes saved successfully', 'success');
}

// ===== LOADING OVERLAY =====

function showLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// ===== EVENT LISTENERS =====

function setupEventListeners() {
    // Keyboard shortcuts
    document.addEventListener('keydown', function (e) {
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'r':
                    e.preventDefault();
                    refreshAllCharts();
                    break;
                case 's':
                    e.preventDefault();
                    exportData();
                    break;
                case 'o':
                    e.preventDefault();
                    document.getElementById('importFile').click();
                    break;
                case 'f':
                    e.preventDefault();
                    toggleFullscreen();
                    break;
            }
        }

        // ESC to close modal
        if (e.key === 'Escape' && currentModal) {
            closeModal();
        }
    });

    // Window resize handler
    window.addEventListener('resize', debounce(() => {
        renderAllCharts();
        addToLiveFeed('Charts resized for new window size');
    }, 250));

    // Page visibility handler
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            addToLiveFeed('Dashboard hidden');
        } else {
            addToLiveFeed('Dashboard visible');
            if (config.autoRefresh) {
                renderAllCharts();
            }
        }
    });

    // Error handler
    window.addEventListener('error', (e) => {
        console.error('Global error:', e.error);
        addToLiveFeed(`Error: ${e.message}`, 'error');
        showNotification('Error', e.message, 'error');
    });

    addToLiveFeed('Event listeners initialized');
}

// ===== LIVE DATA SIMULATION =====

function startLiveDataSimulation() {
    if (liveDataInterval) {
        clearInterval(liveDataInterval);
    }

    liveDataInterval = setInterval(() => {
        if (config.liveFeedPaused) return;

        // Randomly update attendance data
        if (dashboardData.attendanceData.length > 0 && Math.random() > 0.7) {
            const randomIndex = Math.floor(Math.random() * dashboardData.attendanceData.length);
            const change = Math.floor(Math.random() * 6) - 3; // -3 to +3
            dashboardData.attendanceData[randomIndex].value = Math.max(0,
                dashboardData.attendanceData[randomIndex].value + change);

            renderDonutChart();
            updateStatistics();
            addToLiveFeed(`Live update: ${dashboardData.attendanceData[randomIndex].name} changed by ${change}`);
        }

        // Occasionally update age data
        if (dashboardData.ageData.length > 0 && Math.random() > 0.9) {
            const randomIndex = Math.floor(Math.random() * dashboardData.ageData.length);
            const change = Math.floor(Math.random() * 4) - 2; // -2 to +2
            dashboardData.ageData[randomIndex].count = Math.max(0,
                dashboardData.ageData[randomIndex].count + change);

            updateBarChart();
            updateStatistics();
            addToLiveFeed(`Live update: Age ${dashboardData.ageData[randomIndex].age} changed by ${change}`);
        }

    }, 10000); // Every 10 seconds
}

// ===== UTILITY FUNCTIONS =====

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function renderAllCharts() {
    renderOrgChart();
    renderBarChart();
    renderDonutChart();
    addToLiveFeed('All charts rendered');
}