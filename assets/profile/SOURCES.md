# Profil bileşenleri

[İngilizce](locales/en.json) ve [Türkçe](locales/tr.json) metinlerde diziler satır sonlarını belirler. [Projeler](projects.json) iki dil için ortak kimlik, ad, sıra ve adresleri içerir. İletişim bağlantıları ve ortak bileşenler build.cjs içinde tanımlanır. Küçük ekranlarda `picture` 1279 piksele kadar mobil sürümü seçer.

## Tipografi

Başlıklarda [Chakra Petch](https://github.com/google/fonts/tree/main/ofl/chakrapetch) 700, açıklamalarda [Inter](https://github.com/google/fonts/tree/main/ofl/inter) 440 ve sistem metinlerinde [JetBrains Mono](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono) 540 kullanılır. Her bileşen yalnızca kullandığı karakterleri WOFF2 biçiminde içerir. Yeni metin eklerken ilgili fontun karakter kümesini, SVG başlığını, açıklamayı ve README alternatif metnini birlikte güncelleyin.

## Yerleşim ve üretim

[Ortak ayarlar](tokens.json) renk, ölçü, yazı ölçeği ve hareket sürelerini tanımlar. [Üretim betiği](build.cjs) yalnızca yerelde çalışır. Proje kökünde `node assets/profile/build.cjs` komutu README.md, README_TR.md ve en/, tr/, shared/, contact/ çıktılarını sıfırdan üretir. Üretilen dosyaları elle düzenlemeyin. source/ dizinindeki WebP dilimleri, kapaklar, ikonlar ve iki yansıma maskesi her iki dilin ortak kaynağıdır. Her SVG, GitHub üzerinde bağımsız çalışması için kullandığı verileri gömer.

Yeni kart için projects.json ve iki dildeki projects alanına aynı kimliği ekleyin. source/projects/ içine kapağı, source/vista/projects/ içine iki arka plan dilimini yerleştirin. Kart sırası veya sayısı değişirse sonraki dilimleri de güncelleyin. Yeni bir kapak düzeni gerekiyorsa build.cjs içindeki kapak çizimini uyarlayın. source/fonts.json bileşenleri source/fonts/ altındaki WOFF2 dosyalarıyla eşleştirir. Yeni karakterler için FontTools ile gerekli alt kümeyi yenileyin. Ortak alt kümelerde diğer kullanımların karakterlerini de koruyun.

846 piksel genişlikte dış pay 16, kartlar arasındaki mesafe 32, çerçeve 1, köşe yarıçapı 5 pikseldir. Her bağlantı 423 × 306, görünür kart 391 × 274, kapak 355 × 132 pikseldir. Dar ekranlarda 423 birimlik tek sütun düzeni kullanılır. Kartların mobil sürümü farklı arka plan dilimleri içerir. README, picture içinde mobil kaynakta %100, masaüstü görselinde %50 genişlik kullanır. Böylece geniş GitHub dosya görünümünde de kartlar arka planı kaplar. GitHub kaynak seçimini değiştirirse ilgili kartın masaüstü dilimi görünebilir. Görseller arasındaki boşluğu önlemek için aynı satırdaki etiketlerin arasına boşluk koymayın.

Başlık 56, bölüm 25, kart 20, gövde 18, açıklama 16, meta veri 14, düğme 18 ve sistem satırı 15 birimdir. Mobil ölçüler görünür genişliğe orantılıdır.

## Ortak sahne ve hareket

Tek bir dikey fotoğraf, camdaki yağmurdan kıyı ışıklarına ve deniz yansımalarına ilerler. Masaüstü için 846 × 1890, mobil için 423 × 3542 birimlik iki ayrı kırpım kullanıldı. Her SVG yalnızca kendi WebP parçasını `vista` kimliğiyle taşır. Tekrar üretimde bu parçalar, gerçek kapak logoları ve E30 yansıma maskesi korunur. Boyutlar veya sıra değişirse aşağıdaki koordinatlara göre yeni dilimler alınmalıdır.

| Bölüm | Masaüstü başlangıç Y | Mobil başlangıç Y |
|---|---:|---:|
| Deneyim ve Hakkımda | 0 | 0 |
| Proje başlığı | 324 | 648 |
| Kartlar | 412 | 736 |
| Diğer projeler | 1330 | 2572 |
| Teknik yetkinlikler ve mimari | 1402 | 2644 |

Her kartın dilimi 423 × 306 birimdir. Masaüstünde satır başına iki, mobilde bir dilim vardır. Çerçeve ve içerik birlikte hareket ederken fotoğraf sabit kalır. Cam ve stop lambaları için kullanılan yerel koordinatlar sırasıyla 1672 × 941 ve 1774 × 887 ölçülerindeki kaynak fotoğraflara aittir. Yansıma maskesi asfalt üzerindeki kırmızı ağırlıklı piksellerden çıkarıldı.

SVG’ler yüklenince hareketler başlar. Daktilo 2350 ms, gösterge 1450 ms, ana başlık 840 ms ve tanıtım 680 ms sürer. Zaman çizgisinde ilk nokta 260 ms içinde yanar, sinyal 1400 ms ilerler ve ikinci nokta 260 ms içinde etkinleşir. Odaklar 740 ms boyunca 320 ms aralıkla açılır. Kartlar 24 birim düşer, 580 ms içinde yerleşir ve aralarında 180 ms vardır. İkonlar 740 ms boyunca 92 ms aralıkla belirir. Kapanış vurgusu 1420 ms, stop ve zemin yansıması 2650 ms sürer. Yalnızca cam damlaları, sokak ışığı ve su yansımaları tekrarlanır. Azaltılmış harekette tüm içerik sabit kalır. SVG’lerin ağdan geliş zamanları farklı olabilir.

## Orta sahne için yerleşik ImageGen istemi

Portrait 1:2.5 extremely tall narrow fine art cinematic architectural photograph. A seamless atmospheric backdrop for a tall vertical page, NO text, NO design elements. View at midnight from within a dark industrial loft high in Istanbul, through a massive rain-slicked curtain wall above the Bosphorus. A single coherent photographic scene, camera angled slightly down. Very dark graphite and neutral gunmetal black with hints of cold gray night haze and restrained scattered amber city lights. Depth from rich, dimensional, silhouetted dark steel window framing and structural ribs in oblique perspective near the edges running through the height. Upper third: deep shadows over the high glass, soft distant golden lamp streaks reflecting in the wet window, fine beads of rain in focus catching occasional warm pinlights. Middle: layered Istanbul skyline at night, many distant city lights trailing off over a misty hill, tiny recognizable mosque silhouette on the horizon, curving illuminated waterfront. Lower third: long painterly gold and silver reflections fragmented on dark rippling Bosphorus water, black steel sill disappearing into shade. Show the entire vista through the glass, edge to edge. Low key exposure, realistic cinematic film texture, natural light falloff, premium analog photography. No people, no desk, no vehicle, no computer equipment, no decoration, no neon, no bright signs, no labels, no blue color cast, no orange sky. A single continuous panoramic vista composed vertically, not a collage.

## Kapak kaynakları

- [LobbyTwoZero (LTZ)](https://github.com/alperrte/lobbytwozero#readme) ve [proje logosu](https://github.com/alperrte/lobbytwozero/blob/HEAD/backend/services/mail-service/src/main/resources/mail/ltz-logo.png)

- [PDA logosu](https://github.com/alperrte/project-delivery-assistant/blob/HEAD/frontend/public/images/branding/pda-logo-512.png)
- [Klauvie — Vie](https://github.com/alperrte/klauvie/blob/HEAD/apps/desktop/src/assets/provisional/vie-hero.png)
- [Colverano logosu](https://colverano.com/colverano-logo.png)
- [Restofy-Team](https://github.com/Restofy-Team) [organizasyon resmi](https://avatars.githubusercontent.com/u/366733769?v=4)
- [PDF-REME logosu](https://github.com/alperrte/pdf-reme/blob/HEAD/src/pdf_reme/resources/images/sidebar-icon.png)
- Spring Boot ve Ollama için [Simple Icons 15](https://github.com/simple-icons/simple-icons/tree/15.0.0), diğer teknolojiler için [Devicon 2.17.0](https://github.com/devicons/devicon/tree/v2.17.0/icons) kullanıldı. Bazı simgelerin rengi koyu zeminde okunabilirlik için uyarlandı.

## Sahne üretimi

Yerleşik ImageGen ile üretilen iki sahnenin istemleri aşağıda yer alıyor.

### tr/hero.svg ve tr/hero-mobile.svg

Cinematic editorial photography, 16:9 wide. A modern software developer's private loft high above Istanbul at midnight. Triple slim monitors arranged in an arc displaying dark code editors with fine warm syntax highlights, keyboard and black task chair, amber yellow practical desk light, concrete and dark steel beams, spectacular cold steel blue night skyline through rain streaked floor to ceiling windows on right. Close immersive view from behind chair. Composition critical: all hardware grouped on RIGHT two thirds, left third fades into quiet near black architectural shadows for future type. Crisp details, analog film atmosphere, premium, realistic, no people no overlay no logos.

### tr/closing.svg ve tr/closing-mobile.svg

Cinematic automotive photography 2:1 widescreen, a black stock late 1980s BMW E30 M3 two door with original boxy fender flares, small factory rear wing, silver basketweave wheels, rear three-quarter view, red taillights softly lit, dark blank license plate. Parked overlooking the sea towards distant Istanbul skyscrapers on a rainy night, wet asphalt reflects amber streetlight, steel blue moody city mist, calm premium analog film. Car entirely on right half of image, medium size, facing right, empty dark shadows on left for future copy. No people, no typography, no neon, no modifications.

## Devicon
The MIT License (MIT)

Copyright (c) 2015 konpa

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.


## Font lisansı

Copyright 2018 The Chakra Petch Project Authors (https://github.com/m4rc1e/Chakra-Petch.git)

Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)

Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
