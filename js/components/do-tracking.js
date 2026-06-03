Vue.component('do-tracking', {
    template: window.__TEMPLATES.doTracking,
    data() {
        return {
            trackingRaw: [],
            searchQuery: ''
        };
    },
    computed: {
        doList() {
            const list = [];
            this.trackingRaw.forEach((item, idx) => {
                for (let [doNum, detail] of Object.entries(item)) {
                    list.push({ 
                        doNumber: doNum, 
                        ...detail,
                        uniqueKey: `${doNum}_${idx}`
                    });
                }
            });
            return list;
        },
        filteredDOs() {
            if (!this.searchQuery) return this.doList;
            const q = this.searchQuery.toLowerCase();
            return this.doList.filter(d => d.doNumber.toLowerCase().includes(q) || d.nim.includes(q));
        }
    },
    mounted() { this.loadTracking(); },
    methods: {
        async loadTracking() {
            const data = await DataService.loadData();
            this.trackingRaw = data.tracking || [];
        },
        search() { this.$forceUpdate(); },
        resetSearch() { this.searchQuery = ''; },
        formatDate(dateStr) {
            if (!dateStr) return '-';
            const d = new Date(dateStr);
            return d.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
        },
        statusClass(status) {
            if (status === 'Selesai') return 'status-safe';
            if (status === 'Dalam Perjalanan') return 'status-warning';
            return 'status-danger';
        }
    }
});