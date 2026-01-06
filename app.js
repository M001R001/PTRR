const App = {
    data: {
        rules: null,
        attributes: null,
        exemptions: null,
        shortDated: null,
        allocations: null,
        responsibility: null
    },
    state: {
        currentTab: 'rules',
        selectedJurisdictions: [],
        selectedProducts: [],
        searchQuery: ''
    },

    init: async function () {
        this.cacheDOM();
        this.bindEvents();
        await this.loadData();
    },

    cacheDOM: function () {
        this.dom = {
            navLinks: document.querySelectorAll('.nav-links li'),
            contentArea: document.getElementById('contentArea'),
            loading: document.getElementById('contentLoading'),
            jurisdictionMultiSelect: document.getElementById('jurisdictionMultiSelect'),
            productMultiSelect: document.getElementById('productMultiSelect'),
            searchInput: document.getElementById('globalSearch'),
            contextFilters: document.querySelector('.context-filters'),
            activeFiltersBar: document.getElementById('activeFiltersBar'),
            activeFiltersList: document.getElementById('activeFiltersList')
        };
    },

    bindEvents: function () {
        // Navigation
        this.dom.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Multi-Select Dropdowns
        this.initMultiSelect(this.dom.jurisdictionMultiSelect, 'jurisdiction');
        this.initMultiSelect(this.dom.productMultiSelect, 'product');

        // Search
        this.dom.searchInput.addEventListener('input', (e) => {
            this.state.searchQuery = e.target.value.toLowerCase();
            this.renderCurrentView();
        });

        // Active Filter Removal
        if (this.dom.activeFiltersList) {
            this.dom.activeFiltersList.addEventListener('click', (e) => {
                const removeBtn = e.target.closest('.remove-tag');
                if (removeBtn) {
                    const type = removeBtn.dataset.type;
                    const value = removeBtn.dataset.value;
                    this.removeFilter(type, value);
                }
            });
        }

        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.multi-select-wrapper')) {
                document.querySelectorAll('.multi-select-dropdown').forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
                document.querySelectorAll('.multi-select-trigger').forEach(trigger => {
                    trigger.classList.remove('active');
                });
            }
        });
    },

    initMultiSelect: function (wrapper, type) {
        const trigger = wrapper.querySelector('.multi-select-trigger');
        const dropdown = wrapper.querySelector('.multi-select-dropdown');
        const checkboxes = wrapper.querySelectorAll('input[type="checkbox"]');
        const selectAllBtn = wrapper.querySelector('.select-all');
        const clearAllBtn = wrapper.querySelector('.clear-all');
        const label = wrapper.querySelector('.multi-select-label');

        // Toggle dropdown
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = dropdown.classList.contains('active');

            // Close all dropdowns
            document.querySelectorAll('.multi-select-dropdown').forEach(d => d.classList.remove('active'));
            document.querySelectorAll('.multi-select-trigger').forEach(t => t.classList.remove('active'));

            // Toggle current
            if (!isActive) {
                dropdown.classList.add('active');
                trigger.classList.add('active');
            }
        });

        // Checkbox change
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.updateMultiSelectState(type, wrapper);
            });
        });

        // Select All
        selectAllBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            checkboxes.forEach(cb => cb.checked = true);
            this.updateMultiSelectState(type, wrapper);
        });

        // Clear All
        clearAllBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            checkboxes.forEach(cb => cb.checked = false);
            this.updateMultiSelectState(type, wrapper);
        });
    },

    updateMultiSelectState: function (type, wrapper) {
        const checkboxes = wrapper.querySelectorAll('input[type="checkbox"]');
        const label = wrapper.querySelector('.multi-select-label');
        const selected = Array.from(checkboxes).filter(cb => cb.checked).map(cb => cb.value);

        if (type === 'jurisdiction') {
            this.state.selectedJurisdictions = selected;
            if (selected.length === 0) {
                label.innerHTML = 'All Jurisdictions';
            } else if (selected.length === 1) {
                label.innerHTML = selected[0];
            } else {
                label.innerHTML = `${selected.length} Jurisdictions <span class="multi-select-count">${selected.length}</span>`;
            }
        } else if (type === 'product') {
            this.state.selectedProducts = selected;
            if (selected.length === 0) {
                label.innerHTML = 'All Products';
            } else if (selected.length === 1) {
                const checkbox = Array.from(checkboxes).find(cb => cb.value === selected[0]);
                const labelText = checkbox.nextElementSibling.textContent;
                label.innerHTML = labelText;
            } else {
                label.innerHTML = `${selected.length} Products <span class="multi-select-count">${selected.length}</span>`;
            }
        }

        this.updateActiveFiltersUI();
        this.renderCurrentView();
    },

    toggleJurisdictionSelection: function (code) {
        const index = this.state.selectedJurisdictions.indexOf(code);
        if (index === -1) {
            this.state.selectedJurisdictions.push(code);
        } else {
            this.state.selectedJurisdictions.splice(index, 1);
        }
        this.syncJurisdictionFilterUI();
        this.renderCurrentView();
    },

    syncJurisdictionFilterUI: function () {
        const wrapper = this.dom.jurisdictionMultiSelect;
        const checkboxes = wrapper.querySelectorAll('input[type="checkbox"]');
        const label = wrapper.querySelector('.multi-select-label');
        const selected = this.state.selectedJurisdictions;

        // Sync Checkboxes
        checkboxes.forEach(cb => {
            cb.checked = selected.includes(cb.value);
        });

        if (selected.length === 0) {
            label.innerHTML = 'All Jurisdictions';
        } else if (selected.length === 1) {
            label.innerHTML = selected[0];
        } else {
            label.innerHTML = `${selected.length} Jurisdictions <span class="multi-select-count">${selected.length}</span>`;
        }
        this.updateActiveFiltersUI();
    },

    syncProductFilterUI: function () {
        const wrapper = this.dom.productMultiSelect;
        const checkboxes = wrapper.querySelectorAll('input[type="checkbox"]');
        const label = wrapper.querySelector('.multi-select-label');
        const selected = this.state.selectedProducts;

        checkboxes.forEach(cb => {
            cb.checked = selected.includes(cb.value);
        });

        if (selected.length === 0) {
            label.innerHTML = 'All Products';
        } else if (selected.length === 1) {
            const checkbox = Array.from(checkboxes).find(cb => cb.value === selected[0]);
            const labelText = checkbox ? checkbox.nextElementSibling.textContent : selected[0];
            label.innerHTML = labelText;
        } else {
            label.innerHTML = `${selected.length} Products <span class="multi-select-count">${selected.length}</span>`;
        }
        this.updateActiveFiltersUI();
    },

    updateActiveFiltersUI: function () {
        if (!this.dom.activeFiltersList) return;
        const container = this.dom.activeFiltersList;
        container.innerHTML = '';

        // Jurisdictions
        this.state.selectedJurisdictions.forEach(jur => {
            const tag = document.createElement('div');
            tag.className = 'filter-tag';
            tag.innerHTML = `
                <span class="tag-label">${jur}</span>
                <span class="remove-tag" data-type="jurisdiction" data-value="${jur}">
                    <i class="fa-solid fa-xmark"></i>
                </span>
            `;
            container.appendChild(tag);
        });

        // Products
        this.state.selectedProducts.forEach(prod => {
            let label = prod.replace(/_/g, ' ');
            if (prod === 'FX_SPOT') label = 'FX Spot';
            if (prod === 'FX_SWAP') label = 'FX Swap';

            const tag = document.createElement('div');
            tag.className = 'filter-tag';
            tag.innerHTML = `
                <span class="tag-label">${label}</span>
                <span class="remove-tag" data-type="product" data-value="${prod}">
                     <i class="fa-solid fa-xmark"></i>
                </span>
            `;
            container.appendChild(tag);
        });

        // Visibility Check
        const tab = this.state.currentTab;
        const showFilters = !['map', 'definitions'].includes(tab);
        const hasFilters = this.state.selectedJurisdictions.length > 0 || this.state.selectedProducts.length > 0;

        if (this.dom.activeFiltersBar) {
            this.dom.activeFiltersBar.style.display = (showFilters && hasFilters) ? 'block' : 'none';
        }
    },

    removeFilter: function (type, value) {
        if (type === 'jurisdiction') {
            const index = this.state.selectedJurisdictions.indexOf(value);
            if (index > -1) {
                this.state.selectedJurisdictions.splice(index, 1);
                this.syncJurisdictionFilterUI();
                this.renderCurrentView();
            }
        } else if (type === 'product') {
            const index = this.state.selectedProducts.indexOf(value);
            if (index > -1) {
                this.state.selectedProducts.splice(index, 1);
                this.syncProductFilterUI();
                this.renderCurrentView();
            }
        }
    },

    loadData: async function () {
        this.dom.contentArea.classList.add('hidden');
        this.dom.loading.classList.remove('hidden');

        try {
            // Using bundled data from data.js
            if (typeof REPORTING_DATA === 'undefined') {
                throw new Error("REPORTING_DATA not found. Check data.js loading.");
            }

            this.data = REPORTING_DATA;

            // Simulate small delay for UI smoothness (optional)
            // await new Promise(r => setTimeout(r, 300));

            this.dom.loading.classList.add('hidden');
            this.dom.contentArea.classList.remove('hidden');

            // Initial Render
            this.switchTab('map');

        } catch (err) {
            console.error('Error loading data:', err);
            this.dom.loading.innerHTML = `<p class="error">Error loading data. Ensure data.js is present.</p>`;
        }
    },

    switchTab: function (tabName) {
        this.state.currentTab = tabName;
        // Update Sidebar UI
        this.dom.navLinks.forEach(l => l.classList.remove('active'));
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Toggle Filter Visibility
        const showFilters = !['map', 'definitions'].includes(tabName);
        if (this.dom.contextFilters) {
            this.dom.contextFilters.style.display = showFilters ? 'flex' : 'none';
        }
        if (this.dom.activeFiltersBar) {
            // Only show active filters bar if there are active filters AND we are on a filterable page
            const hasActiveFilters = (this.state.selectedJurisdictions && this.state.selectedJurisdictions.length > 0) ||
                (this.state.selectedProducts && this.state.selectedProducts.length > 0);
            this.dom.activeFiltersBar.style.display = (showFilters && hasActiveFilters) ? 'block' : 'none';
        }

        this.renderCurrentView();
    },

    renderCurrentView: function () {
        const tab = this.state.currentTab;
        const container = this.dom.contentArea;
        container.innerHTML = ''; // Clear

        switch (tab) {
            case 'map':
                this.renderMapView(container);
                break;
            case 'definitions':
                this.renderDefinitionsView(container);
                break;
            case 'events':
                this.renderEventsView(container);
                break;
            case 'rules':
                this.renderRulesView(container);
                break;
            case 'responsibility':
                this.renderResponsibilityView(container);
                break;
            case 'attributes':
                this.renderAttributesView(container);
                break;
            case 'exemptions':
                this.renderExemptionsView(container);
                break;
            case 'products':
                this.renderProductsView(container);
                break;
            case 'allocations':
                this.renderAllocationsView(container);
                break;
            default:
                container.innerHTML = '<p>Select a module.</p>';
        }
    },

    // =======================================================
    // VIEW RENDERERS
    // =======================================================

    renderMapView: function (container) {
        const header = this.createSectionHeader('Global Jurisdiction Coverage', 'Select a jurisdiction from the map or filters to view details.');
        container.appendChild(header);

        // Interactive World Map
        const mapContainer = document.createElement('div');
        mapContainer.style.cssText = 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 2rem; border-radius: 16px; margin-bottom: 3rem; box-shadow: 0 10px 30px rgba(0,0,0,0.1);';

        const mapTitle = document.createElement('h3');
        mapTitle.style.cssText = 'color: white; margin: 0 0 1.5rem 0; text-align: center; font-size: 1.3rem;';
        mapTitle.innerHTML = '<i class="fa-solid fa-globe"></i> Interactive Jurisdiction Map';
        mapContainer.appendChild(mapTitle);

        const mapWrapper = document.createElement('div');
        mapWrapper.style.cssText = 'background: white; border-radius: 12px; padding: 2rem; position: relative;';

        const jurisdictions = this.data.jurisdictionMap.jurisdictions;
        const selected = this.state.selectedJurisdictions;
        const hasSelection = selected.length > 0;

        // Helper to get region style
        const getRegionStyle = (code) => {
            const isSelected = !hasSelection || selected.includes(code);
            const isDimmed = hasSelection && !selected.includes(code);
            return `opacity: ${isDimmed ? '0.3' : '0.9'}; filter: ${isSelected && hasSelection ? 'brightness(1.1) drop-shadow(0 0 4px rgba(0,0,0,0.3))' : 'none'}; stroke: white; stroke-width: ${isSelected && hasSelection ? '2' : '1'}; transition: all 0.3s ease; cursor: pointer;`;
        };

        // Add visual world map representation
        const visualMap = document.createElement('div');
        visualMap.style.cssText = 'background: #f8fafc; border-radius: 8px; padding: 2rem; text-align: center; position: relative; overflow: hidden;';
        visualMap.innerHTML = `
            <svg viewBox="0 0 2000 1000" style="max-width: 100%; height: auto;">
                <!-- Ocean Background -->
                <rect width="2000" height="1000" fill="#d4e4f7"/>
                
                <!-- World Map Shapes (Simplified) -->
                
                <!-- South America (Context) -->
                <path d="M 550,500 L 650,480 L 720,550 L 680,750 L 600,800 L 520,650 Z" 
                      fill="#e2e8f0" opacity="0.5" style="stroke: white; stroke-width: 1;"/>
                
                <!-- Africa (Context) -->
                <path d="M 900,350 L 1050,340 L 1150,450 L 1100,650 L 1000,700 L 920,550 L 880,420 Z" 
                      fill="#e2e8f0" opacity="0.5" style="stroke: white; stroke-width: 1;"/>

                <!-- Interactive Regions -->
                
                <!-- USA -->
                <path class="map-region" data-jurisdiction="CFTC" d="M 250,180 L 450,160 L 520,220 L 500,300 L 350,350 L 250,280 Z" 
                      fill="${jurisdictions.CFTC.color}" style="${getRegionStyle('CFTC')}"/>

                <!-- Canada -->
                <path class="map-region" data-jurisdiction="OSC" d="M 220,100 L 550,80 L 580,160 L 450,160 L 250,180 Z" 
                      fill="${jurisdictions.OSC.color}" style="${getRegionStyle('OSC')}"/>
                      
                <!-- EU + Switzerland (Grouped visually but separate click zones) -->
                <path class="map-region" data-jurisdiction="ESMA" d="M 920,180 L 1080,170 L 1100,280 L 1020,300 L 950,250 Z" 
                      fill="${jurisdictions.ESMA.color}" style="${getRegionStyle('ESMA')}"/>
                
                <!-- Switzerland (Circle inside/near EU) -->
                 <circle class="map-region" data-jurisdiction="FINMA" cx="1030" cy="250" r="15" 
                      fill="${jurisdictions.FINMA.color}" style="${getRegionStyle('FINMA')}"/>

                <!-- Israel -->
                <circle class="map-region" data-jurisdiction="BOI" cx="1180" cy="330" r="12" 
                      fill="${jurisdictions.BOI.color}" style="${getRegionStyle('BOI')}"/>

                <!-- Japan -->
                <path class="map-region" data-jurisdiction="JFSA" d="M 1650,280 L 1700,270 L 1720,320 L 1680,350 L 1640,320 Z" 
                      fill="${jurisdictions.JFSA.color}" style="${getRegionStyle('JFSA')}"/>

                <!-- Hong Kong -->
                <circle class="map-region" data-jurisdiction="HKMA" cx="1580" cy="360" r="12" 
                      fill="${jurisdictions.HKMA.color}" style="${getRegionStyle('HKMA')}"/>

                <!-- Singapore -->
                <circle class="map-region" data-jurisdiction="MAS" cx="1520" cy="460" r="12" 
                      fill="${jurisdictions.MAS.color}" style="${getRegionStyle('MAS')}"/>

                <!-- Australia -->
                <path class="map-region" data-jurisdiction="ASIC" d="M 1600,650 L 1800,630 L 1850,700 L 1800,800 L 1650,780 L 1580,700 Z" 
                      fill="${jurisdictions.ASIC.color}" style="${getRegionStyle('ASIC')}"/>
                
                <!-- Asia Context -->
                <path d="M 1200,200 L 1400,180 L 1500,220 L 1550,280 L 1520,350 L 1450,380 L 1350,360 L 1280,320 L 1220,260 Z" 
                      fill="#e2e8f0" opacity="0.5" style="stroke: white; stroke-width: 1;"/>
                
                <!-- Labels -->
                <text x="360" y="260" fill="white" font-size="28" font-weight="bold" text-anchor="middle" style="pointer-events:none;">USA</text>
                <text x="400" y="130" fill="white" font-size="24" font-weight="bold" text-anchor="middle" style="pointer-events:none;">CANADA</text>
                <text x="1000" y="240" fill="white" font-size="22" font-weight="bold" text-anchor="middle" style="pointer-events:none;">EU</text>
                <text x="1030" y="255" fill="white" font-size="10" font-weight="bold" text-anchor="middle" dy="0" style="pointer-events:none;">CH</text>
                <text x="1180" y="335" fill="white" font-size="10" font-weight="bold" text-anchor="middle" style="pointer-events:none;">IL</text>
                <text x="1680" y="315" fill="white" font-size="20" font-weight="bold" text-anchor="middle" style="pointer-events:none;">JAPAN</text>
                <text x="1580" y="365" fill="white" font-size="10" font-weight="bold" text-anchor="middle" style="pointer-events:none;">HK</text>
                <text x="1520" y="465" fill="white" font-size="10" font-weight="bold" text-anchor="middle" style="pointer-events:none;">SG</text>
                <text x="1720" y="730" fill="white" font-size="26" font-weight="bold" text-anchor="middle" style="pointer-events:none;">AUSTRALIA</text>
                
                <!-- Legend -->
                <text x="100" y="50" fill="#475569" font-size="18" font-weight="600">Click regions to toggle selection</text>
            </svg>
        `;

        mapWrapper.appendChild(visualMap);
        mapContainer.appendChild(mapWrapper);
        container.appendChild(mapContainer);

        // Add click handlers to SVG regions
        setTimeout(() => {
            const regions = visualMap.querySelectorAll('.map-region');
            regions.forEach(region => {
                const code = region.getAttribute('data-jurisdiction');

                region.addEventListener('mouseenter', function () {
                    if (this.state.selectedJurisdictions.length > 0 && !this.state.selectedJurisdictions.includes(code)) {
                        this.style.opacity = '0.6';
                    } else {
                        this.style.opacity = '1';
                        this.style.filter = 'brightness(1.2) drop-shadow(0 0 6px rgba(0,0,0,0.4))';
                    }
                }.bind(this));

                region.addEventListener('mouseleave', function () {
                    // Reset to style defined by selection state
                    const isSelected = !hasSelection || selected.includes(code);
                    const isDimmed = hasSelection && !selected.includes(code);
                    this.style.opacity = isDimmed ? '0.3' : '0.9';
                    this.style.filter = isSelected && hasSelection ? 'brightness(1.1) drop-shadow(0 0 4px rgba(0,0,0,0.3))' : 'none';
                }.bind(this));

                region.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const jurisdiction = region.getAttribute('data-jurisdiction');
                    this.toggleJurisdictionSelection(jurisdiction);
                });
            });
        }, 100);

        // Jurisdiction cards grid (Filtered)
        const gridTitle = document.createElement('h3');
        gridTitle.innerText = hasSelection
            ? `Selected Jurisdictions (${selected.length})`
            : 'All Jurisdictions';
        gridTitle.style.marginBottom = '1rem';
        container.appendChild(gridTitle);

        const grid = document.createElement('div');
        grid.className = 'grid-container';

        Object.entries(jurisdictions).forEach(([code, jur]) => {
            // Apply filter
            if (hasSelection && !selected.includes(code)) return;

            const card = document.createElement('div');
            card.className = 'card';
            card.style.cursor = 'pointer';
            card.style.borderLeft = `4px solid ${jur.color}`;
            // ... (keep styles)
            card.style.transition = 'transform 0.2s, box-shadow 0.2s';

            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px)';
                card.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '';
            });

            // Click to select JUST this one and view rules
            card.addEventListener('click', () => {
                this.state.selectedJurisdictions = [code];
                this.syncJurisdictionFilterUI();
                this.switchTab('rules');
            });

            const countriesList = jur.countries.length > 5
                ? jur.countries.slice(0, 5).join(', ') + ` +${jur.countries.length - 5} more`
                : jur.countries.join(', ');

            card.innerHTML = `
                <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1rem;">
                    <div style="width:12px; height:60px; background:${jur.color}; border-radius:6px;"></div>
                    <div style="flex:1;">
                        <h3 style="margin:0; font-size:1.3rem;">${code}</h3>
                        <div class="card-meta" style="margin-top:0.25rem;">${jur.name}</div>
                    </div>
                </div>
                <div style="background:#f8fafc; padding:0.75rem; border-radius:6px; margin-bottom:0.75rem;">
                    <strong style="font-size:0.85rem; color:#475569;">Regulator:</strong>
                    <div style="font-size:0.9rem; margin-top:0.25rem;">${jur.regulator}</div>
                </div>
                <div style="font-size:0.85rem; color:#64748b;">
                    <strong>Coverage:</strong> ${countriesList}
                </div>
                <div style="margin-top:1rem; text-align:right;">
                    <span style="color:${jur.color}; font-weight:600; font-size:0.9rem;">
                        View Detailed Rules →
                    </span>
                </div>
            `;
            grid.appendChild(card);
        });

        container.appendChild(grid);

        // Add legend
        const legend = document.createElement('div');
        legend.style.marginTop = '3rem';
        legend.style.padding = '1.5rem';
        legend.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        legend.style.borderRadius = '12px';
        legend.style.color = 'white';
        legend.innerHTML = `
            <h3 style="margin:0 0 1rem 0; font-size:1.1rem;">
                <i class="fa-solid fa-info-circle"></i> Quick Start
            </h3>
            <ul style="margin:0; padding-left:1.5rem; line-height:1.8;">
                <li>Click any jurisdiction card above to view detailed reporting rules</li>
                <li>Use the dropdown filter at the top to switch between jurisdictions</li>
                <li>Navigate using the sidebar to explore different aspects of reporting requirements</li>
            </ul>
        `;
        container.appendChild(legend);
    },

    renderDefinitionsView: function (container) {
        const header = this.createSectionHeader('Product & Attribute Definitions', 'Comprehensive glossary of derivatives products and reportable fields');
        container.appendChild(header);

        // Products Section
        const productsSection = document.createElement('section');
        productsSection.innerHTML = '<h3 class="section-title" style="font-size:1.3rem; margin-top:2rem; color:var(--primary-dark);">Product Definitions</h3>';

        const productsGrid = document.createElement('div');
        productsGrid.className = 'grid-container';

        Object.entries(this.data.definitions.productDefinitions).forEach(([key, product]) => {
            if (!this.shouldFilter(JSON.stringify(product))) return;

            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3 style="color:var(--primary-dark); margin-bottom:0.5rem;">${product.name}</h3>
                <div class="card-meta" style="margin-bottom:1rem;">${key}</div>
                
                <div style="margin-bottom:1rem;">
                    <strong style="font-size:0.9rem; color:#475569;">Definition:</strong>
                    <p style="margin:0.5rem 0; line-height:1.6;">${product.definition}</p>
                </div>
                
                <div style="background:#f0f9ff; padding:0.75rem; border-radius:6px; border-left:3px solid #0ea5e9; margin-bottom:1rem;">
                    <strong style="font-size:0.85rem; color:#0369a1;">Example:</strong>
                    <div style="font-size:0.9rem; margin-top:0.25rem; font-style:italic;">${product.example}</div>
                </div>
                
                <div style="background:#fef3c7; padding:0.75rem; border-radius:6px; border-left:3px solid #f59e0b;">
                    <strong style="font-size:0.85rem; color:#92400e;">Reporting Notes:</strong>
                    <div style="font-size:0.9rem; margin-top:0.25rem;">${product.reportingNotes}</div>
                </div>
            `;
            productsGrid.appendChild(card);
        });

        productsSection.appendChild(productsGrid);
        container.appendChild(productsSection);

        // Attributes Section
        const attributesSection = document.createElement('section');
        attributesSection.innerHTML = '<h3 class="section-title" style="font-size:1.3rem; margin-top:3rem; color:var(--primary-dark);">Attribute Definitions</h3>';

        const attributesGrid = document.createElement('div');
        attributesGrid.className = 'grid-container';

        Object.entries(this.data.definitions.attributeDefinitions).forEach(([key, attr]) => {
            if (!this.shouldFilter(JSON.stringify(attr))) return;

            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3 style="color:var(--accent-color); margin-bottom:0.5rem;">${attr.name}</h3>
                <div class="card-meta" style="margin-bottom:1rem;">${key}</div>
                
                <div style="margin-bottom:1rem;">
                    <strong style="font-size:0.9rem; color:#475569;">Definition:</strong>
                    <p style="margin:0.5rem 0; line-height:1.6;">${attr.definition}</p>
                </div>
                
                <div class="attr-detail-row" style="margin-bottom:0.5rem;">
                    <span class="attr-label">Format:</span>
                    <span class="attr-value"><span class="tag neutral">${attr.format}</span></span>
                </div>
                
                <div style="background:#f0fdf4; padding:0.75rem; border-radius:6px; border-left:3px solid #10b981; margin-bottom:1rem;">
                    <strong style="font-size:0.85rem; color:#065f46;">Example:</strong>
                    <div style="font-size:0.85rem; margin-top:0.25rem; font-family:monospace; word-break:break-all;">${attr.example}</div>
                </div>
                
                <div style="background:#fef2f2; padding:0.75rem; border-radius:6px; border-left:3px solid #ef4444;">
                    <strong style="font-size:0.85rem; color:#991b1b;">Importance:</strong>
                    <div style="font-size:0.9rem; margin-top:0.25rem;">${attr.importance}</div>
                </div>
            `;
            attributesGrid.appendChild(card);
        });

        attributesSection.appendChild(attributesGrid);
        container.appendChild(attributesSection);
    },

    renderEventsView: function (container) {
        const header = this.createSectionHeader('Reportable Events & Lifecycle', 'Mandatory reporting events across trade lifecycle - execution, modification, termination, valuation');
        container.appendChild(header);

        let jurisToRender = this.data.reportableEvents.reportableEventsByJurisdiction;

        // Filter by selected jurisdictions
        if (this.state.selectedJurisdictions.length > 0) {
            const filtered = {};
            this.state.selectedJurisdictions.forEach(code => {
                if (jurisToRender[code]) {
                    filtered[code] = jurisToRender[code];
                }
            });
            jurisToRender = filtered;
        }

        const grid = document.createElement('div');
        grid.className = 'grid-container';

        Object.entries(jurisToRender).forEach(([code, data]) => {
            if (!data) return;
            if (!this.shouldFilter(JSON.stringify(data))) return;

            const card = document.createElement('div');
            card.className = 'card';
            card.style.borderLeft = `4px solid ${this.data.jurisdictionMap.jurisdictions[code]?.color || '#667eea'}`;

            card.innerHTML = `
                <h3>${code} - Reportable Events</h3>
                <div class="card-meta">${data.jurisdiction}</div>
                
                <div style="margin-top:1.5rem;">
                    ${data.events.map((event, idx) => `
                        <div style="background: ${idx % 2 === 0 ? '#f8fafc' : 'white'}; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border-left: 3px solid #0ea5e9;">
                            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.75rem;">
                                <h4 style="margin: 0; color: var(--primary-dark); font-size: 1.05rem;">
                                    <i class="fa-solid fa-circle-check" style="color: #10b981; margin-right: 0.5rem;"></i>
                                    ${event.event}
                                </h4>
                                <span class="tag reportable" style="font-size: 0.75rem;">${event.reportingDeadline}</span>
                            </div>
                            
                            <div style="margin-bottom: 0.5rem;">
                                <strong style="font-size: 0.85rem; color: #475569;">Required Action:</strong>
                                <p style="margin: 0.25rem 0; font-size: 0.9rem; line-height: 1.5;">${event.requiredAction}</p>
                            </div>
                            
                            ${event.notes ? `
                                <div style="background: #fef3c7; padding: 0.5rem 0.75rem; border-radius: 6px; margin-top: 0.5rem;">
                                    <strong style="font-size: 0.8rem; color: #92400e;">
                                        <i class="fa-solid fa-lightbulb"></i> Note:
                                    </strong>
                                    <span style="font-size: 0.85rem; color: #78350f;"> ${event.notes}</span>
                                </div>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
            `;

            grid.appendChild(card);
        });

        if (grid.children.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align:center; padding:3rem; color:var(--text-muted);">
                    <i class="fa-solid fa-file-circle-xmark" style="font-size:2rem; margin-bottom:1rem;"></i>
                    <p>No results found for "<strong>${this.state.searchQuery}</strong>" in Reportable Events.</p>
                </div>
            `;
        }

        container.appendChild(grid);
    },

    renderRulesView: function (container) {
        let content = this.createSectionHeader('Jurisdiction Reporting Rules', 'Summary of key reporting parameters across global regulators.');

        let jurisdictions = this.data.rules.jurisdictions;

        // Filter by selected jurisdictions
        if (this.state.selectedJurisdictions.length > 0) {
            const filtered = {};
            this.state.selectedJurisdictions.forEach(code => {
                if (jurisdictions[code]) {
                    filtered[code] = jurisdictions[code];
                }
            });
            jurisdictions = filtered;
        }

        const grid = document.createElement('div');
        grid.className = 'grid-container';

        Object.entries(jurisdictions).forEach(([code, rule]) => {
            // Apply search filter and product filter
            if (!this.shouldFilter(JSON.stringify(rule))) return;
            if (!this.shouldShowBasedOnProduct(rule)) return;

            let deadline = rule.reportingDeadline ||
                (rule.reportingTypes ? 'Varies (See Parts 43/45)' : 'Check Details');

            if (typeof deadline === 'object') {
                deadline = Object.entries(deadline).map(([k, v]) => `${k}: ${v}`).join(', ');
            }

            // Granular details for complex jurisdictions (CFTC)
            let detailsHTML = '';
            if (rule.reportingTypes) {
                detailsHTML = `<div style="margin-top:1rem; padding-top:1rem; border-top:1px solid #e2e8f0;">`;
                Object.entries(rule.reportingTypes).forEach(([key, type]) => {
                    detailsHTML += `
                            <div style="margin-bottom:0.75rem;">
                                <strong style="font-size:0.85rem; color:#475569;">${type.name}</strong>
                                <div style="font-size:0.8rem; color:#64748b;">Deadline: ${type.deadline}</div>
                            </div>
                        `;
                });
                detailsHTML += `</div>`;
            }

            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                    <h3>${rule.name} <span class="jurisdiction-badge">${code}</span></h3>
                    <div class="card-meta">${rule.regulator}</div>
                    
                    <div class="info-block">
                        <h4>Deadline</h4>
                        <p>${deadline}</p>
                    </div>
                    
                    <div class="attr-detail-row">
                        <span class="attr-value">${this.formatValue(rule.format)}</span>
                    </div>
                    <div class="attr-detail-row">
                        <span class="attr-label">Reporting Threshold:</span>
                        <span class="attr-value">${this.formatValue(rule.reportingThreshold, 'None')}</span>
                    </div>

                    ${detailsHTML}

                    <h4 style="margin-top:1rem; font-size:0.9rem;">Product Scope:</h4>
                    <div style="margin-top:0.5rem; display:flex; gap:4px; flex-wrap:wrap;">
                        ${this.renderProductTags(rule.products)}
                    </div>
                `;
            grid.appendChild(card);
        });

        if (grid.children.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align:center; padding:3rem; color:var(--text-muted);">
                    <i class="fa-solid fa-file-circle-xmark" style="font-size:2rem; margin-bottom:1rem;"></i>
                    <p>No results found for "<strong>${this.state.searchQuery}</strong>" in Jurisdiction Rules.</p>
                </div>
            `;
        }

        container.appendChild(content);
        container.appendChild(grid);
    },

    renderProductTags: function (products) {
        if (!products) return '';
        return Object.entries(products).map(([k, v]) => {
            let statusClass = 'neutral';
            let titleText = '';

            if (typeof v === 'object' && v !== null) {
                if (v.reportable === true) statusClass = 'reportable';
                else if (v.reportable === false) statusClass = 'exempt';
                else statusClass = 'conditional';

                titleText = v.notes || (v.reportable ? 'Reportable' : 'Exempt');
            } else {
                // Fallback for string-based legacy data if any
                statusClass = String(v).includes('Yes') ? 'reportable' : 'exempt';
                titleText = v;
            }

            return `<span class="tag ${statusClass}" title="${titleText}">${k}</span>`;
        }).join('');
    },

    renderAttributesView: function (container) {
        const header = this.createSectionHeader('Reportable Data Fields', 'Detailed breakdown of mandated attributes (CDE) and jurisdiction-specific fields.');
        container.appendChild(header);

        // 1. Prepare Jurisdiction Specific Section (if filtered)
        let specSection = null;
        if (this.state.selectedJurisdiction !== 'ALL') {
            const specData = this.data.attributes.jurisdictionSpecificFields[this.state.selectedJurisdiction];
            if (specData && specData.uniqueFields) {
                specSection = document.createElement('section');
                specSection.style.marginBottom = '3rem'; // Add spacing
                specSection.innerHTML = `<h3 class="section-title" style="font-size:1.2rem; margin-top:0; color:var(--primary-dark);">${this.state.selectedJurisdiction} Specific Fields</h3>`;

                const specTable = document.createElement('table');
                specTable.className = 'data-table';
                specTable.innerHTML = `
                    <thead>
                        <tr>
                            <th>Field Name</th>
                            <th>Description/Notes</th>
                            <th>Format</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${specData.uniqueFields.map(f => {
                    if (!this.shouldFilter(JSON.stringify(f))) return '';
                    return `
                            <tr>
                                <td>${f.field}</td>
                                <td>${f.notes || ''}</td>
                                <td><span class="tag neutral">${f.format}</span></td>
                            </tr>
                        `;
                }).join('')}
                    </tbody>
                 `;
                specSection.appendChild(specTable);
            }
        }

        // 2. Prepare Common Data Elements Section
        const cdeSection = document.createElement('section');
        cdeSection.innerHTML = `<h3 class="section-title" style="font-size:1.2rem; margin-top:1rem;">Common Data Elements (CDE) - Global</h3>`;

        const cdeTable = document.createElement('table');
        cdeTable.className = 'data-table';
        cdeTable.innerHTML = `
            <thead>
                <tr>
                    <th>Category</th>
                    <th>Field Name</th>
                    <th>Format</th>
                    <th>Example</th>
                </tr>
            </thead>
            <tbody>
                ${Object.entries(this.data.attributes.commonDataElements.categories).map(([catKey, fields]) => {
            const categoryName = catKey.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
            return fields.map(f => {
                if (!this.shouldFilter(JSON.stringify(f))) return '';
                return `
                            <tr>
                                <td style="font-weight:500;">${categoryName}</td>
                                <td>${f.field} <br><span style="font-size:0.8em; color:#64748b;">${f.standard || ''}</span></td>
                                <td><span class="tag neutral">${f.format}</span></td>
                                <td style="font-family:monospace; font-size:0.9em;">${f.example}</td>
                            </tr>
                        `;
            }).join('');
        }).join('')}
            </tbody>
        `;
        cdeSection.appendChild(cdeTable);

        // 3. Append in Priority Order
        if (specSection) {
            container.appendChild(specSection);
        }
        container.appendChild(cdeSection);
    },

    renderExemptionsView: function (container) {
        container.appendChild(this.createSectionHeader('Reporting Exemptions', 'Analysis of non-reportable trade types and specific jurisdiction exclusions.'));

        const grid = document.createElement('div');
        grid.className = 'grid-container';

        const jurisToRender = this.state.selectedJurisdiction === 'ALL'
            ? this.data.exemptions.exemptionsByJurisdiction
            : { [this.state.selectedJurisdiction]: this.data.exemptions.exemptionsByJurisdiction[this.state.selectedJurisdiction] };

        Object.entries(jurisToRender).forEach(([key, data]) => {
            if (!data) return;
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${key} Exemptions</h3>
                <div class="card-meta">${data.jurisdiction}</div>
                <ul class="step-list" style="list-style:none; counter-reset: none;">
                    ${data.exemptions.map(ex => {
                if (!this.shouldFilter(JSON.stringify(ex))) return '';
                return `
                        <li style="padding-left:0;">
                            <div style="font-weight:600; color:var(--text-main);">${ex.exemptionType}</div>
                            <div style="font-size:0.9rem; margin-bottom:4px;">${ex.applicability}</div>
                             <span class="tag ${ex.reportingRequirement.includes('NOT') || ex.reportingRequirement.includes('EXEMPT') ? 'exempt' : 'reportable'}">
                                ${ex.reportingRequirement}
                             </span>
                        </li>
                        <hr style="border:0; border-top:1px solid #e2e8f0; margin:1rem 0;">
                    `;
            }).join('')}
                </ul>
            `;
            grid.appendChild(card);
        });
        container.appendChild(grid);
    },

    renderProductsView: function (container) {
        container.appendChild(this.createSectionHeader('Short-Dated & NDF Products', 'Reporting logic for Tom-Next, O/N Swaps, Broken Dates, and NDFs.'));

        let pdContent = '';

        // 1. Key Takeaways
        const takeaways = this.data.shortDated.keyTakeaways;
        pdContent += `
            <div class="info-block" style="border-left-color: var(--accent-color);">
                <h4>Key Findings</h4>
                <ul style="padding-left:1.5rem; margin-top:0.5rem;">
                    <li><strong>Tom-Next:</strong> ${takeaways.tomNextTreatment.CFTC} (CFTC), ${takeaways.tomNextTreatment.EMIR} (EMIR)</li>
                    <li><strong>NDF Swaps:</strong> ${takeaways.ndfSwaps.summary}</li>
                    <li><strong>Spot Definition:</strong> Varies (CFTC T+2, ASIC T+3, Israel reports spots!)</li>
                </ul>
            </div>
        `;

        // 2. Matrix Table
        const showSpot = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('FX_SPOT');
        const showTomNext = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('TOM_NEXT');
        const showON = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('OVERNIGHT_SWAP');
        const showForward = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('FX_FORWARD');
        const showNDF = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('NDF');

        pdContent += `
            <div style="overflow-x:auto;">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Jurisdiction</th>
                        ${showSpot ? '<th>FX Spot</th>' : ''}
                        ${showTomNext ? '<th>Tom-Next</th>' : ''}
                        ${showON ? '<th>Overnight (O/N)</th>' : ''}
                        ${showForward ? '<th>Broken Date (Short Fwd)</th>' : ''}
                        ${showNDF ? '<th>NDF Swap</th>' : ''}
                    </tr>
                </thead>
                <tbody>
        `;

        const treatments = this.data.shortDated.reportingByJurisdiction;
        let hasRows = false;
        Object.entries(treatments).forEach(([j, t]) => {
            // Filter by selected jurisdictions
            if (this.state.selectedJurisdictions.length > 0 && !this.state.selectedJurisdictions.includes(j)) return;

            // Search filter
            if (!this.shouldFilter(JSON.stringify(t))) return;

            // Product filter - check if any selected product matches the columns
            if (this.state.selectedProducts.length > 0) {
                const hasMatchingProduct = this.state.selectedProducts.some(prod => {
                    return prod === 'TOM_NEXT' || prod === 'OVERNIGHT_SWAP' ||
                        prod === 'FX_FORWARD' || prod === 'NDF' || prod === 'FX_SPOT';
                });
                if (!hasMatchingProduct) return;
            }

            hasRows = true;

            // Only show columns for selected products (or all if none selected)
            const showSpot = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('FX_SPOT');
            const showTomNext = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('TOM_NEXT');
            const showON = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('OVERNIGHT_SWAP');
            const showForward = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('FX_FORWARD');
            const showNDF = this.state.selectedProducts.length === 0 || this.state.selectedProducts.includes('NDF');

            pdContent += `
                <tr>
                    <td><strong>${j}</strong></td>
                    ${showSpot ? `<td>${this.formatShortDatedCell(t.treatments.FX_SPOT)}</td>` : ''}
                    ${showTomNext ? `<td>${this.formatShortDatedCell(t.treatments.TOM_NEXT)}</td>` : ''}
                    ${showON ? `<td>${this.formatShortDatedCell(t.treatments.OVERNIGHT_SWAP)}</td>` : ''}
                    ${showForward ? `<td>${this.formatShortDatedCell(t.treatments.SHORT_DATED_FORWARD)}</td>` : ''}
                    ${showNDF ? `<td>${this.formatShortDatedCell(t.treatments.NDF_SWAP)}</td>` : ''}
                </tr>
            `;
        });

        pdContent += `</tbody></table></div>`;

        if (!hasRows) {
            pdContent += `
                <div style="text-align:center; padding:3rem; color:var(--text-muted); border-radius:12px; border:1px solid var(--border-color); margin-top:1rem;">
                    <i class="fa-solid fa-file-circle-xmark" style="font-size:2rem; margin-bottom:1rem;"></i>
                    <p>No results found for "<strong>${this.state.searchQuery}</strong>" in Products.</p>
                </div>
            `;
        }

        const wrapper = document.createElement('div');
        wrapper.innerHTML = pdContent;
        container.appendChild(wrapper);
    },

    formatShortDatedCell: function (item) {
        if (!item) return '-';
        // Handle undefined reportable property
        const reportableText = item.reportable || 'Unknown';
        const isReportable = reportableText && !reportableText.toLowerCase().includes('not') && !reportableText.toLowerCase().includes('exempt');
        const style = isReportable ? 'color:#166534; font-weight:600;' : 'color:#991b1b;';
        return `<div style="${style}">${reportableText}</div><div style="font-size:0.75rem; color:#64748b; margin-top:2px;">${item.classification || item.notes || ''}</div>`;
    },

    renderAllocationsView: function (container) {
        container.appendChild(this.createSectionHeader('Blocks, Allocations & CCP', 'Lifecycle reporting, allocation indicators (PREA/POST), and clearing workflows.'));

        const grid = document.createElement('div');
        grid.className = 'grid-container';

        // Scenarios
        const scenarios = this.data.allocations.blockTradeScenarios;
        Object.values(scenarios).forEach(s => {
            if (!this.shouldFilter(JSON.stringify(s))) return;

            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${s.name}</h3>
                <div class="card-meta">${s.description}</div>
                
                <h4 style="font-size:0.9rem; margin-bottom:0.5rem; color:var(--text-muted);">Workflow:</h4>
                <ul class="step-list">
                    ${s.workflow.map(w => `<li>${w}</li>`).join('')}
                </ul>

                <div class="info-block" style="margin-top:1rem; margin-bottom:0;">
                    <h4 style="font-size:0.85rem;">Reporting Logic:</h4>
                    <p style="font-size:0.85rem;"><strong>EMIR:</strong> ${s.reporting.EMIR}</p>
                    <p style="font-size:0.85rem;"><strong>CFTC:</strong> ${s.reporting.CFTC}</p>
                </div>
`;
            grid.appendChild(card);
        });

        container.appendChild(grid);
    },

    renderResponsibilityView: function (container) {
        container.appendChild(this.createSectionHeader('Reporting Responsibility', 'Logic to determine which counterparty has the obligation to report.'));

        const grid = document.createElement('div');
        grid.className = 'grid-container';

        const hierarchies = this.data.responsibility.reportingHierarchies;

        Object.entries(hierarchies).forEach(([j, h]) => {
            // Multi-select jurisdiction filter
            if (this.state.selectedJurisdictions.length > 0 && !this.state.selectedJurisdictions.includes(j)) return;
            if (!this.shouldFilter(JSON.stringify(h))) return;

            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${j} Hierarchy <span class="jurisdiction-badge">${h.reportingSide}</span></h3>
                <div class="card-meta">Basis: ${h.reportingSide}</div>
                
                <ol style="padding-left:1.5rem; margin-bottom:1.5rem; font-size:0.9rem;">
                    ${h.hierarchy.map(step => `<li style="margin-bottom:4px;">${step}</li>`).join('')}
                </ol>

                ${h.specialCases ? `
                    <div style="background:#f8fafc; padding:0.75rem; border-radius:6px; font-size:0.85rem;">
                        <strong>Special Cases:</strong><br>
                        ${Object.entries(h.specialCases).map(([k, v]) => `- ${v}`).join('<br>')}
                    </div>
                ` : ''
                }
`;
            grid.appendChild(card);
        });

        container.appendChild(grid);

        // Decision Trees Section
        if (this.data.responsibility.decisionTrees) {
            const treeHeader = document.createElement('h3');
            treeHeader.className = 'section-title';
            treeHeader.style.marginTop = '3rem';
            treeHeader.style.marginBottom = '1.5rem';
            treeHeader.innerText = 'Reporting Logic Decision Trees';
            container.appendChild(treeHeader);

            const treeGrid = document.createElement('div');
            treeGrid.className = 'grid-container';

            Object.entries(this.data.responsibility.decisionTrees).forEach(([key, tree]) => {
                // Multi-select jurisdiction filter (e.g. key "CFTC_ReportingDecision" matched "CFTC")
                if (this.state.selectedJurisdictions.length > 0 && !this.state.selectedJurisdictions.some(jur => key.includes(jur))) return;
                if (!this.shouldFilter(JSON.stringify(tree)) && !this.shouldFilter(key)) return;

                const card = document.createElement('div');
                card.className = 'card';
                card.style.borderLeft = '4px solid var(--accent-color)';

                let stepsHTML = '';
                // Handle different tree structures (Q&A style or Step style)
                if (tree.question1) {
                    // Q&A Style (CFTC, ASIC)
                    Object.keys(tree).sort().forEach(k => {
                        if (k.startsWith('question')) {
                            const qNum = k.replace('question', '');
                            stepsHTML += `
                                <div style="margin-bottom:1rem;">
                                    <strong style="color:var(--primary-dark); display:block; margin-bottom:4px;">Q${qNum}: ${tree[k]}</strong>
                                    <div style="padding-left:1rem; font-size:0.9rem; border-left:2px solid #e2e8f0;">
                                        ${tree['yes'] && qNum === '1' ? `<div><span class="tag reportable">Yes</span> ${tree['yes']}</div>` : ''}
                                        ${tree['no'] && qNum === '1' ? `<div><span class="tag neutral">No</span> ${tree['no']}</div>` : ''}
                                        ${/* Simple fallback for complex trees - just listing keys isn't perfect but works for now */ ''}
                                    </div>
                                </div>
    `;
                        }
                    });
                    // simplified rendering for the prototype to avoid complex recursion code
                    stepsHTML = `<pre style="white-space:pre-wrap; font-family:inherit; font-size:0.85rem; color:#475569;">${JSON.stringify(tree, null, 2).replace(/[{},"]/g, '').trim()}</pre>`;
                } else {
                    stepsHTML = `<pre style="white-space:pre-wrap; font-family:inherit; font-size:0.85rem; color:#475569;">${JSON.stringify(tree, null, 2).replace(/[{},"]/g, '').trim()}</pre>`;
                }

                card.innerHTML = `
                    <h3>${key.replace('_', ' ')}</h3>
                    <div class="card-meta">Logic Flow</div>
                    <div style="background:#f8fafc; padding:1rem; border-radius:8px; overflow-x:auto;">
                        ${stepsHTML}
                    </div>
`;
                treeGrid.appendChild(card);
            });
            container.appendChild(treeGrid);
        }
    },

    createSectionHeader: function (title, subtitle) {
        const div = document.createElement('div');
        div.className = 'section-header-wrapper';
        div.style.marginBottom = '2rem';
        div.innerHTML = `
            <h2 class="section-title">${title}</h2>
            <p style="color:var(--text-muted);">${subtitle}</p>
        `;
        return div;
    },

    shouldFilter: function (text) {
        if (!this.state.searchQuery) return true;
        return text.toLowerCase().includes(this.state.searchQuery);
    },

    shouldShowBasedOnProduct: function (item) {
        // If no products selected, show all
        if (this.state.selectedProducts.length === 0) return true;

        // Check if item has products property (for rules)
        if (item.products) {
            const itemProducts = Object.keys(item.products);
            // Show if any selected product is in the item's products
            return this.state.selectedProducts.some(selectedProd =>
                itemProducts.some(itemProd =>
                    itemProd.toUpperCase().includes(selectedProd.toUpperCase()) ||
                    selectedProd.toUpperCase().includes(itemProd.toUpperCase())
                )
            );
        }

        // For other data types, check if the stringified content includes the product name
        const itemString = JSON.stringify(item).toUpperCase();
        return this.state.selectedProducts.some(prod => itemString.includes(prod.toUpperCase()));
    },

    formatValue: function (val, defaultText = 'Varies') {
        if (val === undefined || val === null || val === '') return defaultText;
        return val;
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
