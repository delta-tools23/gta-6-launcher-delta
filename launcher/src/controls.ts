import type { Definition, LaunchOptions as BaseLaunchOptions, Paths, SettingsTab } from './types'

export interface PathFieldMeta {
  key: keyof Paths
  label: string
  shortLabel: string
  optional?: boolean
  advanced?: boolean
  ext?: string
  help: string
}

export const pathFields: PathFieldMeta[] = [
  {
    key: 'gameDir',
    label: 'Oyun Klasörü',
    shortLabel: 'Oyun',
    help: 'game_scarlett_master.exe dosyasının bulunduğu klasör',
  },
  {
    key: 'larpExe',
    label: 'Oyun Çekirdeği (tequila.exe)',
    shortLabel: 'tequila.exe',
    ext: 'exe',
    help: 'tequila.exe\'nin yolu',
  },
  {
    key: 'dataDir',
    label: 'Veri Klasörü',
    shortLabel: 'Veri',
    help: 'Kayıtlar ve settings.ini',
  },
  {
    key: 'cacheDir',
    label: 'Shader Önbellek Klasörü',
    shortLabel: 'Önbellek',
    help: 'Derlenmiş shader\'lar ve işlem hattı önbelleği',
  },
  {
    key: 'bindings',
    label: 'Fare ve Klavye Atamaları',
    shortLabel: 'Atamalar',
    optional: true,
    ext: 'ini',
    help: 'İsteğe bağlı özel bindings.ini dosyası',
  },
  {
    key: 'shaderReplace',
    label: 'Shader Değişim Klasörü',
    shortLabel: 'Shader\'lar',
    optional: true,
    advanced: true,
    help: 'Paketteki shader-replace/ klasörünü kullanmak için boş bırakın',
  },
]

export type LaunchOptions = Omit<BaseLaunchOptions, 'mipBias'> & {
  mipBias: string
  prepareMode: 'fast' | 'balanced' | 'full'
}

export type LaunchControlType = 'segmented' | 'select' | 'toggle' | 'integer' | 'bias' | 'dll'

export interface LaunchFieldMeta {
  key: keyof LaunchOptions
  label: string
  description: string
  control: LaunchControlType
  choices?: [string, string][]
  placeholder?: string
  unit?: string
  min?: number
  max?: number
}

const pairChoices = (...values: string[]): [string, string][] => values.map(v => [v, v])

