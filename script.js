// Данные районов для каждой области
const districtsData = {
    brest: [
        'Baranovichi District', 'Bereza District', 'Brest District',
        'David-Gorodok District', 'Drogichin District', 'Gantsevichi District',
        'Ivanovo District', 'Ivatsevichi District', 'Kamenets District',
        'Kobrin District', 'Luninets District', 'Lyakhovichi District',
        'Malorita District', 'Pinsk District', 'Stolin District', 'Zhabinka District'
    ],
    vitebsk: [
        'Beshenkovichi District', 'Braslav District', 'Chashniki District',
        'Dokshitsy District', 'Dubrovno District', 'Glubokoye District',
        'Gorodok District', 'Lepel District', 'Liozno District',
        'Miory District', 'Novopolotsk', 'Orsha District',
        'Polotsk District', 'Postavy District', 'Rossony District',
        'Senno District', 'Sharkovshchina District', 'Shumilino District',
        'Tolochin District', 'Ushachi District', 'Verkhnedvinsk District',
        'Vitebsk District'
    ],
    gomel: [
        'Bragin District', 'Chechersk District', 'Dobrush District',
        'Gomel District', 'Kalinkovichi District', 'Khoiniki District',
        'Korma District', 'Lelchitsy District', 'Loev District',
        'Mozyr District', 'Narovlya District', 'Oktyabrsky District',
        'Petrikov District', 'Rechitsa District', 'Rogachev District',
        'Svetlogorsk District', 'Vetka District', 'Yelsk District',
        'Zhitkovichi District'
    ],
    grodno: [
        'Berestovitsa District', 'Dyatlovo District', 'Grodno District',
        'Ivye District', 'Korelichi District', 'Lida District',
        'Mosty District', 'Novogrudok District', 'Oshmyany District',
        'Shchuchin District', 'Slonim District', 'Smorgon District',
        'Svisloch District', 'Voronovo District', 'Zelva District'
    ],
    minsk: [
        'Berezino District', 'Cherven District', 'Dzerzhinsk District',
        'Kletsk District', 'Kopyl District', 'Krupki District',
        'Logoisk District', 'Lyuban District', 'Minsk District',
        'Molodechno District', 'Myadel District', 'Nesvizh District',
        'Pukhovichi District', 'Slutsk District', 'Smolevichi District',
        'Soligorsk District', 'Starodorogi District', 'Stolbtsy District',
        'Uzda District', 'Vileika District', 'Volozhin District'
    ],
    mogilev: [
        'Belynichi District', 'Bobruisk District', 'Chausy District',
        'Cherikov District', 'Dribin District', 'Khotimsk District',
        'Kirovsk District', 'Klimovichi District', 'Klichev District',
        'Kostyukovichi District', 'Krasnopolye District', 'Krichev District',
        'Mogilev District', 'Osipovichi District', 'Shklov District',
        'Slavgorod District'
    ]
};

