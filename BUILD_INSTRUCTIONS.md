# Android APK Oluşturma Talimatları

Bu doküman, teslim edilen proje kodunu kullanarak kendi Android test (`.apk`) dosyanızı nasıl oluşturacağınızı adım adım açıklamaktadır.

Bu işlem için [Node.js](https://nodejs.org/) ve [npm](https://www.npmjs.com/)'in bilgisayarınızda kurulu olması gerekmektedir.

---

### Adım 1: Gerekli Araçları Yükleme (EAS CLI)

Expo Application Services (EAS), Expo projelerini derlemek ve dağıtmak için kullanılan bir komut satırı aracıdır. Bilgisayarınıza global olarak yüklemeniz gerekir.

Terminali veya komut istemcisini açın ve aşağıdaki komutu çalıştırın:

```bash
npm install -g eas-cli
```

---

### Adım 2: Expo Hesabınıza Giriş Yapma

Derleme işlemi Expo'nun sunucularında yapıldığı için bir Expo hesabına ihtiyacınız olacak. Eğer hesabınız yoksa [buradan](https://expo.dev/signup) ücretsiz olarak oluşturabilirsiniz.

Hesabınızı oluşturduktan sonra, terminalde aşağıdaki komutu çalıştırarak giriş yapın:

```bash
eas login
```

Sizden kullanıcı adı ve parolanızı girmeniz istenecektir.

---

### Adım 3: Proje Bağımlılıklarını Yükleme

APK oluşturmadan önce, mobil uygulamanın kullandığı tüm paketleri (bağımlılıkları) yüklemeniz gerekir.

Projenin ana dizinindeyken, terminalde aşağıdaki komutları sırasıyla çalıştırın:

```bash
cd mobile
npm install
```

---

### Adım 4: Projeyi Yapılandırma (Build Configuration)

EAS, derleme ayarlarını `eas.json` adında bir dosyadan okur. Projede bu dosya henüz mevcut olmadığı için, EAS'in bunu otomatik olarak oluşturmasını sağlayacağız.

`mobile` klasörünün içindeyken aşağıdaki komutu çalıştırın:

```bash
eas build:configure
```

Bu komut size birkaç soru soracaktır. `android` seçeneğini seçerek ilerleyebilirsiniz. Komut tamamlandığında projenizde bir `eas.json` dosyası oluşacaktır.

---

### Adım 5: APK Derlemesini Başlatma

Artık her şey hazır. Android APK'sını derlemek için aşağıdaki komutu çalıştırın.

`mobile` klasörünün içindeyken:

```bash
eas build --platform android --profile preview
```

-   `--platform android`: Sadece Android için derleme yapılacağını belirtir.
-   `--profile preview`: `eas.json` içindeki `preview` profilini kullanarak bir APK oluşturulmasını sağlar. Bu profil, test için en uygun olanıdır.

Bu komutu çalıştırdıktan sonra, projeniz Expo'nun sunucularına yüklenecek ve derleme işlemi başlayacaktır. Bu işlem birkaç dakika sürebilir. Derleme sırasındaki ilerlemeyi terminalde size verilen linkten takip edebilirsiniz.

---

### Adım 6: APK'yı İndirme

Derleme tamamlandığında, size APK dosyasını indirebileceğiniz bir link verilecektir. Bu linki kullanarak `.apk` dosyasını bilgisayarınıza indirebilir ve test etmek için Android cihazınıza yükleyebilirsiniz.

Tebrikler, artık kendi test APK'nızı oluşturdunuz!
