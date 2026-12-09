## What's new (v1.1 – v1.10.2)

> Screenshots below use demo data and placeholder artwork.

### Look & feel
- Redesigned interface: floating glass side menu, rounded pill buttons, cleaner title pages and lists
- Selection is shown with frosted glass instead of solid white; posters get a soft glass card behind them
- 5 colour themes (Crimson, Ocean, Emerald, Amber, Violet) plus **Match the selected title**, where the page background follows the selected poster
- Smooth, lag-free movement across posters and pages, tuned for TV hardware
- Full Persian (right-to-left) layout
- New app icon on the TV home screen: the 30nama cube on flat crimson, filling the whole tile (v1.9.4)
- Six launch screens to choose from in **Settings > Display > Launch screen**: Curtain & Letterbox (default), Poster Mosaic (posters from your last visit), Persian Wordmark, Minimal Light, Aurora Glass and Countdown Leader. Picking one plays a short preview; it is used from the next launch (v1.9.5)

| Home | Selected poster |
|---|---|
| ![Home](screenshots/01-home.png) | ![Selected poster](screenshots/02-rows-selected-tile.png) |

| Launch screen: Curtain & Letterbox (default) | Poster Mosaic |
|---|---|
| ![Curtain & Letterbox launch screen](screenshots/24-launch-curtain.png) | ![Poster Mosaic launch screen](screenshots/25-launch-poster-mosaic.png) |

| Persian Wordmark | Minimal Light |
|---|---|
| ![Persian Wordmark launch screen](screenshots/26-launch-persian-wordmark.png) | ![Minimal Light launch screen](screenshots/27-launch-minimal-light.png) |

| Aurora Glass | Countdown Leader |
|---|---|
| ![Aurora Glass launch screen](screenshots/28-launch-aurora-glass.png) | ![Countdown Leader launch screen](screenshots/29-launch-countdown-leader.png) |

| Choosing the launch screen | App icon |
|---|---|
| ![Settings, Launch screen](screenshots/30-settings-launch-screen.png) | ![30nama app icon](screenshots/31-app-icon.png) |

### Browsing
- **Suggestions** and **Continue** (with progress bars) in the side menu
  - **Continue** now shows what you actually watch on the TV, most recent first: the TV records your progress itself and merges it with your 30nama account's list (the same list the website shows), one card per title, the newer progress wins. Series open on the right episode (the next one once an episode is finished), finished titles drop off, and the **red** button removes a title. Settings > About > Version (press OK) shows a small diagnostic: which source the list came from, item counts, the last error and whether progress reports reach 30nama (v1.10.1)
  - Watchlist and Liked are kept on the TV: the 30nama API the app uses has no endpoint for the account's watchlist or favourites, so they do not sync with the website (v1.10.1)
- Home's suggestion arrows sit clear of the side menu, so aiming the Magic Remote at the arrow next to the menu no longer opens the menu. **Back** closes an open side menu (opened with the arrows or the pointer) and returns to where you were, without the exit prompt, even when Back is held a moment; the pointer resting on the menu does not reopen it (v1.10.2)
- Every poster shows its title, **IMDb rating** (yellow), **30nama rating** (red), year and type
  - In the Movies / Series / Anime, Watchlist, Liked and Search grids, the title appears only on the selected poster (remote arrows or Magic Remote pointer), for a cleaner grid; ratings, year and type always stay (v1.9.1). The hidden title takes no space, so the ratings line sits right under the poster; the title opens below the selected poster without moving any other poster (v1.9.3). The Home rows work the same way (v1.9.6)
- The selected poster shows genre, summary, season count and, with a TMDB key, the next episode date
- **Watchlist** and **Liked** lists: buttons on posters and title pages, or the yellow / blue remote buttons
- Movies, Series and Anime: 5-column grid with a fixed tab column on the side
  - **Newest**: sorted by release year
  - **Soon**: upcoming titles, kept out of Newest
  - **Popular** and **Updated**
  - **IMDb Top 250** (Movies, when 30nama provides the list), ranked with #1, #2…
- Magic Remote pointer: pointing selects without moving the page; resting at a screen edge scrolls
- Fast tabs: pages are kept on the TV between launches and loaded ahead in the background, but never while you watch or while the app is in the background
- **Seasons and episodes** on a series page: a row of season chips, each with its episode count and a clear selected state, over a compact episode list (number, title, length, time left, watched check), four per row and up to 12 on screen at once. Arrows or the Magic Remote move between seasons and episodes; long seasons and many seasons scroll (v1.10.0)

| Grid: title on the selected poster | Home rows: title on the selected poster |
|---|---|
| ![Grid title on focus](screenshots/32-grid-title-on-focus.png) | ![Home rows title on focus](screenshots/33-home-title-on-focus.png) |