// Данные ЗАГСов для каждого района
const registryOfficesData = {
    brest: {
        'Baranovichi District': 'Baranovichi city, Civil Registry Office of Baranovichi District Executive Committee',
        'Bereza District': 'Bereza city, Civil Registry Office of Bereza District Executive Committee',
        'Brest District': 'Brest city, Civil Registry Office of Brest District Executive Committee (Kommunisticheskaya St., 23)',
        'Gantsevichi District': 'Gantsevichi city, Civil Registry Office of Gantsevichi District Executive Committee',
        'Drogichin District': 'Drogichin city, Civil Registry Office of Drogichin District Executive Committee (Lenina St., 138)',
        'Zhabinka District': 'Zhabinka city, Civil Registry Office of Zhabinka District Executive Committee',
        'Ivanovo District': 'Ivanovo city, Civil Registry Office of Ivanovo District Executive Committee (Lenina St., 2)',
        'Ivatsevichi District': 'Ivatsevichi city, Civil Registry Office of Ivatsevichi District Executive Committee',
        'Kamenets District': 'Kamenets city, Civil Registry Office of Kamenets District Executive Committee',
        'Kobrin District': 'Kobrin city, Civil Registry Office of Kobrin District Executive Committee',
        'Luninets District': 'Luninets city, Civil Registry Office of Luninets District Executive Committee (Krasnaya St., 50)',
        'Lyakhovichi District': 'Lyakhovichi city, Civil Registry Office of Lyakhovichi District Executive Committee',
        'Malorita District': 'Malorita city, Civil Registry Office of Malorita District Executive Committee',
        'Pinsk District': 'Pinsk city, Civil Registry Office of Pinsk District Executive Committee (Karl Marx St., 28; also city registry office at Lenina St., 44)',
        'Stolin District': 'Stolin city, Civil Registry Office of Stolin District Executive Committee (Krasnoarmeyskaya St., 30)',
        'David-Gorodok District': 'served by Civil Registry Office of Stolin District Executive Committee'
    },
    vitebsk: {
        'Beshenkovichi District': 'Beshenkovichi city, Civil Registry Office of Beshenkovichi District Executive Committee',
        'Braslav District': 'Braslav city, Civil Registry Office of Braslav District Executive Committee',
        'Verkhnedvinsk District': 'Verkhnedvinsk city, Civil Registry Office of Verkhnedvinsk District Executive Committee',
        'Vitebsk District': 'Vitebsk city, Civil Registry Office of Vitebsk District Executive Committee',
        'Glubokoye District': 'Glubokoye city, Civil Registry Office of Glubokoye District Executive Committee',
        'Gorodok District': 'Gorodok city, Civil Registry Office of Gorodok District Executive Committee',
        'Dokshitsy District': 'Dokshitsy city, Civil Registry Office of Dokshitsy District Executive Committee',
        'Dubrovno District': 'Dubrovno city, Civil Registry Office of Dubrovno District Executive Committee',
        'Lepel District': 'Lepel city, Civil Registry Office of Lepel District Executive Committee',
        'Liozno District': 'Liozno city, Civil Registry Office of Liozno District Executive Committee',
        'Miory District': 'Miory city, Civil Registry Office of Miory District Executive Committee',
        'Novopolotsk': 'City Civil Registry Office of Novopolotsk City Executive Committee',
        'Orsha District': 'Orsha city, Civil Registry Office of Orsha District Executive Committee',
        'Polotsk District': 'Polotsk city, Civil Registry Office of Polotsk District Executive Committee',
        'Postavy District': 'Postavy city, Civil Registry Office of Postavy District Executive Committee',
        'Rossony District': 'Rossony city, Civil Registry Office of Rossony District Executive Committee',
        'Senno District': 'Senno city, Civil Registry Office of Senno District Executive Committee',
        'Tolochin District': 'Tolochin city, Civil Registry Office of Tolochin District Executive Committee',
        'Ushachi District': 'Ushachi city, Civil Registry Office of Ushachi District Executive Committee',
        'Chashniki District': 'Chashniki city, Civil Registry Office of Chashniki District Executive Committee',
        'Sharkovshchina District': 'Sharkovshchina city, Civil Registry Office of Sharkovshchina District Executive Committee',
        'Shumilino District': 'Shumilino city, Civil Registry Office of Shumilino District Executive Committee'
    },
    gomel: {
        'Bragin District': 'Bragin city, Civil Registry Office of Bragin District Executive Committee',
        'Vetka District': 'Vetka city, Civil Registry Office of Vetka District Executive Committee',
        'Gomel District': 'Gomel city, Civil Registry Office of Gomel District Executive Committee',
        'Dobrush District': 'Dobrush city, Civil Registry Office of Dobrush District Executive Committee',
        'Yelsk District': 'Yelsk city, Civil Registry Office of Yelsk District Executive Committee',
        'Zhitkovichi District': 'Zhitkovichi city, Civil Registry Office of Zhitkovichi District Executive Committee',
        'Kalinkovichi District': 'Kalinkovichi city, Civil Registry Office of Kalinkovichi District Executive Committee',
        'Korma District': 'Korma city, Civil Registry Office of Korma District Executive Committee',
        'Lelchitsy District': 'Lelchitsy city, Civil Registry Office of Lelchitsy District Executive Committee',
        'Loev District': 'Loev city, Civil Registry Office of Loev District Executive Committee',
        'Mozyr District': 'Mozyr city, Civil Registry Office of Mozyr District Executive Committee',
        'Narovlya District': 'Narovlya city, Civil Registry Office of Narovlya District Executive Committee',
        'Oktyabrsky District': 'Oktyabrsky settlement, Civil Registry Office of Oktyabrsky District Executive Committee',
        'Petrikov District': 'Petrikov city, Civil Registry Office of Petrikov District Executive Committee',
        'Rechitsa District': 'Rechitsa city, Civil Registry Office of Rechitsa District Executive Committee',
        'Rogachev District': 'Rogachev city, Civil Registry Office of Rogachev District Executive Committee',
        'Svetlogorsk District': 'Svetlogorsk city, Civil Registry Office of Svetlogorsk District Executive Committee',
        'Khoiniki District': 'Khoiniki city, Civil Registry Office of Khoiniki District Executive Committee',
        'Chechersk District': 'Chechersk city, Civil Registry Office of Chechersk District Executive Committee'
    },
    grodno: {
        'Berestovitsa District': 'Bolshaya Berestovitsa town, Civil Registry Office of Berestovitsa District Executive Committee',
        'Voronovo District': 'Voronovo city, Civil Registry Office of Voronovo District Executive Committee',
        'Grodno District': 'Grodno city, Civil Registry Office of Grodno District Executive Committee',
        'Dyatlovo District': 'Dyatlovo city, Civil Registry Office of Dyatlovo District Executive Committee',
        'Zelva District': 'Zelva city, Civil Registry Office of Zelva District Executive Committee',
        'Ivye District': 'Ivye city, Civil Registry Office of Ivye District Executive Committee',
        'Korelichi District': 'Korelichi city, Civil Registry Office of Korelichi District Executive Committee',
        'Lida District': 'Lida city, Civil Registry Office of Lida District Executive Committee',
        'Mosty District': 'Mosty city, Civil Registry Office of Mosty District Executive Committee',
        'Novogrudok District': 'Novogrudok city, Civil Registry Office of Novogrudok District Executive Committee',
        'Oshmyany District': 'Oshmyany city, Civil Registry Office of Oshmyany District Executive Committee',
        'Svisloch District': 'Svisloch city, Civil Registry Office of Svisloch District Executive Committee',
        'Smorgon District': 'Smorgon city, Civil Registry Office of Smorgon District Executive Committee',
        'Slonim District': 'Slonim city, Civil Registry Office of Slonim District Executive Committee',
        'Shchuchin District': 'Shchuchin city, Civil Registry Office of Shchuchin District Executive Committee'
    },
    minsk: {
        'Berezino District': 'Berezino city, Civil Registry Office of Berezino District Executive Committee',
        'Cherven District': 'Cherven city, Civil Registry Office of Cherven District Executive Committee',
        'Dzerzhinsk District': 'Dzerzhinsk city, Civil Registry Office of Dzerzhinsk District Executive Committee',
        'Kletsk District': 'Kletsk city, Civil Registry Office of Kletsk District Executive Committee',
        'Kopyl District': 'Kopyl city, Civil Registry Office of Kopyl District Executive Committee',
        'Krupki District': 'Krupki city, Civil Registry Office of Krupki District Executive Committee',
        'Logoisk District': 'Logoisk city, Civil Registry Office of Logoisk District Executive Committee',
        'Lyuban District': 'Lyuban city, Civil Registry Office of Lyuban District Executive Committee',
        'Minsk District': 'Minsk city, Civil Registry Office of Minsk District Executive Committee',
        'Molodechno District': 'Molodechno city, Civil Registry Office of Molodechno District Executive Committee',
        'Myadel District': 'Myadel city, Civil Registry Office of Myadel District Executive Committee',
        'Nesvizh District': 'Nesvizh city, Civil Registry Office of Nesvizh District Executive Committee',
        'Pukhovichi District': 'Maryina Gorka city, Civil Registry Office of Pukhovichi District Executive Committee',
        'Slutsk District': 'Slutsk city, Civil Registry Office of Slutsk District Executive Committee',
        'Smolevichi District': 'Smolevichi city, Sovetskaya St., 148',
        'Soligorsk District': 'Soligorsk city, Lenina St., 37',
        'Starodorogi District': 'Starye Dorogi city, Proletarskaya St., 31',
        'Stolbtsy District': 'Stolbtsy city, Leninskaya St., 45',
        'Uzda District': 'Uzda city, Novitskogo St., 9',
        'Vileika District': 'Vileika city, Civil Registry Office of Vileika District Executive Committee',
        'Volozhin District': 'Volozhin city, Civil Registry Office of Volozhin District Executive Committee'
    },
    mogilev: {
        'Belynichi District': 'Belynichi city, Civil Registry Office of Belynichi District Executive Committee',
        'Bobruisk District': 'Bobruisk city, Civil Registry Office of Bobruisk District Executive Committee',
        'Chausy District': 'Chausy city, Civil Registry Office of Chausy District Executive Committee',
        'Cherikov District': 'Cherikov city, Civil Registry Office of Cherikov District Executive Committee',
        'Dribin District': 'Dribin city, Civil Registry Office of Dribin District Executive Committee',
        'Khotimsk District': 'Khotimsk city, Civil Registry Office of Khotimsk District Executive Committee',
        'Kirovsk District': 'Kirovsk city, Civil Registry Office of Kirovsk District Executive Committee',
        'Klimovichi District': 'Klimovichi city, Civil Registry Office of Klimovichi District Executive Committee',
        'Klichev District': 'Klichev city, Civil Registry Office of Klichev District Executive Committee',
        'Kostyukovichi District': 'Kostyukovichi city, Civil Registry Office of Kostyukovichi District Executive Committee',
        'Krasnopolye District': 'Krasnopolye city, Civil Registry Office of Krasnopolye District Executive Committee',
        'Krichev District': 'Krichev city, Civil Registry Office of Krichev District Executive Committee',
        'Mogilev District': 'Mogilev city, Civil Registry Office of Mogilev District Executive Committee',
        'Osipovichi District': 'Osipovichi city, Civil Registry Office of Osipovichi District Executive Committee',
        'Shklov District': 'Shklov city, Civil Registry Office of Shklov District Executive Committee',
        'Slavgorod District': 'Slavgorod city, Civil Registry Office of Slavgorod District Executive Committee'
    }
};

