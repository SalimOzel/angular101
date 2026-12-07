import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

// Görevin yapısını tanımlıyoruz
interface Gorev {
  metin: string;
  tamamlandi: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html', // Dosya adın app.component.html ise güncellemeyi unutma
  styleUrl: './app.css'     // Dosya adın app.component.css ise güncellemeyi unutma
})
export class App { // Dosyanda AppComponent yazıyorsa koru
  yeniGorev: string = '';
  gorevler: Gorev[] = [
    { metin: 'Angular kuruldu', tamamlandi: true },
    { metin: 'Üzerini çizme özelliği ekleniyor', tamamlandi: false }
  ];

  gorevEkle() {
    if (this.yeniGorev.trim() !== '') {
      this.gorevler.push({
        metin: this.yeniGorev,
        tamamlandi: false
      });
      this.yeniGorev = '';
    }
  }

  // Tıklanan görevin tamamlandı durumunu tersine çevirir
  durumDegistir(index: number) {
    this.gorevler[index].tamamlandi = !this.gorevler[index].tamamlandi;
  }

  gorevSil(index: number) {
    this.gorevler.splice(index, 1);
  }
}
