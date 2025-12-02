/**
 * FlexCoach Pro - Enhanced JavaScript
 * Assignment 2: Full CRUD with LocalStorage & API Integration
 */

// ========================================
// Global State
// ========================================
let clients = [];
let currentClientId = null;

// ========================================
// Initialize Application
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    loadClientsFromStorage();
    initializePageFunctionality();
});

// ========================================
// LocalStorage Functions
// ========================================
function loadClientsFromStorage() {
    const storedClients = localStorage.getItem('flexcoach_clients');
    if (storedClients) {
        try {
            clients = JSON.parse(storedClients);
        } catch (error) {
            console.error('Error loading clients:', error);
            clients = [];
        }
    } else {
        // Pre-populate with sample data on first load (optional - for demonstration)
        clients = getSampleClients();
        saveClientsToStorage();
    }
}

function getSampleClients() {
    // Return sample clients for demonstration purposes
    // NOTE: This is OPTIONAL - can be removed or kept based on preference
    // Having sample data helps demonstrate the app features immediately
    // If you prefer to start with an empty list, return [] instead
    return [
        {
            id: '1701000001',
            name: 'John Smith',
            email: 'john.smith@email.com',
            phone: '+1 (555) 123-4567',
            age: 28,
            membershipStart: '2024-01-15',
            fitnessGoal: 'Muscle Gain',
            trainingHistory: 'Intermediate level, 2 years of gym experience. Focus on compound movements.',
            createdAt: '2024-01-15T10:00:00.000Z'
        },
        {
            id: '1701000002',
            name: 'Sarah Johnson',
            email: 'sarah.johnson@email.com',
            phone: '+1 (555) 234-5678',
            age: 35,
            membershipStart: '2024-02-01',
            fitnessGoal: 'Weight Loss',
            trainingHistory: 'Beginner, recently started fitness journey. Looking to lose 20 lbs.',
            createdAt: '2024-02-01T10:00:00.000Z'
        },
        {
            id: '1701000003',
            name: 'Michael Chen',
            email: 'michael.chen@email.com',
            phone: '+1 (555) 345-6789',
            age: 42,
            membershipStart: '2024-03-10',
            fitnessGoal: 'Endurance',
            trainingHistory: 'Marathon runner, training for upcoming half-marathon. Need strength training.',
            createdAt: '2024-03-10T10:00:00.000Z'
        },
        {
            id: '1701000004',
            name: 'Emily Davis',
            email: 'emily.davis@email.com',
            phone: '+1 (555) 456-7890',
            age: 26,
            membershipStart: '2024-04-05',
            fitnessGoal: 'Flexibility',
            trainingHistory: 'Yoga practitioner for 3 years. Want to add flexibility-focused workouts.',
            createdAt: '2024-04-05T10:00:00.000Z'
        },
        {
            id: '1701000005',
            name: 'David Rodriguez',
            email: 'david.rodriguez@email.com',
            phone: '+1 (555) 567-8901',
            age: 31,
            membershipStart: '2024-05-20',
            fitnessGoal: 'General Fitness',
            trainingHistory: 'Active lifestyle, plays recreational sports. Looking for well-rounded fitness.',
            createdAt: '2024-05-20T10:00:00.000Z'
        }
    ];
}

function saveClientsToStorage() {
    try {
        localStorage.setItem('flexcoach_clients', JSON.stringify(clients));
    } catch (error) {
        console.error('Error saving clients:', error);
        showToast('Error saving data. Storage may be full.', 'error');
    }
}

// ========================================
// Page-Specific Initialization
// ========================================
function initializePageFunctionality() {
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('new-client.html')) {
        initializeNewClientPage();
    } else if (currentPage.includes('client-list.html')) {
        initializeClientListPage();
    } else if (currentPage.includes('client-detail.html')) {
        initializeClientDetailPage();
    }
}