export const launchFields: LaunchFieldMeta[] = [
  {
    key: 'texturePolicy',
    label: 'Doku akış politikası (deneysel)',
    description: 'vram: saklanan mip önbelleğini kartınızın VRAM bütçesine göre boyutlandırır; sürücü, RT ve swap chain için pay bırakır. full: kareler yavaşken oyunun daha keskin mipleri daha erken istemesine de izin verir. Mip bias veya keskinlik değişmez.',
    control: 'select',
    choices: [['', 'Varsayılan'], ['vram', 'vram'], ['full', 'full']],
  },
  {
    key: 'prepareMode',
    label: 'Shader Hazırlığı',
    description: 'Hızlı, shader\'ları dönüştürür ve işlem hatlarını oynarken derler. Dengeli, daha önce kullanılan işlem hatlarını da kontrol eder. Tam, her işlem hattını kontrol eder ve en uzun sürer.',
    control: 'segmented',
    choices: [['fast', 'Hızlı'], ['balanced', 'Dengeli'], ['full', 'Tam']],
  },
  {
    key: 'quadPrewarm',
    label: 'LOD geçiş varyantlarını önceden hazırla (deneysel)',
    description: 'Oyunun LOD geçişlerinde kullanılan quad-mask işlem hattı varyantını ilk geçişten önce derler, böylece ilk seferdeki pop-in önlenir. En az 24 GiB RAM varsa varsayılan olarak açıktır.',
    control: 'toggle',
  },
  {
    key: 'rainBarriers',
    label: 'Yağmur çizgisi bariyer düzeltmesi',
    description: 'Varsayılan olarak açık. Kapalı, 0.2 bariyer yolunu geri getirir (tanılama için).',
    control: 'select',
    choices: [['', 'Varsayılan (açık)'], ['off', 'off']],
  },
  {
    key: 'console',
    label: 'Konsol Profili',
    description: 'Series S daha az VRAM kullanır ve 60 FPS\'e daha kolay ulaşır; Series X daha yüksek konsol ön ayarlarını kullanır.',
    control: 'segmented',
    choices: [
      ['series-s', 'Series S'],
      ['series-x', 'Series X'],
    ],
  },
  {
    key: 'useMfgUnlocker',
    label: 'Yerleşik MFG-Unlocker',
    description: 'GeForce RTX 20/30/40 kartlarda native Streamline DLSS Kare Oluşturma\'nın (2×–4×) kilidini otomatik açar.',
    control: 'toggle',
  },
  {
    key: 'perfOverlay',
    label: 'Performans Göstergesi',
    description: 'Kare süresini, FPS\'i ve VRAM kullanımını ekranda gösterir (F9 ile istediğiniz zaman açıp kapatın).',
    control: 'toggle',
  },
  {
    key: 'dsTriggers',
    label: 'DualSense Uyarlanabilir Tetikler',
    description: 'Oyunun kendi PS5 tetik efektlerini L2/R2\'ye gönderir (silah direnci, arabalardaki gaz kademesi), PS5 titreşim eğrisi ve ışık çubuğuyla birlikte. USB ve Bluetooth; DualSense bağlanınca kendiliğinden açılır.',
    control: 'toggle',
  },
  {
    key: 'dsTriggerStrength',
    label: 'Tetik Gücü',
    description: 'Uyarlanabilir tetiklerin ne kadar sert hissedileceği.',
    control: 'select',
    choices: [
      ['strong', 'Güçlü (PS5)'],
      ['medium', 'Orta'],
      ['weak', 'Zayıf'],
      ['off', 'Kapalı'],
    ],
  },
  {
    key: 'dsLightbar',
    label: 'Işık Çubuğu',
    description: 'Dinamik, oyunu takip eder (PS5\'teki gibi polis ışıklarında kırmızı-mavi yanıp söner).',
    control: 'select',
    choices: [
      ['dynamic', 'Dinamik (oyun)'],
      ['off', 'Kapalı'],
      ['blue', 'Mavi'],
      ['red', 'Kırmızı'],
      ['amber', 'Kehribar'],
      ['magenta', 'Macenta'],
      ['white', 'Beyaz'],
    ],
  },
  {
    key: 'dsHaptics',
    label: 'DualSense Haptik (USB)',
    description: 'Oyunun PS5 haptik efektlerini kumandanın motorlarında oynatır. Yalnızca USB kablo; kumanda hoparlörü sessiz kalır.',
    control: 'toggle',
  },
  {
    key: 'ultrawide',
    label: 'Ultra Geniş Ekran',
    description: 'Paketteki VI-Ultrawide modunu yükler: oyunu monitörünüzün kendi çözünürlüğünde (21:9, 32:9) çizer, HUD ve menüleri buna uydurur. Seçenekler ultrawide\\uw-options.ini dosyasında.',
    control: 'toggle',
  },
  {
    key: 'allowTearing',
    label: 'Ekran Yırtılmasına İzin Ver (VRR / Düşük Gecikme)',
    description: 'En düşük gecikme ve G-SYNC/FreeSync için DXGI tearing kullanır. VRR olmayan veya hibrit dizüstü ekranlarda yatay yırtılma çizgisi görürseniz kapatın.',
    control: 'toggle',
  },
  {
    key: 'vsync',
    label: 'VSync',
    description: 'Ekran yırtılmasını önlemek için kareleri ekranınızın yenileme hızına kilitler (sync interval 1); sürücünüz destekliyorsa DLSS Kare Oluşturma ile de çalışır.',
    control: 'toggle',
  },
  {
    key: 'skipIntro',
    label: 'Giriş Videolarını Atla',
    description: 'Açılış logolarını atlayıp doğrudan başlık ekranına geçer.',
    control: 'toggle',
  },
  {
    key: 'weatherFix',
    label: 'Dinamik Hava Durumu Düzeltmesi (Deneysel)',
    description: 'Takılan hava durumu kilitlerini, mevsim takvimi ilerlemesini ve 0. gün tahmin taşmasını düzeltir (sov87/larp-weather-fix\'ten aktarıldı). Varsayılan olarak kapalı.',
    control: 'toggle',
  },
  {
    key: 'asyncCompute',
    label: 'Async Compute Kuyruğu',
    description: 'Oyun async iş gönderdiğinde ayrı bir compute kuyruğu kullanır. Buna izin vermek için Otomatik veya 5 kayıt iş parçacığı seçin.',
    control: 'toggle',
  },
  {
    key: 'lazyPipelines',
    label: 'Gerektiğinde İşlem Hattı Derleme',
    description: 'Geliştirici/benchmark kısayolu — normal oyunda 2–8 sn\'lik tek iş parçacıklı derleme donmalarını önlemek için Kapalı tutun.',
    control: 'toggle',
  },
  {
    key: 'subrenderWorkers',
    label: 'Subrender İş Parçacıkları',
    description: 'Otomatik, async compute ile 5 kayıt iş parçacığı tutar, kapalıyken 8\'e kadar ister. 5\'in üzerindeki elle seçimler oyunun async compute\'unu kapatır.',
    control: 'select',
    choices: [['0', 'Otomatik'], ...pairChoices('5', '6', '7', '8')],
  },
  {
    key: 'dlssPreset',
    label: 'DLSS Render Ön Ayarı',
    description: 'DLSS için Transformer / CNN render ön ayarı. Varsayılan olarak Preset K kullanılır.',
    control: 'select',
    choices: [['default', 'Varsayılan (K)'], ...pairChoices('O', 'N', 'M', 'L', 'K', 'J', 'E', 'D', 'C', 'B', 'A')],
  },
  {
    key: 'dlssInt8',
    label: 'DLSS INT8 Hızlandırma (RTX 20/30)',
    description: 'RTX 20/30 kartlarda DLSS SR ve Işın Yeniden Yapılandırma için donanımsal INT8 Tensor Core çekirdekleri (dlssg_sm86). Otomatik, RR\'yi (tüm modlar) ve SR Performans/Ultra Perf.\'i hızlandırır; Preset M/L, Kalite dahil tüm modlarda INT8\'i zorlar. MFG Unlocker açıkken kare oluşturmayı INT8 paketi kendisi yapar ve Unlocker yüklenmez (ikisi birlikte çöker).',
    control: 'select',
    choices: [
      ['off', 'Kapalı (Standart FP16)'],
      ['auto-precision', 'Otomatik · Hassasiyet (INT8)'],
      ['auto-performance', 'Otomatik · Performans (INT8 2:4)'],
      ['m-int8', 'Preset M · Hassasiyet (INT8)'],
      ['m-perf', 'Preset M · Performans (INT8 2:4)'],
      ['l-int8', 'Preset L · Hassasiyet (INT8)'],
      ['l-perf', 'Preset L · Performans (INT8 2:4)'],
    ],
  },
  {
    key: 'mipBias',
    label: 'Doku Mip Sapması',
    description: 'Stable, ölçeklenen dokuları oyunun negatif sapmasının üstüne eklemeden keskinleştirir. Auto-soft yalnızca render ölçeğini kullanır. Auto daha fazla keskinleştirir. off seçin veya -0.6 gibi bir değer girin.',
    control: 'bias',
    choices: pairChoices('stable', 'auto-soft', 'auto', 'off'),
  },
  {
    key: 'streamBudget',
    label: 'Veri Akışı Bütçesi',
    description: 'Oyunun istediği doku ve geometri akış belleğini sınırlar.',
    control: 'integer',
    min: 1,
    placeholder: 'Varsayılan',
    unit: 'MB',
  },
  {
    key: 'cardBudget',
    label: 'Ekran Kartı VRAM Bütçesi',
    description: 'Uyumluluk katmanının kullandığı VRAM ayırma bütçesini sınırlar.',
    control: 'integer',
    min: 1,
    placeholder: 'Varsayılan',
    unit: 'MB',
  },
  {
    key: 'keptMipsMb',
    label: 'VRAM Mip Önbelleği',
    description: 'Akışla gelen doku miplerini bellekte tutmak için ayrılan VRAM (16 GB+ kartlarda 2048 MB önerilir).',
    control: 'integer',
    min: 1,
    placeholder: 'Otomatik',
    unit: 'MB',
  },
  {
    key: 'dstorageCacheGb',
    label: 'DirectStorage Önbellek Sınırı',
    description: 'DirectStorage disk önbelleğinde tutulan en fazla çözülmüş veri.',
    control: 'integer',
    min: 0,
    placeholder: '256',
    unit: 'GB',
  },
  {
    key: 'mfgUnlocker',
    label: 'Özel MFG-Unlocker DLL\'i',
    description: 'İsteğe bağlı DLL yolu. Yerleşik doğrulanmış mfg/MFGUnlocker.dll\'i kullanmak için boş bırakın.',
    control: 'dll',
  },
  {
    key: 'ultimateEdition',
    label: 'Ultimate Edition',
    description: 'Sahip olunan ek içerik hakkı · 9PN4LLBR8RCH',
    control: 'toggle',
  },
  {
    key: 'viceCityPack',
    label: 'Vice City Pack',
    description: 'Sahip olunan ek içerik hakkı · 9PLVSSH8849X',
    control: 'toggle',
  },
]

