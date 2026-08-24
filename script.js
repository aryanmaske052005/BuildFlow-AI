/* =====================================================
   BUILDFLOW AI
   APPLICATION LOGIC
===================================================== */


/* =====================================================
   DATA
===================================================== */

const appData = {

    projects: [

        {
            name: "Skyline Residency",
            type: "Residential",
            location: "Pune",
            budget: "₹3.8 Cr",
            progress: 74,
            status: "On Track"
        },

        {
            name: "GreenVista Towers",
            type: "Residential",
            location: "Baner",
            budget: "₹6.2 Cr",
            progress: 48,
            status: "At Risk"
        },

        {
            name: "Aarav Heights",
            type: "Commercial",
            location: "Wakad",
            budget: "₹8.1 Cr",
            progress: 31,
            status: "On Track"
        }

    ],


    materials: [

        {
            name: "Cement",
            specification: "OPC 53 Grade",
            required: "500 Bags",
            available: "220 Bags",
            coverage: 44,
            status: "Shortage",
            days: 4
        },

        {
            name: "TMT Steel",
            specification: "Fe 500D",
            required: "18.5 MT",
            available: "11.2 MT",
            coverage: 61,
            status: "Healthy",
            days: 9
        },

        {
            name: "Bricks",
            specification: "Red Clay",
            required: "18,000",
            available: "24,500",
            coverage: 100,
            status: "Healthy",
            days: 12
        },

        {
            name: "Electrical",
            specification: "Conduit & Wires",
            required: "₹4.2L",
            available: "₹5.1L",
            coverage: 100,
            status: "Healthy",
            days: 18
        },

        {
            name: "Tiles",
            specification: "Vitrified 2x4",
            required: "8,500 Sq Ft",
            available: "2,100 Sq Ft",
            coverage: 25,
            status: "Shortage",
            days: 6
        }

    ],


    suppliers: [

        {
            name: "BuildMart Supplies",
            code: "BM",
            score: 91,
            categories: "Cement • Steel",
            delivery: "2 Days",
            reliability: 94,
            quality: 95
        },

        {
            name: "MetroBuild Traders",
            code: "MT",
            score: 87,
            categories: "Cement • Hardware",
            delivery: "4 Days",
            reliability: 91,
            quality: 92
        },

        {
            name: "Shree Infra Materials",
            code: "SI",
            score: 84,
            categories: "Steel • Bricks",
            delivery: "3 Days",
            reliability: 88,
            quality: 94
        },

        {
            name: "Apex Construction Hub",
            code: "AC",
            score: 79,
            categories: "Electrical • Plumbing",
            delivery: "6 Days",
            reliability: 82,
            quality: 89
        },

        {
            name: "PrimeStone Distributors",
            code: "PS",
            score: 76,
            categories: "Tiles • Sanitary",
            delivery: "5 Days",
            reliability: 79,
            quality: 91
        },

        {
            name: "UrbanCore Materials",
            code: "UC",
            score: 73,
            categories: "Paint • Hardware",
            delivery: "4 Days",
            reliability: 76,
            quality: 87
        }

    ]

};


/* =====================================================
   ELEMENTS
===================================================== */

const pageContent =
    document.getElementById("pageContent");

const modalOverlay =
    document.getElementById("modalOverlay");

const modalContent =
    document.getElementById("modalContent");

const toast =
    document.getElementById("toast");

const toastTitle =
    document.getElementById("toastTitle");

const toastMessage =
    document.getElementById("toastMessage");

const sidebar =
    document.getElementById("sidebar");


/* =====================================================
   TOAST
===================================================== */

let toastTimer;

function showToast(message, title = "Success") {

    toastTitle.textContent = title;

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2800);
}


/* =====================================================
   MODAL
===================================================== */

function openModal(content) {

    modalContent.innerHTML = content;

    modalOverlay.classList.add("active");
}

function closeModal() {

    modalOverlay.classList.remove("active");
}


modalOverlay.addEventListener("click", function (event) {

    if (event.target === modalOverlay) {

        closeModal();

    }

});


/* =====================================================
   MOBILE SIDEBAR
===================================================== */

document
    .getElementById("mobileMenu")
    .addEventListener("click", () => {

        sidebar.classList.toggle("mobile-open");

    });


/* =====================================================
   PAGE HEADER
===================================================== */

function pageHeader(
    eyebrow,
    title,
    description,
    buttonText = "",
    buttonAction = ""
) {

    return `

        <div class="page-header">

            <div>

                <div class="eyebrow">
                    ${eyebrow}
                </div>

                <h1>
                    ${title}
                </h1>

                <p>
                    ${description}
                </p>

            </div>


            ${
                buttonText
                ?
                `
                <div class="header-actions">

                    <button
                        class="btn btn-primary"
                        onclick="${buttonAction}">

                        <i class="fa-solid fa-plus"></i>

                        ${buttonText}

                    </button>

                </div>
                `
                :
                ""
            }

        </div>

    `;
}


/* =====================================================
   DASHBOARD
===================================================== */