| Continue | Movies with side tabs |
|---|---|
| ![Continue](screenshots/03-continue.png) | ![Movies](screenshots/04-movies-side-tabs.png) |

| Soon | IMDb Top 250 |
|---|---|
| ![Soon](screenshots/05-soon-tab.png) | ![IMDb Top 250](screenshots/06-imdb-top-250.png) |

| Watchlist | Title page |
|---|---|
| ![Watchlist](screenshots/07-watchlist.png) | ![Title page](screenshots/08-title-page.png) |

| Seasons & episodes | Player: episodes from any season |
|---|---|
| ![Seasons and episodes](screenshots/09-episodes.png) | ![Player episodes with seasons](screenshots/34-player-episodes-seasons.png) |

### Player
- Control bar on one floating panel: −10 s, Play/Pause, +10 s, "Ends at" time, Quality, Subtitles & audio, Episodes, Next episode
- Timeline with time watched and time left, marked intro, recap and end credits, and a seek label; click or point anywhere on it with the Magic Remote to jump
- **Quality** selection (highest by default)
- Redesigned **Skip intro** with a countdown line, usable with arrows or the pointer
- Back button on screen; pressing Back once asks **"Stop watching?" (Yes / No)** and Yes returns to the main page
- Remote shortcuts: red = Subtitles & audio panel, green = subtitles on/off
- **Episodes** panel in the player has the same season chips: pick an episode from any season without leaving playback. Switching season only changes the list; playback changes when you pick an episode. It opens on the episode that is playing (v1.10.0)

| Controls | Skip intro |
|---|---|
| ![Controls](screenshots/14-player-controls.png) | ![Skip intro](screenshots/15-skip-intro.png) |

| Quality | Leaving playback |
|---|---|
| ![Quality](screenshots/20-quality.png) | ![Stop watching](screenshots/21-leave-dialog.png) |

### Subtitles
- **Two subtitles at once** (e.g. Persian + English), with a choice of which one is on top and a smaller size for the second
- A language used by one subtitle can't be picked for the other
- Everything adjustable while watching, in the **Subtitles & audio** panel, with a live preview:
  - Size: 8 steps
  - Font weight
  - **Persian font**: Vazirmatn, Estedad, Sahel, Shabnam
  - **English font**: Roboto, Arial (Arimo), Inter
  - Text colour
  - Background colour and **opacity**
  - **Rounded corners**
  - Background **per line** or **one piece**
  - Height from the bottom
  - Separate sync delay for each subtitle
- The same options in **Settings › Subtitle appearance**, with defaults for both subtitles

| Two subtitles | One-piece background |
|---|---|
| ![Two subtitles](screenshots/16-dual-subtitles.png) | ![One piece](screenshots/17-one-piece-background.png) |

| Subtitles & audio panel | Appearance options |
|---|---|
| ![Panel](screenshots/18-subtitle-panel.png) | ![Appearance](screenshots/19-subtitle-panel-style.png) |

### Settings
| Themes | Subtitle appearance |
|---|---|
| ![Themes](screenshots/10-settings-themes.png) | ![Subtitle settings](screenshots/11-settings-subtitles.png) |

| Ocean theme | Match the selected title |
|---|---|
| ![Ocean](screenshots/12-ocean-theme.png) | ![Match title](screenshots/13-match-title-theme.png) |

### Reliability
- If 30nama can't be reached when the app starts, a clear error screen with a **Retry** button appears instead of a blank screen; Retry starts the app normally once the connection is back (v1.9.2)

### Persian
| Home | Player |
|---|---|
| ![Persian home](screenshots/22-persian-home.png) | ![Persian player](screenshots/23-persian-player.png) |

---

## ویژگی‌های جدید

**ظاهر**
- طراحی تازه با منوی کناری شیشه‌ای و دکمه‌های گرد
- انتخاب با جلوه شیشه‌ای به جای سفید
- ۵ پوسته رنگی و گزینه «هماهنگ با عنوان انتخاب‌شده»
- حرکت روان و بدون کندی
- آیکون تازه برنامه در صفحه اصلی تلویزیون: مکعب ۳۰نما روی زمینه قرمز یکدست
- شش صفحه شروع قابل انتخاب در «تنظیمات > نمایش > صفحه شروع»: پرده و قاب سینمایی (پیش‌فرض)، دیوار پوسترها (پوسترهای بازدید قبلی)، نام فارسی، روشن و ساده، شیشه و شفق و شمارش معکوس فیلم. با انتخاب هر گزینه پیش‌نمایش آن پخش می‌شود و از اجرای بعدی استفاده می‌شود

**پایداری**
- اگر هنگام باز شدن برنامه اتصال به ۳۰نما برقرار نشود، به جای صفحه خالی پیام خطا با دکمه «تلاش دوباره» نمایش داده می‌شود و پس از برقراری اتصال، برنامه به‌طور عادی اجرا می‌شود

