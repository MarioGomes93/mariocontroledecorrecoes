// Dados das matérias
const subjects = [
    // Segundo ano
    { name: 'Carreira e Competência', year: '2º ano', activities: 7 },
    { name: 'Redes de Computadores', year: '2º ano', activities: 7 },
    { name: 'Processo de Desenvolvimento de Software', year: '2º ano', activities: 7 },
    { name: 'Lógica de Programação', year: '2º ano', activities: 7 },
    
    // Terceiro ano
    { name: 'Backend', year: '3º ano', activities: 7 },
    { name: 'Inteligência Artificial', year: '3º ano', activities: 7 },
    { name: 'Frontend', year: '3º ano', activities: 7 },
    { name: 'Mobile', year: '3º ano', activities: 7 },
    { name: 'Modelagem e Banco de Dados', year: '3º ano', activities: 7 },
    { name: 'Projeto Multidisciplinar', year: '3º ano', activities: 7 },
    { name: 'Versionamento de Código', year: '3º ano', activities: 7 },
];

// Estado da aplicação
let state = loadState();

// Função para carregar estado do localStorage
function loadState() {
    const saved = localStorage.getItem('correctionTracker');
    if (saved) {
        return JSON.parse(saved);
    }
    
    // Inicializar com estado vazio
    const initialState = {};
    subjects.forEach((subject, idx) => {
        const key = `subject_${idx}`;
        initialState[key] = new Array(subject.activities).fill(false);
    });
    
    return initialState;
}

// Função para salvar estado
function saveState() {
    localStorage.setItem('correctionTracker', JSON.stringify(state));
    updateProgress();
}

// Função para renderizar a interface
function render() {
    const grid = document.getElementById('subjectsGrid');
    grid.innerHTML = '';
    
    subjects.forEach((subject, index) => {
        const card = createSubjectCard(subject, index);
        grid.appendChild(card);
    });
}

// Função para criar card de disciplina
function createSubjectCard(subject, index) {
    const card = document.createElement('div');
    card.className = 'subject-card';
    
    const stateKey = `subject_${index}`;
    const activities = state[stateKey] || new Array(subject.activities).fill(false);
    
    const completed = activities.filter(a => a).length;
    const percentage = Math.round((completed / subject.activities) * 100);
    
    let cardHTML = `
        <div class="subject-title">
            ${subject.name}
            <span class="subject-year">${subject.year}</span>
        </div>
        <div class="activities-list">
    `;
    
    for (let i = 0; i < subject.activities; i++) {
        const isChecked = activities[i];
        const checkmark = isChecked ? '✓' : '';
        cardHTML += `
            <label class="activity-item">
                <input 
                    type="checkbox" 
                    ${isChecked ? 'checked' : ''}
                    onchange="toggleActivity(${index}, ${i})"
                >
                <span class="activity-label">Atividade ${i + 1}</span>
                <span class="check-mark">${checkmark}</span>
            </label>
        `;
    }
    
    cardHTML += `
        </div>
        <div class="subject-progress">
            <div class="progress-text">
                <span>${completed}/${subject.activities}</span>
                <span>${percentage}%</span>
            </div>
            <div class="mini-progress-bar">
                <div class="mini-progress-fill" style="width: ${percentage}%"></div>
            </div>
        </div>
    `;
    
    card.innerHTML = cardHTML;
    return card;
}

// Função para alternar atividade
function toggleActivity(subjectIndex, activityIndex) {
    const key = `subject_${subjectIndex}`;
    state[key][activityIndex] = !state[key][activityIndex];
    saveState();
    render();
}

// Função para atualizar progresso geral
function updateProgress() {
    let totalCompleted = 0;
    let totalActivities = 0;
    
    subjects.forEach((subject, idx) => {
        const key = `subject_${idx}`;
        const activities = state[key];
        totalActivities += subject.activities;
        totalCompleted += activities.filter(a => a).length;
    });
    
    const percentage = Math.round((totalCompleted / totalActivities) * 100);
    
    document.getElementById('progressText').textContent = `Progresso: ${totalCompleted}/${totalActivities}`;
    document.getElementById('progressFill').style.width = `${percentage}%`;
}

// Função para limpar tudo
document.getElementById('resetBtn').addEventListener('click', () => {
    if (confirm('Tem certeza que deseja limpar todas as correções?')) {
        subjects.forEach((subject, idx) => {
            const key = `subject_${idx}`;
            state[key] = new Array(subject.activities).fill(false);
        });
        saveState();
        render();
        showToast('✓ Todas as correções foram limpas');
    }
});

// Função para exportar dados
document.getElementById('exportBtn').addEventListener('click', () => {
    let csv = 'Matéria,Ano,Atividade 1,Atividade 2,Atividade 3,Atividade 4,Atividade 5,Atividade 6,Atividade 7\n';
    
    subjects.forEach((subject, idx) => {
        const key = `subject_${idx}`;
        const activities = state[key];
        const row = [
            subject.name,
            subject.year,
            ...activities.map(a => a ? '✓' : '☐')
        ].join(',');
        csv += row + '\n';
    });
    
    // Download do arquivo
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `correções_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    
    showToast('📊 Dados exportados com sucesso');
});

// Função para mostrar notificação
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Inicializar
render();
updateProgress();