// ========================================
// NEW CLIENT PAGE
// ========================================
function initializeNewClientPage() {
    const form = document.getElementById('clientForm');
    const resetBtn = document.getElementById('resetBtn');
    
    if (form) {
        form.addEventListener('submit', handleAddClient);
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
            });
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            form.reset();
            clearAllErrors();
            showToast('Form has been reset', 'success');
        });
    }
}

function handleAddClient(e) {
    e.preventDefault();
    
    // Validate all fields
    if (!validateAllFields()) {
        showToast('Please fix all errors before submitting', 'error');
        return;
    }
    
    // Get form data
    const formData = {
        id: Date.now().toString(),
        name: document.getElementById('clientName').value.trim(),
        email: document.getElementById('clientEmail').value.trim().toLowerCase(),
        phone: document.getElementById('clientPhone').value.trim(),
        age: parseInt(document.getElementById('clientAge').value),
        membershipStart: document.getElementById('membershipStart').value,
        fitnessGoal: document.getElementById('fitnessGoal').value,
        trainingHistory: document.getElementById('trainingHistory').value.trim() || 'No training history provided',
        createdAt: new Date().toISOString()
    };
    
    // Check for duplicate email
    if (clients.some(client => client.email === formData.email)) {
        showToast('A client with this email already exists', 'error');
        document.getElementById('clientEmail').classList.add('error');
        document.getElementById('clientEmail').nextElementSibling.textContent = 'Email already exists in the system';
        return;
    }
    
    // Add to clients array
    clients.push(formData);
    
    // Save to localStorage
    saveClientsToStorage();
    
    // Show success message
    showToast('✅ Client added successfully!', 'success');
    
    // Reset form
    document.getElementById('clientForm').reset();
    clearAllErrors();
    
    // Redirect to client list after 1.5 seconds
    setTimeout(() => {
        window.location.href = 'client-list.html';
    }, 1500);
}

// ========================================
// CLIENT LIST PAGE
// ========================================
function initializeClientListPage() {
    renderClientList();
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

function renderClientList(filteredClients = null) {
    const tbody = document.querySelector('.client-table tbody');
    const emptyState = document.getElementById('emptyState');
    const tableContainer = document.querySelector('.table-container');
    
    if (!tbody) return;
    
    const clientsToRender = filteredClients || clients;
    
    // Clear tbody
    tbody.innerHTML = '';
    
    // Show/hide empty state
    if (clientsToRender.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        if (tableContainer) tableContainer.style.display = 'none';
        return;
    } else {
        if (emptyState) emptyState.style.display = 'none';
        if (tableContainer) tableContainer.style.display = 'block';
    }
    
    // Render rows
    clientsToRender.forEach((client, index) => {
        const row = createClientRow(client, index + 1);
        tbody.appendChild(row);
    });
}

function createClientRow(client, index) {
    const tr = document.createElement('tr');
    
    tr.innerHTML = `
        <td data-label="#">${index}</td>
        <td data-label="Name">${escapeHtml(client.name)}</td>
        <td data-label="Email">${escapeHtml(client.email)}</td>
        <td data-label="Phone">${escapeHtml(client.phone)}</td>
        <td data-label="Age">${client.age} years</td>
        <td data-label="Goal">${escapeHtml(client.fitnessGoal)}</td>
        <td data-label="Actions">
            <button class="action-btn view-btn" onclick="viewClient('${client.id}')">
                👁️ View
            </button>
            <button class="action-btn edit-btn" onclick="editClient('${client.id}')">
                ✏️ Edit
            </button>
            <button class="action-btn delete-btn" onclick="deleteClient('${client.id}')">
                🗑️ Delete
            </button>
        </td>
    `;
    
    return tr;
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (!searchTerm) {
        renderClientList();
        return;
    }
    
    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm) ||
        client.email.toLowerCase().includes(searchTerm) ||
        client.phone.includes(searchTerm)
    );
    
    renderClientList(filteredClients);
}