function renderDashboard() {

    pageContent.innerHTML = `

        ${pageHeader(
            "GOOD MORNING, ARJUN",
            "Procurement Command Center",
            "Tuesday, 25 August 2026 · Skyline Residency is your active project",
            "New Procurement",
            "openProcurementModal()"
        )}


        <!-- KPI -->

        <div class="kpi-grid">

            ${kpi(
                "ACTIVE PROJECTS",
                "12",
                "↑ 2",
                "this month",
                "fa-building",
                "purple"
            )}

            ${kpi(
                "PROCUREMENT SPEND",
                "₹42.8L",
                "↓ 8.4%",
                "vs last month",
                "fa-indian-rupee-sign",
                "green"
            )}

            ${kpi(
                "COST SAVINGS",
                "₹3.62L",
                "↑ 14.2%",
                "AI assisted",
                "fa-arrow-trend-up",
                "orange"
            )}

            ${kpi(
                "DELAY RISK",
                "Low",
                "↓ 3.1%",
                "risk score 18/100",
                "fa-clock",
                "red"
            )}

        </div>


        <!-- CHART + ALERTS -->

        <div class="dashboard-grid">


            <div class="card panel">

                <div class="panel-header">

                    <div>

                        <div class="panel-title">
                            Procurement Spend
                        </div>

                        <div class="panel-subtitle">
                            Monthly spend across all active projects
                        </div>

                    </div>

                    <button
                        class="text-button"
                        onclick="showToast('Procurement report exported')">

                        Export Report
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>

                    </button>

                </div>


                <div class="chart-container">

                    <svg
                        class="chart-svg"
                        viewBox="0 0 700 240"
                        preserveAspectRatio="none">

                        <defs>

                            <linearGradient
                                id="chartGradient"
                                x1="0"
                                x2="0"
                                y1="0"
                                y2="1">

                                <stop
                                    offset="0%"
                                    stop-color="#6258e8"
                                    stop-opacity=".16"/>

                                <stop
                                    offset="100%"
                                    stop-color="#6258e8"
                                    stop-opacity="0"/>

                            </linearGradient>

                        </defs>


                        <line
                            x1="45"
                            y1="25"
                            x2="690"
                            y2="25"
                            class="chart-grid"/>

                        <line
                            x1="45"
                            y1="70"
                            x2="690"
                            y2="70"
                            class="chart-grid"/>

                        <line
                            x1="45"
                            y1="115"
                            x2="690"
                            y2="115"
                            class="chart-grid"/>

                        <line
                            x1="45"
                            y1="160"
                            x2="690"
                            y2="160"
                            class="chart-grid"/>

                        <line
                            x1="45"
                            y1="205"
                            x2="690"
                            y2="205"
                            class="chart-grid"/>


                        <text x="5" y="28" class="chart-label">
                            ₹50L
                        </text>

                        <text x="5" y="73" class="chart-label">
                            ₹40L
                        </text>

                        <text x="5" y="118" class="chart-label">
                            ₹30L
                        </text>

                        <text x="5" y="163" class="chart-label">
                            ₹20L
                        </text>

                        <text x="5" y="208" class="chart-label">
                            ₹10L
                        </text>


                        <path
                            class="chart-area"
                            d="
                            M45 170
                            C95 153 120 165 150 143
                            S210 148 245 128
                            S300 114 340 120
                            S390 98 425 108
                            S475 86 510 95
                            S560 74 600 83
                            S645 47 690 55
                            L690 205
                            L45 205
                            Z">
                        </path>


                        <path
                            class="chart-line"
                            d="
                            M45 170
                            C95 153 120 165 150 143
                            S210 148 245 128
                            S300 114 340 120
                            S390 98 425 108
                            S475 86 510 95
                            S560 74 600 83
                            S645 47 690 55">
                        </path>


                        <text x="43" y="228" class="chart-label">
                            Mar
                        </text>

                        <text x="145" y="228" class="chart-label">
                            Apr
                        </text>

                        <text x="250" y="228" class="chart-label">
                            May
                        </text>

                        <text x="355" y="228" class="chart-label">
                            Jun
                        </text>

                        <text x="460" y="228" class="chart-label">
                            Jul
                        </text>

                        <text x="565" y="228" class="chart-label">
                            Aug
                        </text>

                        <text x="672" y="228" class="chart-label">
                            Now
                        </text>

                    </svg>

                </div>

            </div>


            <!-- ALERTS -->

            <div class="card panel">

                <div class="panel-header">

                    <div>

                        <div class="panel-title">
                            AI Alerts
                        </div>

                        <div class="panel-subtitle">
                            Things that need your attention
                        </div>

                    </div>

                    <span class="status status-danger">
                        4 NEW
                    </span>

                </div>


                <div class="alert-list">

                    ${alert(
                        "fa-indian-rupee-sign",
                        "orange",
                        "Cement price spike",
                        "Current price is 6.3% above 30-day average."
                    )}

                    ${alert(
                        "fa-triangle-exclamation",
                        "red",
                        "Steel delivery risk",
                        "Supplier reliability dropped to 78% this month."
                    )}

                    ${alert(
                        "fa-wand-magic-sparkles",
                        "purple",
                        "AI recommendation ready",
                        "Potential saving of ₹42,800 on slab materials."
                    )}

                    ${alert(
                        "fa-circle-check",
                        "green",
                        "Inventory optimized",
                        "Reorder point adjusted for cement and tiles."
                    )}

                </div>

            </div>

        </div>


        <!-- MATERIALS + SUPPLIERS -->

        <div class="bottom-grid">


            <div class="card panel">

                <div class="panel-header">

                    <div>

                        <div class="panel-title">
                            Material Requirements
                        </div>

                        <div class="panel-subtitle">
                            Skyline Residency · Next 14 days
                        </div>

                    </div>

                    <button
                        class="text-button"
                        onclick="navigate('inventory')">

                        View Inventory →

                    </button>

                </div>


                <div class="table-wrapper">

                    <table class="data-table">

                        <thead>

                            <tr>

                                <th>Material</th>

                                <th>Required</th>

                                <th>Available</th>

                                <th>Coverage</th>

                                <th>Status</th>

                            </tr>

                        </thead>


                        <tbody>

                            ${appData.materials
                                .slice(0,4)
                                .map(materialRow)
                                .join("")}

                        </tbody>

                    </table>

                </div>

            </div>


            <div class="card panel">

                <div class="panel-header">

                    <div>

                        <div class="panel-title">
                            Top Suppliers
                        </div>

                        <div class="panel-subtitle">
                            Ranked by BuildFlow AI
                        </div>

                    </div>

                    <button
                        class="text-button"
                        onclick="navigate('suppliers')">

                        View All →

                    </button>

                </div>


                ${appData.suppliers
                    .slice(0,4)
                    .map(supplierRow)
                    .join("")}

            </div>

        </div>


        <!-- AI BANNER -->

        ${aiBanner()}

    `;

}