export const settingsTabs: { id: SettingsTab; label: string }[] = [
  { id: 'graphics', label: 'Grafikler' },
  { id: 'upscaling', label: 'Çözünürlük Yükseltme ve Kare Oluşturma' },
  { id: 'keybinds', label: 'Tuş Atamaları' },
  { id: 'game', label: 'Oyun ve Klasörler' },
  { id: 'advanced', label: 'Gelişmiş' },
]

export interface KeybindActionMeta {
  key: string
  label: string
  pad: string
  description: string
}

export interface KeybindGroupMeta {
  title: string
  collapsible?: boolean
  actions: KeybindActionMeta[]
}

export const sprintModeOptions: SegmentedOption[] = [
  { value: 'tap', label: 'A\'ya bas' },
  { value: 'holda', label: 'A\'yı basılı tut' },
  { value: 'click', label: 'LS\'ye tıkla' },
  { value: 'hold', label: 'LS\'yi basılı tut' },
]

export const promptStyleOptions: SegmentedOption[] = [
  { value: 'auto', label: 'Otomatik (PC)' },
  { value: 'keys', label: 'PC Tuşları' },
  { value: 'xbox', label: 'Xbox' },
  { value: 'playstation', label: 'PlayStation' },
]

export const autoCenterOptions: SegmentedOption[] = [
  { value: 'auto', label: 'Otomatik (1.5 sn)' },
  { value: 'off', label: 'Off' },
  { value: 'on', label: 'Standart' },
]

