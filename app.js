// ==========================================================================
// NKR TAILOR CORE WORKFLOW ENGINE (CREDENTIALS VERIFICATION & STORAGE)
// ==========================================================================

// --- MOCK DATABASE INITIALIZER ---
const DEFAULT_TAILORS = [
    {
        id: 'tailor_1',
        name: 'Master Ram Lal',
        shopName: 'NKR Tailoring Hub',
        rating: 4.8,
        specialties: ['Shirt', 'Pants', 'Kurta'],
        rates: { Shirt: 450, Pants: 500, Suit: 3500, Kurta: 800 },
        capacity: 5,
        location: 'Noida',
        status: 'Verified',
        password: 'tailor123'
    },
    {
        id: 'tailor_2',
        name: 'Master Mohammad Shafi',
        shopName: 'Heritage Royal Tailors',
        rating: 4.9,
        specialties: ['Suit', 'Shirt', 'Pants', 'Kurta'],
        rates: { Shirt: 600, Pants: 700, Suit: 4500, Kurta: 1200 },
        capacity: 8,
        location: 'Delhi',
        status: 'Verified',
        password: 'tailor123'
    },
    {
        id: 'tailor_3',
        name: 'Mrs. Sunita Verma',
        shopName: 'Sunita Bridal & Designer Studio',
        rating: 4.7,
        specialties: ['Blouse', 'Lehenga'],
        rates: { Blouse: 750, Lehenga: 3000 },
        capacity: 4,
        location: 'Bengaluru',
        status: 'Verified',
        password: 'tailor123'
    },
    {
        id: 'tailor_4',
        name: 'Master Anthony Gonsalves',
        shopName: 'Anthony\'s Modern Fits',
        rating: 4.6,
        specialties: ['Suit', 'Pants', 'Shirt'],
        rates: { Shirt: 500, Pants: 550, Suit: 3800 },
        capacity: 6,
        location: 'Mumbai',
        status: 'Pending Verification',
        password: 'tailor123'
    }
];

const DEFAULT_MEASUREMENTS = [
    {
        id: 'meas_1',
        label: 'Rahul - Slim Fit Shirt',
        category: 'Shirt',
        details: { Neck: '15.5', Chest: '39.5', Sleeve: '25.0', Shoulder: '18.0', Length: '29.5' },
        history: [
            { timestamp: '2026-07-01 10:15', actor: 'Rahul Sharma', role: 'Customer', action: 'Created profile' }
        ]
    },
    {
        id: 'meas_2',
        label: 'Rahul - Regular Trousers',
        category: 'Pants',
        details: { Waist: '33.0', Hip: '40.0', Inseam: '31.5', Outseam: '41.0', Thigh: '23.0' },
        history: [
            { timestamp: '2026-07-02 11:30', actor: 'Rahul Sharma', role: 'Customer', action: 'Created profile' }
        ]
    },
    {
        id: 'meas_3',
        label: 'Father - Classic Kurta',
        category: 'Kurta',
        details: { Neck: '16.5', Chest: '42.0', Sleeve: '24.5', Shoulder: '19.5', Length: '38.0' },
        history: [
            { timestamp: '2026-07-03 14:00', actor: 'Rahul Sharma', role: 'Customer', action: 'Created profile' }
        ]
    }
];

const DEFAULT_ORDERS = [
    {
        id: 'ORD-8712',
        customerName: 'Rahul Sharma',
        customerPhone: '+91 98765 43210',
        tailorId: 'tailor_1',
        tailorName: 'Master Ram Lal',
        shopName: 'NKR Tailoring Hub',
        garmentType: 'Shirt',
        specs: { Collar: 'Spread Collar', Cuff: 'Double Button Mitered', Pocket: '1 Front Left Pocket', Fit: 'Slim Fit' },
        measurementLabel: 'Rahul - Slim Fit Shirt',
        measurementDetails: { Neck: '15.5', Chest: '39.5', Sleeve: '25.0', Shoulder: '18.0', Length: '29.5' },
        fabricMethod: 'courier',
        stage: 'cutting', 
        price: 500,
        orderDate: '2026-07-01',
        deliveryDate: '2026-07-11',
        fabricImage: 'mock_fabric_design.png'
    },
    {
        id: 'ORD-5431',
        customerName: 'Rahul Sharma',
        customerPhone: '+91 98765 43210',
        tailorId: 'tailor_1',
        tailorName: 'Master Ram Lal',
        shopName: 'NKR Tailoring Hub',
        garmentType: 'Kurta',
        specs: { Neck: 'Classic Nehru Collar', Placket: 'Concealed Button Placket', Pocket: '2 Side Concealed Pockets', Fit: 'Traditional Comfort Fit' },
        measurementLabel: 'Father - Classic Kurta',
        measurementDetails: { Neck: '16.5', Chest: '42.0', Sleeve: '24.5', Shoulder: '19.5', Length: '38.0' },
        fabricMethod: 'self',
        stage: 'review',
        price: 800,
        orderDate: '2026-07-03',
        deliveryDate: '2026-07-13',
        fabricImage: 'mock_fabric_design.png'
    }
];

const DEFAULT_BLOCKED_DATES = ['2026-07-11'];

// --- APP STATE INITIALIZATION ---
let tailors = JSON.parse(localStorage.getItem('tm_tailors')) || DEFAULT_TAILORS;
let measurements = JSON.parse(localStorage.getItem('tm_measurements')) || DEFAULT_MEASUREMENTS;
let orders = JSON.parse(localStorage.getItem('tm_orders')) || DEFAULT_ORDERS;
let blockedDates = JSON.parse(localStorage.getItem('tm_blocked_dates')) || DEFAULT_BLOCKED_DATES;

function saveStateToLocalStorage() {
    localStorage.setItem('tm_tailors', JSON.stringify(tailors));
    localStorage.setItem('tm_measurements', JSON.stringify(measurements));
    localStorage.setItem('tm_orders', JSON.stringify(orders));
    localStorage.setItem('tm_blocked_dates', JSON.stringify(blockedDates));
}

let activeTailorId = 'tailor_1';

// --- DATA STRUCTURE SPECS MAP ---
const STYLE_SPECS = {
    Shirt: [
        { label: 'Collar Style', id: 'collar', options: ['Spread Collar', 'Mandarin (Chinese) Collar', 'Button-Down Collar', 'Classic Point'] },
        { label: 'Cuff Design', id: 'cuff', options: ['Single Button Rounded', 'Double Button Mitered', 'French Cuff', 'No Cuff'] },
        { label: 'Pocket Option', id: 'pocket', options: ['No Pocket', '1 Front Left Pocket', '2 Flap Pockets'] },
        { label: 'Fitting Preference', id: 'fit', options: ['Super Slim Fit', 'Slim Fit', 'Regular Classic Fit', 'Loose Comfort Fit'] }
    ],
    Pants: [
        { label: 'Front Style', id: 'front', options: ['Flat Front (No Pleats)', 'Single Pleat', 'Double Pleat'] },
        { label: 'Pocket Cut', id: 'pocket_cut', options: ['Slanted Side Pockets', 'Straight Vertical Pockets'] },
        { label: 'Bottom Hem', id: 'hem', options: ['Plain Folded Hem', 'Cuffed Bottom (1.5 inch)'] },
        { label: 'Belt Loops', id: 'loops', options: ['Standard Belt Loops', 'Extended Tab Adjuster'] }
    ],
    Kurta: [
        { label: 'Neck Style', id: 'neck', options: ['Classic Nehru Collar', 'Round Neck Collarless', 'V-Neck Styling'] },
        { label: 'Placket Styling', id: 'placket', options: ['Concealed Button Placket', 'Contrast Border Placket', 'Zipper Opening'] },
        { label: 'Pocket Type', id: 'k_pocket', options: ['2 Side Concealed Pockets', '1 Chest Pocket + Side Pockets'] },
        { label: 'Fit Profile', id: 'k_fit', options: ['Slim Fit Kurta', 'Traditional Comfort Fit'] }
    ],
    Blouse: [
        { label: 'Neckline Front', id: 'front_neck', options: ['Sweetheart Neck', 'Broad Queen Anne', 'Boat Neckline', 'High Halter Neck'] },
        { label: 'Back Style', id: 'back_neck', options: ['Deep Back U-Shape', 'Square Back Cutout', 'Closed Back Sheer'] },
        { label: 'Padding', id: 'padding', options: ['Padded Cups Included', 'Non-Padded Linings'] },
        { label: 'Opening Location', id: 'open_loc', options: ['Back Hook Hook-Eye', 'Front Hook Hook-Eye'] }
    ],
    Lehenga: [
        { label: 'Skirt Panel Count (Kali)', id: 'panels', options: ['8 panels (Simple)', '12 panels (Medium Flare)', '16 panels (High Flare)'] },
        { label: 'Waist Style', id: 'waist_style', options: ['Dori Latkan Tie-Up', 'Clean Belt with Hook'] },
        { label: 'Skirt Hem Border', id: 'hem_border', options: ['Heavy Zardozi/Embroidery Patch', 'Minimal Satin Lining Border'] }
    ]
};

const MEASUREMENT_FIELDS = {
    Shirt: ['Neck', 'Chest', 'Sleeve', 'Shoulder', 'Length'],
    Pants: ['Waist', 'Hip', 'Inseam', 'Outseam', 'Thigh'],
    Kurta: ['Neck', 'Chest', 'Sleeve', 'Shoulder', 'Length', 'Waist'],
    Blouse: ['Bust', 'Underbust', 'Shoulder', 'SleeveLength', 'FrontNeckDepth', 'BackNeckDepth'],
    Lehenga: ['Waist', 'Hip', 'SkirtLength', 'FlareCircumference']
};