/* =====================================================
   KPI
===================================================== */

function kpi(
    label,
    value,
    trend,
    description,
    icon,
    color
) {

    return `

        <div class="card kpi">

            <div class="kpi-top">

                <span class="kpi-label">
                    ${label}
                </span>

                <span class="kpi-icon ${color}">
                    <i class="fa-solid ${icon}"></i>
                </span>

            </div>


            <div class="kpi-value">
                ${value}
            </div>


            <div class="kpi-bottom">

                <span class="${trend.includes("↓") ? "trend-down" : "trend-up"}">
                    ${trend}
                </span>

                <span class="muted">
                    ${description}
                </span>

            </div>

        </div>

    `;
}


/* =====================================================
   ALERT
===================================================== */

function alert(
    icon,
    color,
    title,
    description
) {

    return `

        <div class="alert">

            <div class="alert-icon ${color}">
                <i class="fa-solid ${icon}"></i>
            </div>

            <div class="alert-content">

                <strong>
                    ${title}
                </strong>

                <p>
                    ${description}
                </p>

            </div>

            <div class="alert-arrow">
                →
            </div>

        </div>

    `;
}


/* =====================================================
   MATERIAL ROW
===================================================== */

function materialRow(material) {

    return `

        <tr>

            <td>

                <div class="material">

                    <div class="material-icon">

                        <i class="fa-solid fa-cube"></i>

                    </div>

                    ${material.name}

                </div>

            </td>


            <td>
                ${material.required}
            </td>


            <td>
                ${material.available}
            </td>


            <td>

                <div style="width:65px">

                    <div class="progress">

                        <span
                            style="width:${material.coverage}%">
                        </span>

                    </div>

                </div>

            </td>


            <td>

                <span
                    class="status ${
                        material.status === "Shortage"
                        ?
                        "status-danger"
                        :
                        "status-success"
                    }">

                    ${material.status}

                </span>

            </td>

        </tr>

    `;
}


/* =====================================================
   SUPPLIER ROW
===================================================== */

function supplierRow(supplier) {

    return `

        <div class="supplier">

            <div class="supplier-logo">

                ${supplier.code}

            </div>


            <div class="supplier-info">

                <strong>
                    ${supplier.name}
                </strong>

                <small>
                    ${supplier.categories}
                    · ${supplier.delivery}
                </small>

            </div>


            <div class="supplier-score">

                <strong>
                    ${supplier.score}
                </strong>

                <div class="stars">
                    ★★★★★
                </div>

            </div>

        </div>

    `;
}


/* =====================================================
   AI BANNER
===================================================== */

function aiBanner() {

    return `

        <div class="ai-banner">

            <div class="ai-orb">

                <i class="fa-solid fa-wand-magic-sparkles"></i>

            </div>


            <div class="ai-banner-content">

                <strong>
                    BuildFlow AI found 3 procurement opportunities
                </strong>

                <p>
                    Potential savings ₹78,400 ·
                    2 high-risk deliveries ·
                    1 reorder recommended
                </p>

            </div>


            <button
                class="btn btn-primary"
                onclick="navigate('ai-insights')">

                Review Recommendations

            </button>

        </div>

    `;
}


/* =====================================================
   PROJECTS
===================================================== */

function renderProjects() {

    pageContent.innerHTML = `

        ${pageHeader(
            "WORKSPACE",
            "Projects",
            "Manage project budgets, timelines and procurement requirements",
            "New Project",
            "openProjectModal()"
        )}


        <div class="card panel">

            <div class="tabs">

                <button class="tab active">
                    All Projects (12)
                </button>

                <button class="tab">
                    On Track (9)
                </button>

                <button class="tab">
                    At Risk (3)
                </button>

            </div>


            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Project</th>
                            <th>Budget</th>
                            <th>Progress</th>
                            <th>Procurement</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                    </thead>


                    <tbody>

                        ${appData.projects
                            .map(project => `

                                <tr>

                                    <td>

                                        <div class="material">

                                            <div class="material-icon">
                                                <i class="fa-solid fa-building"></i>
                                            </div>

                                            <div>

                                                <strong>
                                                    ${project.name}
                                                </strong>

                                                <small style="display:block;color:#9aa4b2;font-size:7px">
                                                    ${project.type} · ${project.location}
                                                </small>

                                            </div>

                                        </div>

                                    </td>


                                    <td>
                                        ${project.budget}
                                    </td>


                                    <td>

                                        ${project.progress}%

                                        <div
                                            style="
                                            width:70px;
                                            display:inline-block;
                                            margin-left:7px;
                                            ">

                                            <div class="progress">

                                                <span
                                                    style="width:${project.progress}%">
                                                </span>

                                            </div>

                                        </div>

                                    </td>


                                    <td>
                                        ₹${Math.floor(
                                            Math.random() * 30 + 10
                                        )}.4L
                                    </td>


                                    <td>

                                        <span
                                            class="status ${
                                                project.status === "At Risk"
                                                ?
                                                "status-danger"
                                                :
                                                "status-success"
                                            }">

                                            ${project.status}

                                        </span>

                                    </td>


                                    <td>

                                        <button
                                            class="text-button"
                                            onclick="showToast('Opening ${project.name}')">

                                            Open →

                                        </button>

                                    </td>

                                </tr>

                            `)
                            .join("")}

                    </tbody>

                </table>

            </div>

        </div>

    `;

}


