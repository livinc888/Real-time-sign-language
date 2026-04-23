class SignLanguageDashboard {
  constructor() {
    this.modules = {
      animation: {
        url: "http://localhost:8100",
        name: "Text → Animation",
        icon: "fa-film",
      },
      sign: {
        url: "http://localhost:5173",
        name: "Text → Sign",
        icon: "fa-hand-paper",
      },
    };

    this.currentModule = null;
    this.isLoading = false;
    this.loadedModules = new Set(); // Track loaded modules
    this.isModuleLoading = false; // Prevent concurrent loading
    this.loadingTimeout = null; // Debounce loading

    this.init();
  }

  init() {
    this.bindEvents();
    this.showWelcomeScreen();
    this.checkModuleAvailability();
  }

  bindEvents() {
    // Debounced tab button clicks to prevent rapid firing
    document.querySelectorAll(".tab-button").forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const module = e.currentTarget.getAttribute("data-module");

        // Remove focus to prevent multiple clicks
        e.currentTarget.blur();

        this.loadModule(module);
      });
    });

    // Debounced info card clicks
    document.querySelectorAll(".info-card").forEach((card, index) => {
      card.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const modules = ["animation", "sign", "text"];

        // Remove focus to prevent multiple clicks
        e.currentTarget.blur();

        this.loadModule(modules[index]);
      });
    });

    // iframe load events
    const iframe = document.getElementById("moduleFrame");
    iframe.addEventListener("load", () => {
      this.onIframeLoad();
    });

    iframe.addEventListener("error", () => {
      this.onIframeError();
    });

    // Handle window resize
    window.addEventListener("resize", () => {
      this.handleResize();
    });
  }

  async loadModule(moduleType) {
    // Prevent duplicate loading and concurrent requests
    if (this.isModuleLoading || this.isLoading) {
      console.log("Module already loading or loading in progress");
      return;
    }

    // If same module is already loaded, just show it without reloading
    if (
      this.currentModule === moduleType &&
      this.loadedModules.has(moduleType)
    ) {
      console.log("Module already loaded, showing existing instance");
      this.showExistingModule();
      return;
    }

    const module = this.modules[moduleType];
    if (!module) {
      console.error(`Module ${moduleType} not found`);
      return;
    }

    try {
      this.isModuleLoading = true;
      this.showLoading();
      this.updateActiveTab(moduleType);

      // Clear any existing timeout
      if (this.loadingTimeout) {
        clearTimeout(this.loadingTimeout);
      }

      // Debounce loading to prevent rapid clicks
      this.loadingTimeout = setTimeout(async () => {
        try {
          // For Flask app, make fetch call to start Python
          if (moduleType === "text") {
            console.log("Starting Python detection via Flask");
            this.runSignDetection();
            return; // Don't load iframe for this module
          } else {
            // For other modules, check availability first
            const isAvailable = await this.checkModuleStatus(module.url);
            if (!isAvailable) {
              this.showModuleError(moduleType, module.url);
              return;
            }

            // Load the module only if not already loaded
            if (!this.loadedModules.has(moduleType)) {
              console.log(`Loading module: ${moduleType} from ${module.url}`);
              const iframe = document.getElementById("moduleFrame");
              iframe.src = module.url;
            } else {
              console.log(
                `Module ${moduleType} already loaded, showing existing`,
              );
              this.showExistingModule();
            }
          }

          this.currentModule = moduleType;
          this.loadedModules.add(moduleType);
        } catch (error) {
          console.error("Error in debounced loading:", error);
          this.showModuleError(moduleType, module.url);
        } finally {
          this.isModuleLoading = false;
        }
      }, 500); // Increased debounce to 500ms for more stability
    } catch (error) {
      console.error("Error loading module:", error);
      this.showModuleError(moduleType, module.url);
      this.isModuleLoading = false;
    }
  }

  async checkModuleStatus(url) {
    try {
      // Simple ping to check if server is running
      const response = await fetch(url, {
        method: "HEAD",
        mode: "no-cors",
        cache: "no-cache",
      });
      return true;
    } catch (error) {
      // For CORS issues, we'll assume the module might be available
      // and let the iframe handle the actual loading
      return true;
    }
  }

  async checkModuleAvailability() {
    const statusChecks = Object.entries(this.modules).map(
      async ([key, module]) => {
        const isAvailable = await this.checkModuleStatus(module.url);
        return { key, isAvailable };
      },
    );

    const results = await Promise.all(statusChecks);
    results.forEach(({ key, isAvailable }) => {
      const button = document.querySelector(`[data-module="${key}"]`);
      if (!isAvailable) {
        button.style.opacity = "0.5";
        button.title = `${module.name} - Server not running on ${module.url}`;
      } else {
        button.title = `${module.name} - Available`;
      }
    });
  }

  showExistingModule() {
    // Show already loaded module without reloading
    const iframeContainer = document.getElementById("iframeContainer");
    const welcomeScreen = document.getElementById("welcomeScreen");
    const loadingIndicator = document.getElementById("loadingIndicator");

    welcomeScreen.classList.add("hidden");
    loadingIndicator.classList.remove("active");
    iframeContainer.classList.add("active");

    this.hideLoading();
  }

  showLoading() {
    if (this.isLoading) return; // Prevent multiple loading states

    this.isLoading = true;
    const loadingIndicator = document.getElementById("loadingIndicator");
    const iframeContainer = document.getElementById("iframeContainer");
    const welcomeScreen = document.getElementById("welcomeScreen");

    loadingIndicator.classList.add("active");
    iframeContainer.classList.remove("active");
    welcomeScreen.classList.add("hidden");
  }

  hideLoading() {
    this.isLoading = false;
    this.isModuleLoading = false;
    const loadingIndicator = document.getElementById("loadingIndicator");
    loadingIndicator.classList.remove("active");
  }

  showWelcomeScreen() {
    const welcomeScreen = document.getElementById("welcomeScreen");
    const iframeContainer = document.getElementById("iframeContainer");
    const loadingIndicator = document.getElementById("loadingIndicator");

    welcomeScreen.classList.remove("hidden");
    iframeContainer.classList.remove("active");
    loadingIndicator.classList.remove("active");

    // Reset active tab
    document.querySelectorAll(".tab-button").forEach((btn) => {
      btn.classList.remove("active");
    });

    this.currentModule = null;
    this.isModuleLoading = false;

    // Clear loading timeout
    if (this.loadingTimeout) {
      clearTimeout(this.loadingTimeout);
      this.loadingTimeout = null;
    }
  }

  updateActiveTab(moduleType) {
    document.querySelectorAll(".tab-button").forEach((button) => {
      button.classList.remove("active");
    });

    const activeButton = document.querySelector(
      `[data-module="${moduleType}"]`,
    );
    if (activeButton) {
      activeButton.classList.add("active");
    }
  }

  onIframeLoad() {
    setTimeout(() => {
      this.hideLoading();
      const iframeContainer = document.getElementById("iframeContainer");
      iframeContainer.classList.add("active");
    }, 500);
  }

  onIframeError() {
    this.hideLoading();
    if (this.currentModule) {
      this.showModuleError(
        this.currentModule,
        this.modules[this.currentModule].url,
      );
    }
  }

  showModuleError(moduleType, url) {
    this.hideLoading();

    const errorHTML = `
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 100vh;
                background: linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 100%);
                color: white;
                font-family: 'Segoe UI', sans-serif;
                text-align: center;
                padding: 2rem;
            ">
                <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: #ff6b6b; margin-bottom: 2rem;"></i>
                <h2 style="font-size: 2rem; margin-bottom: 1rem;">Module Unavailable</h2>
                <p style="font-size: 1.2rem; color: #b0b0b0; margin-bottom: 1rem;">
                    Unable to load ${this.modules[moduleType].name}
                </p>
                <p style="font-size: 1rem; color: #888; margin-bottom: 2rem;">
                    Please make sure the server is running on:<br>
                    <code style="background: rgba(255,255,255,0.1); padding: 0.5rem; border-radius: 4px;">${url}</code>
                </p>
                <button onclick="dashboard.showWelcomeScreen()" style="
                    background: linear-gradient(135deg, #4a9eff 0%, #2a7fdb 100%);
                    border: none;
                    color: white;
                    padding: 1rem 2rem;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 500;
                    transition: transform 0.2s;
                " onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fas fa-home"></i> Back to Dashboard
                </button>
            </div>
        `;

    const iframe = document.getElementById("moduleFrame");
    iframe.srcdoc = errorHTML;

    const iframeContainer = document.getElementById("iframeContainer");
    iframeContainer.classList.add("active");
  }

  handleResize() {
    // Removed iframe reload on resize to prevent unwanted reloading
    // Iframe should maintain its state during resize
    console.log("Window resized, maintaining iframe state");
  }

  // Public method to reload current module
  reloadCurrentModule() {
    if (this.currentModule) {
      // Force reload by removing from loaded modules set
      this.loadedModules.delete(this.currentModule);
      this.loadModule(this.currentModule);
    }
  }

  // Method to run sign detection via Flask
  async runSignDetection() {
    try {
      const response = await fetch("http://localhost:5000/start");
      const result = await response.text();
      console.log("Detection started:", result);

      // Show status to user
      this.showDetectionStatus(result);
    } catch (error) {
      console.error("Failed to start detection:", error);
      this.showDetectionStatus("Failed to start detection");
    }
  }

  // Show detection status to user
  showDetectionStatus(message) {
    // Create a simple status notification
    const statusDiv = document.createElement("div");
    statusDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 1rem;
      border-radius: 8px;
      z-index: 10000;
      font-size: 1rem;
    `;
    statusDiv.textContent = message;
    document.body.appendChild(statusDiv);

    // Remove after 3 seconds
    setTimeout(() => {
      if (statusDiv.parentNode) {
        statusDiv.parentNode.removeChild(statusDiv);
      }
    }, 3000);
  }

  // Public method to get current module info
  getCurrentModule() {
    return this.currentModule ? this.modules[this.currentModule] : null;
  }
}

// Initialize dashboard when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.dashboard = new SignLanguageDashboard();

  // Add keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case "1":
          e.preventDefault();
          window.dashboard.loadModule("animation");
          break;
        case "2":
          e.preventDefault();
          window.dashboard.loadModule("sign");
          break;
                case "0":
          e.preventDefault();
          window.dashboard.showWelcomeScreen();
          break;
      }
    }
  });

  // Periodic availability check
  setInterval(() => {
    window.dashboard.checkModuleAvailability();
  }, 30000); // Check every 30 seconds
});

// Handle browser back/forward buttons
window.addEventListener("popstate", () => {
  if (window.dashboard.currentModule) {
    window.dashboard.showWelcomeScreen();
  }
});

// Prevent iframe from breaking out of the dashboard
window.addEventListener("message", (event) => {
  // Handle any cross-origin communication if needed
  console.log("Message from iframe:", event.data);
});

// Add error handling for unhandled promise rejections
window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled promise rejection:", event.reason);
});

// Export for potential external use
if (typeof module !== "undefined" && module.exports) {
  module.exports = SignLanguageDashboard;
}
