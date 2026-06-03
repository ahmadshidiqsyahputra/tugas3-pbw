const DataService = {
    async loadData() {
        try {
            const response = await fetch('/data/dataBahanAjar.json');
            return await response.json();
        } catch (error) {
            console.error('Gagal load JSON:', error);
            return { upbjjList: [], kategoriList: [], pengirimanList: [], paket: [], stok: [], tracking: [] };
        }
    },
    generateDONumber(existingTrackings) {
        let maxSeq = 0;
        const year = new Date().getFullYear();
        const prefix = `DO${year}-`;
        existingTrackings.forEach(t => {
            const doNum = Object.keys(t)[0];
            if (doNum && doNum.startsWith(prefix)) {
                const seq = parseInt(doNum.split('-')[1]);
                if (!isNaN(seq) && seq > maxSeq) maxSeq = seq;
            }
        });
        const nextSeq = (maxSeq + 1).toString().padStart(3, '0');
        return `${prefix}${nextSeq}`;
    }
};