let app = new Vue({
    el: '#app',
    data: {
        visible: false,
        filters: {
            'All': {
                id: 'Todos',
                icon: 'mdi:filter',
            },
            'Walks': {
                id: 'Mod. de caminar',
                icon: 'mdi:walk',
            },
            'Scenarios': {
                id: 'Escenarios',
                icon: 'mdi:human-white-cane',
            },
            'Expressions': {
                id: 'Expresiones',
                icon: 'mdi:face-happy',
            },
            'Emotes': {
                id: 'Emotes',
                icon: 'mdi:walking',
            },
            'PropEmotes': {
                id: 'Props',
                icon: 'mdi:hiking',
            },
            'ConsumableEmotes': {
                id: 'Consumibles',
                icon: 'mdi:pizza',
            },
            'DanceEmotes': {
                id: 'Bailes',
                icon: 'mdi:run',
            },
            'SynchronizedEmotes': {
                id: 'Sincronizados',
                icon: 'fa6-solid:people-carry-box',
            },
            'AnimalEmotes': {
                id: 'Animales',
                icon: 'mdi:dog',
            },
        },
        selectedFilter: 'All',
        isDragging: false,
        startX: 0,
        scrollLeft: 0,
        filtersDiv: null,
        allFilteredAnims: [],
        displayedAnims: [],
        currentPage: 0,
        itemsPerPage: 50,
        isLoadingMore: false,
        draggedAnim: null,
        searchTerm: '',
        showingFavorites: false,
        showingHistory: false,
        favorites: [],
        history: [],
        anims: {
            /* 'Walks': [
                {
                    Label: 'Walk 1',
                    Command: 'walk1',
                },
                {
                    Label: 'Walk 2',
                    Command: 'walk2',
                },
                {
                    Label: 'Walk 3',
                    Command: 'walk3',
                },
                {
                    Label: 'Walk 4',
                    Command: 'walk4',
                },
            ],
            'Scenarios': [
                {
                    Label: 'Scenario 1',
                    Command: 'scenario1',
                },
                {
                    Label: 'Scenario 2',
                    Command: 'scenario2',
                },
                {
                    Label: 'Scenario 3',
                    Command: 'scenario3',
                },
                {
                    Label: 'Scenario 4',
                    Command: 'scenario4',
                },
            ],
            'Expressions': [
                {
                    Label: 'Expression 1',
                    Command: 'expression1',
                },
                {
                    Label: 'Expression 2',
                    Command: 'expression2',
                },
                {
                    Label: 'Expression 3',
                    Command: 'expression3',
                },
                {
                    Label: 'Expression 4',
                    Command: 'expression4',
                },
            ],
            'Emotes': [
                {
                    Label: 'Emote 1',
                    Command: 'emote1',
                },
                {
                    Label: 'Emote 2',
                    Command: 'emote2',
                },
                {
                    Label: 'Emote 3',
                    Command: 'emote3',
                },
                {
                    Label: 'Emote 4',
                    Command: 'emote4',
                },
            ],
            'PropEmotes': [
                {
                    Label: 'PropEmote 1',
                    Command: 'propemote1',
                },
                {
                    Label: 'PropEmote 2',
                    Command: 'propemote2',
                },
                {
                    Label: 'PropEmote 3',
                    Command: 'propemote3',
                },
                {
                    Label: 'PropEmote 4',
                    Command: 'propemote4',
                },
            ],
            'ConsumableEmotes': [
                {
                    Label: 'ConsumableEmote 1',
                    Command: 'consumableemote1',
                },
                {
                    Label: 'ConsumableEmote 2',
                    Command: 'consumableemote2',
                },
                {
                    Label: 'ConsumableEmote 3',
                    Command: 'consumableemote3',
                },
                {
                    Label: 'ConsumableEmote 4',
                    Command: 'consumableemote4',
                },
            ],
            'DanceEmotes': [
                {
                    Label: 'DanceEmote 1',
                    Command: 'danceemote1',
                },
                {
                    Label: 'DanceEmote 2',
                    Command: 'danceemote2',
                },
                {
                    Label: 'DanceEmote 3',
                    Command: 'danceemote3',
                },
                {
                    Label: 'DanceEmote 4',
                    Command: 'danceemote4',
                },
            ],
            'SynchronizedEmotes': [
                {
                    Label: 'SynchronizedEmote 1',
                    Command: 'synchronizedemote1',
                },
                {
                    Label: 'SynchronizedEmote 2',
                    Command: 'synchronizedemote2',
                },
                {
                    Label: 'SynchronizedEmote 3',
                    Command: 'synchronizedemote3',
                },
                {
                    Label: 'SynchronizedEmote 4',
                    Command: 'synchronizedemote4',  
                },  
            ],
            'AnimalEmotes': [
                {
                    Label: 'AnimalEmote 1',
                    Command: 'animalemote1',
                },
                {
                    Label: 'AnimalEmote 2',
                    Command: 'animalemote2',
                },
                {
                    Label: 'AnimalEmote 3',
                    Command: 'animalemote3',
                },
                {
                    Label: 'AnimalEmote 4',
                    Command: 'animalemote4',
                },
            ], */
        },
        binds: new Array(5).fill(null),
    },
    computed: {
        filteredAnims() {
            return this.displayedAnims;
        }
    },
    watch: {
        selectedFilter() {
          this.updateFilteredAnims();
        },
        searchTerm() {
          this.updateFilteredAnims();
        },
        showingFavorites() {
          this.updateFilteredAnims();
        },
        showingHistory() {
          this.updateFilteredAnims();
        }
    },
    methods: {
        fetchEvent: async function(event, data) {
            const resource = (typeof GetParentResourceName === 'function')
                ? GetParentResourceName()
                : 'zyra_anims';

            try {
                const response = await fetch(`https://${resource}/${event}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json; charset=UTF-8'
                    },
                    body: JSON.stringify(data || {})
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const text = await response.text();
                if (!text) return {};
                try {
                    return JSON.parse(text);
                } catch (e) {
                    return text;
                }
            } catch (err) {
                console.error('[zyra_anims] NUI fetch failed:', event, err);
                return {};
            }
        },

        closeMenu() {
            this.fetchEvent('close', {});
        },

        handleKeyDown(event) {
            if (event.key === 'Escape') {
                this.closeMenu();
            }
        },

        handleDragStart(anim) {
            this.draggedAnim = anim;
        },
        handleDrop(index) {
            if (this.draggedAnim) {
                this.$set(this.binds, index, this.draggedAnim);
                this.draggedAnim = null;
            }
        },

        setFilter: function(filter) {
            if (this.showingFavorites || this.showingHistory) {
                this.showingFavorites = false;
                this.showingHistory = false;
            }
            this.selectedFilter = filter;
            const animsDiv = document.getElementsByClassName('anim-list')[0];
            if (animsDiv) {
                animsDiv.scrollTop = 0;
            }
        },

        handleScroll(event) {
            if (this.isLoadingMore) return;
            
            const element = event.target;
            const scrollBottom = element.scrollHeight - element.scrollTop - element.clientHeight;
            
            if (scrollBottom < 100) {
                this.loadMoreAnims();
            }
        },

        loadMoreAnims() {
            if (this.isLoadingMore) return;
            if (!this.allFilteredAnims || this.allFilteredAnims.length === 0) return;
            
            const start = this.currentPage * this.itemsPerPage;
            if (start >= this.allFilteredAnims.length) return;
            
            this.isLoadingMore = true;
            
            const end = start + this.itemsPerPage;
            const newAnims = this.allFilteredAnims.slice(start, end);
            
            if (newAnims.length > 0) {
                this.displayedAnims.push(...newAnims);
                this.currentPage++;
            }
            
            this.isLoadingMore = false;
        },

        resetPagination() {
            this.currentPage = 0;
            this.displayedAnims = [];
            this.isLoadingMore = false;
            this.loadMoreAnims();
        },
        handleMouseDown(event) {
            this.isDragging = true;
            this.startX = event.pageX - this.$refs.filtersDiv.offsetLeft;
            this.scrollLeft = this.$refs.filtersDiv.scrollLeft;
        },
        handleMouseMove(event) {
            if (!this.isDragging) return;
            event.preventDefault();
            const x = event.pageX - this.$refs.filtersDiv.offsetLeft;
            const walk = (x - this.startX) * 1.5;
            this.$refs.filtersDiv.scrollLeft = this.scrollLeft - walk;
        },
        handleMouseUp() {
            this.isDragging = false;
        },
        handleMouse(state) {
            this.fetchEvent('toggleSearch', {
                state: state,
            });
        },
        updateFilteredAnims() {
            let filtered = [];
            
            if (this.showingFavorites) {
                filtered = this.favorites;
            } else if (this.showingHistory) {
                filtered = this.history;
            } else {
                filtered = this.selectedFilter === 'All' ? Object.values(this.anims).flat() : this.anims[this.selectedFilter];
            }
      
            if (this.searchTerm && filtered) {
                filtered = filtered.filter(anim => 
                    anim.Label.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                    anim.Command.toLowerCase().includes(this.searchTerm.toLowerCase())
                );
            }
      
            this.allFilteredAnims = filtered || [];
            this.resetPagination();
        },

        toggleMenu(state) {
            this.visible = state !== undefined ? state : !this.visible;
        },

        loadAnimations(data) {
            this.anims = data;
            this.updateFilteredAnims();
        },

        playAnimation(anim) {
            this.addToHistory(anim);
            this.fetchEvent('playAnimation', {
                anim: anim,
            });
        },

        previewAnimation(anim) {
            if (!anim.Dictionary) {
                return;
            }
            this.fetchEvent('previewAnimation', {
                anim: anim,
            });
            this.closeMenu();
        },

        toggleFavorites() {
            this.showingFavorites = !this.showingFavorites;
            this.showingHistory = false;
            this.selectedFilter = 'All';
            this.searchTerm = '';
        },

        toggleHistory() {
            this.showingHistory = !this.showingHistory;
            this.showingFavorites = false;
            this.selectedFilter = 'All';
            this.searchTerm = '';
        },

        isFavorite(anim) {
            return this.favorites.some(fav => fav.Command === anim.Command && fav.Label === anim.Label);
        },

        toggleFavorite(anim) {
            const index = this.favorites.findIndex(fav => fav.Command === anim.Command && fav.Label === anim.Label);
            if (index > -1) {
                this.favorites.splice(index, 1);
            } else {
                this.favorites.push(anim);
            }
            this.saveFavorites();
        },

        addToHistory(anim) {
            const existingIndex = this.history.findIndex(h => h.Command === anim.Command && h.Label === anim.Label);
            if (existingIndex > -1) {
                this.history.splice(existingIndex, 1);
            }
            this.history.unshift(anim);
            if (this.history.length > 16) {
                this.history = this.history.slice(0, 16);
            }
            this.saveHistory();
        },

        saveFavorites() {
            localStorage.setItem('anim_favorites', JSON.stringify(this.favorites));
        },

        loadFavorites() {
            const saved = localStorage.getItem('anim_favorites');
            if (saved) {
                this.favorites = JSON.parse(saved);
            }
        },

        saveHistory() {
            localStorage.setItem('anim_history', JSON.stringify(this.history));
        },

        loadHistory() {
            const saved = localStorage.getItem('anim_history');
            if (saved) {
                this.history = JSON.parse(saved);
            }
        }
    },
    mounted() {
        this.loadFavorites();
        this.loadHistory();
        
        this.listener = window.addEventListener('message', (event) => {
            const item = event.data;
            switch (item.action) {
                case 'setVisible':
                    this.toggleMenu(item.state);
                break;
                case 'setAnimations':
                    this.loadAnimations(item.data);
                break;
            }
        });

        window.addEventListener('keydown', this.handleKeyDown);

        this.$nextTick(() => {
            const animsList = document.querySelector('.anim-list');
            if (animsList) {
                animsList.addEventListener('scroll', this.handleScroll);
            }
        });

        this.fetchEvent('loadNui', {});

        this.updateFilteredAnims();
    },
    destroyed() {
        window.removeEventListener('message', this.listener);
        window.removeEventListener('keydown', this.handleKeyDown);
        
        const animsList = document.querySelector('.anim-list');
        if (animsList) {
            animsList.removeEventListener('scroll', this.handleScroll);
        }
    },
});