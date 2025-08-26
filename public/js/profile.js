class ProfileManager {
    constructor() {
        this.bindEvents();
    }

    bindEvents() {
        const logoutBtn = document.querySelector('.btn-logout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => auth.logout());
        }
    }

    updateProfileUI() {
        const userInfo = document.querySelector('.user-info');
        const userAvatar = document.querySelector('.user-avatar');
        
        if (auth.currentUser) {
            userInfo.innerHTML = `
                <div class="user-name">${auth.currentUser.name}</div>
                <div class="user-email">${auth.currentUser.email}</div>
            `;
            userAvatar.src = auth.currentUser.avatar;
        }
    }

    renderProfilePage() {
        return `
            <div class="page-header">
                <h1 class="page-title">User Profile</h1>
                <p class="page-subtitle">Manage your profile and permissions</p>
            </div>
            <div class="profile-content">
                <div class="profile-card">
                    <img src="${auth.currentUser.avatar}" alt="Profile" class="profile-avatar">
                    <h2>${auth.currentUser.name}</h2>
                    <p>${auth.currentUser.email}</p>
                    <div class="role-badge">${auth.currentUser.role.toUpperCase()}</div>
                </div>
                <div class="permissions-section">
                    <h3>Your Permissions</h3>
                    <div class="permissions-list">
                        ${this.renderPermissions()}
                    </div>
                </div>
            </div>
        `;
    }

    renderPermissions() {
        return auth.currentUser.permissions.map(permission => `
            <div class="permission-item">
                <i class="fas fa-check-circle"></i>
                <span>${permission === 'all' ? 'Full Access' : permission}</span>
            </div>
        `).join('');
    }
}

const profileManager = new ProfileManager();