class Music {

    constructor(title, singer, img, file) {
        this.title = title;
        this.singer = singer;
        this.img = img;
        this.file = file;
    }

    getName() {
        return this.title;
    }
}

const musicList = [
    new Music("Boşver", "Nilüfer", "1.jpeg", "1.mp3"),
    new Music("Bu da Geçer mi Sevgilim", "Yalın", "2.jpeg", "2.mp3"),
    new Music("Aramızda Uçurumlar", "Suat Suna", "3.jpeg", "3.mp3"),
    new Music("Kumralım", "Yaşar", "4.jpeg", "4.mp3"),
    new Music("Kıyamam", "Sibel Can & Eypio", "5.jpeg", "5.mp3"),
    new Music("The Fate of Ophelia", "Taylor Swift", "6.jpeg", "6.mp3"),
    new Music("Toz Pembe", "Manifest", "7.jpeg", "7.mp3"),
    new Music("Bir Çift Göz", "Norm Ender & Ebru Gündeş", "8.jpeg", "8.mp3")
]