// ========================================
// VIEW CLIENT DETAIL
// ========================================
function viewClient(clientId) {
    // Store client ID in sessionStorage for detail page
    sessionStorage.setItem('viewClientId', clientId);
    window.location.href = 'client-detail.html';
}

function initializeClientDetailPage() {
    const clientId = sessionStorage.getItem('viewClientId');
    
    if (!clientId) {
        showToast('No client selected', 'error');
        setTimeout(() => {
            window.location.href = 'client-list.html';
        }, 1500);
        return;
    }
    
    const client = clients.find(c => c.id === clientId);
    
    if (!client) {
        showToast('Client not found', 'error');
        setTimeout(() => {
            window.location.href = 'client-list.html';
        }, 1500);
        return;
    }
    
    renderClientDetail(client);
    fetchExercisesForClient(client);
    
    // Back button
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = 'client-list.html';
        });
    }
}

function renderClientDetail(client) {
    const container = document.querySelector('.detail-container');
    if (!container) return;
    
    const initials = client.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const membershipDuration = calculateDuration(client.membershipStart);
    
    container.innerHTML = `
        <div class="detail-header">
            <div class="detail-avatar">${initials}</div>
            <div class="detail-info">
                <h2>${escapeHtml(client.name)}</h2>
                <div class="detail-badge">${escapeHtml(client.fitnessGoal)}</div>
            </div>
        </div>
        <div class="detail-body">
            <div class="detail-grid">
                <div class="detail-card">
                    <h3>📧 Email</h3>
                    <p>${escapeHtml(client.email)}</p>
                </div>
                <div class="detail-card">
                    <h3>📱 Phone</h3>
                    <p>${escapeHtml(client.phone)}</p>
                </div>
                <div class="detail-card">
                    <h3>🎂 Age</h3>
                    <p>${client.age} years old</p>
                </div>
                <div class="detail-card">
                    <h3>📅 Member Since</h3>
                    <p>${membershipDuration}</p>
                </div>
            </div>
            
            <div class="detail-section">
                <h3>🎯 Fitness Goal</h3>
                <p>${escapeHtml(client.fitnessGoal)}</p>
            </div>
            
            <div class="detail-section">
                <h3>📋 Training History</h3>
                <p>${escapeHtml(client.trainingHistory)}</p>
            </div>
            
            <div class="detail-section">
                <h3>💪 Suggested Exercises for Next Session</h3>
                <div id="exerciseList" class="loading">
                    <div class="spinner"></div>
                    <p>Loading exercises from Wger API...</p>
                </div>
            </div>
        </div>
    `;
}

// ========================================
// WGER API INTEGRATION
// ========================================
async function fetchExercisesForClient(client) {
    const exerciseContainer = document.getElementById('exerciseList');
    if (!exerciseContainer) return;
    
    try {
        // Fetch exercises from Wger API using exerciseinfo endpoint
        // This endpoint returns complete exercise data with names and descriptions
        const response = await fetch('https://wger.de/api/v2/exerciseinfo/?limit=100');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.results || data.results.length === 0) {
            throw new Error('No exercises found');
        }
        
        // Filter exercises that have English translations with names
        const validExercises = data.results.filter(ex => {
            const englishTranslation = ex.translations.find(t => t.language === 2);
            return englishTranslation && englishTranslation.name && englishTranslation.name.trim() !== '';
        });
        
        if (validExercises.length === 0) {
            throw new Error('No valid exercises with names found');
        }
        
        // Get 5 random exercises
        const exercises = getRandomExercises(validExercises, 5);
        
        // Render exercises
        renderExercises(exercises);
        
    } catch (error) {
        console.error('Error fetching exercises:', error);
        exerciseContainer.innerHTML = `
            <div class="error-state">
                <p>⚠️ Unable to load exercises from Wger API</p>
                <p style="color: #666; font-size: 0.9rem;">Please check your internet connection and try again.</p>
            </div>
        `;
    }
}

