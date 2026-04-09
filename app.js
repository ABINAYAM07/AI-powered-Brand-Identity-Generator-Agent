// Theme Toggle Logic
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

themeToggle.addEventListener('click', () => {
    htmlEl.classList.toggle('dark');
});

// Form Submission & Mock AI Generation
const form = document.getElementById('brandForm');
const loadingState = document.getElementById('loadingState');
const emptyState = document.getElementById('emptyState');
const resultsDashboard = document.getElementById('resultsDashboard');

// DOM Elements to populate
const logoGrid = document.getElementById('logoGrid');
const colorGrid = document.getElementById('colorGrid');
const colorRationale = document.getElementById('colorRationale');
const typographyContent = document.getElementById('typographyContent');
const voiceContent = document.getElementById('voiceContent');

// PDF Download
const downloadBtn = document.getElementById('downloadBtn');
downloadBtn.addEventListener('click', () => {
    const element = document.getElementById('resultsDashboard');
    const opt = {
        margin:       0.5,
        filename:     'brand_kit.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2 },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const companyName = document.getElementById('companyName').value;
    const industry = document.getElementById('industry').value;
    const audience = document.getElementById('audience').value;
    const values = document.getElementById('values').value;
    const personality = document.getElementById('personality').value;

    // Show Loading
    emptyState.classList.add('hidden');
    resultsDashboard.classList.add('hidden');
    loadingState.classList.remove('hidden');
    loadingState.classList.add('flex');

    // Simulate AI Network Request Delay
    setTimeout(() => {
        generateMockBrandData(companyName, personality);
        
        // Show Results
        loadingState.classList.remove('flex');
        loadingState.classList.add('hidden');
        resultsDashboard.classList.remove('hidden');
        resultsDashboard.classList.add('flex');
        
    }, 2500);
});

function generateMockBrandData(name, personality) {
    // Generate some dynamic mock data based on input
    
    // 1. Logos
    logoGrid.innerHTML = `
        <div class="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-center flex flex-col items-center justify-center min-h-[150px]">
            <span class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 mb-2">${name}</span>
            <p class="text-xs text-gray-500">Minimal Wordmark</p>
        </div>
        <div class="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-center flex flex-col items-center justify-center min-h-[150px]">
             <div class="flex items-center justify-center mb-2">
                <div class="w-8 h-8 rounded-full bg-blue-500 opacity-80 mix-blend-multiply"></div>
                <div class="w-8 h-8 rounded-full bg-purple-500 opacity-80 mix-blend-multiply -ml-4"></div>
             </div>
            <p class="text-xs text-gray-500">Abstract Emblem</p>
        </div>
    `;

    // 2. Colors
    let colors = [];
    if(personality === 'modern') {
        colors = [
            {hex: '#0F172A', title: 'Deep Slate', use: 'Primary'},
            {hex: '#3B82F6', title: 'Action Blue', use: 'Accent'},
            {hex: '#F8FAFC', title: 'Clean White', use: 'Background'},
            {hex: '#94A3B8', title: 'Muted Gray', use: 'Text'}
        ];
    } else if (personality === 'bold') {
        colors = [
            {hex: '#FF3B30', title: 'Energetic Red', use: 'Primary'},
            {hex: '#1C1C1E', title: 'Stark Black', use: 'Background'},
            {hex: '#FFD60A', title: 'Electric Yellow', use: 'Accent'},
        ];
    } else {
         colors = [
            {hex: '#10B981', title: 'Eco Green', use: 'Primary'},
            {hex: '#FFFFFF', title: 'Pure White', use: 'Background'},
            {hex: '#1E293B', title: 'Dark Slate', use: 'Text'},
            {hex: '#FBBF24', title: 'Sun Yellow', use: 'Accent'}
        ];
    }

    colorGrid.innerHTML = colors.map(c => `
        <div class="flex flex-col items-center">
            <div class="w-16 h-16 rounded-full shadow-md border border-gray-200 dark:border-gray-700 mb-2" style="background-color: ${c.hex};"></div>
            <span class="text-xs font-bold uppercase">${c.hex}</span>
            <span class="text-[10px] text-gray-500">${c.title}</span>
            <span class="text-[10px] font-medium bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full mt-1">${c.use}</span>
        </div>
    `).join('');

    colorRationale.innerHTML = `<strong>AI Reasoning:</strong> This palette matches the ${personality} personality. The primary color establishes immediate trust and recognition, while the accent color is designed with high contrast for digital call-to-action buttons.`;

    // 3. Typography
    typographyContent.innerHTML = `
        <div class="mb-4">
            <p class="text-xs text-gray-500 uppercase tracking-wider mb-1">Headings (Outfit)</p>
            <h1 class="text-3xl font-bold font-['Outfit']">The Quick Brown Fox</h1>
        </div>
        <div>
            <p class="text-xs text-gray-500 uppercase tracking-wider mb-1">Body (Inter)</p>
            <p class="text-sm font-['Inter'] text-gray-600 dark:text-gray-300">Jumps over the lazy dog. This font was chosen for maximum readability on mobile devices, ensuring accessibility while maintaining a ${personality} aesthetic.</p>
        </div>
    `;

    // 4. Voice
    voiceContent.innerHTML = `
        <ul class="list-disc pl-4 text-gray-600 dark:text-gray-300">
            <li><strong>Tone:</strong> Confident, direct, and approachable.</li>
            <li><strong>Do say:</strong> "Experience the future of our industry."</li>
            <li><strong>Don't say:</strong> Corporate jargon or overly complex terms.</li>
        </ul>
    `;
}