/* =====================================================
   INVENTORY
===================================================== */

function renderInventory() {

    pageContent.innerHTML = `

        ${pageHeader(
            "INVENTORY",
            "Material Intelligence",
            "Real-time stock, reorder points and consumption forecasts",
            "Create Purchase Order",
            "openProcurementModal()"
        )}


        <div class="kpi-grid">

            ${kpi(
                "TOTAL MATERIAL VALUE",
                "₹18.6L",
                "↑ 4.2%",
                "vs last month",
                "fa-boxes-stacked",
                "purple"
            )}

            ${kpi(
                "LOW STOCK ITEMS",
                "7",
                "↑ 2",
                "need action",
                "fa-triangle-exclamation",
                "red"
            )}

            ${kpi(
                "DAYS OF COVER",
                "11.4",
                "Healthy",
                "portfolio average",
                "fa-calendar-days",
                "green"
            )}

            ${kpi(
                "WASTE DETECTED",
                "2.1%",
                "↓ 0.8%",
                "AI monitored",
                "fa-recycle",
                "orange"
            )}

        </div>


        <div class="card panel table-card">

            <div class="panel-header">

                <div>

                    <div class="panel-title">
                        Current Inventory
                    </div>

                    <div class="panel-subtitle">
                        Skyline Residency · Updated 8 minutes ago
                    </div>

                </div>

                <button
                    class="text-button"
                    onclick="showToast('Inventory synchronized successfully')">

                    <i class="fa-solid fa-rotate"></i>
                    Sync Inventory

                </button>

            </div>


            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Material</th>
                            <th>Specification</th>
                            <th>Required</th>
                            <th>Available</th>
                            <th>Coverage</th>
                            <th>AI Action</th>

                        </tr>

                    </thead>


                    <tbody>

                        ${appData.materials
                            .map(m => `

                                <tr>

                                    <td>
                                        <div class="material">

                                            <div class="material-icon">

                                                <i class="fa-solid fa-cube"></i>

                                            </div>

                                            ${m.name}

                                        </div>
                                    </td>

                                    <td>
                                        ${m.specification}
                                    </td>

                                    <td>
                                        ${m.required}
                                    </td>

                                    <td>
                                        <strong>
                                            ${m.available}
                                        </strong>
                                    </td>

                                    <td>
                                        ${m.days} days
                                    </td>

                                    <td>

                                        <span
                                            class="status ${
                                                m.status === "Shortage"
                                                ?
                                                "status-danger"
                                                :
                                                "status-success"
                                            }">

                                            ${
                                                m.status === "Shortage"
                                                ?
                                                "Reorder"
                                                :
                                                "Optimal"
                                            }

                                        </span>

                                    </td>

                                </tr>

                            `)
                            .join("")}

                    </tbody>

                </table>

            </div>

        </div>

    `;

}


/* =====================================================
   SUPPLIERS
===================================================== */

function renderSuppliers() {

    pageContent.innerHTML = `

        ${pageHeader(
            "SUPPLIER NETWORK",
            "Supplier Intelligence",
            "Business-specific supplier scores based on price, reliability, quality and response",
            "Add Supplier",
            "openSupplierModal()"
        )}


        <div class="supplier-grid">

            ${appData.suppliers
                .map(supplier => `

                    <div class="card supplier-card">

                        <div class="supplier-logo">

                            ${supplier.code}

                        </div>


                        <h3>
                            ${supplier.name}
                        </h3>


                        <p>
                            ${supplier.categories}
                        </p>


                        <div class="stars">
                            ★★★★★
                        </div>


                        <div class="score-line">

                            <span>
                                AI Supplier Score
                            </span>

                            <b>
                                ${supplier.score}/100
                            </b>

                        </div>


                        <div class="progress-row">

                            <label>
                                Reliability
                            </label>

                            <div class="progress">

                                <span
                                    style="width:${supplier.reliability}%">
                                </span>

                            </div>

                            <b>
                                ${supplier.reliability}%
                            </b>

                        </div>


                        <div class="progress-row">

                            <label>
                                Quality
                            </label>

                            <div class="progress">

                                <span
                                    style="width:${supplier.quality}%">
                                </span>

                            </div>

                            <b>
                                ${supplier.quality}%
                            </b>

                        </div>


                        <small
                            style="
                            color:#9aa4b2;
                            font-size:8px;
                            ">

                            Typical delivery:
                            ${supplier.delivery}

                        </small>

                    </div>

                `)
                .join("")}

        </div>

    `;

}


/* =====================================================
   PROCUREMENT
===================================================== */