const MEASUREMENT_HELP = {
    Neck: { title: 'Neck Measurement', desc: 'Wrap tape around neck just below Adam\'s apple. Keep one finger inside for comfort.' },
    Chest: { title: 'Chest / Bust Measurement', desc: 'Measure fullest part of chest/bust, keeping tape horizontal.' },
    Bust: { title: 'Full Bust Size', desc: 'Measure fullest part of chest/bust, keeping tape horizontal.' },
    Sleeve: { title: 'Sleeve Length', desc: 'Measure from shoulder tip point down along arm side to wrist bone.' },
    Shoulder: { title: 'Shoulder Width', desc: 'Measure from one outer shoulder tip joint across back to other shoulder tip joint.' },
    Length: { title: 'Garment Length', desc: 'Measure from top seam of shoulder straight down to desired hem.' },
    Waist: { title: 'Waist Size', desc: 'Measure around natural waistline, where you normally wear trousers.' },
    Hip: { title: 'Hip Size', desc: 'Measure around fullest portion of hips, keeping tape parallel to floor.' },
    Inseam: { title: 'Inseam Length', desc: 'Measure from lowest point of crotch seam down inside leg to ankle bone.' },
    Outseam: { title: 'Outseam Length', desc: 'Measure from top of waistband down outside leg line to shoe sole.' },
    Thigh: { title: 'Thigh Width', desc: 'Measure around thickest part of thigh, just below crotch.' },
    Underbust: { title: 'Underbust Size', desc: 'Wrap tape tightly directly below bust line around ribcage.' },
    SleeveLength: { title: 'Sleeve Length (Blouse)', desc: 'Measure from shoulder tip down to where you want the sleeve hem.' },
    FrontNeckDepth: { title: 'Front Neck Depth', desc: 'Measure diagonally from shoulder seam to lowest point of front neckline.' },
    BackNeckDepth: { title: 'Back Neck Depth', desc: 'Measure diagonally from shoulder seam to lowest point of back neckline.' },
    SkirtLength: { title: 'Skirt Length (Lehenga)', desc: 'Measure from waistline down to floor wearing heels.' },
    FlareCircumference: { title: 'Desired Flare', desc: 'Approximate width for skirt flare flare.' }
};

const AI_SUGGESTIONS = {
    formal: [
        {
            title: "Classic Business Fit",
            desc: "Ideal for corporate shirts and trousers. Uses crisp structural lines.",
            specs: { Collar: "Classic Point", Cuff: "Double Button Mitered", Pocket: "1 Front Left Pocket", Fit: "Slim Fit" }
        }
    ],
    festive: [
        {
            title: "Golden Aura Wedding Blouse",
            desc: "Ideal for silk/brocade fabric. Accents heavy neckline and custom pads.",
            specs: { Neckline: "Sweetheart Neck", Back: "Deep Back U-Shape", Padding: "Padded Cups Included", Opening: "Back Hook Hook-Eye" }
        }
    ],
    authentic: [
        {
            title: "Bespoke Heritage Cuts",
            desc: "Handcrafted traditional alignments, comfortable loose sleeves.",
            specs: { Neck: "Classic Nehru Collar", Placket: "Concealed Button Placket", Pocket: "2 Side Concealed Pockets", Fit: "Traditional Comfort Fit" }
        }
    ],
    normal: [
        {
            title: "Everyday Classic",
            desc: "Casual, relaxed fits with light stitching lines.",
            specs: { Collar: "Spread Collar", Cuff: "Single Button Rounded", Pocket: "No Pocket", Fit: "Regular Classic Fit" }
        }
    ]
};

// --- DOM ELEMENT SELECTIONS ---
const portalSections = document.querySelectorAll('.portal-section');
const currentUserDisplayName = document.getElementById('currentUserDisplayName');
const currentUserDisplayRole = document.getElementById('currentUserDisplayRole');
const btnBackToPortal = document.getElementById('btnBackToPortal');
const headerHomeLogo = document.getElementById('headerHomeLogo');

// Landing DOM
const goToCustomerPortalBtn = document.getElementById('goToCustomerPortalBtn');
const openTailorRegisterBtn = document.getElementById('openTailorRegisterBtn');
const openTailorLoginBtn = document.getElementById('openTailorLoginBtn');
const goToAdminPortalBtn = document.getElementById('goToAdminPortalBtn');

// Credentials login modals
const customerLoginModal = document.getElementById('customerLoginModal');
const closeCustLoginModal = document.getElementById('closeCustLoginModal');
const customerLoginForm = document.getElementById('customerLoginForm');
const custUsernameInput = document.getElementById('custUsername');
const custPasswordInput = document.getElementById('custPassword');

const adminLoginModal = document.getElementById('adminLoginModal');
const closeAdminLoginModal = document.getElementById('closeAdminLoginModal');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminUsernameInput = document.getElementById('adminUsername');
const adminPasswordInput = document.getElementById('adminPassword');

// Registration Modals
const tailorRegisterModal = document.getElementById('tailorRegisterModal');
const closeRegisterModal = document.getElementById('closeRegisterModal');
const cancelRegisterBtn = document.getElementById('cancelRegisterBtn');
const tailorRegisterForm = document.getElementById('tailorRegisterForm');

// Login Modals
const tailorLoginModal = document.getElementById('tailorLoginModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const loginTailorSelect = document.getElementById('loginTailorSelect');
const tailorLoginForm = document.getElementById('tailorLoginForm');
const loginTailorPasswordInput = document.getElementById('loginTailorPassword');

// Customer directory DOM
const tailorsContainer = document.getElementById('tailorsContainer');
const locationFilter = document.getElementById('location-filter');
const specialtyFilter = document.getElementById('specialty-filter');
const measurementProfilesContainer = document.getElementById('measurementProfilesContainer');
const customerOrdersContainer = document.getElementById('customerOrdersContainer');
const openNewMeasurementModalBtn = document.getElementById('openNewMeasurementModal');
const customerCapacityBanner = document.getElementById('customerCapacityBanner');

// Tailor Dashboard DOM
const tailorShopNameLabel = document.getElementById('tailorShopName');
const tailorOwnerNameLabel = document.getElementById('tailorOwnerName');
const cardsReview = document.getElementById('cards-review');
const cardsFabric = document.getElementById('cards-fabric');
const cardsCutting = document.getElementById('cards-cutting');
const cardsStitching = document.getElementById('cards-stitching');
const cardsReady = document.getElementById('cards-ready');
const tailorActiveCount = document.getElementById('tailorActiveCount');
const searchClientDbInput = document.getElementById('searchClientDb');
const tailorClientTableBody = document.getElementById('tailorClientTableBody');
const tailorSkillsForm = document.getElementById('tailorSkillsForm');
const tailorCapacityInput = document.getElementById('tailorCapacity');
const calendarDaysGrid = document.getElementById('calendarDaysGrid');

// Admin Panel DOM
const adminTotalTailors = document.getElementById('adminTotalTailors');
const adminTotalUsers = document.getElementById('adminTotalUsers');
const adminActiveDeliveries = document.getElementById('adminActiveDeliveries');
const adminCommissionEarned = document.getElementById('adminCommissionEarned');
const adminGlobalOrdersTable = document.getElementById('adminGlobalOrdersTable');
const adminTailorVerificationsContainer = document.getElementById('adminTailorVerificationsContainer');

// Sizing snapshot modals
const viewMeasurementsModal = document.getElementById('viewMeasurementsModal');
const closeViewMeasurementsModal = document.getElementById('closeViewMeasurementsModal');
const viewMeasurementTitle = document.getElementById('viewMeasurementTitle');
const viewMeasurementSub = document.getElementById('viewMeasurementSub');
const viewMeasurementTableContainer = document.getElementById('viewMeasurementTableContainer');
const toggleEditMeasurementBtn = document.getElementById('toggleEditMeasurementBtn');
const viewMeasurementEditForm = document.getElementById('viewMeasurementEditForm');
const editMeasurementProfileId = document.getElementById('editMeasurementProfileId');
const editMeasurementActions = document.getElementById('editMeasurementActions');
const cancelEditMeasurementBtn = document.getElementById('cancelEditMeasurementBtn');
const auditHistoryTimeline = document.getElementById('auditHistoryTimeline');

// Order Booking Modal DOM
const orderBookingModal = document.getElementById('orderBookingModal');
const closeOrderModal = document.getElementById('closeOrderModal');
const cancelOrderModal = document.getElementById('cancelOrderModal');
const orderPlacementForm = document.getElementById('orderPlacementForm');
const orderTargetTailorId = document.getElementById('orderTargetTailorId');
const modalTailorTitle = document.getElementById('modalTailorTitle');
const orderGarmentTypeSelect = document.getElementById('orderGarmentType');
const customizerSpecsGrid = document.getElementById('customizerSpecsGrid');
const orderMeasurementProfileSelect = document.getElementById('orderMeasurementProfileSelect');
const selectedMeasurementPreview = document.getElementById('selectedMeasurementPreview');
const orderQuickAddMeasurementBtn = document.getElementById('orderQuickAddMeasurementBtn');
const orderAppointmentDateInput = document.getElementById('orderAppointmentDate');
const tailorBusyWarningBanner = document.getElementById('tailorBusyWarningBanner');
const fabricPhoto = document.getElementById('fabricPhoto');
const fabricPreviewThumbBox = document.getElementById('fabricPreviewThumbBox');
const fabricPreviewThumb = document.getElementById('fabricPreviewThumb');

// Pricing inside booking
const priceSummaryBase = document.getElementById('priceSummaryBase');
const priceSummaryLogistics = document.getElementById('priceSummaryLogistics');
const priceSummaryTotal = document.getElementById('priceSummaryTotal');

// Sizing manually creator modal
const newMeasurementModal = document.getElementById('newMeasurementModal');
const closeMeasurementModal = document.getElementById('closeMeasurementModal');
const cancelMeasurementModal = document.getElementById('cancelMeasurementModal');
const measurementCreationForm = document.getElementById('measurementCreationForm');
const measureProfileNameInput = document.getElementById('measureProfileName');
const measureApparelCategorySelect = document.getElementById('measureApparelCategory');
const measurementFormFields = document.getElementById('measurementFormFields');
const guideTipTitle = document.getElementById('guideTipTitle');
const guideTipDesc = document.getElementById('guideTipDesc');
const openScannerBtn = document.getElementById('openScannerBtn');

// AI camera body scanner modals
const bodyScannerModal = document.getElementById('bodyScannerModal');
const closeScannerModal = document.getElementById('closeScannerModal');
const startScanBtn = document.getElementById('startScanBtn');
const captureScanBtn = document.getElementById('captureScanBtn');
const scannerInstructions = document.getElementById('scannerInstructions');
const scannerLaserLine = document.getElementById('scannerLaserLine');
const scannerHeightInput = document.getElementById('scannerHeightInput');

// AI Fabric matchers modals
const openAiFabricRecommenderBtn = document.getElementById('openAiFabricRecommenderBtn');
const aiFabricModal = document.getElementById('aiFabricModal');
const closeFabricModal = document.getElementById('closeFabricModal');
const aiFabricUploadInput = document.getElementById('aiFabricUploadInput');
const aiOccasionSelect = document.getElementById('aiOccasionSelect');
const runAiFabricAnalysisBtn = document.getElementById('runAiFabricAnalysisBtn');
const aiFabricResultsBox = document.getElementById('aiFabricResultsBox');
const aiPromptMessage = document.getElementById('aiPromptMessage');
const suggestionCardsContainer = document.getElementById('suggestionCardsContainer');
const fabricUploadPreviewBox = document.getElementById('fabricUploadPreviewBox');
const fabricUploadPreview = document.getElementById('fabricUploadPreview');

// View Design Specs Modal DOM
const viewDesignSpecsModal = document.getElementById('viewDesignSpecsModal');
const closeDesignSpecsModal = document.getElementById('closeDesignSpecsModal');
const designSpecsTitle = document.getElementById('designSpecsTitle');
const designSpecsSubtitle = document.getElementById('designSpecsSubtitle');
const designSpecsImage = document.getElementById('designSpecsImage');
const designSpecsTableContainer = document.getElementById('designSpecsTableContainer');

let fabricAnalysisCache = null; 

// --- UTILS: GLOBAL START ---
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupEventListeners();
});