// Элементы DOM
const regionSelect = document.getElementById('regionSelect');
const districtSelect = document.getElementById('districtSelect');
const addressDisplay = document.querySelector('#addressDisplay .value');
const registryOffice = document.querySelector('#registryOffice .value');
const registerChildBtn = document.getElementById('registerChildBtn');
const registerResidenceBtn = document.getElementById('registerResidenceBtn');

// Modal elements
const birthModal = document.getElementById('birthModal');
const residenceModal = document.getElementById('residenceModal');
const successMessage = document.getElementById('successMessage');
const closeButtons = document.querySelectorAll('.close-btn');
const successBtn = document.querySelector('.success-btn');
const birthForm = document.getElementById('birthForm');
const residenceForm = document.getElementById('residenceForm');
const selectedRegionDisplay = document.getElementById('selectedRegionDisplay');
const selectedResidenceRegion = document.getElementById('selectedResidenceRegion');

// Обработчик изменения области
regionSelect.addEventListener('change', function () {
    const selectedRegion = this.value;

    // Сброс выбора района
    districtSelect.innerHTML = '<option value="">Choose District</option>';
    districtSelect.disabled = !selectedRegion;

    // Обновление отображения адреса и информации о ЗАГСе
    updateAddressDisplay();
    updateRegistryOfficeInfo();
    updateSelectedRegion();
    updateSelectedResidenceRegion();

    if (selectedRegion) {
        // Заполнение районов для выбранной области
        districtsData[selectedRegion].forEach(district => {
            const option = document.createElement('option');
            option.value = district;
            option.textContent = district;
            districtSelect.appendChild(option);
        });

        districtSelect.disabled = false;
    }
});

