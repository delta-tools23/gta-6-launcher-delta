# DELTA LAUNCHER

**DELTA LAUNCHER**, GTA VI'ın Xbox Series sürümünü PC'de çalıştıran açık kaynak [Tequila](https://github.com/recompdev/tequila) uyumluluk katmanının **Türkçe** sürümüdür.

- Launcher arayüzü tamamen Türkçe
- Oyun içi F10 ayar menüsü Türkçe (oyun içi yazı tipi Türkçe karakter desteklemediği için karaktersiz yazılır)
- Taşınabilir: ayarlar, kayıtlar ve shader önbelleği launcher'ın klasöründe tutulur, resmi Tequila kurulumuna dokunmaz
- Otomatik güncelleme bu deponun Releases sayfasından gelir

> Oyun dosyaları bu depoda **yoktur** ve dağıtılmaz. Kendi Xbox Series kopyanızın dosyaları gerekir.

## Kurulum

1. [Releases](../../releases/latest) sayfasından `tequila-win64.zip` dosyasını indirin.
2. Boş bir klasöre çıkarın (Program Files gibi yazma izni olmayan bir yere değil).
3. `tequila-launcher.exe`'yi çalıştırın, oyun klasörünü seçin.
4. **Bileşenler** sekmesinden standart bileşenleri (D3D12, DLSS, Streamline, SDL3) yükleyin.
5. **PC Kurulumu** sekmesinde önerilenleri uygulayıp **Shader'ları Hazırla**'ya basın.

Daha önce VODKA veya Tequila kullandıysanız **PC Kurulumu → VODKA'dan Taşı** ile kayıtlarınızı kopyalayabilirsiniz.

## Sistem gereksinimleri

- Windows 10/11 64-bit, AVX2 destekli işlemci
- NVIDIA GeForce RTX 20/30/40/50 (8 GB+ VRAM; 10 GB kartlarda Series S profili önerilir)
- 16 GB RAM (32 GB önerilir), SSD

## Kaynaktan derleme

Gereksinimler: Visual Studio 2022 Build Tools (C++ ve Windows SDK), Rust (rustup), Node.js 22+.

```powershell
$env:TEQUILA_BUILD_ID = "0.3.0-tr01"
$env:TEQUILA_UPDATE_REPO = "kullaniciadi/delta-launcher"
cd launcher; npm ci; npx tauri build --no-bundle; cd ..
$env:RUSTFLAGS = "-C target-cpu=x86-64-v3"
cargo build --release --locked --bin tequila
```

## Lisans ve emeği geçenler

GPL-3.0-or-later. DELTA LAUNCHER; [Tequila (recompdev)](https://github.com/recompdev/tequila), [VODKA (skuza)](https://github.com/skuza-oss/vodka) ve LarpCity / CNF larp projelerinin üzerine kuruludur. Orijinal İngilizce belgeler: [README.tequila.md](README.tequila.md).

Bu proje Rockstar Games veya Take-Two Interactive ile bağlantılı değildir.