export const keybindGroups: KeybindGroupMeta[] = [
  {
    title: 'Native PC Eylemleri',
    actions: [
      { key: 'Headlights', label: 'Farlar', pad: 'Native', description: 'Eğilmeden araç farlarını açıp kapatır (varsayılan H).' },
      { key: 'QuickThrow', label: 'Hızlı Fırlat / Patlat', pad: 'Native', description: 'Nişan alırken elinizdeki fırlatılabiliri atar ve patlayıcıları patlatır (varsayılan G).' },
      { key: 'SwitchShoulder', label: 'Kamera Omzunu Değiştir', pad: 'Native', description: 'Zıplamadan sol/sağ nişan omzunu değiştirir (varsayılan X).' },
      { key: 'Dive', label: 'Su Altına Dal', pad: 'Native', description: 'Yüzerken su altına dalar (varsayılan Ctrl).' },
      { key: 'VehicleAim', label: 'Araçtan Nişan', pad: 'Native', description: 'Fren yapmadan veya Silah Çarkını açmadan araba ve teknelerden nişan alır (varsayılan RMB).' },
      { key: 'Focus', label: 'Odak / Özel Yetenek', pad: 'LS+RS', description: 'Tek tuşla Odak / Özel tetik (varsayılan CapsLock veya Mouse4).' },
    ],
  },
  {
    title: 'Araçlar ve Uçaklar',
    actions: [
      { key: 'Handbrake', label: 'El Freni', pad: 'Araba A', description: 'Sürüşte araba el freni; yürürken ve teknede Space zıplama olarak kalır.' },
      { key: 'AircraftYawLeft', label: 'Uçak Sola Dönüş', pad: 'Hava X', description: 'Uçak, helikopter veya zeplin uçururken dümenle sola dönüş (varsayılan Q).' },
      { key: 'AircraftYawRight', label: 'Uçak Sağa Dönüş', pad: 'Hava B', description: 'Uçak, helikopter veya zeplin uçururken dümenle sağa dönüş (varsayılan E).' },
    ],
  },
  {
    title: 'Hareket ve Koşu',
    actions: [
      { key: 'MoveUp', label: 'İleri Git / Hızlan', pad: 'LS Yukarı', description: 'Yürü, koş veya aracı ileri hızlandır.' },
      { key: 'MoveDown', label: 'Geri Git / Fren', pad: 'LS Aşağı', description: 'Geri yürü veya araçta fren yap/geri git.' },
      { key: 'MoveLeft', label: 'Sola Git / Sola Dön', pad: 'LS Sol', description: 'Sola yan adım at veya sola dön.' },
      { key: 'MoveRight', label: 'Sağa Git / Sağa Dön', pad: 'LS Sağ', description: 'Sağa yan adım at veya sağa dön.' },
      { key: 'Sprint', label: 'Otomatik Koşu Tuşu (İsteğe Bağlı)', pad: 'Koşu', description: 'İsteğe bağlı ekstra otomatik koşu tuşu (Classic şemada Shift zaten A üzerinden koşturur).' },
    ],
  },
  {
    title: 'Çatışma ve Eylemler',
    actions: [
      { key: 'RT', label: 'Ateş / Saldırı', pad: 'RT', description: 'Ana tetik (yürürken ateş, araçta ateş).' },
      { key: 'LT', label: 'Nişan / Fren', pad: 'LT', description: 'Sol tetik (yürürken nişan, sinematik yavaşlatma).' },
      { key: 'A', label: 'Koş / Depar / Onayla', pad: 'A', description: 'Classic şemada koşmak için Shift\'i basılı tutun; Enter menülerde onaylar.' },
      { key: 'B', label: 'Şarjör / İptal / Yakın Dövüş', pad: 'B', description: 'Silahı doldur, yakın dövüş yap veya menülerde geri git.' },
      { key: 'X', label: 'Zıpla / Tırman / Tekne Zıplatma', pad: 'X', description: 'Zıpla, tırman, tekneyi zıplat veya Sinematik Otomatik Sürüş.' },
      { key: 'Y', label: 'Araca Bin / Araçtan İn', pad: 'Y', description: 'Araca bin, aracı çal veya araçtan in.' },
      { key: 'LB', label: 'Silah Çarkı', pad: 'LB', description: 'Silah Çarkı için Tab\'ı basılı tutun (fare seçer; tekerlek öğeler arasında geçer).' },
      { key: 'RB', label: 'Siper / Araçtan Ateş', pad: 'RB', description: 'Yürürken siper al veya araçtan ateş et.' },
      { key: 'LS', label: 'Çömel / Korna / Vites', pad: 'LS', description: 'Yürürken çömel, arabada korna, uçakta iniş takımı.' },
      { key: 'RS', label: 'Arkaya Bak', pad: 'RS', description: 'Yürürken ve araçta arkaya bak (C veya Orta Tık).' },
    ],
  },
  {
    title: 'Menüler ve Yön Tuşları',
    actions: [
      { key: 'Menu', label: 'Duraklatma Menüsü', pad: 'Menü', description: 'Oyunun duraklatma menüsünü ve haritayı açar.' },
      { key: 'View', label: 'Kamerayı Değiştir', pad: 'Görünüm', description: 'Kamera mesafesi ve birinci şahıs görünümü arasında geçiş yapar.' },
      { key: 'DpadUp', label: 'Yön Yukarı / Telefon', pad: 'D-Up', description: 'Telefonu açar / yukarı gider.' },
      { key: 'DpadDown', label: 'Yön Aşağı', pad: 'D-Down', description: 'Karakter çarkı / radar yakınlaştırma.' },
      { key: 'DpadLeft', label: 'Yön Sol', pad: 'D-Left', description: 'Sol bağlamsal eylem / radyo.' },
      { key: 'DpadRight', label: 'Etkileşim / Yön Sağ', pad: 'D-Right', description: 'Bağlamsal etkileşim, partner menüsü ve yedek far tuşu (E veya Sağ).' },
    ],
  },
  {
    title: 'Mini Oyun Sağ Çubuk Kontrolleri',
    collapsible: true,
    actions: [
      { key: 'RightStickMouse', label: 'Fareyle Sağ Çubuk İçin Basılı Tut', pad: '360° RS', description: 'Kontak düz bağlama, kilit açma veya balık tutmada 360° sağ çubuğu fareyle yönlendirmek için Alt\'ı basılı tutun (algılanan mini oyunlarda otomatik açılır).' },
      { key: 'LookUp', label: 'Sağ Çubuk Yukarı', pad: 'RS Yukarı', description: 'Klavyeyle sağ çubuk yukarı (varsayılan I).' },
      { key: 'LookDown', label: 'Sağ Çubuk Aşağı', pad: 'RS Aşağı', description: 'Klavyeyle sağ çubuk aşağı (varsayılan K).' },
      { key: 'LookLeft', label: 'Sağ Çubuk Sol', pad: 'RS Sol', description: 'Klavyeyle sağ çubuk sola (varsayılan J).' },
      { key: 'LookRight', label: 'Sağ Çubuk Sağ', pad: 'RS Sağ', description: 'Klavyeyle sağ çubuk sağa (varsayılan L).' },
    ],
  },
]

