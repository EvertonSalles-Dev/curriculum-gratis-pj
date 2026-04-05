// Dados dos usuários (localStorage simula banco)
let users = JSON.parse(localStorage.getItem('users')) || {};

// Templates de currículo
const templates = [
    {
        id: 'modern',
        name: 'Moderno',
        description: 'Design contemporâneo e clean para profissionais criativos.'
    },
    {
        id: 'classic',
        name: 'Clássico Profissional',
        description: 'Layout elegante estilo LiveCareer para cargos executivos.'
    },
    {
        id: 'creative',
        name: 'Criativo',
        description: 'Cores vibrantes e elementos únicos para áreas artísticas.'
    },
    {
        id: 'tech',
        name: 'Tecnológico',
        description: 'Focado em TI e programação com design minimalista.'
    }
];

// Elementos DOM
const authSection = document.getElementById('auth-section');
const dashboardSection = document.getElementById('dashboard-section');
const editorModal = document.getElementById('editor-modal');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const templatesGrid = document.getElementById('templates-grid');
const userNameSpan = document.getElementById('user-name');
const logoutBtn = document.getElementById('logout-btn');
const resumeForm = document.getElementById('resume-form');
const editorTitle = document.getElementById('editor-title');

// Tab switching
function initTabs() {
    const tabContainer = document.querySelector('.tab-buttons');
    if (tabContainer) {
        tabContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-btn')) {
                document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
                
                e.target.classList.add('active');
                const tab = e.target.dataset.tab;
                const targetForm = document.getElementById(tab + '-form');
                if (targetForm) targetForm.classList.add('active');
            }
        });
    }
}

// Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (users[email] && users[email].password === password) {
        localStorage.setItem('currentUser', email);
        showDashboard(users[email].name);
    } else {
        alert('Email ou senha incorretos!');
    }
});

// Register
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    
    if (users[email]) {
        alert('Email já cadastrado!');
        return;
    }
    
    users[email] = { name, password };
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', email);
    showDashboard(name);
});

// Mostrar dashboard
function showDashboard(name) {
    authSection.style.display = 'none';
    dashboardSection.classList.remove('hidden');
    userNameSpan.textContent = name;
    loadTemplates();
}

// Carregar templates
function loadTemplates() {
    templatesGrid.innerHTML = '';
    templates.forEach(template => {
        const card = document.createElement('div');
        card.className = 'template-card';
        card.innerHTML = `
            <h4>${template.name}</h4>
            <p>${template.description}</p>
        `;
        card.onclick = () => openEditor(template);
        templatesGrid.appendChild(card);
    });
}

// Abrir editor
function openEditor(template) {
    editorTitle.textContent = `Editor - ${template.name}`;
    editorModal.classList.remove('hidden');
}

// Fechar modal
document.querySelector('.close').onclick = () => {
    editorModal.classList.add('hidden');
};

// Logout
logoutBtn.onclick = () => {
    localStorage.removeItem('currentUser');
    authSection.style.display = 'block';
    dashboardSection.classList.add('hidden');
    document.getElementById('login-form').classList.add('active');
};

// Get form data
function getFormData() {
    return {
        name: document.getElementById('name').value || 'Nome Completo',
        phone: document.getElementById('phone').value || '(00) 00000-0000',
        email: document.getElementById('email').value || 'email@exemplo.com',
        cityState: document.getElementById('city-state').value || 'Cidade, Estado',
        linkedin: document.getElementById('linkedin').value || '',
        github: document.getElementById('github').value || '',
        objective: document.getElementById('objective').value || 'Objetivo profissional.',
        softSkills: document.getElementById('soft-skills').value || 'Liderança, Trabalho em equipe.',
        experience: document.getElementById('experience').value || 'Experiência.',
        education: document.getElementById('education').value || 'Formação.',
        skills: document.getElementById('skills').value || 'Habilidades.',
        additional: document.getElementById('additional').value || 'Adicional.'
    };
}