function renderProcurement() {

    pageContent.innerHTML = `

        ${pageHeader(
            "AI PROCUREMENT AGENT",
            "Procurement Intelligence",
            "Turn material requirements into the best supplier, price and delivery plan",
            "New Requirement",
            "openProcurementModal()"
        )}


        <div class="full-grid">


            <div class="card feature-card">

                <div class="eyebrow">
                    ACTIVE REQUIREMENT
                </div>

                <div class="panel-title">
                    Slab Casting · Phase 03
                </div>

                <p class="feature-description">
                    Need cement, TMT steel and aggregate before
                    1 September.
                </p>


                <div class="metric-large">
                    ₹8.42L
                </div>

                <p class="feature-description">
                    Estimated procurement value
                </p>


                <div class="progress-row">

                    <label>
                        Cement
                    </label>

                    <div class="progress">
                        <span style="width:82%"></span>
                    </div>

                    <b>
                        82%
                    </b>

                </div>


                <div class="progress-row">

                    <label>
                        TMT Steel
                    </label>

                    <div class="progress">
                        <span style="width:67%"></span>
                    </div>

                    <b>
                        67%
                    </b>

                </div>


                <div class="progress-row">

                    <label>
                        Aggregate
                    </label>

                    <div class="progress">
                        <span style="width:100%"></span>
                    </div>

                    <b>
                        100%
                    </b>

                </div>

            </div>


            <div class="card feature-card">

                <div class="eyebrow">
                    AI RECOMMENDATION
                </div>

                <div class="panel-title">
                    Best Procurement Plan
                </div>

                <p class="feature-description">
                    BuildFlow prioritizes schedule certainty
                    instead of simply selecting the cheapest supplier.
                </p>


                <div
                    style="
                    background:#f4f4ff;
                    border-radius:10px;
                    padding:14px;
                    margin-top:15px;
                    ">

                    <strong style="font-size:11px">
                        BuildMart Supplies
                    </strong>

                    <p
                        style="
                        font-size:8px;
                        color:#788394;
                        margin-top:5px;
                        ">

                        ₹390/bag · 2-day delivery ·
                        94% reliability

                    </p>

                    <div
                        style="
                        color:#159b77;
                        font-weight:800;
                        font-size:9px;
                        margin-top:10px;
                        ">

                        Potential saving:
                        ₹42,800

                    </div>

                </div>


                <button
                    class="btn btn-primary"
                    style="width:100%;margin-top:13px"
                    onclick="acceptAIPlan()">

                    <i class="fa-solid fa-wand-magic-sparkles"></i>

                    Accept AI Plan

                </button>

            </div>

        </div>


        ${aiBanner()}


        <div
            class="card panel"
            style="margin-top:17px">

            <div class="panel-header">

                <div>

                    <div class="panel-title">
                        Supplier Decision Matrix
                    </div>

                    <div class="panel-subtitle">
                        Example: Cement requirement · 500 bags
                    </div>

                </div>

            </div>


            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Supplier</th>
                            <th>Price</th>
                            <th>Delivery</th>
                            <th>Reliability</th>
                            <th>AI Score</th>
                            <th>Recommendation</th>

                        </tr>

                    </thead>


                    <tbody>

                        <tr>

                            <td>
                                <strong>
                                    BuildMart Supplies
                                </strong>
                            </td>

                            <td>
                                ₹390
                            </td>

                            <td>
                                2 Days
                            </td>

                            <td>
                                94%
                            </td>

                            <td>
                                <strong style="color:#18a67d">
                                    91
                                </strong>
                            </td>

                            <td>
                                <span class="status status-success">
                                    Best Match
                                </span>
                            </td>

                        </tr>


                        <tr>

                            <td>
                                <strong>
                                    MetroBuild Traders
                                </strong>
                            </td>

                            <td>
                                ₹375
                            </td>

                            <td>
                                8 Days
                            </td>

                            <td>
                                78%
                            </td>

                            <td>
                                <strong>
                                    74
                                </strong>
                            </td>

                            <td>
                                <span class="status status-warning">
                                    Schedule Risk
                                </span>
                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    `;

}


/* =====================================================
   AI INSIGHTS
===================================================== */

function renderAIInsights() {

    pageContent.innerHTML = `

        ${pageHeader(
            "AI INTELLIGENCE",
            "AI Insights",
            "Explainable recommendations generated from your project, supplier and inventory data",
            "Run AI Analysis",
            "runAIAnalysis()"
        )}


        <div class="full-grid">


            ${insightCard(
                "OPPORTUNITY",
                "Negotiate cement before ordering",
                "Today's ₹420/bag price is 6.3% above the recent average. Three suppliers can deliver within the project window.",
                "₹42,800",
                "Potential saving",
                "Compare Suppliers"
            )}


            ${insightCard(
                "RISK",
                "Steel delivery may impact schedule",
                "Historical performance suggests Supplier B has a high probability of missing the requested delivery date.",
                "68%",
                "Predicted late-delivery probability",
                "Generate Mitigation Plan"
            )}


            ${insightCard(
                "INVENTORY",
                "Order 300 cement bags",
                "220 bags are currently available. Consumption forecast indicates only 4 days of coverage.",
                "4 Days",
                "Predicted stock coverage",
                "Create Order"
            )}


            <div class="card feature-card">

                <div class="eyebrow">
                    EXPLAINABILITY
                </div>

                <div class="panel-title">
                    How BuildFlow Scores Suppliers
                </div>


                ${scoreBar("Price", 30)}

                ${scoreBar("Delivery", 25)}

                ${scoreBar("Reliability", 20)}

                ${scoreBar("Quality", 15)}

                ${scoreBar("Response", 10)}

            </div>

        </div>

    `;

}


function insightCard(
    eyebrow,
    title,
    description,
    metric,
    metricDescription,
    button
) {

    return `

        <div class="card feature-card">

            <div class="eyebrow">
                ${eyebrow}
            </div>

            <div class="panel-title">
                ${title}
            </div>

            <p class="feature-description">
                ${description}
            </p>

            <div class="metric-large">
                ${metric}
            </div>

            <p class="feature-description">
                ${metricDescription}
            </p>

            <button
                class="btn btn-secondary"
                style="margin-top:15px"
                onclick="showToast('${button} opened')">

                ${button}

            </button>

        </div>

    `;
}