/** Player-facing primary Graphics tab fields (in clean player priority order). */
export const graphicsTabFields: string[] = [
  'console',
  'display_mode',
  'hdr',
  'resolution',
  'ultrawide',
  'allowTearing',
  'vsync',
  'frame_rate',
  'texture_detail',
  'gamma',
  'perfOverlay',
]

/** DualSense options shown on the Controls page. */
export const dualsenseFields: string[] = ['dsTriggers', 'dsTriggerStrength', 'dsLightbar', 'dsHaptics']

/** Post-processing & screen effect toggles shown under Graphics. */
export const postfxFields: string[] = [
  'motion_blur',
  'depth_of_field',
  'vignette',
  'aim_vignette',
  'dark_edges',
  'heat_haze',
]

/** World detail & population: lower to cut CPU load in the city (applied live). */
export const worldFields: string[] = ['draw_scale', 'crowd_density', 'traffic_density']

/** Dedicated Upscaling & Frame Gen tab fields. */
export const upscalingTabFields: string[] = [
  'upscaler',
  'upscaler_mode',
  'dlssPreset',
  'ray_reconstruction',
  'neural_rendering',
  'neural_rendering_scale',
  'dlssInt8',
  'upscaler_sharpening',
  'upscaler_sharpener',
  'frame_generation',
  'frame_generator',
  'useMfgUnlocker',
  'reflex',
  'frame_warp',
  'frame_warp_reach',
]

/** Game & everyday paths tab (launch preference + core user directories). */
export const gameTabLaunchFields: string[] = ['skipIntro', 'weatherFix']
export const gameTabPathKeys: (keyof Paths)[] = ['gameDir', 'larpExe', 'dataDir', 'cacheDir', 'bindings']

/** Advanced tuning fields moved cleanly out of everyday tabs. */
export const advancedEngineFields: string[] = [
  'asyncCompute',
  'lazyPipelines',
  'subrenderWorkers',
  'prepareMode',
  'mipBias',
  'streamBudget',
  'cardBudget',
  'keptMipsMb',
  'texturePolicy',
  'quadPrewarm',
  'rainBarriers',
  'dstorageCacheGb',
  'scaling_mode',
  'taa',
  'motion_blur_limit',
  'motion_blur_scale',
  'sync_interval',
]

export const advancedOverrideFields: string[] = ['mfgUnlocker', 'ultimateEdition', 'viceCityPack']