function initApp() {
    navigateToPortalView('onboarding-landing');
}

function navigateToPortalView(targetPortalId) {
    portalSections.forEach(s => s.classList.remove('active'));
    document.getElementById(targetPortalId).classList.add('active');

    if (targetPortalId === 'onboarding-landing') {
        btnBackToPortal.style.display = 'none';
        currentUserDisplayName.innerText = "Guest Profile";
        currentUserDisplayRole.innerText = "Unauthenticated";
    } else {
        btnBackToPortal.style.display = 'inline-block';
    }
}

function setupEventListeners() {
    // Open credentials modals
    if (goToCustomerPortalBtn) {
        goToCustomerPortalBtn.addEventListener('click', () => {
            showModal(customerLoginModal);
        });
    }

    if (goToAdminPortalBtn) {
        goToAdminPortalBtn.addEventListener('click', () => {
            showModal(adminLoginModal);
        });
    }

    if (openTailorRegisterBtn) {
        openTailorRegisterBtn.addEventListener('click', () => {
            showModal(tailorRegisterModal);
        });
    }

    if (openTailorLoginBtn) {
        openTailorLoginBtn.addEventListener('click', () => {
            populateTailorLoginSelector();
            showModal(tailorLoginModal);
        });
    }

    // Header Home / Log Out
    if (headerHomeLogo) {
        headerHomeLogo.addEventListener('click', () => {
            navigateToPortalView('onboarding-landing');
        });
    }
    if (btnBackToPortal) {
        btnBackToPortal.addEventListener('click', () => {
            navigateToPortalView('onboarding-landing');
        });
    }

    // Modal Close click listeners
    if (closeCustLoginModal) closeCustLoginModal.addEventListener('click', () => hideModal(customerLoginModal));
    if (closeAdminLoginModal) closeAdminLoginModal.addEventListener('click', () => hideModal(adminLoginModal));
    if (closeRegisterModal) closeRegisterModal.addEventListener('click', () => hideModal(tailorRegisterModal));
    if (cancelRegisterBtn) cancelRegisterBtn.addEventListener('click', () => hideModal(tailorRegisterModal));
    if (closeLoginModal) closeLoginModal.addEventListener('click', () => hideModal(tailorLoginModal));
    if (closeOrderModal) closeOrderModal.addEventListener('click', () => hideModal(orderBookingModal));
    if (cancelOrderModal) cancelOrderModal.addEventListener('click', () => hideModal(orderBookingModal));
    if (closeMeasurementModal) closeMeasurementModal.addEventListener('click', () => hideModal(newMeasurementModal));
    if (cancelMeasurementModal) cancelMeasurementModal.addEventListener('click', () => hideModal(newMeasurementModal));
    if (closeViewMeasurementsModal) {
        closeViewMeasurementsModal.addEventListener('click', () => {
            hideModal(viewMeasurementsModal);
            resetEditMeasurementFormState();
        });
    }
    if (closeScannerModal) closeScannerModal.addEventListener('click', () => hideModal(bodyScannerModal));
    if (closeFabricModal) closeFabricModal.addEventListener('click', () => hideModal(aiFabricModal));
    if (closeDesignSpecsModal) closeDesignSpecsModal.addEventListener('click', () => hideModal(viewDesignSpecsModal));

    // Customer Login Submit
    if (customerLoginForm) {
        customerLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            verifyCustomerLogin();
        });
    }

    // Admin Login Submit
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            verifyAdminLogin();
        });
    }

    // Register Form submit listener
    if (tailorRegisterForm) {
        tailorRegisterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            registerTailorSubmit();
        });
    }

    // Login Form submit listener
    if (tailorLoginForm) {
        tailorLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            tailorLoginVerifyAccess();
        });
    }

    setupSidebarTabRouting();

    // Customer filters
    if (locationFilter) {
        locationFilter.addEventListener('change', () => renderTailorsCatalog());
    }
    if (specialtyFilter) {
        specialtyFilter.addEventListener('change', () => renderTailorsCatalog());
    }

    if (openNewMeasurementModalBtn) {
        openNewMeasurementModalBtn.addEventListener('click', () => openMeasurementCreatorModal());
    }
    if (orderQuickAddMeasurementBtn) {
        orderQuickAddMeasurementBtn.addEventListener('click', () => {
            const chosenCategory = orderGarmentTypeSelect.value;
            openMeasurementCreatorModal(chosenCategory);
        });
    }
    if (openScannerBtn) {
        openScannerBtn.addEventListener('click', () => openBodyScannerModal());
    }
    if (openAiFabricRecommenderBtn) {
        openAiFabricRecommenderBtn.addEventListener('click', () => showModal(aiFabricModal));
    }

    if (measureApparelCategorySelect) {
        measureApparelCategorySelect.addEventListener('change', () => {
            buildMeasurementFormFields(measureApparelCategorySelect.value);
        });
    }

    if (measurementCreationForm) {
        measurementCreationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveNewMeasurementProfile();
        });
    }

    if (orderGarmentTypeSelect) {
        orderGarmentTypeSelect.addEventListener('change', () => {
            const tailorId = orderTargetTailorId.value;
            const garment = orderGarmentTypeSelect.value;
            buildCustomizerSpecs(garment);
            filterMeasurementProfilesSelect(garment);
            calculateOrderPricing(tailorId, garment);
        });
    }

    document.querySelectorAll('input[name="fabric_method"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const tailorId = orderTargetTailorId.value;
            const garment = orderGarmentTypeSelect.value;
            calculateOrderPricing(tailorId, garment);
        });
    });

    if (orderMeasurementProfileSelect) {
        orderMeasurementProfileSelect.addEventListener('change', () => {
            updateSelectedMeasurementPreview();
        });
    }

    if (orderPlacementForm) {
        orderPlacementForm.addEventListener('submit', (e) => {
            e.preventDefault();
            placeOrderSubmit();
        });
    }

    if (tailorSkillsForm) {
        tailorSkillsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveTailorSkills();
        });
    }

    if (searchClientDbInput) {
        searchClientDbInput.addEventListener('input', () => {
            renderTailorClientDatabase(searchClientDbInput.value);
        });
    }

    if (orderAppointmentDateInput) {
        orderAppointmentDateInput.addEventListener('change', () => validateBookingDate());
    }

    if (startScanBtn) startScanBtn.addEventListener('click', () => simulateBodyScanProcess());
    if (captureScanBtn) captureScanBtn.addEventListener('click', () => saveScannedMeasurementsToForm());

    if (aiFabricUploadInput) {
        aiFabricUploadInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    fabricUploadPreview.src = event.target.result;
                    fabricUploadPreviewBox.style.display = 'block';
                    fabricAnalysisCache = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if (fabricPhoto) {
        fabricPhoto.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    fabricPreviewThumb.src = event.target.result;
                    fabricPreviewThumbBox.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if (runAiFabricAnalysisBtn) runAiFabricAnalysisBtn.addEventListener('click', () => runAiFabricDesignAnalysis());
    if (toggleEditMeasurementBtn) toggleEditMeasurementBtn.addEventListener('click', () => enableEditMeasurementMode());
    if (cancelEditMeasurementBtn) cancelEditMeasurementBtn.addEventListener('click', () => resetEditMeasurementFormState());
    if (viewMeasurementEditForm) {
        viewMeasurementEditForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveMeasurementModifications();
        });
    }
}