/* =====================================================
   SCORE BAR
===================================================== */

function scoreBar(label, value) {

    return `

        <div class="progress-row">

            <label>
                ${label}
            </label>

            <div class="progress">

                <span style="width:${value}%"></span>

            </div>

            <b>
                ${value}%
            </b>

        </div>

    `;
}


/* =====================================================
   PRICE INTELLIGENCE
===================================================== */

function renderPriceIntelligence() {

    pageContent.innerHTML = `

        ${pageHeader(
            "MARKET DATA",
            "Price Intelligence",
            "Track historical prices and identify unusual market movements",
            "Add Price",
            "showToast('Price entry form opened')"
        )}


        <div class="full-grid">


            <div class="card feature-card">

                <div class="eyebrow">
                    CEMENT · OPC 53
                </div>

                <div class="panel-title">
                    Current Market Price
                </div>

                <div class="metric-large">
                    ₹420
                    <small style="font-size:11px;color:#8b95a3">
                        / bag
                    </small>
                </div>

                <p class="feature-description">

                    <span class="trend-down">
                        ↑ 6.3%
                    </span>

                    above 30-day average · ₹395

                </p>


                <div class="chart-container" style="height:170px">

                    <svg
                        class="chart-svg"
                        viewBox="0 0 600 170"
                        preserveAspectRatio="none">

                        <line
                            x1="10"
                            y1="30"
                            x2="590"
                            y2="30"
                            class="chart-grid"/>

                        <line
                            x1="10"
                            y1="85"
                            x2="590"
                            y2="85"
                            class="chart-grid"/>

                        <line
                            x1="10"
                            y1="140"
                            x2="590"
                            y2="140"
                            class="chart-grid"/>


                        <path
                            d="
                            M10 115
                            L105 96
                            L200 105
                            L295 83
                            L390 92
                            L485 76
                            L590 40"
                            class="chart-line">
                        </path>

                    </svg>

                </div>

            </div>


            <div class="card feature-card">

                <div class="eyebrow">
                    AI MARKET SIGNAL
                </div>

                <div class="panel-title">
                    Wait or Negotiate?
                </div>

                <p
                    class="feature-description"
                    style="margin-top:10px">

                    Current market movement suggests the price
                    is temporarily elevated.

                    BuildFlow recommends requesting a
                    3–5% bulk discount from your top-rated supplier
                    before placing the order.

                </p>


                <div style="margin-top:20px;display:flex;gap:8px">

                    <button
                        class="btn btn-primary"
                        onclick="showToast('RFQ sent to 3 suppliers')">

                        Request Quotes

                    </button>

                    <button
                        class="btn btn-secondary"
                        onclick="showToast('Price history opened')">

                        View History

                    </button>

                </div>

            </div>

        </div>

    `;

}


/* =====================================================
   DELAY PREDICTOR
===================================================== */

function renderDelayPredictor() {

    pageContent.innerHTML = `

        ${pageHeader(
            "RISK ENGINE",
            "Project Delay Predictor",
            "Dependency-aware forecast of material delays and project impact",
            "Run Forecast",
            "runAIAnalysis()"
        )}


        <div class="kpi-grid">

            ${kpi(
                "PROJECT DELAY RISK",
                "18%",
                "Low",
                "current probability",
                "fa-clock",
                "green"
            )}

            ${kpi(
                "EST. BUFFER",
                "6 Days",
                "",
                "schedule float",
                "fa-calendar",
                "purple"
            )}

            ${kpi(
                "HIGH-RISK ORDERS",
                "2",
                "Action",
                "need attention",
                "fa-triangle-exclamation",
                "red"
            )}

            ${kpi(
                "AI CONFIDENCE",
                "91%",
                "High",
                "model confidence",
                "fa-brain",
                "blue"
            )}

        </div>


        <div class="card panel table-card">

            <div class="panel-header">

                <div>

                    <div class="panel-title">
                        Dependency Risk Map
                    </div>

                    <div class="panel-subtitle">
                        Skyline Residency · Next 30 days
                    </div>

                </div>

                <span class="status status-success">
                    PROJECT ON TRACK
                </span>

            </div>


            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>Material</th>
                            <th>Expected</th>
                            <th>Reliability</th>
                            <th>Schedule Impact</th>
                            <th>AI Action</th>

                        </tr>

                    </thead>


                    <tbody>

                        <tr>

                            <td>
                                <div class="material">
                                    <div class="material-icon">
                                        <i class="fa-solid fa-layer-group"></i>
                                    </div>
                                    TMT Steel
                                </div>
                            </td>

                            <td>
                                30 Aug
                            </td>

                            <td>
                                78%
                            </td>

                            <td>
                                <span class="status status-danger">
                                    5–7 Days
                                </span>
                            </td>

                            <td>
                                <button
                                    class="text-button"
                                    onclick="showToast('Alternative supplier recommended')">

                                    Mitigate →

                                </button>
                            </td>

                        </tr>


                        <tr>

                            <td>
                                <div class="material">

                                    <div class="material-icon">
                                        <i class="fa-solid fa-bolt"></i>
                                    </div>

                                    Electrical

                                </div>
                            </td>

                            <td>
                                4 Sep
                            </td>

                            <td>
                                82%
                            </td>

                            <td>
                                <span class="status status-warning">
                                    3–4 Days
                                </span>
                            </td>

                            <td>
                                <button
                                    class="text-button"
                                    onclick="showToast('Expedited delivery requested')">

                                    Expedite →

                                </button>
                            </td>

                        </tr>


                        <tr>

                            <td>

                                <div class="material">

                                    <div class="material-icon">
                                        <i class="fa-solid fa-table-cells-large"></i>
                                    </div>

                                    Tiles

                                </div>

                            </td>

                            <td>
                                8 Sep
                            </td>

                            <td>
                                91%
                            </td>

                            <td>
                                <span class="status status-success">
                                    Low
                                </span>
                            </td>

                            <td>

                                <button
                                    class="text-button"
                                    onclick="showToast('Order will continue to be monitored')">

                                    Monitor →

                                </button>

                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    `;

}


