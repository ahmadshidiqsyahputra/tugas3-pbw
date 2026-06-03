Vue.component('order-form', {
    template: window.__TEMPLATES.orderForm,
    data() {
        return {
            pengirimanList: [],
            paketList: [],
            stokList: [],
            trackingRaw: [],
            newDO: {
                doNumber: '',
                nim: '',
                nama: '',
                ekspedisi: '',
                tanggalKirim: new Date().toISOString().slice(0,10),
                paket: '',
                total: 0,
                initialNote: ''
            },
            selectedPaket: '',
            selectedPaketObj: null,
            successMessage: '',
            errorMessage: ''
        };
    },
    computed: {
        isFormValid() {
            return this.newDO.nim && this.newDO.nama && this.newDO.ekspedisi && this.selectedPaket && this.newDO.tanggalKirim;
        }
    },
    watch: {
        selectedPaket() { this.updatePaketDetail(); }
    },
    mounted() { this.loadData(); },
    methods: {
        async loadData() {
            const data = await DataService.loadData();
            this.pengirimanList = data.pengirimanList || [];
            this.paketList = data.paket || [];
            this.stokList = data.stok || [];
            this.trackingRaw = data.tracking || [];
            this.generateDONumber();
        },
        generateDONumber() {
            this.newDO.doNumber = DataService.generateDONumber(this.trackingRaw);
        },
        updatePaketDetail() {
            this.selectedPaketObj = this.paketList.find(p => p.kode === this.selectedPaket);
            if (this.selectedPaketObj) {
                this.newDO.paket = this.selectedPaketObj.kode;
                this.newDO.total = this.selectedPaketObj.harga;
            } else {
                this.newDO.paket = '';
                this.newDO.total = 0;
            }
        },
        getJudulByKode(kode) {
            const item = this.stokList.find(s => s.kode === kode);
            return item ? item.judul : 'Tidak ditemukan';
        },
        resetForm() {
            this.newDO = {
                doNumber: this.newDO.doNumber,
                nim: '',
                nama: '',
                ekspedisi: '',
                tanggalKirim: new Date().toISOString().slice(0,10),
                paket: '',
                total: 0,
                initialNote: ''
            };
            this.selectedPaket = '';
            this.selectedPaketObj = null;
            this.errorMessage = '';
            this.successMessage = '';
            this.generateDONumber();
        },
        submitOrder() {
            if (!this.isFormValid) {
                this.errorMessage = 'Harap lengkapi semua field.';
                return;
            }
            const newDOEntry = {
                [this.newDO.doNumber]: {
                    nim: this.newDO.nim,
                    nama: this.newDO.nama,
                    status: 'Dalam Perjalanan',
                    ekspedisi: this.newDO.ekspedisi,
                    tanggalKirim: this.newDO.tanggalKirim,
                    paket: this.newDO.paket,
                    total: this.newDO.total,
                    perjalanan: [{ 
                        waktu: new Date().toLocaleString('id-ID', { hour12: false }), 
                        keterangan: this.newDO.initialNote || 'Pemesanan diterima' 
                    }]
                }
            };
            this.trackingRaw.push(newDOEntry);
            this.successMessage = `DO ${this.newDO.doNumber} berhasil ditambahkan!`;
            this.errorMessage = '';
            this.resetForm();
            window.dispatchEvent(new CustomEvent('do-added'));
        }
    }
});