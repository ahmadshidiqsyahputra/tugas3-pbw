// Filter currency global
Vue.filter('currency', function(value) {
    if (typeof value !== 'number') value = parseInt(value) || 0;
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR', 
        minimumFractionDigits: 0 
    }).format(value);
});

// Vue root instance
new Vue({
    el: '#app',
    data: {
        currentTab: 'stock'
    },
    mounted() {
        window.addEventListener('do-added', () => {
            if (this.currentTab === 'tracking') {
                const trackingComp = this.$children.find(c => c.$options.name === 'do-tracking');
                if (trackingComp && trackingComp.loadTracking) {
                    trackingComp.loadTracking();
                }
            }
        });
    }
});