// PDF MEIO A MEIO - FONTES MAIORES + ESPAÇO TOTAL
function generatePDF(data) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = 210;
    const margin = 12;
    const colWidth = (pageWidth - 2*margin) / 2 - 2;
    
    // HEADER REDUZIDO (22mm para mais espaço)
    doc.setFillColor(40, 50, 70);
    doc.rect(0, 0, pageWidth, 22, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('CURRÍCULO VITAE', pageWidth/2, 14, { align: 'center' });
    
    doc.setFontSize(15);
    const nameLines = doc.splitTextToSize(data.name.toUpperCase(), pageWidth-24);
    doc.text(nameLines, pageWidth/2, 22, { align: 'center' });
    
    // LINHA PRINCIPAL
    doc.setLineWidth(2.5);
    doc.setDrawColor(65, 125, 175);
    doc.line(margin, 27, pageWidth-margin, 27);
    
    // VERTICAL CENTRAL
    doc.setLineWidth(0.7);
    doc.setDrawColor(225, 225, 225);
    doc.line(pageWidth/2, 32, pageWidth/2, 295);
    
    // COLUNA ESQUERDA - FONTES MAIORES
    let leftY = 35;
    
    // CONTATO
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(50, 50, 50);
    doc.text('CONTATO', margin, leftY);
    
    leftY += 7;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(data.phone, margin, leftY);
    leftY += 5.5;
    doc.text(data.email, margin, leftY);
    leftY += 5.5;
    doc.text(data.cityState, margin, leftY);
    leftY += 6;
    
    // LINKS
    doc.setTextColor(65, 125, 175);
    doc.setFontSize(11);
    if (data.linkedin) {
        const linkLines = doc.splitTextToSize('LinkedIn', colWidth);
        doc.text(linkLines, margin, leftY);
        leftY += 5.5;
    }
    if (data.github) {
        const githubLines = doc.splitTextToSize('GitHub', colWidth);
        doc.text(githubLines, margin, leftY);
        leftY += 7;
    }
    
    // OBJETIVO
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(50, 50, 50);
    doc.text('OBJETIVO', margin, leftY);
    
    leftY += 7;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const objLines = doc.splitTextToSize(data.objective, colWidth);
    doc.text(objLines, margin, leftY);
    leftY += objLines.length * 5.5 + 6;
    
    // COMPETÊNCIAS
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('COMPETÊNCIAS', margin, leftY);
    
    leftY += 7;
    doc.setFontSize(10);
    const softLines = data.softSkills.split('\\n').filter(l => l.trim()).slice(0, 10);
    softLines.forEach((line, i) => {
        const bulletLines = doc.splitTextToSize(`• ${line}`, colWidth);
        doc.text(bulletLines, margin, leftY + (i * 5.2));
    });
    leftY += softLines.length * 5.2 + 5;
    
    // ADICIONAIS
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('ADICIONAIS', margin, leftY);
    
    leftY += 7;
    doc.setFontSize(10);
    const addLines = data.additional.split('\\n').filter(l => l.trim()).slice(0, 8);
    addLines.forEach((line, i) => {
        const addLinesText = doc.splitTextToSize(line, colWidth);
        doc.text(addLinesText, margin, leftY + (i * 5.2));
    });
    
    // COLUNA DIREITA
    let rightY = 35;
    
    // EXPERIÊNCIA (fontes maiores)
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('EXPERIÊNCIA', pageWidth/2 + 4, rightY);
    
    rightY += 7;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const expLines = data.experience.split('\\n').filter(l => l.trim()).slice(0, 14);
    expLines.forEach((line, i) => {
        const expLine = doc.splitTextToSize(line, colWidth);
        doc.text(expLine, pageWidth/2 + 4, rightY + (i * 5.2));
    });
    rightY += expLines.length * 5.2 + 5;
    
    // FORMAÇÃO
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('FORMAÇÃO', pageWidth/2 + 4, rightY);
    
    rightY += 7;
    doc.setFontSize(10);
    const eduLines = data.education.split('\\n').filter(l => l.trim()).slice(0, 10);
    eduLines.forEach((line, i) => {
        const eduLine = doc.splitTextToSize(line, colWidth);
        doc.text(eduLine, pageWidth/2 + 4, rightY + (i * 5.2));
    });
    
    // HABILIDADES (preenche resto)
    rightY += eduLines.length * 5.2 + 5;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('HABILIDADES', pageWidth/2 + 4, rightY);
    
    rightY += 7;
    doc.setFontSize(10);
    const skillLines = data.skills.split('\\n').filter(l => l.trim()).slice(0, 14);
    skillLines.forEach((skill, i) => {
        const skillLine = doc.splitTextToSize(skill, colWidth);
        doc.text(skillLine, pageWidth/2 + 4, rightY + (i * 5.2));
    });
    
    // FOOTER mínimo (últimos 10mm)
    doc.setFillColor(245, 247, 250);
    doc.rect(0, 287, pageWidth, 10, 'F');
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text('ResumePro - Currículo Profissional Completo | Layout Meio a Meio Otimizado', pageWidth/2, 294, { align: 'center' });
    
    doc.save('curriculo-folha-completa.pdf');
}

resumeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getFormData();
    generatePDF(data);
    alert('✅ PDF ocupando toda a folha gerado!');
});

// Initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser && users[currentUser]) {
        showDashboard(users[currentUser].name);
    }
});