**مرور**
- «پیشنهادها» و «ادامه» در منو
  - «ادامه» حالا همان چیزی را نشان می‌دهد که روی تلویزیون تماشا می‌کنید، جدیدترین اول: تلویزیون پیشرفت پخش را خودش ذخیره می‌کند و با فهرست حساب ۳۰نما (همان فهرست سایت) ادغام می‌کند؛ هر عنوان یک کارت، پیشرفت جدیدتر برنده است. سریال‌ها روی قسمت درست باز می‌شوند (پس از تمام شدن یک قسمت، قسمت بعد)، عنوان‌های تمام‌شده حذف می‌شوند و دکمه **قرمز** عنوان را از فهرست برمی‌دارد. در تنظیمات > درباره > نسخه (OK را بزنید) یک گزارش کوچک عیب‌یابی هست: منبع فهرست، تعداد موارد، آخرین خطا و این‌که گزارش پیشرفت به ۳۰نما می‌رسد یا نه (v1.10.1)
  - لیست تماشا و پسندیده‌ها روی تلویزیون نگه داشته می‌شوند: API ۳۰نما که برنامه استفاده می‌کند راهی برای لیست تماشا یا علاقه‌مندی‌های حساب ندارد، پس با سایت همگام نمی‌شوند (v1.10.1)
- فلش‌های پیشنهادهای صفحه اصلی از منوی کناری فاصله گرفته‌اند تا نشانه گرفتن فلش کنار منو با نشانگر Magic Remote دیگر منو را باز نکند. دکمه **بازگشت** منوی کناری باز را (چه با فلش‌ها باز شده باشد چه با نشانگر) می‌بندد و به همان جایی که بودید برمی‌گردد، بدون پیام خروج، حتی اگر بازگشت کمی نگه داشته شود؛ نشانگری که روی منو مانده آن را دوباره باز نمی‌کند (v1.10.2)
- امتیاز IMDb (زرد) و ۳۰نما (قرمز) روی هر پوستر
- در جدول‌های فیلم، سریال، انیمه، لیست‌ها و جستجو، نام عنوان فقط روی پوستر انتخاب‌شده نمایش داده می‌شود؛ وقتی نام پنهان است جایی نمی‌گیرد و امتیازها درست زیر پوستر قرار می‌گیرند، بدون جابه‌جا شدن پوسترهای دیگر؛ ردیف‌های صفحه اصلی هم همین‌طور
- خلاصه، ژانر و دکمه‌های لیست تماشا و پسندیدن روی پوستر انتخاب‌شده
- صفحه‌های «لیست تماشا» و «پسندیده‌ها» (دکمه زرد و آبی ریموت)
- زبانه‌های کناری ثابت: جدیدترین (بر اساس سال انتشار)، به‌زودی، محبوب، به‌روزشده، ۲۵۰ برتر IMDb
- پشتیبانی از نشانگر مجیک ریموت با پیمایش از لبه صفحه
- انتخاب فصل و قسمت در صفحه سریال: ردیف دکمه‌های فصل با تعداد قسمت‌ها و حالت انتخاب واضح، و فهرست فشرده قسمت‌ها (شماره، نام، مدت، زمان باقی‌مانده و علامت دیده‌شده)؛ چهار قسمت در هر ردیف و تا ۱۲ قسمت هم‌زمان روی صفحه
- بارگذاری سریع زبانه‌ها؛ بدون دریافت داده هنگام تماشا

**پلیر**
- نوار کنترل جدید
- خط زمان با نشانگر تیتراژ و پرش با کلیک
- انتخاب کیفیت (بالاترین به‌صورت پیش‌فرض)
- دکمه «رد کردن تیتراژ» جدید
- دکمه بازگشت و پرسش «پخش متوقف شود؟» با یک بار فشردن Back
- دکمه قرمز برای پنل زیرنویس، دکمه سبز برای روشن و خاموش کردن زیرنویس
- پنل «قسمت‌ها» در پلیر هم دکمه‌های فصل دارد: انتخاب قسمت از هر فصل بدون خروج از پخش؛ تغییر فصل فقط فهرست را عوض می‌کند و پخش با انتخاب قسمت تغییر می‌کند

**زیرنویس**
- نمایش هم‌زمان دو زیرنویس، با انتخاب این‌که کدام بالاتر باشد
- تنظیم همه‌چیز داخل پلیر:
  - اندازه (۸ سطح) و ضخامت قلم
  - قلم فارسی (وزیرمتن، استعداد، ساحل، شبنم) و قلم انگلیسی
  - رنگ متن
  - رنگ و شفافیت پس‌زمینه، گوشه‌های گرد
  - پس‌زمینه هر خط جدا یا یکپارچه
  - فاصله از پایین و تأخیر جداگانه هر زیرنویس
