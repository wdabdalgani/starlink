// AI Recommendations System for Starlink Chad
class AIRecommendationSystem {
    constructor() {
        this.userPreferences = {};
        this.browsingHistory = [];
        this.recommendations = [];
        this.analytics = {
            pageViews: {},
            deviceInterests: {},
            categoryInterests: {},
            searchHistory: []
        };
        
        this.initializeSystem();
    }

    initializeSystem() {
        this.loadUserData();
        this.trackUserBehavior();
        this.generateRecommendations();
        this.setupEventListeners();
    }

    loadUserData() {
        // Load user preferences from localStorage
        const savedPreferences = localStorage.getItem('starlinkUserPreferences');
        if (savedPreferences) {
            this.userPreferences = JSON.parse(savedPreferences);
        }

        // Load browsing history
        const savedHistory = localStorage.getItem('starlinkBrowsingHistory');
        if (savedHistory) {
            this.browsingHistory = JSON.parse(savedHistory);
        }
    }

    saveUserData() {
        localStorage.setItem('starlinkUserPreferences', JSON.stringify(this.userPreferences));
        localStorage.setItem('starlinkBrowsingHistory', JSON.stringify(this.browsingHistory));
    }

    trackUserBehavior() {
        // Track page views
        this.trackPageView(window.location.pathname);
        
        // Track device interactions
        this.trackDeviceInteractions();
        
        // Track search queries
        this.trackSearchQueries();
        
        // Track time spent on pages
        this.trackTimeOnPage();
    }

    trackPageView(page) {
        if (!this.analytics.pageViews[page]) {
            this.analytics.pageViews[page] = 0;
        }
        this.analytics.pageViews[page]++;
        
        this.browsingHistory.push({
            page: page,
            timestamp: new Date().toISOString(),
            duration: 0
        });
    }

    trackDeviceInteractions() {
        // Track clicks on device cards
        document.addEventListener('click', (e) => {
            const deviceCard = e.target.closest('.device-card, .accessory-card');
            if (deviceCard) {
                const deviceName = deviceCard.querySelector('h3')?.textContent;
                const deviceCategory = deviceCard.getAttribute('data-category');
                
                if (deviceName) {
                    this.recordDeviceInterest(deviceName, deviceCategory);
                }
            }
        });
    }

