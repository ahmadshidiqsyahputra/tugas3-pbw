Vue.component('status-badge', {
    template: window.__TEMPLATES.statusBadge,
    props: ['qty', 'safety'],
    computed: {
        statusClass() {
            if (this.qty <= 0) return 'status-danger';
            if (this.qty < this.safety) return 'status-warning';
            return 'status-safe';
        },
        statusText() {
            if (this.qty <= 0) return 'Kosong';
            if (this.qty < this.safety) return 'Menipis';
            return 'Aman';
        },
        statusIcon() {
            if (this.qty <= 0) return 'fas fa-skull-crosswalk';
            if (this.qty < this.safety) return 'fas fa-exclamation-triangle';
            return 'fas fa-check-circle';
        }
    }
});