/* =====================================================
   PURCHASE ORDERS
===================================================== */

function renderPurchaseOrders() {

    pageContent.innerHTML = `

        ${pageHeader(
            "OPERATIONS",
            "Purchase Orders",
            "Track orders from approval through delivery and invoice",
            "Create PO",
            "openProcurementModal()"
        )}


        <div class="card panel">

            <div class="tabs">

                <button class="tab active">
                    All Orders
                </button>

                <button class="tab">
                    Pending Approval
                </button>

                <button class="tab">
                    In Transit
                </button>

                <button class="tab">
                    Delivered
                </button>

            </div>


            <div class="table-wrapper">

                <table class="data-table">

                    <thead>

                        <tr>

                            <th>PO Number</th>
                            <th>Supplier</th>
                            <th>Material</th>
                            <th>Value</th>
                            <th>Delivery</th>
                            <th>Status</th>

                        </tr>

                    </thead>


                    <tbody>

                        ${purchaseOrder(
                            "#BF-2408",
                            "BuildMart Supplies",
                            "Cement · 300 Bags",
                            "₹1.26L",
                            "28 Aug",
                            "In Transit",
                            "status-success"
                        )}

                        ${purchaseOrder(
                            "#BF-2407",
                            "Shree Infra Materials",
                            "TMT · 18.5 MT",
                            "₹8.72L",
                            "30 Aug",
                            "At Risk",
                            "status-danger"
                        )}

                        ${purchaseOrder(
                            "#BF-2406",
                            "MetroBuild Traders",
                            "Bricks · 10,000 pcs",
                            "₹1.05L",
                            "26 Aug",
                            "Delivered",
                            "status-success"
                        )}

                        ${purchaseOrder(
                            "#BF-2405",
                            "Apex Construction Hub",
                            "Electrical",
                            "₹2.14L",
                            "4 Sep",
                            "Approved",
                            "status-warning"
                        )}

                    </tbody>

                </table>

            </div>

        </div>

    `;

}


function purchaseOrder(
    number,
    supplier,
    material,
    value,
    delivery,
    status,
    statusClass
) {

    return `

        <tr>

            <td>
                <strong>${number}</strong>
            </td>

            <td>
                ${supplier}
            </td>

            <td>
                ${material}
            </td>

            <td>
                ${value}
            </td>

            <td>
                ${delivery}
            </td>

            <td>

                <span class="status ${statusClass}">
                    ${status}
                </span>

            </td>

        </tr>

    `;
}


/* =====================================================
   MODAL - PROCUREMENT
===================================================== */

function openProcurementModal() {

    openModal(`

        <div class="eyebrow">
            AI PROCUREMENT AGENT
        </div>

        <h2>
            Create Procurement Requirement
        </h2>

        <p class="modal-description">

            Tell BuildFlow what you need.
            The AI engine will compare inventory,
            suppliers, price and delivery risk.

        </p>


        <div class="form-grid">


            <div class="form-group">

                <label>
                    PROJECT
                </label>

                <select class="form-control">

                    <option>
                        Skyline Residency
                    </option>

                    <option>
                        GreenVista Towers
                    </option>

                    <option>
                        Aarav Heights
                    </option>

                </select>

            </div>


            <div class="form-group">

                <label>
                    MATERIAL
                </label>

                <select
                    class="form-control"
                    id="procurementMaterial">

                    <option>
                        Cement
                    </option>

                    <option>
                        TMT Steel
                    </option>

                    <option>
                        Bricks
                    </option>

                    <option>
                        Electrical
                    </option>

                    <option>
                        Tiles
                    </option>

                </select>

            </div>


            <div class="form-group">

                <label>
                    QUANTITY
                </label>

                <input
                    class="form-control"
                    value="300">

            </div>


            <div class="form-group">

                <label>
                    UNIT
                </label>

                <select class="form-control">

                    <option>
                        Bags
                    </option>

                    <option>
                        MT
                    </option>

                    <option>
                        Pieces
                    </option>

                    <option>
                        Sq Ft
                    </option>

                </select>

            </div>


            <div class="form-group">

                <label>
                    NEED BY
                </label>

                <input
                    type="date"
                    class="form-control"
                    value="2026-09-01">

            </div>


            <div class="form-group">

                <label>
                    PRIORITY
                </label>

                <select class="form-control">

                    <option>
                        High — Protect Schedule
                    </option>

                    <option>
                        Normal
                    </option>

                </select>

            </div>

        </div>


        <div class="modal-actions">

            <button
                class="btn btn-secondary"
                onclick="closeModal()">

                Cancel

            </button>

            <button
                class="btn btn-primary"
                onclick="generateAIPlan()">

                <i class="fa-solid fa-wand-magic-sparkles"></i>

                Generate AI Plan

            </button>

        </div>

    `);

}


/* =====================================================
   MODAL - PROJECT
===================================================== */

