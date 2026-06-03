Vue.component('app-modal', {
    template: window.__TEMPLATES.appModal,
    props: {
        title: { type: String, default: 'Konfirmasi' },
        value: { type: Boolean, default: false }
    },
    methods: {
        closeModal() {
            this.$emit('input', false);
        },
        confirmModal() {
            this.$emit('confirm');
            this.closeModal();
        }
    }
});