/** Friendly player-facing description overrides for common settings.ini fields. */
export const friendlyDescriptions: Record<string, string> = {
  display_mode: 'Kenarlıksız, Direct Flip ile tüm monitörü kaplar ve anında Alt+Tab sağlar (varsayılan). Pencereli, taşınabilir standart bir pencere kullanır. Alt+Enter istediğiniz zaman geçiş yapar.',
  hdr: 'HDR10 çıkışı (BT.2020 PQ). HDR ekranda Windows HDR\'ın açık olması gerekir; aksi halde sorunsuzca SDR\'ye döner (bir sonraki açılışta uygulanır).',
  resolution: 'Ekran çıkış çözünürlüğü.',
  frame_rate: 'Hedef kare hızı sınırı. Otomatik bırakın veya akıcı kare zamanlaması için 60 seçin.',
  upscaler: 'Daha düşük iç çözünürlükte çizer ve DLSS, FSR veya XeSS ile temiz şekilde yeniden oluşturur.',
  upscaler_mode: 'Yüksek kalite daha fazla gerçek piksel çizer; Performans daha fazla FPS verir. Native / DLAA tam çözünürlükte çizerek en iyi görüntüyü verir (yalnızca Series X, en çok VRAM\'i ister).',
  neural_rendering: 'Deneysel DLSS 5 aydınlatması ve ayrıntıları. Native Windows, güncel sürücü ve etkin bir çözünürlük yükseltici gerekir. Bileşenler bölümünden imzalı RTX 50 veya imzasız openNR RTX 20/30/40 paketini yükleyin. Daha fazla VRAM kullanır ve FPS\'i düşürür.',
  neural_rendering_scale: 'Düşük ayarlar ekran çözünürlüğünü değiştirmeden ekran kartı yükünü ve ince ayrıntıları azaltır.',
  frame_warp: 'Görüntü ekrana gelmeden hemen önce deneysel kamera düzeltmesi. RTX ekran kartı, bir çözünürlük yükseltici ve Bileşenler\'den nvngx_latewarp.dll gerekir. Kare oluşturma kapalıyken veya DLSS\'teyken çalışır.',
  frame_warp_reach: 'Kare başına dönüşü sınırlar. Varsayılan 1.9°\'nin üzerindeki değerler görüntü kenarlarında bulaşmaya yol açabilir.',
  ray_reconstruction: 'Yerleşik uzamsal RT gürültü gidericilerin yerine NVIDIA DLSS Işın Yeniden Yapılandırma\'yı (Preset F) kullanır. Bileşenler\'de nvngx_dlssd.dll gerekir.',
  upscaler_sharpening: 'Yükseltme sonrası keskinleştirme gücü (DLSS için HDR uyumlu AMD RCAS/CAS, FSR için yerleşik RCAS).',
  upscaler_sharpener: 'DLSS keskinleştirme filtresi: RCAS haleleri önler ve RT karıncalanmasını azaltır (varsayılan); CAS ekstra mikro kontrast ekler.',
  frame_generation: 'Daha akıcı hareket için çizilen karelerin arasına üretilmiş kareler ekler (FSR 2×; XeSS NVIDIA/AMD\'de 2×, Intel Arc\'ta 4×\'e kadar).',
  frame_generator: 'DLSS, NVIDIA Streamline kullanır (2×–4×); FSR her ekran kartında çalışır (2×); XeSS NVIDIA/AMD\'de 2×, Intel Arc\'ta 2×–4× çalışır.',
  reflex: 'Giriş gecikmesini azaltır, özellikle DLSS Kare Oluşturma ile faydalıdır.',
  texture_detail: 'Doku ayrıntısını düşürmek 8 GB kartlarda VRAM tasarrufu sağlar.',
  motion_blur: 'Kamera ve nesne hareket bulanıklığı.',
  depth_of_field: 'Deneysel. Kapalı, uzak sahneleri ve arka planları net tutar (bir sonraki açılışta uygulanır).',
  vignette: 'Deneysel. Kapalı, köşe kararmasını kaldırır; bir sonraki açılışta dönüştürülmüş kompozit shader\'ı kullanır.',
  aim_vignette: 'Deneysel (sürüm 1.0.2.1). Kapalı, nişan alırken veya hızlı sürerken çıkan ekstra koyu köşe kararmasını kaldırır.',
  dark_edges: 'Deneysel (kısmi). Kapalı, ekranın üst/alt/yanlarındaki koyu geçişleri kaldırır; bloklu bozulmalar görürseniz tekrar açın.',
  heat_haze: 'Deneysel. Kapalı, gökyüzü/atmosferi koruyarak erken kompozit ve saçılmadaki sıcak hava dalgalanmasını atlar.',
  draw_scale: 'Nesnelerin ve çimlerin ne kadar uzağa çizildiği. Tequila varsayılanı %150; %100 oyunun kendi değeri. %100\'ün altı şehirde CPU çizim çağrılarını azaltır; değişiklikler anında uygulanır.',
  crowd_density: 'Kaç yaya oluşacağı. Düşürmek CPU yapay zeka ve çizim yükünü azaltır; değişiklikler anında uygulanır.',
  traffic_density: 'Yolda ve park halinde kaç araç oluşacağı. Düşürmek CPU simülasyon ve çizim yükünü azaltır; değişiklikler anında uygulanır.',
  gamma: 'Ekran parlaklık eğrisi. Otomatik, konsol varsayılanına (2.40) uyar.',
}

export interface SegmentedOption {
  value: string
  label: string
  matches?: string[]
  disabled?: boolean
  title?: string
}