// ==========================================================================
// CREDENTIAL LOGIN VALIDATIONS
// ==========================================================================

function verifyCustomerLogin() {
    const user = custUsernameInput.value.trim();
    const pass = custPasswordInput.value.trim();

    if (user === 'customer' && pass === 'customer123') {
        hideModal(customerLoginModal);
        navigateToPortalView('customer-portal');
        currentUserDisplayName.innerText = "Rahul Sharma";
        currentUserDisplayRole.innerText = "Customer";
        
        checkPlatformCapacityAlerts();
        renderTailorsCatalog();
        renderCustomerMeasurements();
        renderCustomerOrders();
    } else {
        alert("Invalid Customer Credentials! Use customer / customer123");
    }
}

function verifyAdminLogin() {
    const user = adminUsernameInput.value.trim();
    const pass = adminPasswordInput.value.trim();

    if (user === 'admin' && pass === 'admin123') {
        hideModal(adminLoginModal);
        navigateToPortalView('admin-portal');
        currentUserDisplayName.innerText = "System Administrator";
        currentUserDisplayRole.innerText = "Platform Operations";
        
        renderAdminDashboard();
    } else {
        alert("Invalid Admin Credentials! Use admin / admin123");
    }
}

function tailorLoginVerifyAccess() {
    const selectedId = loginTailorSelect.value;
    const password = loginTailorPasswordInput.value.trim();
    const tailor = tailors.find(t => t.id === selectedId);
    
    if (!tailor) return;

    // Check password matches tailor's password
    const correctPassword = tailor.password || 'tailor123';
    if (password === correctPassword) {
        activeTailorId = selectedId;
        hideModal(tailorLoginModal);
        
        navigateToPortalView('tailor-portal');
        currentUserDisplayName.innerText = tailor.name;
        currentUserDisplayRole.innerText = `Tailor Master (${tailor.shopName})`;
        
        tailorShopNameLabel.innerText = tailor.shopName;
        tailorOwnerNameLabel.innerText = tailor.name;

        document.querySelector('#tailor-portal .menu-item[data-tab="tailor-workbench"]').click();
    } else {
        alert("Invalid Workshop Password!");
    }
}

// ==========================================================================
// REGISTRATION AND DATABASE
// ==========================================================================

function registerTailorSubmit() {
    const owner = document.getElementById('regOwnerName').value;
    const shop = document.getElementById('regShopName').value;
    const city = document.getElementById('regCity').value;
    const capacity = parseInt(document.getElementById('regCapacity').value);
    const pass = document.getElementById('regPassword').value;

    const specialties = [];
    const rates = {};
    const garments = ['Shirt', 'Pants', 'Suit', 'Kurta', 'Blouse', 'Lehenga'];
    garments.forEach(garment => {
        const checkbox = document.getElementById(`reg-skill-${garment}`);
        const price = document.getElementById(`reg-price-${garment}`).value;
        if (checkbox && checkbox.checked) {
            specialties.push(garment);
            rates[garment] = parseInt(price) || 500;
        }
    });

    if (specialties.length === 0) {
        alert("Please choose at least one specialty skill garment!");
        return;
    }

    const newTailor = {
        id: 'tailor_' + Date.now(),
        name: owner,
        shopName: shop,
        rating: 5.0,
        specialties: specialties,
        rates: rates,
        capacity: capacity,
        location: city,
        status: 'Pending Verification',
        password: pass
    };

    tailors.push(newTailor);
    saveStateToLocalStorage();

    alert(`Registration Submitted successfully for ${shop}! Status: Pending Approval. Contact Admin to verify.`);
    hideModal(tailorRegisterModal);
}

function populateTailorLoginSelector() {
    loginTailorSelect.innerHTML = '';
    tailors.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t.id;
        opt.innerText = `${t.shopName} (${t.name}) - [${t.status}]`;
        loginTailorSelect.appendChild(opt);
    });
}

function checkPlatformCapacityAlerts() {
    let overloadedAny = false;
    tailors.forEach(t => {
        const activeOrdersCount = orders.filter(o => o.tailorId === t.id && o.stage !== 'completed').length;
        if (activeOrdersCount >= t.capacity) {
            overloadedAny = true;
        }
    });

    if (overloadedAny) {
        customerCapacityBanner.style.display = 'flex';
    } else {
        customerCapacityBanner.style.display = 'none';
    }
}

function getLoggedUserLabel() {
    const activeSection = document.querySelector('.portal-section.active');
    if (activeSection.id === 'customer-portal') return { actor: "Rahul Sharma", role: "Customer" };
    if (activeSection.id === 'tailor-portal') {
        const t = tailors.find(x => x.id === activeTailorId);
        return { actor: t.name, role: "Tailor" };
    }
    return { actor: "Admin Manager", role: "Admin" };
}

// ==========================================================================
// CUSTOMER PORTAL logic
// ==========================================================================

function renderTailorsCatalog() {
    tailorsContainer.innerHTML = '';
    
    const filterLoc = locationFilter.value;
    const filterSpec = specialtyFilter.value;

    const filtered = tailors.filter(t => {
        const matchLoc = (filterLoc === 'all' || t.location === filterLoc);
        const matchSpec = (filterSpec === 'all' || t.specialties.includes(filterSpec));
        return matchLoc && matchSpec;
    });

    if (filtered.length === 0) {
        tailorsContainer.innerHTML = `<div class="empty-state">No tailor workshops found in this criteria.</div>`;
        return;
    }

    filtered.forEach(tailor => {
        const isVerified = tailor.status === 'Verified';
        const activeOrdersCount = orders.filter(o => o.tailorId === tailor.id && o.stage !== 'completed').length;
        const isFullyOccupied = activeOrdersCount >= tailor.capacity;

        const card = document.createElement('div');
        card.className = 'tailor-card';
        card.innerHTML = `
            <div class="tailor-card-header">
                <h3>${tailor.shopName}</h3>
                <div class="tailor-card-owner">${tailor.name}</div>
                <div class="tailor-rating">
                    <i class="fa-solid fa-star"></i> ${tailor.rating.toFixed(1)}
                </div>
            </div>
            <div class="tailor-card-body">
                <div style="font-size:11px; margin-bottom: 8px;">City: <strong>${tailor.location}</strong></div>
                <div class="tailor-skills-list">
                    <div class="skills-title">Specialities Offered</div>
                    <div class="skills-badges">
                        ${tailor.specialties.map(spec => `<span class="skill-badge">${spec}</span>`).join('')}
                    </div>
                </div>
                
                <div class="tailor-details-meta">
                    <div class="meta-item">
                        <span>Stitch rates from</span>
                        <strong class="meta-val">₹${Math.min(...Object.values(tailor.rates))}</strong>
                    </div>
                    <div class="meta-item">
                        <span>Active / Limit</span>
                        <strong class="meta-val ${isFullyOccupied ? 'text-danger' : ''}">${activeOrdersCount} / ${tailor.capacity}</strong>
                    </div>
                </div>

                <div class="card-action-bar margin-top-md">
                    ${isFullyOccupied ? 
                        `<div class="badge badge-danger btn-full-width margin-bottom-sm text-center" style="display:block;">
                            <i class="fa-solid fa-circle-exclamation"></i> WORKSHOP FULLY OCCUPIED
                         </div>
                         <button class="btn btn-secondary btn-full-width" onclick="openStitchingBooking('${tailor.id}')">
                            <i class="fa-solid fa-envelope-open-text"></i> Request Slot
                         </button>` :
                        (isVerified ? 
                            `<button class="btn btn-primary btn-full-width" onclick="openStitchingBooking('${tailor.id}')">
                                <i class="fa-solid fa-scissors"></i> Stitch with NKR Master
                             </button>` :
                            `<button class="btn btn-secondary btn-full-width" disabled>
                                <i class="fa-solid fa-hourglass-half"></i> Pending verification
                             </button>`)
                    }
                </div>
            </div>
        `;
        tailorsContainer.appendChild(card);
    });
}

