// Firebase Configuration
import { functionUrl } from "../config/config.js";
import { firebaseConfig } from "../config/config.js";
// Import Firebase Modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.19.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/9.19.1/firebase-auth.js";
import {
  getDatabase,
  ref,
  get,
  child,
} from "https://www.gstatic.com/firebasejs/9.19.1/firebase-database.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

// Auth Class
class Auth {
  constructor() {
    this.currentUser = null;
    this.currentTenant = null;
    this.loadSession();
  }

  // Load user session from local storage
  loadSession() {
    const savedUser = localStorage.getItem("currentUser");
    const savedTenant = localStorage.getItem("currentTenant");

    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
      this.currentTenant = savedTenant;
    }
  }

  // Login with Firebase Authentication
  async login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const firebaseUser = userCredential.user;
      const userKey = firebaseUser.uid;

      // Step 2: Fetch user-related data from the API
      const apiUrl = `${functionUrl.auth}?uid=${userKey}`;
      // const apiUrl = `${functionUrl.localAuth}?uid=${userKey}`;
      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error(
          `Failed to fetch data from API: ${response.statusText}`
        );
      }

      const apiData = await response.json();
      localStorage.setItem("apiData", JSON.stringify(apiData));
      const { adminData, tenantData, menuPermissionData } = apiData;

      if (!adminData || !tenantData || !menuPermissionData) {
        throw new Error("Incomplete data received from the API");
      }

      // Extract resolvedTenant and accessLevel
      const resolvedTenant = adminData.lastLogin;
      const accessLevel = tenantData.admins[apiData.userKey];

      if (!resolvedTenant || !accessLevel) {
        throw new Error("Invalid tenant or access level");
      }

      // const adminData = usersSnapshot.val();
      // const resolvedTenant = adminData.lastLogin;
      // const accessLevel = adminData.accounts[resolvedTenant];

      if (!resolvedTenant || !accessLevel) {
        throw new Error("Invalid tenant or access level");
      }

      // // Step 3: Combine permissions (if needed)
      // const defaultPermissionsUrl = `https://auth-jbivjvav4q-as.a.run.app/defaultPermissions`;
      // const defaultPermissionsResponse = await fetch(defaultPermissionsUrl);
      // const defaultPermissionsData = defaultPermissionsResponse.ok
      //   ? await defaultPermissionsResponse.json()
      //   : [];

      const allPermissions = [...menuPermissionData];

      // Step 4: Save current user data
      this.currentUser = {
        email,
        name: email.includes("gmail.com")
          ? email.replace("gmail.com", "").replace(/[^a-zA-Z0-9]/g, "")
          : email.replace(/[^a-zA-Z0-9]/g, ""), // Extract name from email
        role: `Role ${accessLevel}`, // Replace with real role names
        profile: accessLevel,
        tenant: resolvedTenant,
        permissions: allPermissions, // Include permissions for easier access
        auth: firebaseUser,
        img: firebaseUser.photoURL || "./asset/icon/user.svg",
      };

      this.currentTenant = resolvedTenant;

      // Save session to local storage
      localStorage.setItem("currentUser", JSON.stringify(this.currentUser));
      localStorage.setItem("currentTenant", resolvedTenant);

      return true;
    } catch (error) {
      console.error("Login failed:", error.message);
      return false;
    }
  }

  // Check if the user has permission to access a page
  async hasPermission(page) {
    if (!this.currentUser || !this.currentTenant) return false;

    const profileType = this.currentUser.profile;
    const permissionsSnapshot = await get(
      child(ref(db), `erp/access/permissions/profiles/${profileType}`)
    );

    if (!permissionsSnapshot.exists()) return false;

    const profilePermissions = permissionsSnapshot.val();
    const defaultPermissionsSnapshot = await get(
      child(ref(db), `erp/access/permissions/defaultPermissions`)
    );
    const defaultPermissions = defaultPermissionsSnapshot.exists()
      ? defaultPermissionsSnapshot.val()
      : [];

    const allPermissions = [...profilePermissions, ...defaultPermissions];
    return allPermissions.includes(page);
  }

  // Logout the user
  async logout() {
    try {
      await signOut(auth);
      this.currentUser = null;
      this.currentTenant = null;
      localStorage.removeItem("currentUser");
      localStorage.removeItem("currentTenant");
      window.location.reload();
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  }
}

export default Auth;

// Singleton Instance and Export
export const authInstance = new Auth();
export const currentUser = () => authInstance.currentUser;