export const segmentedTitleControls: Record<string, SegmentedOption[]> = {
  display_mode: [
    { value: 'default', label: 'Kenarlıksız', matches: ['default', 'borderless'] },
    { value: 'windowed', label: 'Pencereli' },
  ],
  hdr: [
    { value: 'default', label: 'Off', matches: ['default', 'off'] },
    { value: 'on', label: 'On' },
  ],
  frame_rate: [
    { value: 'default', label: 'Otomatik' },
    { value: '20', label: '20' },
    { value: '30', label: '30' },
    { value: '40', label: '40' },
    { value: '60', label: '60' },
  ],
  upscaler: [
    { value: 'default', label: 'Otomatik' },
    { value: 'off', label: 'Off' },
    { value: 'dlss', label: 'DLSS' },
    { value: 'fsr', label: 'FSR' },
    { value: 'xess', label: 'XeSS' },
  ],
  neural_rendering: [
    { value: 'off', label: 'Off', matches: ['default', 'off'] },
    { value: 'on', label: 'On' },
  ],
  neural_rendering_scale: [
    { value: 'default', label: '100%', matches: ['default', '100%'] },
    { value: '75%', label: '75%' },
    { value: '50%', label: '50%' },
    { value: '25%', label: '25%' },
  ],
  frame_warp: [
    { value: 'off', label: 'Off', matches: ['default', 'off'] },
    { value: 'on', label: 'On' },
  ],
  frame_warp_reach: [
    { value: '1.0', label: '1°' },
    { value: '1.5', label: '1.5°' },
    { value: 'default', label: '1.9°', matches: ['default', '1.9'] },
    { value: '2.5', label: '2.5°' },
    { value: '3.0', label: '3°' },
    { value: '4.0', label: '4°' },
  ],
  ray_reconstruction: [
    { value: 'off', label: 'Off', matches: ['default', 'off'] },
    { value: 'on', label: 'On' },
  ],
  upscaler_sharpener: [
    { value: 'default', label: 'RCAS', matches: ['default', 'rcas'] },
    { value: 'cas', label: 'CAS' },
  ],
  frame_generation: [
    { value: 'default', label: 'Off', matches: ['default', 'off'] },
    { value: '2x', label: '2×' },
    { value: '3x', label: '3×' },
    { value: '4x', label: '4×' },
  ],
  frame_generator: [
    { value: 'default', label: 'Otomatik' },
    { value: 'dlss', label: 'DLSS' },
    { value: 'fsr', label: 'FSR' },
    { value: 'xess', label: 'XeSS' },
  ],
  reflex: [
    { value: 'default', label: 'Otomatik' },
    { value: 'off', label: 'Off' },
    { value: 'on', label: 'On' },
    { value: 'boost', label: 'Güçlendirme' },
  ],
  texture_detail: [
    { value: 'default', label: 'Tam', matches: ['default', 'full'] },
    { value: '1 seviye düşük', label: '−1 Seviye' },
    { value: '2 seviye düşük', label: '−2 Seviye' },
  ],
  taa: [
    { value: 'default', label: 'Otomatik' },
    { value: '0', label: 'Kapalı (0)' },
    { value: '1', label: '1' },
    { value: '2', label: '2' },
  ],
  motion_blur: [
    { value: 'default', label: 'Otomatik' },
    { value: 'off', label: 'Off' },
    { value: 'on', label: 'On' },
  ],
}

export function isBinarySwitchDef(def: Definition): boolean {
  return def.choices.length === 2 && def.choices[0] === 'off' && def.choices[1] === 'on'
}

export function advancedGroup({ key }: Definition): string {
  if (key.includes('shadow') || key.startsWith('rt_') || key === 'bvh_quality') return 'Gölgeler ve Işın İzleme'
  if (
    /(lighting|illumination|transmission|subsurface|volumetrics|lens_flares|timecycle)/.test(key) &&
    !key.startsWith('water_')
  ) {
    return 'Aydınlatma ve Global Aydınlatma'
  }
  if (/(water|mirror|reflection|ssro)/.test(key)) return 'Su ve Yansımalar'
  if (key.startsWith('vehicle_') || key.startsWith('ped_')) return 'Dünya, Araçlar ve Yayalar'
  if (/(lod|texture|tex_|mip|cull|imposter)/.test(key) && !key.startsWith('weapon_')) return 'LOD ve Veri Akışı'
  return 'Dünya, Araçlar ve Yayalar'
}

export const advancedGroups = [
  'Gölgeler ve Işın İzleme',
  'Aydınlatma ve Global Aydınlatma',
  'Su ve Yansımalar',
  'LOD ve Veri Akışı',
  'Dünya, Araçlar ve Yayalar',
]

export const runtimeHighlights: Record<string, string> = {
  agility: 'Core D3D12',
  sdl: 'Pencere ve Giriş',
  dlss: 'RTX Çözünürlük Yükseltme',
  'dlss-rr': 'RTX Işın Yeniden Yapılandırma',
  'dlss-latewarp': 'RTX Reflex 2 Frame Warp',
  'dlss-nr': 'İsteğe bağlı · RTX 50 imzalı',
  'dlss-nr-compat': 'İsteğe bağlı · RTX 20/30/40 imzasız',
  'dlss-int8': 'RTX 20/30 INT8 Hızlandırma',
  fsr: 'Evrensel FSR',
  xess: 'Intel XeSS SR + FG',
  streamline: 'DLSS Kare Oluşturma + Reflex',
  mfg: 'RTX 20/30/40 DLSS FG Kilit Açıcı',
}

