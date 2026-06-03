Vue.component('ba-stock-table', {
    template: window.__TEMPLATES.stockTable,
    data() {
        return {
            stokList: [],
            upbjjList: [],
            kategoriList: [],
            filters: { upbjj: '', kategori: '', stockStatus: '' },
            sortBy: 'judul',
            tooltipVisible: false,
            tooltipContent: '',
            tooltipX: 0,
            tooltipY: 0,
            modalVisible: false,
            modalTitle: 'Tambah Bahan Ajar',
            form: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' },
            isEditMode: false,
            editOriginalKode: null
        };
    },
    computed: {
        filteredSortedStocks() {
            let result = [...this.stokList];
            if (this.filters.upbjj) result = result.filter(item => item.upbjj === this.filters.upbjj);
            if (this.filters.kategori) result = result.filter(item => item.kategori === this.filters.kategori);
            if (this.filters.stockStatus === 'menipis') result = result.filter(item => item.qty < item.safety && item.qty > 0);
            else if (this.filters.stockStatus === 'kosong') result = result.filter(item => item.qty === 0);
            if (this.sortBy === 'judul') result.sort((a,b) => a.judul.localeCompare(b.judul));
            else if (this.sortBy === 'qty') result.sort((a,b) => a.qty - b.qty);
            else if (this.sortBy === 'harga') result.sort((a,b) => a.harga - b.harga);
            return result;
        },
        independentKategori() { return true; }
    },
    watch: {
        'filters.upbjj'() { this.filters.kategori = ''; },
        'filters.stockStatus'(val) { console.log('Filter status:', val); }
    },
    mounted() { this.loadStok(); },
    methods: {
        async loadStok() {
            const data = await DataService.loadData();
            this.stokList = data.stok || [];
            this.upbjjList = data.upbjjList || [];
            this.kategoriList = data.kategoriList || [];
        },
        resetFilters() { this.filters = { upbjj: '', kategori: '', stockStatus: '' }; this.sortBy = 'judul'; },
        showTooltip(item, event) {
            if (item.catatanHTML) {
                this.tooltipContent = item.catatanHTML;
                this.tooltipVisible = true;
                this.tooltipX = event.clientX + 10;
                this.tooltipY = event.clientY + 10;
            }
        },
        hideTooltip() { this.tooltipVisible = false; },
        openAddModal() {
            this.isEditMode = false;
            this.modalTitle = 'Tambah Bahan Ajar Baru';
            this.form = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
            this.modalVisible = true;
        },
        openEditModal(item) {
            this.isEditMode = true;
            this.editOriginalKode = item.kode;
            this.modalTitle = 'Edit Bahan Ajar';
            this.form = { ...item };
            this.modalVisible = true;
        },
        closeModal() { this.modalVisible = false; },
        saveStock() {
            if (!this.form.kode || !this.form.judul || !this.form.kategori || !this.form.upbjj || this.form.harga <= 0) {
                alert('Harap isi semua field wajib');
                return;
            }
            if (this.isEditMode) {
                const index = this.stokList.findIndex(s => s.kode === this.editOriginalKode);
                if (index !== -1) this.stokList.splice(index, 1, { ...this.form });
            } else {
                if (this.stokList.find(s => s.kode === this.form.kode)) {
                    alert('Kode mata kuliah sudah ada!');
                    return;
                }
                this.stokList.push({ ...this.form });
            }
            this.closeModal();
        },
        confirmDelete(item) {
            if (confirm(`Yakin hapus ${item.judul}?`)) {
                const idx = this.stokList.findIndex(s => s.kode === item.kode);
                if (idx !== -1) this.stokList.splice(idx, 1);
            }
        }
    }
});