// Обработчик изменения района
districtSelect.addEventListener('change', function () {
    updateAddressDisplay();
    updateRegistryOfficeInfo();
    updateSelectedRegion();
    updateSelectedResidenceRegion();
});

// Функция обновления отображения адреса
function updateAddressDisplay() {
    const region = regionSelect.options[regionSelect.selectedIndex].text;
    const district = districtSelect.options[districtSelect.selectedIndex].text;

    if (region && region !== 'Choose Region' && district && district !== 'Choose District') {
        addressDisplay.textContent = `${district}, ${region} Region`;
    } else {
        addressDisplay.textContent = 'Choose region and district';
    }
}

// Функция обновления информации о ЗАГСе
function updateRegistryOfficeInfo() {
    const selectedRegion = regionSelect.value;
    const selectedDistrict = districtSelect.value;

    if (selectedRegion && selectedDistrict && registryOfficesData[selectedRegion] && registryOfficesData[selectedRegion][selectedDistrict]) {
        registryOffice.textContent = registryOfficesData[selectedRegion][selectedDistrict];
    } else {
        registryOffice.textContent = 'Information will appear here';
    }
}

// Open modals
registerChildBtn.addEventListener('click', function () {
    updateSelectedRegion();
    birthModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

registerResidenceBtn.addEventListener('click', function () {
    updateSelectedResidenceRegion();
    residenceModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

// Close modals
closeButtons.forEach(button => {
    button.addEventListener('click', function () {
        birthModal.style.display = 'none';
        residenceModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});

// Close modal when clicking outside
window.addEventListener('click', function (event) {
    if (event.target === birthModal) {
        birthModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (event.target === residenceModal) {
        residenceModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (event.target === successMessage) {
        successMessage.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close success message
successBtn.addEventListener('click', function () {
    successMessage.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Update selected region in modals
function updateSelectedRegion() {
    const region = regionSelect.options[regionSelect.selectedIndex].text;
    const district = districtSelect.options[districtSelect.selectedIndex].text;

    if (region && region !== 'Choose Region' && district && district !== 'Choose District') {
        selectedRegionDisplay.textContent = `${district}, ${region} Region`;
        selectedRegionDisplay.style.color = '#2d3748';
    } else {
        selectedRegionDisplay.textContent = 'Please select region and district first';
        selectedRegionDisplay.style.color = '#6c757d';
    }
}

function updateSelectedResidenceRegion() {
    const region = regionSelect.options[regionSelect.selectedIndex].text;
    const district = districtSelect.options[districtSelect.selectedIndex].text;

    if (region && region !== 'Choose Region' && district && district !== 'Choose District') {
        selectedResidenceRegion.textContent = `${district}, ${region} Region`;
        selectedResidenceRegion.style.color = '#2d3748';
    } else {
        selectedResidenceRegion.textContent = 'Please select region and district first';
        selectedResidenceRegion.style.color = '#6c757d';
    }
}

// Form submissions
birthForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate all fields
    const isValid = this.checkValidity();

    if (isValid) {
        birthModal.style.display = 'none';
        successMessage.style.display = 'block';
        this.reset();
    } else {
        // Trigger validation messages
        this.reportValidity();
    }
});

residenceForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const isValid = this.checkValidity();

    if (isValid) {
        residenceModal.style.display = 'none';
        successMessage.style.display = 'block';
        this.reset();
    } else {
        this.reportValidity();
    }
});

// Prevent form submission on enter in input fields
function preventEnterSubmission() {
    document.querySelectorAll('.modal-form input').forEach(input => {
        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
            }
        });
    });
}

// Real-time validation for identification numbers
function setupRealTimeValidation() {
    // For 14-character identification numbers
    document.querySelectorAll('input[pattern="[A-Za-z0-9]{14}"]').forEach(input => {
        input.addEventListener('input', function () {
            this.value = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
            if (this.value.length > 14) {
                this.value = this.value.slice(0, 14);
            }
        });
    });

    // For 6-digit certificate numbers
    document.querySelectorAll('input[pattern="\\d{6}"]').forEach(input => {
        input.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '');
            if (this.value.length > 6) {
                this.value = this.value.slice(0, 6);
            }
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize address display
    updateAddressDisplay();
    updateRegistryOfficeInfo();

    // Initialize modal regions
    updateSelectedRegion();
    updateSelectedResidenceRegion();

    // Setup real-time validation
    setupRealTimeValidation();

    // Prevent enter submission
    preventEnterSubmission();

    console.log('BabyRegister application initialized successfully!');
});

// Keyboard navigation for modals
document.addEventListener('keydown', function (e) {
    // Close modal on Escape key
    if (e.key === 'Escape') {
        if (birthModal.style.display === 'block') {
            birthModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (residenceModal.style.display === 'block') {
            residenceModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (successMessage.style.display === 'block') {
            successMessage.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
});

// Handle page refresh - reset forms
window.addEventListener('beforeunload', function () {
    birthForm.reset();
    residenceForm.reset();
});

// Additional utility functions
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ff6b6b';
        } else {
            input.style.borderColor = '#e9ecef';
        }
    });

    return isValid;
}

// Export functions for potential external use (if needed)
window.BabyRegister = {
    validateForm,
    updateAddressDisplay,
    updateRegistryOfficeInfo
};