/* Crisp 1.5px stroke monochrome SVG icons (100% inline, CSP 'self' compliant) */
export const icons = {
  setup: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.8 13.2 4v3.6c0 3.1-2.2 5.6-5.2 6.6-3-1-5.2-3.5-5.2-6.6V4L8 1.8Z"/><path d="m5.6 8 1.7 1.7 3.2-3.4"/></svg>`,
  brand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 7.5 12 16.5l4.5-9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  play: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.2 2.8a.6.6 0 0 1 .9-.52l8.1 4.8a.6.6 0 0 1 0 1.04l-8.1 4.8a.6.6 0 0 1-.9-.52V2.8Z"/></svg>`,
  stop: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="1.2"/></svg>`,
  shaders: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2 13.5 5.4v5.2L8 13.8 2.5 10.6V5.4L8 2.2Z"/><path d="M2.5 5.4 8 8.6l5.5-3.2M8 8.6v5.2"/></svg>`,
  settings: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M2.5 4.2h11M2.5 8h11M2.5 11.8h11"/><circle cx="5.5" cy="4.2" r="1.5" fill="var(--bg-elevated)"/><circle cx="10.5" cy="8" r="1.5" fill="var(--bg-elevated)"/><circle cx="6.8" cy="11.8" r="1.5" fill="var(--bg-elevated)"/></svg>`,
  runtimes: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2 13.5 5 8 8 2.5 5 8 2Z"/><path d="M2.5 8 8 11l5.5-3"/><path d="M2.5 11 8 14l5.5-3"/></svg>`,
  mods: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/><path d="M11.25 2.5V7M9 4.75h4.5"/></svg>`,
  console: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2.5" width="12" height="11" rx="1.8"/><path d="M4.8 6.4 7 8.4l-2.2 2M8.4 10.4h2.8"/></svg>`,
  palette: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 2.2a5.8 5.8 0 0 1 0 11.6V2.2Z" fill="currentColor"/></svg>`,
  search: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.8 10.8 2.8 2.8"/></svg>`,
  revert: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5H10a3.5 3.5 0 1 1 0 7H6.5"/><path d="M6.2 3.2 3.8 5.5l2.4 2.3"/></svg>`,
  folder: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4.2A1.2 1.2 0 0 1 3.2 3h3l1.3 1.5h5.3A1.2 1.2 0 0 1 14 5.7v6.1a1.2 1.2 0 0 1-1.2 1.2H3.2A1.2 1.2 0 0 1 2 11.8V4.2Z"/></svg>`,
  copy: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.2"/><path d="M10.5 5.5V3.7A1.2 1.2 0 0 0 9.3 2.5H3.7a1.2 1.2 0 0 0-1.2 1.2v5.6a1.2 1.2 0 0 0 1.2 1.2h1.8"/></svg>`,
  check: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.4 3 3 6-6.4"/></svg>`,
  shieldCheck: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2 13 4v4c0 3.1-2.1 5.1-5 6-2.9-.9-5-2.9-5-6V4l5-2Z"/><path d="m5.8 8.1 1.5 1.5 3.1-3.3"/></svg>`,
  chevronUp: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 9.8 3.5-3.6 3.5 3.6"/></svg>`,
  chevron: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 6.2 3.5 3.6 3.5-3.6"/></svg>`,
  close: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m4.2 4.2 7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>`,
  spark: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2v11.6M2.2 8h11.6M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>`,
  refresh: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.3-3.4L13 6"/><path d="M13 2.8V6H9.8"/></svg>`,
  download: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.8M5 7.5 8 10.6l3-3.1M3 13h10"/></svg>`,
  upload: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 10.5V2.7M5 5.6 8 2.5l3 3.1M3 13h10"/></svg>`,
  info: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.1" r=".6" fill="currentColor" stroke="none"/></svg>`,
  arrowRight: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h9M8.8 4.2 12.5 8l-3.7 3.8"/></svg>`,
  chat: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.8 3.6A1.4 1.4 0 0 1 3.2 2.2h6.2a1.4 1.4 0 0 1 1.4 1.4v3.8a1.4 1.4 0 0 1-1.4 1.4H5.6L3.2 10.6V8.8A1.4 1.4 0 0 1 1.8 7.4V3.6Z"/><path d="M12.6 5.6h.2a1.4 1.4 0 0 1 1.4 1.4v3.6a1.4 1.4 0 0 1-1.4 1.4v1.8l-2.4-1.8H7.8a1.4 1.4 0 0 1-1.3-.9"/></svg>`,
  kofi: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.2 4.4h9v5.2a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3V4.4Z"/><path d="M11.2 5.6h.9a1.9 1.9 0 0 1 0 3.8h-1"/><path d="M6.7 10.2S4.6 9 4.6 7.6a1.05 1.05 0 0 1 2.1-.4 1.05 1.05 0 0 1 2.1.4c0 1.4-2.1 2.6-2.1 2.6Z" fill="currentColor" stroke="none"/></svg>`,
  winMin: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M3.5 8.5h9"/></svg>`,
  winMax: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="1"/></svg>`,
  winRestore: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><rect x="3.2" y="5" width="7.8" height="7.8" rx="1"/><path d="M5.5 5V3.8a1 1 0 0 1 1-1h5.8a1 1 0 0 1 1 1v5.8a1 1 0 0 1-1 1H11"/></svg>`,
  winClose: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg>`,
}