    trackSearchQueries() {
        // Track search inputs
        const searchInputs = document.querySelectorAll('input[type="text"]');
        searchInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                if (e.target.value.length > 2) {
                    this.analytics.searchHistory.push({
                        query: e.target.value,
                        timestamp: new Date().toISOString()
                    });
                }
            });
        });
    }

    trackTimeOnPage() {
        const startTime = Date.now();
        
        window.addEventListener('beforeunload', () => {
            const timeSpent = Date.now() - startTime;
            if (this.browsingHistory.length > 0) {
                this.browsingHistory[this.browsingHistory.length - 1].duration = timeSpent;
            }
            this.saveUserData();
        });
    }

    recordDeviceInterest(deviceName, category) {
        if (!this.analytics.deviceInterests[deviceName]) {
            this.analytics.deviceInterests[deviceName] = 0;
        }
        this.analytics.deviceInterests[deviceName]++;

        if (category) {
            if (!this.analytics.categoryInterests[category]) {
                this.analytics.categoryInterests[category] = 0;
            }
            this.analytics.categoryInterests[category]++;
        }

        this.saveUserData();
    }

    generateRecommendations() {
        this.recommendations = [];
        
        // Generate recommendations based on user behavior
        this.generateDeviceRecommendations();
        this.generateAccessoryRecommendations();
        this.generateServiceRecommendations();
        
        this.displayRecommendations();
    }

    generateDeviceRecommendations() {
        const popularDevices = this.getPopularDevices();
        const categoryPreferences = this.getCategoryPreferences();
        
        // Recommend devices based on interests
        popularDevices.forEach(device => {
            if (this.shouldRecommendDevice(device, categoryPreferences)) {
                this.recommendations.push({
                    type: 'device',
                    title: device.name,
                    description: device.description,
                    price: device.price,
                    image: device.image,
                    reason: this.getRecommendationReason(device),
                    confidence: this.calculateConfidence(device)
                });
            }
        });
    }

    generateAccessoryRecommendations() {
        const deviceInterests = Object.keys(this.analytics.deviceInterests);
        
        // Recommend accessories based on device interests
        const accessories = this.getAccessoriesForDevices(deviceInterests);
        
        accessories.forEach(accessory => {
            this.recommendations.push({
                type: 'accessory',
                title: accessory.name,
                description: accessory.description,
                price: accessory.price,
                image: accessory.image,
                reason: `مثالي مع ${accessory.compatibleDevice}`,
                confidence: 0.8
            });
        });
    }

    generateServiceRecommendations() {
        const userProfile = this.analyzeUserProfile();
        
        // Recommend services based on user profile
        if (userProfile.isBusiness) {
            this.recommendations.push({
                type: 'service',
                title: 'ستارلينك للأعمال',
                description: 'حل مثالي للشركات والمؤسسات',
                price: '$120/شهرياً',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                reason: 'مثالي للاستخدام التجاري',
                confidence: 0.9
            });
        }

        if (userProfile.isRural) {
            this.recommendations.push({
                type: 'service',
                title: 'ستارلينك الريفي',
                description: 'مصمم خصيصاً للمناطق الريفية',
                price: '$40/شهرياً',
                image: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80',
                reason: 'أسعار مدعومة للمناطق الريفية',
                confidence: 0.95
            });
        }
    }

    getPopularDevices() {
        return [
            {
                name: 'ستارلينك للمنازل',
                description: 'جهاز مثالي للاستخدام المنزلي',
                price: '$599',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                category: 'home'
            },
            {
                name: 'ستارلينك للسيارات',
                description: 'إنترنت عالي السرعة أثناء التنقل',
                price: '$2,500',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                category: 'vehicle'
            },
            {
                name: 'ستارلينك للأعمال',
                description: 'حل مثالي للشركات والمؤسسات',
                price: '$1,200',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                category: 'business'
            }
        ];
    }

    getAccessoriesForDevices(deviceNames) {
        const accessories = [];
        
        if (deviceNames.some(name => name.includes('ستارلينك للمنازل'))) {
            accessories.push({
                name: 'كابل طويل 50 متر',
                description: 'كابل طويل للتركيب في الأماكن البعيدة',
                price: '$45',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                compatibleDevice: 'ستارلينك للمنازل'
            });
        }

        if (deviceNames.some(name => name.includes('ستارلينك للسيارات'))) {
            accessories.push({
                name: 'حامل معدني قوي',
                description: 'حامل معدني قوي لتركيب الجهاز على السطح',
                price: '$80',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                compatibleDevice: 'ستارلينك للسيارات'
            });
        }

        return accessories;
    }

    shouldRecommendDevice(device, categoryPreferences) {
        // Simple recommendation logic
        const deviceCategory = device.category;
        const categoryInterest = categoryPreferences[deviceCategory] || 0;
        
        return categoryInterest > 0 || Math.random() > 0.7; // 30% chance for new recommendations
    }

    getRecommendationReason(device) {
        const reasons = [
            'بناءً على اهتماماتك',
            'الأكثر شعبية',
            'مثالي لاحتياجاتك',
            'يتماشى مع تفضيلاتك',
            'اختيار ذكي'
        ];
        
        return reasons[Math.floor(Math.random() * reasons.length)];
    }

    calculateConfidence(device) {
        const categoryInterest = this.analytics.categoryInterests[device.category] || 0;
        const deviceInterest = this.analytics.deviceInterests[device.name] || 0;
        
        return Math.min(0.9, (categoryInterest + deviceInterest) / 10);
    }

    getCategoryPreferences() {
        return this.analytics.categoryInterests;
    }

    analyzeUserProfile() {
        const profile = {
            isBusiness: false,
            isRural: false,
            isHomeUser: false,
            isTechSavvy: false
        };

        // Analyze based on browsing history and interests
        const categories = Object.keys(this.analytics.categoryInterests);
        
        if (categories.includes('business')) {
            profile.isBusiness = true;
        }
        
        if (categories.includes('rural')) {
            profile.isRural = true;
        }
        
        if (categories.includes('home')) {
            profile.isHomeUser = true;
        }

        // Check if user is tech-savvy based on search queries
        const techKeywords = ['ai', 'ذكاء اصطناعي', 'تقنية', 'تطبيق', 'برمجة'];
        const hasTechInterest = this.analytics.searchHistory.some(search => 
            techKeywords.some(keyword => search.query.toLowerCase().includes(keyword))
        );
        
        if (hasTechInterest) {
            profile.isTechSavvy = true;
        }

        return profile;
    }

    displayRecommendations() {
        const recommendationsContainer = document.getElementById('ai-recommendations');
        if (!recommendationsContainer) return;

        // Clear existing recommendations
        recommendationsContainer.innerHTML = '';

        // Display top 3 recommendations
        const topRecommendations = this.recommendations
            .sort((a, b) => b.confidence - a.confidence)
            .slice(0, 3);

        topRecommendations.forEach(rec => {
            const recCard = this.createRecommendationCard(rec);
            recommendationsContainer.appendChild(recCard);
        });
    }

    createRecommendationCard(recommendation) {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        card.innerHTML = `
            <img src="${recommendation.image}" alt="${recommendation.title}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 10px; margin-bottom: 1rem;">
            <h3>${recommendation.title}</h3>
            <p>${recommendation.description}</p>
            <p style="font-size: 1.2rem; font-weight: bold; color: #ffd700; margin-top: 1rem;">${recommendation.price}</p>
            <div style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
                <i class="fas fa-lightbulb"></i> ${recommendation.reason}
            </div>
            <div style="margin-top: 1rem;">
                <button onclick="aiSystem.addToCart('${recommendation.title}', '${recommendation.price}')" 
                        style="background: #1e3c72; color: white; border: none; padding: 8px 16px; border-radius: 20px; cursor: pointer; margin-right: 0.5rem;">
                    <i class="fas fa-shopping-cart"></i> أضف للسلة
                </button>
                <button onclick="aiSystem.viewDetails('${recommendation.title}')" 
                        style="background: transparent; color: #1e3c72; border: 2px solid #1e3c72; padding: 6px 16px; border-radius: 20px; cursor: pointer;">
                    التفاصيل
                </button>
            </div>
        `;
        return card;
    }

    addToCart(itemName, price) {
        // Add to cart functionality
        alert(`تم إضافة ${itemName} بسعر ${price} إلى السلة`);
        
        // Track this action
        this.recordDeviceInterest(itemName, 'purchase');
    }

    viewDetails(itemName) {
        // View details functionality
        alert(`عرض تفاصيل ${itemName}`);
        
        // Track this action
        this.recordDeviceInterest(itemName, 'view');
    }

    setupEventListeners() {
        // Listen for page changes (for SPA behavior)
        window.addEventListener('popstate', () => {
            this.trackPageView(window.location.pathname);
            this.generateRecommendations();
        });

        // Listen for scroll events to track engagement
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                this.trackEngagement();
            }, 1000);
        });
    }

    trackEngagement() {
        const scrollPercentage = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        
        if (scrollPercentage > 50) {
            // User is engaged with the content
            this.userPreferences.engagement = (this.userPreferences.engagement || 0) + 1;
            this.saveUserData();
        }
    }

    // Public methods for external use
    updatePreferences(preferences) {
        this.userPreferences = { ...this.userPreferences, ...preferences };
        this.saveUserData();
        this.generateRecommendations();
    }

    getRecommendations() {
        return this.recommendations;
    }

    getAnalytics() {
        return this.analytics;
    }

    clearData() {
        this.userPreferences = {};
        this.browsingHistory = [];
        this.analytics = {
            pageViews: {},
            deviceInterests: {},
            categoryInterests: {},
            searchHistory: []
        };
        this.saveUserData();
        this.generateRecommendations();
    }
}