function openProjectModal() {

    openModal(`

        <div class="eyebrow">
            PROJECT MANAGEMENT
        </div>

        <h2>
            Create New Project
        </h2>

        <p class="modal-description">
            Create a project and start tracking
            procurement, inventory and supplier performance.
        </p>


        <div class="form-grid">


            <div class="form-group">

                <label>
                    PROJECT NAME
                </label>

                <input
                    class="form-control"
                    placeholder="Lakeview Residency">

            </div>


            <div class="form-group">

                <label>
                    PROJECT TYPE
                </label>

                <select class="form-control">

                    <option>
                        Residential
                    </option>

                    <option>
                        Commercial
                    </option>

                    <option>
                        Interior
                    </option>

                </select>

            </div>


            <div class="form-group">

                <label>
                    BUDGET
                </label>

                <input
                    class="form-control"
                    placeholder="₹5,00,00,000">

            </div>


            <div class="form-group">

                <label>
                    LOCATION
                </label>

                <input
                    class="form-control"
                    placeholder="Pune">

            </div>

        </div>


        <div class="modal-actions">

            <button
                class="btn btn-secondary"
                onclick="closeModal()">

                Cancel

            </button>

            <button
                class="btn btn-primary"
                onclick="createProject()">

                Create Project

            </button>

        </div>

    `);

}


/* =====================================================
   MODAL - SUPPLIER
===================================================== */

function openSupplierModal() {

    openModal(`

        <div class="eyebrow">
            SUPPLIER NETWORK
        </div>

        <h2>
            Add Supplier
        </h2>

        <p class="modal-description">

            Add a supplier to your business network.
            BuildFlow will automatically score performance
            as transactions are recorded.

        </p>


        <div class="form-grid">


            <div class="form-group">

                <label>
                    SUPPLIER NAME
                </label>

                <input
                    class="form-control"
                    placeholder="Company Name">

            </div>


            <div class="form-group">

                <label>
                    CONTACT
                </label>

                <input
                    class="form-control"
                    placeholder="Phone / Email">

            </div>


            <div class="form-group">

                <label>
                    MATERIAL CATEGORIES
                </label>

                <input
                    class="form-control"
                    placeholder="Cement, Steel">

            </div>


            <div class="form-group">

                <label>
                    CITY
                </label>

                <input
                    class="form-control"
                    placeholder="Pune">

            </div>

        </div>


        <div class="modal-actions">

            <button
                class="btn btn-secondary"
                onclick="closeModal()">

                Cancel

            </button>

            <button
                class="btn btn-primary"
                onclick="addSupplier()">

                Add Supplier

            </button>

        </div>

    `);

}


/* =====================================================
   ACTIONS
===================================================== */

function generateAIPlan() {

    closeModal();

    showToast(
        "AI procurement plan generated successfully.",
        "AI Recommendation"
    );

    setTimeout(() => {

        navigate("procurement");

    }, 800);

}


function acceptAIPlan() {

    showToast(
        "Purchase order draft created from AI recommendation.",
        "AI Plan Accepted"
    );

}


function createProject() {

    closeModal();

    showToast(
        "Project created successfully.",
        "Project Created"
    );

}


function addSupplier() {

    closeModal();

    showToast(
        "Supplier added to your network.",
        "Supplier Added"
    );

}


function runAIAnalysis() {

    showToast(
        "BuildFlow AI is analyzing procurement data...",
        "AI Analysis"
    );

    setTimeout(() => {

        showToast(
            "Analysis complete. 4 new insights found.",
            "AI Analysis Complete"
        );

    }, 1800);

}


/* =====================================================
   NOTIFICATIONS
===================================================== */

function showNotificationPanel() {

    openModal(`

        <div class="eyebrow">
            NOTIFICATIONS
        </div>

        <h2>
            AI Alerts & Updates
        </h2>


        <div style="margin-top:18px">

            ${alert(
                "fa-indian-rupee-sign",
                "orange",
                "Cement price increased",
                "Current market price is 6.3% above average."
            )}

            <br>

            ${alert(
                "fa-triangle-exclamation",
                "red",
                "Steel delivery risk",
                "Supplier reliability has decreased this month."
            )}

            <br>

            ${alert(
                "fa-wand-magic-sparkles",
                "purple",
                "AI recommendation ready",
                "Potential saving of ₹42,800 identified."
            )}

        </div>

    `);

}


/* =====================================================
   SEARCH
===================================================== */

const search =
    document.getElementById("globalSearch");


search.addEventListener(
    "keydown",
    function (event) {

        if (event.key !== "Enter") {
            return;
        }

        const query =
            search.value.trim();

        if (!query) {
            return;
        }

        showToast(
            `Searching BuildFlow for "${query}"`,
            "Search"
        );

        search.value = "";

    }
);


/* =====================================================
   CTRL + K
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();

            search.focus();

        }

    }
);


/* =====================================================
   NAVIGATION
===================================================== */

const pages = {

    dashboard: renderDashboard,

    projects: renderProjects,

    procurement: renderProcurement,

    inventory: renderInventory,

    suppliers: renderSuppliers,

    "purchase-orders":
        renderPurchaseOrders,

    "ai-insights":
        renderAIInsights,

    "price-intelligence":
        renderPriceIntelligence,

    "delay-predictor":
        renderDelayPredictor

};


function navigate(page) {

    if (!pages[page]) {
        return;
    }


    document
        .querySelectorAll(".nav-item[data-page]")
        .forEach(item => {

            item.classList.toggle(
                "active",
                item.dataset.page === page
            );

        });


    pages[page]();


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });


    sidebar.classList.remove("mobile-open");

}


/* =====================================================
   NAV BUTTONS
===================================================== */

document
    .querySelectorAll(".nav-item[data-page]")
    .forEach(item => {

        item.addEventListener(
            "click",
            function () {

                navigate(
                    this.dataset.page
                );

            }
        );

    });


/* =====================================================
   START APPLICATION
===================================================== */

navigate("dashboard");