function renderCustomerMeasurements() {
    measurementProfilesContainer.innerHTML = '';
    if (measurements.length === 0) {
        measurementProfilesContainer.innerHTML = `<div class="empty-state">No saved profiles. Click "Add New Profile" to begin.</div>`;
        return;
    }

    measurements.forEach(profile => {
        const card = document.createElement('div');
        card.className = 'profile-card';
        const specs = Object.entries(profile.details).slice(0, 4);
        
        card.innerHTML = `
            <div class="profile-card-header">
                <div>
                    <div class="profile-card-name">${profile.label}</div>
                    <div class="profile-card-apparel">${profile.category} Custom Fit</div>
                </div>
                <button class="btn btn-secondary btn-sm" onclick="deleteMeasurementProfile('${profile.id}')">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>
            <div class="profile-specs-summary">
                ${specs.map(([k, v]) => `<div class="profile-spec-item">${k}: <span>${v}"</span></div>`).join('')}
            </div>
            <button class="btn btn-secondary btn-sm btn-full-width" onclick="viewMeasurementFullDetail('${profile.id}')">
                <i class="fa-solid fa-clock-rotate-left"></i> View Details & Audit Log
            </button>
        `;
        measurementProfilesContainer.appendChild(card);
    });
}

function renderCustomerOrders() {
    customerOrdersContainer.innerHTML = '';
    const customerOrders = orders.filter(o => o.customerName === "Rahul Sharma");
    
    if (customerOrders.length === 0) {
        customerOrdersContainer.innerHTML = `<div class="empty-state">No stitching orders placed yet.</div>`;
        return;
    }

    [...customerOrders].reverse().forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        const stages = ['review', 'fabric', 'cutting', 'stitching', 'ready', 'completed'];
        const stageIndex = stages.indexOf(order.stage);
        
        let logisticsLabel = "Drop off at tailor shop";
        if (order.fabricMethod === 'courier') logisticsLabel = "App courier pickup requested";
        else if (order.fabricMethod === 'tailor_material') logisticsLabel = "Tailor provides material";

        orderCard.innerHTML = `
            <div class="order-card-top">
                <div class="order-meta-info">
                    <h3>${order.garmentType} for Rahul</h3>
                    <div class="order-id-label">Order ID: <strong>${order.id}</strong> | Placed on ${order.orderDate}</div>
                </div>
                <div class="order-status-badge">
                    <span class="badge ${order.stage === 'completed' ? 'badge-success' : 'badge-primary'}">
                        Current: ${order.stage.toUpperCase()}
                    </span>
                </div>
            </div>

            <div class="order-progress-tracker">
                <div class="progress-track-bar" style="width: ${(stageIndex / (stages.length - 1)) * 100}%;"></div>
                <div class="tracker-step ${stageIndex >= 0 ? (stageIndex > 0 ? 'completed' : 'active') : ''}">
                    <div class="tracker-node"><i class="fa-solid fa-file-invoice"></i></div>
                    <div class="tracker-label">Request</div>
                </div>
                <div class="tracker-step ${stageIndex >= 1 ? (stageIndex > 1 ? 'completed' : 'active') : ''}">
                    <div class="tracker-node"><i class="fa-solid fa-truck"></i></div>
                    <div class="tracker-label">Fabric Transit</div>
                </div>
                <div class="tracker-step ${stageIndex >= 2 ? (stageIndex > 2 ? 'completed' : 'active') : ''}">
                    <div class="tracker-node"><i class="fa-solid fa-scissors"></i></div>
                    <div class="tracker-label">Cutting</div>
                </div>
                <div class="tracker-step ${stageIndex >= 3 ? (stageIndex > 3 ? 'completed' : 'active') : ''}">
                    <div class="tracker-node"><i class="fa-solid fa-shirt"></i></div>
                    <div class="tracker-label">Stitching</div>
                </div>
                <div class="tracker-step ${stageIndex >= 4 ? (stageIndex > 4 ? 'completed' : 'active') : ''}">
                    <div class="tracker-node"><i class="fa-solid fa-box"></i></div>
                    <div class="tracker-label">Ready / Trial</div>
                </div>
                <div class="tracker-step ${stageIndex >= 5 ? 'completed' : ''}">
                    <div class="tracker-node"><i class="fa-solid fa-circle-check"></i></div>
                    <div class="tracker-label">Delivered</div>
                </div>
            </div>

            <div class="order-card-mid">
                <div class="order-mid-detail-item">
                    Tailor Master
                    <strong>${order.tailorName} (${order.shopName})</strong>
                </div>
                <div class="order-mid-detail-item">
                    Fabric Delivery
                    <strong>${logisticsLabel}</strong>
                </div>
                <div class="order-mid-detail-item">
                    Measurement Book
                    <strong>${order.measurementLabel}</strong>
                </div>
                <div class="order-mid-detail-item">
                    Total Invoiced
                    <strong>₹${order.price}</strong>
                </div>
            </div>
        `;
        customerOrdersContainer.appendChild(orderCard);
    });
}

function openStitchingBooking(tailorId) {
    const tailor = tailors.find(t => t.id === tailorId);
    if (!tailor) return;

    orderTargetTailorId.value = tailorId;
    modalTailorTitle.innerText = `Booking with ${tailor.name} (${tailor.shopName})`;
    
    const activeOrdersCount = orders.filter(o => o.tailorId === tailor.id && o.stage !== 'completed').length;
    if (activeOrdersCount >= tailor.capacity) {
        tailorBusyWarningBanner.style.display = 'flex';
    } else {
        tailorBusyWarningBanner.style.display = 'none';
    }

    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 10);
    const yyyy = defaultDate.getFullYear();
    const mm = String(defaultDate.getMonth() + 1).padStart(2, '0');
    const dd = String(defaultDate.getDate()).padStart(2, '0');
    orderAppointmentDateInput.value = `${yyyy}-${mm}-${dd}`;
    orderAppointmentDateInput.min = new Date().toISOString().split('T')[0];
    
    fabricPreviewThumbBox.style.display = 'none';
    fabricPreviewThumb.src = '';
    fabricAnalysisCache = null;

    orderGarmentTypeSelect.innerHTML = '';
    tailor.specialties.forEach(spec => {
        const option = document.createElement('option');
        option.value = spec;
        option.innerText = spec;
        orderGarmentTypeSelect.appendChild(option);
    });

    const defaultGarment = tailor.specialties[0];
    buildCustomizerSpecs(defaultGarment);
    filterMeasurementProfilesSelect(defaultGarment);
    calculateOrderPricing(tailorId, defaultGarment);

    showModal(orderBookingModal);
}

function validateBookingDate() {
    const selectedDateStr = orderAppointmentDateInput.value;
    if (blockedDates.includes(selectedDateStr)) {
        alert(`Master tailor is fully occupied on ${selectedDateStr} (Sunday / blocked day)! Please try another date.`);
        orderAppointmentDateInput.value = '';
        orderAppointmentDateInput.focus();
        return false;
    }
    return true;
}

function placeOrderSubmit() {
    if (!validateBookingDate()) return;

    const tailorId = orderTargetTailorId.value;
    const tailor = tailors.find(t => t.id === tailorId);
    const garment = orderGarmentTypeSelect.value;
    const measId = orderMeasurementProfileSelect.value;
    const bookingDate = orderAppointmentDateInput.value;
    
    if (!measId) {
        alert("Please select a size profile!");
        return;
    }

    const selectedMeas = measurements.find(m => m.id === measId);
    const fabricMethod = document.querySelector('input[name="fabric_method"]:checked').value;
    
    const specs = {};
    const specFields = STYLE_SPECS[garment] || [];
    specFields.forEach(sf => {
        const el = document.getElementById(`spec-${sf.id}`);
        if (el) specs[sf.label] = el.value;
    });

    const baseStitch = tailor.rates[garment] || 500;
    const price = baseStitch + (fabricMethod === 'courier' ? 50 : 0);
    
    const fabricImage = fabricPreviewThumb.src && fabricPreviewThumb.src.startsWith('data:') ? fabricPreviewThumb.src : '';

    const newOrder = {
        id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
        customerName: 'Rahul Sharma',
        customerPhone: '+91 98765 43210',
        tailorId: tailorId,
        tailorName: tailor.name,
        shopName: tailor.shopName,
        garmentType: garment,
        specs: specs,
        measurementLabel: selectedMeas.label,
        measurementDetails: selectedMeas.details,
        fabricMethod: fabricMethod,
        stage: 'review',
        price: price,
        orderDate: new Date().toISOString().split('T')[0],
        deliveryDate: bookingDate,
        fabricImage: fabricImage
    };

    orders.push(newOrder);
    saveStateToLocalStorage();
    
    hideModal(orderBookingModal);
    alert(`Cloth order placed on NKR Tailor! Order ID: ${newOrder.id}.`);
    
    document.querySelector('[data-tab="cust-orders"]').click();
    renderCustomerOrders();
    checkPlatformCapacityAlerts();
}

// ==========================================================================
// AUDITED MEASUREMENTS MODIFIERS
// ==========================================================================

function viewMeasurementFullDetail(profileId) {
    const profile = measurements.find(m => m.id === profileId);
    if (!profile) return;

    editMeasurementProfileId.value = profileId;
    viewMeasurementTitle.innerText = `${profile.label} Specs`;
    viewMeasurementSub.innerText = `${profile.category} Standard Sizing Profile`;

    renderMeasurementTableStatic(profile);
    renderMeasurementAuditLog(profile);
    resetEditMeasurementFormState();

    showModal(viewMeasurementsModal);
}

function renderMeasurementTableStatic(profile) {
    viewMeasurementTableContainer.innerHTML = '';
    Object.entries(profile.details).forEach(([key, val]) => {
        const row = document.createElement('div');
        row.className = 'detail-row';
        row.innerHTML = `
            <span class="detail-name">${key}</span>
            <span class="detail-val">${val} inches</span>
        `;
        viewMeasurementTableContainer.appendChild(row);
    });
}

function renderMeasurementAuditLog(profile) {
    auditHistoryTimeline.innerHTML = '';
    const logs = profile.history || [];
    
    if (logs.length === 0) {
        auditHistoryTimeline.innerHTML = `<p class="help-desc">No adjustments logged yet.</p>`;
        return;
    }

    [...logs].reverse().forEach(log => {
        const item = document.createElement('div');
        item.className = 'timeline-log-card';
        item.innerHTML = `
            <div class="log-time">${log.timestamp}</div>
            <div class="log-actor">${log.actor} (${log.role})</div>
            <div class="log-changes">${log.action}</div>
        `;
        auditHistoryTimeline.appendChild(item);
    });
}

function enableEditMeasurementMode() {
    const profileId = editMeasurementProfileId.value;
    const profile = measurements.find(m => m.id === profileId);
    if (!profile) return;

    viewMeasurementTableContainer.innerHTML = '';
    Object.entries(profile.details).forEach(([key, val]) => {
        const row = document.createElement('div');
        row.className = 'edit-table-row';
        row.innerHTML = `
            <label for="edit-field-${key}">${key} (in):</label>
            <input type="number" step="0.1" id="edit-field-${key}" name="edit_${key}" class="form-input text-right" value="${val}" required>
        `;
        viewMeasurementTableContainer.appendChild(row);
    });

    toggleEditMeasurementBtn.style.display = 'none';
    editMeasurementActions.style.display = 'block';
}

function resetEditMeasurementFormState() {
    toggleEditMeasurementBtn.style.display = 'block';
    editMeasurementActions.style.display = 'none';
    
    const profileId = editMeasurementProfileId.value;
    const profile = measurements.find(m => m.id === profileId);
    if (profile) {
        renderMeasurementTableStatic(profile);
    }
}

function saveMeasurementModifications() {
    const profileId = editMeasurementProfileId.value;
    const profile = measurements.find(m => m.id === profileId);
    if (!profile) return;

    const loggedUser = getLoggedUserLabel();
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const changes = [];
    const updatedDetails = {};

    Object.keys(profile.details).forEach(field => {
        const input = document.getElementById(`edit-field-${field}`);
        if (input) {
            const oldVal = parseFloat(profile.details[field]).toFixed(1);
            const newVal = parseFloat(input.value).toFixed(1);
            
            if (oldVal !== newVal) {
                changes.push(`${field}: ${oldVal}" ➔ ${newVal}"`);
            }
            updatedDetails[field] = newVal;
        }
    });

    if (changes.length > 0) {
        profile.details = updatedDetails;
        if (!profile.history) profile.history = [];
        profile.history.push({
            timestamp: nowStr,
            actor: loggedUser.actor,
            role: loggedUser.role,
            action: `Adjusted sizes: ${changes.join(', ')}`
        });

        saveStateToLocalStorage();
        alert("Sizing changes updated and audited in history logs!");
    } else {
        alert("No sizing changes detected.");
    }

    renderMeasurementTableStatic(profile);
    renderMeasurementAuditLog(profile);
    resetEditMeasurementFormState();
    renderCustomerMeasurements();
}

// ==========================================================================
// AI STAND-STRAIGHT CAMERA SCANNING SIMULATION
// ==========================================================================

function openBodyScannerModal() {
    scannerInstructions.innerText = "Align your body inside outline and stand straight.";
    scannerLaserLine.classList.remove('scanning');
    startScanBtn.style.display = 'inline-block';
    captureScanBtn.style.display = 'none';
    showModal(bodyScannerModal);
}

function simulateBodyScanProcess() {
    startScanBtn.style.display = 'none';
    scannerLaserLine.classList.add('scanning');
    
    let step = 1;
    const height = parseFloat(scannerHeightInput.value) || 175;
    
    const interval = setInterval(() => {
        if (step === 1) {
            scannerInstructions.innerText = "Scanning body contour...";
            step++;
        } else if (step === 2) {
            scannerInstructions.innerText = "Aligning key joints...";
            step++;
        } else if (step === 3) {
            scannerInstructions.innerText = `Calculating sizes for ${height}cm height...`;
            step++;
        } else {
            clearInterval(interval);
            scannerLaserLine.classList.remove('scanning');
            scannerInstructions.innerText = "Body Sizing Scan Completed!";
            captureScanBtn.style.display = 'inline-block';
        }
    }, 1200);
}

function saveScannedMeasurementsToForm() {
    const height = parseFloat(scannerHeightInput.value) || 175;
    const category = measureApparelCategorySelect.value;
    const fields = MEASUREMENT_FIELDS[category] || [];

    const calculatedSizes = {
        Neck: (height * 0.09).toFixed(1),
        Chest: (height * 0.22).toFixed(1),
        Bust: (height * 0.21).toFixed(1),
        Sleeve: (height * 0.14).toFixed(1),
        Shoulder: (height * 0.10).toFixed(1),
        Length: (height * 0.17).toFixed(1),
        Waist: (height * 0.18).toFixed(1),
        Hip: (height * 0.22).toFixed(1),
        Inseam: (height * 0.18).toFixed(1),
        Outseam: (height * 0.23).toFixed(1),
        Thigh: (height * 0.13).toFixed(1),
        Underbust: (height * 0.17).toFixed(1),
        SleeveLength: (height * 0.06).toFixed(1),
        FrontNeckDepth: (height * 0.04).toFixed(1),
        BackNeckDepth: (height * 0.05).toFixed(1),
        SkirtLength: (height * 0.22).toFixed(1),
        FlareCircumference: (height * 0.6).toFixed(1)
    };

    fields.forEach(field => {
        const input = document.getElementById(`meas-input-${field}`);
        if (input) {
            input.value = calculatedSizes[field] || "15.0";
            highlightSizingGuide(field);
        }
    });

    hideModal(bodyScannerModal);
    alert(`AI Camera Scanner filled sizes based on height ${height}cm!`);
}

// ==========================================================================
// AI FABRIC SUGGESTIONS WIZARD
// ==========================================================================

function runAiFabricDesignAnalysis() {
    const occasion = aiOccasionSelect.value;
    aiPromptMessage.style.display = 'none';
    suggestionCardsContainer.innerHTML = `<div class="loading-state text-center" style="padding:20px; color:var(--primary); font-weight:700;"><i class="fa-solid fa-gear fa-spin"></i> Suggesting designs matching occasion...</div>`;

    setTimeout(() => {
        suggestionCardsContainer.innerHTML = '';
        const recommendations = AI_SUGGESTIONS[occasion] || [];
        
        recommendations.forEach((rec, idx) => {
            const card = document.createElement('div');
            card.className = 'ai-suggestion-card';
            const specBadges = Object.entries(rec.specs).map(([k, v]) => `<span class="sugg-spec-badge">${k}: ${v}</span>`).join('');
            
            card.innerHTML = `
                <div class="sugg-title">${rec.title}</div>
                <div class="sugg-desc">${rec.desc}</div>
                <div class="sugg-specs-summary">${specBadges}</div>
                <button type="button" class="btn btn-primary btn-sm btn-full-width" onclick="applyAiDesignSuggestion('${occasion}', ${idx})">
                    Apply Design to Stitching Order
                </button>
            `;
            suggestionCardsContainer.appendChild(card);
        });
    }, 1500);
}

function applyAiDesignSuggestion(occasion, idx) {
    const rec = AI_SUGGESTIONS[occasion][idx];
    if (!rec) return;

    Object.entries(rec.specs).forEach(([label, value]) => {
        const selects = customizerSpecsGrid.querySelectorAll('select');
        selects.forEach(sel => {
            const groupLabelEl = sel.closest('.form-group').querySelector('label');
            if (groupLabelEl && groupLabelEl.innerText.toLowerCase().includes(label.toLowerCase())) {
                sel.value = value;
            }
        });
    });

    if (fabricAnalysisCache) {
        fabricPreviewThumb.src = fabricAnalysisCache;
        fabricPreviewThumbBox.style.display = 'block';
    }

    hideModal(aiFabricModal);
    alert(`Applied "${rec.title}" style cuts to your customizer!`);
}

// ==========================================================================
// TAILOR WORKBENCH & CALENDAR PLANNER
// ==========================================================================

function renderTailorWorkbench() {
    cardsReview.innerHTML = '';
    cardsFabric.innerHTML = '';
    cardsCutting.innerHTML = '';
    cardsStitching.innerHTML = '';
    cardsReady.innerHTML = '';

    const tailorOrders = orders.filter(o => o.tailorId === activeTailorId);
    tailorActiveCount.innerText = tailorOrders.filter(o => o.stage !== 'completed').length;
    
    const counts = { review: 0, fabric: 0, cutting: 0, stitching: 0, ready: 0 };

    tailorOrders.forEach(order => {
        if (order.stage !== 'completed') {
            counts[order.stage] = (counts[order.stage] || 0) + 1;
        }
        
        let actionBtnHTML = '';
        if (order.stage === 'review') {
            actionBtnHTML = `
                <div class="flex-row gap-xs">
                    <button class="btn btn-primary btn-sm btn-full-width" onclick="updateOrderStage('${order.id}', 'fabric')">Accept & Request Fabric</button>
                    <button class="btn btn-danger btn-sm" onclick="declineOrderRequest('${order.id}')" title="Decline Request"><i class="fa-solid fa-ban"></i></button>
                </div>`;
        } else if (order.stage === 'fabric') {
            actionBtnHTML = `<button class="btn btn-warning btn-sm btn-full-width" onclick="updateOrderStage('${order.id}', 'cutting')">Confirm Fabric Received</button>`;
        } else if (order.stage === 'cutting') {
            actionBtnHTML = `<button class="btn btn-primary btn-sm btn-full-width" onclick="updateOrderStage('${order.id}', 'stitching')">Cut & Start Stitching</button>`;
        } else if (order.stage === 'stitching') {
            actionBtnHTML = `<button class="btn btn-accent btn-sm btn-full-width" onclick="updateOrderStage('${order.id}', 'ready')">Mark Stitched (Trial)</button>`;
        } else if (order.stage === 'ready') {
            actionBtnHTML = `<button class="btn btn-success btn-sm btn-full-width" onclick="updateOrderStage('${order.id}', 'completed')">Deliver & Close Order</button>`;
        }

        const specsText = Object.entries(order.specs).map(([k, v]) => `<strong>${k}:</strong> ${v}`).join('<br>');

        let fabricImgHTML = '';
        if (order.fabricImage) {
            fabricImgHTML = `
                <div class="kcard-fabric-thumb clickable" onclick="viewOrderDesignSpecs('${order.id}')" style="cursor:pointer; margin-bottom: 8px;" title="Click to view fabric & design mockup">
                    <img src="${order.fabricImage}" style="width:100%; max-height:80px; object-fit:cover; border-radius:4px; border: 1px solid var(--border-light);" alt="fabric preview">
                </div>`;
        }

        const card = document.createElement('div');
        card.className = 'kanban-card';
        card.innerHTML = `
            <div class="kcard-id">${order.id}</div>
            <div class="kcard-title">${order.garmentType}</div>
            <div class="kcard-client"><i class="fa-regular fa-user"></i> ${order.customerName}</div>
            ${fabricImgHTML}
            <div style="font-size: 11px; color: var(--text-muted); line-height:1.3; margin-bottom: 10px;">
                ${specsText}
                <div class="margin-top-xs" style="font-weight:700;">Delivery: ${order.deliveryDate}</div>
            </div>
            <div class="card-action-bar flex-column gap-sm">
                <div class="flex-row gap-xs">
                    <button class="btn btn-secondary btn-sm btn-full-width" onclick="viewMeasurementsSnapshot('${order.id}')" title="Sizing measurements">
                        <i class="fa-solid fa-ruler-combined"></i> Sizes
                    </button>
                    ${order.fabricImage ? `
                    <button class="btn btn-secondary btn-sm" onclick="viewOrderDesignSpecs('${order.id}')" title="Fabric & Design Details" style="padding:4px 8px;">
                        <i class="fa-solid fa-eye"></i> Design
                    </button>
                    ` : ''}
                </div>
                ${actionBtnHTML}
            </div>
            <div class="kcard-footer">
                <span class="badge ${order.fabricMethod === 'courier' ? 'badge-primary' : 'badge-warning'}">${order.fabricMethod.toUpperCase()}</span>
                <span class="kcard-price">₹${order.price}</span>
            </div>
        `;

        if (order.stage === 'review') cardsReview.appendChild(card);
        else if (order.stage === 'fabric') cardsFabric.appendChild(card);
        else if (order.stage === 'cutting') cardsCutting.appendChild(card);
        else if (order.stage === 'stitching') cardsStitching.appendChild(card);
        else if (order.stage === 'ready') cardsReady.appendChild(card);
    });

    document.getElementById('count-review').innerText = counts.review;
    document.getElementById('count-fabric').innerText = counts.fabric;
    document.getElementById('count-cutting').innerText = counts.cutting;
    document.getElementById('count-stitching').innerText = counts.stitching;
    document.getElementById('count-ready').innerText = counts.ready;
}

function updateOrderStage(orderId, nextStage) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    order.stage = nextStage;
    saveStateToLocalStorage();
    renderTailorWorkbench();
}

function declineOrderRequest(orderId) {
    if (confirm(`Decline stitching request ${orderId}?`)) {
        orders = orders.filter(o => o.id !== orderId);
        saveStateToLocalStorage();
        renderTailorWorkbench();
        alert("Booking request declined.");
    }
}

function viewMeasurementsSnapshot(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    const matchingProfile = measurements.find(m => m.label === order.measurementLabel) || measurements[0];
    viewMeasurementFullDetail(matchingProfile.id);
}

function viewOrderDesignSpecs(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    designSpecsTitle.innerText = `Design for ${order.customerName}`;
    designSpecsSubtitle.innerText = `${order.garmentType} Order - ID: ${order.id}`;

    if (order.fabricImage) {
        designSpecsImage.src = order.fabricImage;
        designSpecsImage.style.display = 'block';
    } else {
        designSpecsImage.src = '';
        designSpecsImage.style.display = 'none';
    }

    designSpecsTableContainer.innerHTML = '';
    Object.entries(order.specs).forEach(([k, v]) => {
        const divKey = document.createElement('div');
        divKey.innerHTML = `<strong>${k}:</strong>`;
        const divVal = document.createElement('div');
        divVal.innerText = v;
        designSpecsTableContainer.appendChild(divKey);
        designSpecsTableContainer.appendChild(divVal);
    });

    showModal(viewDesignSpecsModal);
}

function buildTailorCalendarDays() {
    calendarDaysGrid.innerHTML = '';
    for (let i = 0; i < 2; i++) {
        const padding = document.createElement('div');
        padding.className = 'calendar-day-box muted';
        calendarDaysGrid.appendChild(padding);
    }

    const totalDays = 31;
    for (let day = 1; day <= totalDays; day++) {
        const dateStr = `2026-07-${String(day).padStart(2, '0')}`;
        const isBlocked = blockedDates.includes(dateStr);

        const dayBox = document.createElement('div');
        dayBox.className = `calendar-day-box ${isBlocked ? 'blocked' : ''}`;
        dayBox.innerHTML = `<div>${day}</div>`;
        dayBox.addEventListener('click', () => toggleCalendarDateBlock(dateStr));

        calendarDaysGrid.appendChild(dayBox);
    }
}

function toggleCalendarDateBlock(dateStr) {
    if (blockedDates.includes(dateStr)) {
        blockedDates = blockedDates.filter(d => d !== dateStr);
        alert(`Date slot ${dateStr} opened for booking.`);
    } else {
        blockedDates.push(dateStr);
        alert(`Date slot ${dateStr} blocked. Customers cannot book stitching completion on this day.`);
    }
    saveStateToLocalStorage();
    buildTailorCalendarDays();
}

// ==========================================================================
// TAILOR PROFILE SKILLS & CLIENTS QUERY
// ==========================================================================

function loadTailorSkillsForm(tailor) {
    tailorCapacityInput.value = tailor.capacity || 5;
    Object.keys(tailor.rates).forEach(garment => {
        const checkbox = document.getElementById(`skill-${garment.toLowerCase()}`);
        const priceInput = document.getElementById(`price-${garment.toLowerCase()}`);
        
        if (checkbox) checkbox.checked = tailor.specialties.includes(garment);
        if (priceInput) priceInput.value = tailor.rates[garment];
    });
}

function saveTailorSkills() {
    const tailor = tailors.find(t => t.id === activeTailorId);
    if (!tailor) return;

    tailor.capacity = parseInt(tailorCapacityInput.value);
    const activeSpecialties = [];
    const newRates = {};
    
    const garments = ['Shirt', 'Pants', 'Suit', 'Kurta', 'Blouse', 'Lehenga'];
    garments.forEach(garment => {
        const checkbox = document.getElementById(`skill-${garment.toLowerCase()}`);
        const priceInput = document.getElementById(`price-${garment.toLowerCase()}`);
        if (checkbox && checkbox.checked) {
            activeSpecialties.push(garment);
            newRates[garment] = parseInt(priceInput.value);
        }
    });

    if (activeSpecialties.length === 0) {
        alert("Please select at least one garment specialty!");
        return;
    }

    tailor.specialties = activeSpecialties;
    tailor.rates = newRates;
    saveStateToLocalStorage();
    alert("Profile Capacity & Catalog limits saved!");
}

function renderTailorClientDatabase(searchQuery = '') {
    tailorClientTableBody.innerHTML = '';
    const tailorOrders = orders.filter(o => o.tailorId === activeTailorId);
    const clients = [];
    const seen = new Set();
    
    tailorOrders.forEach(o => {
        const key = `${o.customerName}_${o.garmentType}`;
        if (!seen.has(key)) {
            seen.add(key);
            clients.push({
                name: o.customerName,
                garmentType: o.garmentType,
                measLabel: o.measurementLabel,
                orderDate: o.orderDate
            });
        }
    });

    const filtered = clients.filter(c => {
        if (!searchQuery) return true;
        return c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
               c.garmentType.toLowerCase().includes(searchQuery.toLowerCase());
    });

    if (filtered.length === 0) {
        tailorClientTableBody.innerHTML = `<tr><td colspan="5" class="text-center">No client records found.</td></tr>`;
        return;
    }

    filtered.forEach(client => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${client.name}</strong></td>
            <td><span class="badge badge-primary">${client.garmentType}</span></td>
            <td>Yes</td>
            <td>${client.orderDate}</td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="viewClientDbMeasurementsByName('${client.measLabel}')">
                    <i class="fa-solid fa-ruler"></i> Sizes & History
                </button>
            </td>
        `;
        tailorClientTableBody.appendChild(tr);
    });
}