// Initialize AI system when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.aiSystem = new AIRecommendationSystem();
    
    // Add AI-powered search suggestions
    const searchInputs = document.querySelectorAll('input[type="text"]');
    searchInputs.forEach(input => {
        input.addEventListener('focus', function() {
            aiSystem.showSearchSuggestions(this);
        });
    });
});

// AI-powered search suggestions
AIRecommendationSystem.prototype.showSearchSuggestions = function(input) {
    const suggestions = this.generateSearchSuggestions();
    const suggestionsContainer = this.createSuggestionsContainer(input);
    
    suggestions.forEach(suggestion => {
        const suggestionItem = document.createElement('div');
        suggestionItem.className = 'search-suggestion';
        suggestionItem.textContent = suggestion;
        suggestionItem.addEventListener('click', () => {
            input.value = suggestion;
            suggestionsContainer.remove();
            this.performSearch(suggestion);
        });
        suggestionsContainer.appendChild(suggestionItem);
    });
    
    input.parentNode.appendChild(suggestionsContainer);
};

AIRecommendationSystem.prototype.generateSearchSuggestions = function() {
    const suggestions = [
        'ستارلينك للمنازل',
        'ستارلينك للسيارات',
        'ستارلينك للأعمال',
        'كابل طويل',
        'حامل معدني',
        'هوائي إضافي',
        'أدوات التركيب',
        'صيانة ستارلينك',
        'تركيب ستارلينك',
        'تحسين السرعة'
    ];
    
    // Filter suggestions based on user interests
    const userInterests = Object.keys(this.analytics.deviceInterests);
    const filteredSuggestions = suggestions.filter(suggestion => 
        userInterests.some(interest => suggestion.includes(interest)) || 
        Math.random() > 0.5
    );
    
    return filteredSuggestions.slice(0, 5);
};

AIRecommendationSystem.prototype.createSuggestionsContainer = function(input) {
    const container = document.createElement('div');
    container.className = 'search-suggestions';
    container.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        z-index: 1000;
        max-height: 200px;
        overflow-y: auto;
    `;
    
    // Position relative to input
    input.parentNode.style.position = 'relative';
    
    return container;
};

AIRecommendationSystem.prototype.performSearch = function(query) {
    // Track search query
    this.analytics.searchHistory.push({
        query: query,
        timestamp: new Date().toISOString()
    });
    
    // Perform search (this would integrate with existing search functionality)
    console.log('Performing AI-powered search for:', query);
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIRecommendationSystem;
}
