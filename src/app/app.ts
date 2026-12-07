import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule], // Input verisini yakalamak için gerekli
  templateUrl: './app.html', // Dosya adın app.component.html ise burayı güncelle
  styleUrl: './app.css'     // Dosya adın app.component.css ise burayı güncelle
})
export class App { // Dosyanda AppComponent yazıyorsa öyle bırakabilirsin
  yeniGorev: string = '';
  gorevler: string[] = ['Angular kuruldu', 'İlk uygulama yapılıyor'];

  gorevEkle() {
    if (this.yeniGorev.trim() !== '') {
      this.gorevler.push(this.yeniGorev);
      this.yeniGorev = ''; // Ekleme sonrası kutuyu temizle
    }
  }

  gorevSil(index: number) {
    this.gorevler.splice(index, 1);
  }
}