function viewClientDbMeasurementsByName(label) {
    const profile = measurements.find(m => m.label === label) || measurements[0];
    viewMeasurementFullDetail(profile.id);
}

// ==========================================================================
// ADMIN PORTAL
// ==========================================================================

function renderAdminDashboard() {
    adminTotalTailors.innerText = tailors.length;
    const uniqueCusts = new Set(orders.map(o => o.customerName));
    adminTotalUsers.innerText = uniqueCusts.size;
    
    const deliveryOrders = orders.filter(o => o.fabricMethod === 'courier' && o.stage === 'review');
    adminActiveDeliveries.innerText = deliveryOrders.length;
    
    let totalRevenue = 0;
    orders.forEach(o => {
        const baseStitchPrice = o.price - (o.fabricMethod === 'courier' ? 50 : 0);
        totalRevenue += baseStitchPrice;
    });
    const commission = Math.round(totalRevenue * 0.05);
    adminCommissionEarned.innerText = `₹${commission.toLocaleString('en-IN')}`;

    adminGlobalOrdersTable.innerHTML = '';
    orders.forEach(order => {
        const tr = document.createElement('tr');
        let courierStatus = "N/A - Shop dropoff";
        if (order.fabricMethod === 'courier') {
            courierStatus = order.stage === 'review' ? "Awaiting pickup" : "Fabric Delivered";
        }
        
        tr.innerHTML = `
            <td><strong>${order.id}</strong></td>
            <td>${order.customerName}</td>
            <td>${order.tailorName}</td>
            <td><span class="badge badge-primary">${order.garmentType}</span></td>
            <td>${courierStatus}</td>
            <td><span class="badge ${order.stage === 'completed' ? 'badge-success' : 'badge-warning'}">${order.stage.toUpperCase()}</span></td>
        `;
        adminGlobalOrdersTable.appendChild(tr);
    });

    renderAdminTailorVerifications();
}