function getRandomExercises(exercises, count) {
    const shuffled = [...exercises].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function renderExercises(exercises) {
    const exerciseContainer = document.getElementById('exerciseList');
    if (!exerciseContainer) return;
    
    exerciseContainer.className = 'exercise-list';
    exerciseContainer.innerHTML = '';
    
    exercises.forEach((exercise, index) => {
        const exerciseItem = document.createElement('div');
        exerciseItem.className = 'exercise-item';
        
        // Get English translation (language ID 2)
        const englishTranslation = exercise.translations.find(t => t.language === 2);
        const name = englishTranslation ? englishTranslation.name : 'Exercise';
        const rawDescription = englishTranslation && englishTranslation.description 
            ? englishTranslation.description 
            : '';
        
        const description = rawDescription 
            ? stripHtml(rawDescription).slice(0, 150) + '...'
            : 'A great exercise to include in your fitness routine.';
        
        // Get category name if available
        const category = exercise.category ? ` (${exercise.category.name})` : '';
        
        exerciseItem.innerHTML = `
            <div class="exercise-number">${index + 1}</div>
            <div class="exercise-info">
                <h4>${escapeHtml(name)}${escapeHtml(category)}</h4>
                <p>${escapeHtml(description)}</p>
            </div>
        `;
        
        exerciseContainer.appendChild(exerciseItem);
    });
}

// ========================================
// EDIT CLIENT
// ========================================
function editClient(clientId) {
    const client = clients.find(c => c.id === clientId);
    if (!client) {
        showToast('Client not found', 'error');
        return;
    }
    
    // Store client data in sessionStorage
    sessionStorage.setItem('editClientData', JSON.stringify(client));
    
    // Create and show edit modal
    showEditModal(client);
}

function showEditModal(client) {
    // Check if modal already exists
    let modal = document.getElementById('editModal');
    
    if (!modal) {
        modal = createEditModal();
        document.body.appendChild(modal);
    }
    
    // Populate form
    document.getElementById('editClientId').value = client.id;
    document.getElementById('editClientName').value = client.name;
    document.getElementById('editClientEmail').value = client.email;
    document.getElementById('editClientPhone').value = client.phone;
    document.getElementById('editClientAge').value = client.age;
    document.getElementById('editMembershipStart').value = client.membershipStart;
    document.getElementById('editFitnessGoal').value = client.fitnessGoal;
    document.getElementById('editTrainingHistory').value = client.trainingHistory;
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function createEditModal() {
    const modal = document.createElement('div');
    modal.id = 'editModal';
    modal.className = 'modal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>✏️ Edit Client Information</h3>
                <button class="modal-close" onclick="closeEditModal()">&times;</button>
            </div>
            <div class="modal-body">
                <form id="editClientForm" class="client-form">
                    <input type="hidden" id="editClientId">
                    
                    <div class="form-group">
                        <label for="editClientName">Full Name *</label>
                        <input type="text" id="editClientName" required>
                        <span class="error-message"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="editClientEmail">Email Address *</label>
                        <input type="email" id="editClientEmail" required>
                        <span class="error-message"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="editClientPhone">Phone Number *</label>
                        <input type="tel" id="editClientPhone" required>
                        <span class="error-message"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="editClientAge">Age *</label>
                        <input type="number" id="editClientAge" min="1" max="120" required>
                        <span class="error-message"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="editMembershipStart">Membership Start Date *</label>
                        <input type="date" id="editMembershipStart" required>
                        <span class="error-message"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="editFitnessGoal">Fitness Goal *</label>
                        <select id="editFitnessGoal" required>
                            <option value="">Select a goal...</option>
                            <option value="Weight Loss">Weight Loss</option>
                            <option value="Muscle Gain">Muscle Gain</option>
                            <option value="Endurance">Endurance Training</option>
                            <option value="Flexibility">Flexibility & Mobility</option>
                            <option value="General Fitness">General Fitness</option>
                            <option value="Sports Performance">Sports Performance</option>
                            <option value="Rehabilitation">Rehabilitation</option>
                        </select>
                        <span class="error-message"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="editTrainingHistory">Training History</label>
                        <textarea id="editTrainingHistory" rows="4"></textarea>
                        <span class="error-message"></span>
                    </div>
                </form>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-secondary" onclick="closeEditModal()">
                    ❌ Cancel
                </button>
                <button type="button" class="btn-primary" onclick="handleEditSubmit()">
                    ✅ Save Changes
                </button>
            </div>
        </div>
    `;
    
    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeEditModal();
        }
    });
    
    return modal;
}

function handleEditSubmit() {
    // Validate edit form
    if (!validateEditForm()) {
        showToast('Please fix all errors before saving', 'error');
        return;
    }
    
    const clientId = document.getElementById('editClientId').value;
    const clientIndex = clients.findIndex(c => c.id === clientId);
    
    if (clientIndex === -1) {
        showToast('Client not found', 'error');
        return;
    }
    
    const email = document.getElementById('editClientEmail').value.trim().toLowerCase();
    
    // Check for duplicate email (excluding current client)
    if (clients.some(c => c.id !== clientId && c.email === email)) {
        showToast('A client with this email already exists', 'error');
        return;
    }
    
    // Update client
    clients[clientIndex] = {
        ...clients[clientIndex],
        name: document.getElementById('editClientName').value.trim(),
        email: email,
        phone: document.getElementById('editClientPhone').value.trim(),
        age: parseInt(document.getElementById('editClientAge').value),
        membershipStart: document.getElementById('editMembershipStart').value,
        fitnessGoal: document.getElementById('editFitnessGoal').value,
        trainingHistory: document.getElementById('editTrainingHistory').value.trim() || 'No training history provided',
        updatedAt: new Date().toISOString()
    };
    
    // Save to localStorage
    saveClientsToStorage();
    
    // Show success message
    showToast('✅ Client updated successfully!', 'success');
    
    // Close modal
    closeEditModal();
    
    // Re-render list
    renderClientList();
}

function closeEditModal() {
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========================================
// DELETE CLIENT
// ========================================
function deleteClient(clientId) {
    const client = clients.find(c => c.id === clientId);
    if (!client) {
        showToast('Client not found', 'error');
        return;
    }
    
    showDeleteModal(client);
}

function showDeleteModal(client) {
    let modal = document.getElementById('deleteModal');
    
    if (!modal) {
        modal = createDeleteModal();
        document.body.appendChild(modal);
    }
    
    document.getElementById('deleteClientName').textContent = client.name;
    document.getElementById('confirmDeleteBtn').onclick = () => confirmDelete(client.id);
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function createDeleteModal() {
    const modal = document.createElement('div');
    modal.id = 'deleteModal';
    modal.className = 'modal';
    
    modal.innerHTML = `
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h3>⚠️ Confirm Deletion</h3>
                <button class="modal-close" onclick="closeDeleteModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Are you sure you want to delete <strong id="deleteClientName"></strong>?</p>
                <p style="color: #666; margin-top: 1rem;">This action cannot be undone.</p>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-secondary" onclick="closeDeleteModal()">
                    Cancel
                </button>
                <button type="button" id="confirmDeleteBtn" class="delete-btn">
                    🗑️ Delete Client
                </button>
            </div>
        </div>
    `;
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeDeleteModal();
        }
    });
    
    return modal;
}

function confirmDelete(clientId) {
    clients = clients.filter(c => c.id !== clientId);
    saveClientsToStorage();
    
    showToast('✅ Client deleted successfully', 'success');
    closeDeleteModal();
    renderClientList();
}

function closeDeleteModal() {
    const modal = document.getElementById('deleteModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========================================
// VALIDATION FUNCTIONS
// ========================================
function validateAllFields() {
    let isValid = true;
    
    const name = document.getElementById('clientName');
    const email = document.getElementById('clientEmail');
    const phone = document.getElementById('clientPhone');
    const age = document.getElementById('clientAge');
    const membershipStart = document.getElementById('membershipStart');
    const fitnessGoal = document.getElementById('fitnessGoal');
    
    if (name && !validateField(name)) isValid = false;
    if (email && !validateField(email)) isValid = false;
    if (phone && !validateField(phone)) isValid = false;
    if (age && !validateField(age)) isValid = false;
    if (membershipStart && !validateField(membershipStart)) isValid = false;
    if (fitnessGoal && !validateField(fitnessGoal)) isValid = false;
    
    return isValid;
}

function validateEditForm() {
    let isValid = true;
    
    const fields = [
        'editClientName',
        'editClientEmail',
        'editClientPhone',
        'editClientAge',
        'editMembershipStart',
        'editFitnessGoal'
    ];
    
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const errorSpan = field.nextElementSibling;
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous error
    field.classList.remove('error');
    if (errorSpan && errorSpan.classList.contains('error-message')) {
        errorSpan.textContent = '';
    }
    
    // Check if required
    if (field.hasAttribute('required') && !value) {
        errorMessage = 'This field is required';
        isValid = false;
    }
    // Name validation
    else if (field.id.includes('Name') && value) {
        if (value.length < 2) {
            errorMessage = 'Name must be at least 2 characters';
            isValid = false;
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
            errorMessage = 'Name can only contain letters and spaces';
            isValid = false;
        }
    }
    // Email validation
    else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorMessage = 'Please enter a valid email address';
            isValid = false;
        }
    }
    // Phone validation
    else if (field.id.includes('Phone') && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        const digitsOnly = value.replace(/\D/g, '');
        if (!phoneRegex.test(value)) {
            errorMessage = 'Phone can only contain numbers, spaces, +, -, ( )';
            isValid = false;
        } else if (digitsOnly.length < 10) {
            errorMessage = 'Phone number must be at least 10 digits';
            isValid = false;
        }
    }
    // Age validation
    else if (field.id.includes('Age') && value) {
        const age = parseInt(value);
        if (isNaN(age) || age <= 0) {
            errorMessage = 'Age must be greater than 0';
            isValid = false;
        } else if (age > 120) {
            errorMessage = 'Please enter a valid age';
            isValid = false;
        }
    }
    // Date validation
    else if (field.type === 'date' && value) {
        const selectedDate = new Date(value);
        const today = new Date();
        if (selectedDate > today) {
            errorMessage = 'Date cannot be in the future';
            isValid = false;
        }
    }
    // Select validation
    else if (field.tagName === 'SELECT' && field.hasAttribute('required') && !value) {
        errorMessage = 'Please select an option';
        isValid = false;
    }
    
    // Show error if invalid
    if (!isValid) {
        field.classList.add('error');
        if (errorSpan && errorSpan.classList.contains('error-message')) {
            errorSpan.textContent = errorMessage;
        }
    }
    
    return isValid;
}

function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    document.querySelectorAll('.form-control, input, select, textarea').forEach(el => {
        el.classList.remove('error');
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function showToast(message, type = 'success') {
    let toast = document.getElementById('toast');
    
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️'
    };
    
    toast.innerHTML = `<span class="toast-icon">${icons[type] || '✅'}</span><span>${message}</span>`;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
}

function calculateDuration(startDate) {
    const start = new Date(startDate);
    const now = new Date();
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 30) {
        return `${diffDays} day${diffDays !== 1 ? 's' : ''}`;
    } else if (diffDays < 365) {
        const months = Math.floor(diffDays / 30);
        return `${months} month${months !== 1 ? 's' : ''}`;
    } else {
        const years = Math.floor(diffDays / 365);
        const months = Math.floor((diffDays % 365) / 30);
        return `${years} year${years !== 1 ? 's' : ''}${months > 0 ? `, ${months} month${months !== 1 ? 's' : ''}` : ''}`;
    }
}