function renderAdminTailorVerifications() {
    adminTailorVerificationsContainer.innerHTML = '';
    const pendingTailors = tailors.filter(t => t.status === 'Pending Verification');
    
    if (pendingTailors.length === 0) {
        adminTailorVerificationsContainer.innerHTML = `<div class="empty-state">No workshops awaiting verification.</div>`;
        return;
    }

    pendingTailors.forEach(tailor => {
        const card = document.createElement('div');
        card.className = 'verify-card';
        card.innerHTML = `
            <div class="verify-info">
                <h3>${tailor.shopName}</h3>
                <p>Owner: <strong>${tailor.name}</strong> | City Location: ${tailor.location}</p>
                <p style="font-size:11px;">Specialties: ${tailor.specialties.join(', ')}</p>
            </div>
            <div class="verify-actions">
                <button class="btn btn-primary btn-sm" onclick="approveTailorVerification('${tailor.id}')">Verify Workshop</button>
            </div>
        `;
        adminTailorVerificationsContainer.appendChild(card);
    });
}

function approveTailorVerification(tailorId) {
    const tailor = tailors.find(t => t.id === tailorId);
    if (!tailor) return;

    tailor.status = 'Verified';
    saveStateToLocalStorage();
    alert(`Workshop ${tailor.shopName} verified and live on NKR Tailors!`);
    renderAdminDashboard();
}

// ==========================================================================
// HELPERS, DRAWER MODALS, AND FORMS POPULATION
// ==========================================================================

function openMeasurementCreatorModal(preselectedCategory = "Shirt") {
    measureApparelCategorySelect.value = preselectedCategory;
    measureProfileNameInput.value = "";
    buildMeasurementFormFields(preselectedCategory);
    showModal(newMeasurementModal);
}

function buildMeasurementFormFields(category) {
    measurementFormFields.innerHTML = '';
    const fields = MEASUREMENT_FIELDS[category] || [];
    
    fields.forEach((field, idx) => {
        const group = document.createElement('div');
        group.className = 'form-group';
        group.innerHTML = `
            <label for="meas-input-${field}">${field} Size (inches)</label>
            <input type="number" step="0.1" id="meas-input-${field}" name="meas_${field}" class="form-input text-right" placeholder="e.g. 15.0" required>
        `;
        const input = group.querySelector('input');
        input.addEventListener('focus', () => highlightSizingGuide(field));
        
        if (idx === 0) {
            setTimeout(() => highlightSizingGuide(field), 100);
        }
        measurementFormFields.appendChild(group);
    });
}

function highlightSizingGuide(fieldName) {
    const helpObj = MEASUREMENT_HELP[fieldName];
    if (helpObj) {
        guideTipTitle.innerText = helpObj.title;
        guideTipDesc.innerText = helpObj.desc;
    }

    const allGuides = ['guide-neck', 'guide-chest', 'guide-waist', 'guide-sleeve'];
    allGuides.forEach(gId => {
        const el = document.getElementById(gId);
        if (el) {
            el.setAttribute('stroke', '#E2E8F0');
            el.setAttribute('stroke-width', '3');
        }
    });

    let activeGuid = '';
    if (fieldName === 'Neck') activeGuid = 'guide-neck';
    else if (fieldName === 'Chest' || fieldName === 'Bust') activeGuid = 'guide-chest';
    else if (fieldName === 'Waist') activeGuid = 'guide-waist';
    else if (fieldName === 'Sleeve' || fieldName === 'SleeveLength') activeGuid = 'guide-sleeve';

    const activeEl = document.getElementById(activeGuid);
    if (activeEl) {
        activeEl.setAttribute('stroke', 'var(--primary)');
        activeEl.setAttribute('stroke-width', '5');
    }
}

function saveNewMeasurementProfile() {
    const name = measureProfileNameInput.value;
    const category = measureApparelCategorySelect.value;
    const fields = MEASUREMENT_FIELDS[category] || [];
    const loggedUser = getLoggedUserLabel();
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const details = {};
    fields.forEach(field => {
        const input = document.getElementById(`meas-input-${field}`);
        if (input) details[field] = parseFloat(input.value).toFixed(1);
    });

    const newProfile = {
        id: 'meas_' + Date.now(),
        label: name,
        category: category,
        details: details,
        history: [{ timestamp: nowStr, actor: loggedUser.actor, role: loggedUser.role, action: "Profile Created" }]
    };

    measurements.push(newProfile);
    saveStateToLocalStorage();
    
    hideModal(newMeasurementModal);
    renderCustomerMeasurements();
    
    if (orderBookingModal.classList.contains('active')) {
        filterMeasurementProfilesSelect(category);
    }
}

function buildCustomizerSpecs(garment) {
    customizerSpecsGrid.innerHTML = '';
    const specs = STYLE_SPECS[garment] || [];
    
    specs.forEach(spec => {
        const group = document.createElement('div');
        group.className = 'form-group';
        group.innerHTML = `
            <label for="spec-${spec.id}">${spec.label}</label>
            <select id="spec-${spec.id}" name="spec_${spec.id}" class="form-select">
                ${spec.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
            </select>
        `;
        customizerSpecsGrid.appendChild(group);
    });
}

function filterMeasurementProfilesSelect(garment) {
    orderMeasurementProfileSelect.innerHTML = '';
    const matching = measurements.filter(m => m.category === garment);
    
    if (matching.length === 0) {
        const opt = document.createElement('option');
        opt.value = "";
        opt.innerText = "No matching measurements found. Please create one.";
        orderMeasurementProfileSelect.appendChild(opt);
        selectedMeasurementPreview.style.display = 'none';
        return;
    }

    matching.forEach(m => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.innerText = m.label;
        orderMeasurementProfileSelect.appendChild(opt);
    });

    updateSelectedMeasurementPreview();
}

function updateSelectedMeasurementPreview() {
    const measId = orderMeasurementProfileSelect.value;
    const profile = measurements.find(m => m.id === measId);
    if (!profile) {
        selectedMeasurementPreview.style.display = 'none';
        return;
    }

    selectedMeasurementPreview.innerHTML = `
        <strong>Specs Saved:</strong>
        <span style="font-size:11px; margin-left: 10px; color:var(--text-muted);">
            ${Object.entries(profile.details).map(([k, v]) => `${k}: ${v}"`).join(' | ')}
        </span>
    `;
    selectedMeasurementPreview.style.display = 'block';
}

function setupSidebarTabRouting() {
    const menus = document.querySelectorAll('.portal-sidebar-dark .sidebar-menu');
    menus.forEach(menu => {
        const items = menu.querySelectorAll('.menu-item');
        items.forEach(item => {
            item.addEventListener('click', () => {
                items.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                const tabId = item.getAttribute('data-tab');
                const portalBody = item.closest('.portal-layout-fluid').querySelector('.portal-body-fluid');
                const tabs = portalBody.querySelectorAll('.tab-content');
                tabs.forEach(t => t.classList.remove('active'));

                const targetTab = portalBody.querySelector(`#${tabId}`);
                if (targetTab) targetTab.classList.add('active');
                
                if (tabId === 'tailor-calendar') {
                    buildTailorCalendarDays();
                }
            });
        });
    });
}

function showModal(modalEl) {
    modalEl.classList.add('active');
}

function hideModal(modalEl) {
    modalEl.classList.remove('active');
}

function calculateOrderPricing(tailorId, garment) {
    const tailor = tailors.find(t => t.id === tailorId);
    if (!tailor) return;

    const baseStitch = tailor.rates[garment] || 500;
    const fabricMethodElement = document.querySelector('input[name="fabric_method"]:checked');
    const fabricMethod = fabricMethodElement ? fabricMethodElement.value : 'courier';
    const logisticsFee = fabricMethod === 'courier' ? 50 : 0;
    const total = baseStitch + logisticsFee;

    if (priceSummaryBase) priceSummaryBase.innerText = `₹${baseStitch}`;
    if (priceSummaryLogistics) priceSummaryLogistics.innerText = `₹${logisticsFee}`;
    if (priceSummaryTotal) priceSummaryTotal.innerText = `₹${total}`;
}

function deleteMeasurementProfile(profileId) {
    if (confirm("Are you sure you want to delete this measurement profile?")) {
        measurements = measurements.filter(m => m.id !== profileId);
        saveStateToLocalStorage();
        renderCustomerMeasurements();
        if (orderBookingModal && orderBookingModal.classList.contains('active')) {
            const garment = orderGarmentTypeSelect.value;
            filterMeasurementProfilesSelect(garment);
        }
    }
}
