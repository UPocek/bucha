export const legalPages = {
    about: {
        pathname: '/uslovi/o-nama',
        locales: {
            sr: {
                title: 'Online prodaja kombuche - O nama',
                seoTitle: 'Online prodaja kombuche - O nama',
                description:
                    'Osnovne informacije o prodavcu bucha.rs, kontakt podaci i principi po kojima pripremamo i isporučujemo proizvode.',
                lastUpdated: 'Poslednja izmena: 17.11.2024.',
                blocks: [
                    { type: 'heading2', text: 'Osnovne informacije o prodavcu' },
                    { type: 'paragraph', text: 'Od bucha.rs možete očekivati:' },
                    {
                        type: 'list',
                        items: [
                            'Kvalitet namirnica - koristimo organske i visokokvalitetne sastojke za negu i uzgoj naših kultura.',
                            'Domaća proizvodnja - svaka kultura i svaki proizvod pripremaju se pažljivo i šalju sveži.',
                            'Besplatni materijali - recepti, vodiči i saveti su dostupni svima na sajtu.',
                        ],
                    },
                    { type: 'paragraph', text: 'Internet adresa: https://www.bucha.rs/' },
                    { type: 'paragraph', text: 'Kontakt telefon: +381 63 427 280' },
                    { type: 'paragraph', text: 'Email adresa: tamarailic11@gmail.com' },
                ],
            },
            en: {
                title: 'Online kombucha shop - About us',
                seoTitle: 'Online kombucha shop - About us',
                description:
                    'Basic information about bucha.rs, our contact details and the principles behind our products and service.',
                lastUpdated: 'Last updated: 17 Nov 2024',
                blocks: [
                    { type: 'heading2', text: 'Basic information about the seller' },
                    { type: 'paragraph', text: 'You can expect the following from bucha.rs:' },
                    {
                        type: 'list',
                        items: [
                            'Ingredient quality - we work with organic and high-quality ingredients for our cultures and products.',
                            'Small-batch production - every culture and every product is prepared carefully and shipped fresh.',
                            'Free educational materials - recipes, guides and practical tips are available to everyone on the website.',
                        ],
                    },
                    { type: 'paragraph', text: 'Website: https://www.bucha.rs/' },
                    { type: 'paragraph', text: 'Phone: +381 63 427 280' },
                    { type: 'paragraph', text: 'Email: tamarailic11@gmail.com' },
                ],
            },
            ru: {
                title: 'Онлайн-продажа комбучи - О нас',
                seoTitle: 'Онлайн-продажа комбучи - О нас',
                description:
                    'Основная информация о bucha.rs, контакты и принципы, по которым мы готовим и отправляем продукцию.',
                lastUpdated: 'Последнее обновление: 17.11.2024.',
                blocks: [
                    { type: 'heading2', text: 'Основная информация о продавце' },
                    { type: 'paragraph', text: 'Вот что вы можете ожидать от bucha.rs:' },
                    {
                        type: 'list',
                        items: [
                            'Качество ингредиентов - мы используем органические и качественные ингредиенты для наших культур и продуктов.',
                            'Небольшие партии - каждая культура и каждый продукт готовятся внимательно и отправляются свежими.',
                            'Бесплатные материалы - рецепты, руководства и советы доступны всем на сайте.',
                        ],
                    },
                    { type: 'paragraph', text: 'Сайт: https://www.bucha.rs/' },
                    { type: 'paragraph', text: 'Телефон: +381 63 427 280' },
                    { type: 'paragraph', text: 'Электронная почта: tamarailic11@gmail.com' },
                ],
            },
        },
    },
    privacy: {
        pathname: '/uslovi/politika-privatnosti',
        locales: {
            sr: {
                title: 'Online prodaja kombuche - Politika privatnosti',
                seoTitle: 'Online prodaja kombuche - Politika privatnosti',
                description:
                    'Informišite se o načinu na koji bucha.rs prikuplja, koristi i štiti vaše podatke prilikom online kupovine.',
                lastUpdated: 'Poslednja izmena: 25.12.2026.',
                blocks: [
                    { type: 'strong', text: '1. Opšte odredbe' },
                    {
                        type: 'paragraph',
                        text: 'bucha.rs je posvećena zaštiti privatnosti i ličnih podataka svojih kupaca i korisnika.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Ova politika opisuje kako prikupljamo, koristimo i štitimo podatke tokom korišćenja sajta i realizacije porudžbine.',
                    },
                    { type: 'strong', text: '2. Vrste podataka koje prikupljamo' },
                    {
                        type: 'list',
                        items: [
                            'Ime i prezime',
                            'Adresa za isporuku',
                            'Država ili region',
                            'Kontakt telefon',
                            'Email adresa',
                            'Podaci o transakciji prilikom online kupovine',
                        ],
                    },
                    { type: 'strong', text: '3. Svrha obrade podataka' },
                    {
                        type: 'list',
                        items: [
                            'Realizacija ugovora i isporuka proizvoda',
                            'Komunikacija u vezi sa porudžbinom',
                            'Postprodajna podrška',
                            'Obrada plaćanja pouzećem i evidencija transakcija',
                        ],
                    },
                    { type: 'strong', text: '4. Period čuvanja podataka' },
                    {
                        type: 'paragraph',
                        text: 'Lične podatke čuvamo do dve godine od poslednje transakcije ili kontakta, nakon čega ih brišemo ili anonimizujemo, osim ako zakon nalaže duže čuvanje.',
                    },
                    { type: 'strong', text: '5. Deljenje podataka sa trećim licima' },
                    {
                        type: 'paragraph',
                        text: 'Podatke delimo samo sa partnerima koji su neophodni za realizaciju porudžbine i tehničko održavanje sajta.',
                    },
                    {
                        type: 'list',
                        items: ['Kurirske službe za isporuku proizvoda', 'Tehnička podrška i održavanje sajta'],
                    },
                    { type: 'strong', text: '6. Kolačići i statistika poseta' },
                    {
                        type: 'paragraph',
                        text: 'Da bismo poboljšali sajt, pratimo kako ga posetioci koriste uz pomoć servisa PostHog, koji podatke čuva na serverima u Evropskoj uniji. Šta beležimo i kako da promenite svoj izbor pročitajte na posebnoj stranici.',
                    },
                    { type: 'link', text: 'Kolačići', href: '/uslovi/kolacici' },
                    { type: 'strong', text: '7. Vaša prava' },
                    {
                        type: 'list',
                        items: [
                            'Pravo na pristup podacima',
                            'Pravo na ispravku',
                            'Pravo na brisanje',
                            'Pravo na ograničenje obrade',
                            'Pravo na prigovor',
                        ],
                    },
                    { type: 'strong', text: '8. Kontakt' },
                    {
                        type: 'paragraph',
                        text: 'Za sva pitanja u vezi sa zaštitom podataka možete nas kontaktirati na tamarailic11@gmail.com ili telefonom +381 63 427 280.',
                    },
                ],
            },
            en: {
                title: 'Online kombucha shop - Privacy policy',
                seoTitle: 'Online kombucha shop - Privacy policy',
                description:
                    'Learn how bucha.rs collects, uses and protects your personal data when you place an order online.',
                lastUpdated: 'Last updated: 25 Dec 2026',
                blocks: [
                    { type: 'strong', text: '1. General provisions' },
                    {
                        type: 'paragraph',
                        text: 'bucha.rs is committed to protecting the privacy and personal data of its customers and visitors.',
                    },
                    {
                        type: 'paragraph',
                        text: 'This policy explains how we collect, use and protect information when you use the website or place an order.',
                    },
                    { type: 'strong', text: '2. Types of data we collect' },
                    {
                        type: 'list',
                        items: [
                            'Full name',
                            'Shipping address',
                            'Country or region',
                            'Phone number',
                            'Email address',
                            'Transaction details related to online purchases',
                        ],
                    },
                    { type: 'strong', text: '3. Purpose of data processing' },
                    {
                        type: 'list',
                        items: [
                            'Order fulfillment and delivery',
                            'Order-related communication',
                            'After-sales support',
                            'Cash-on-delivery processing and transaction records',
                        ],
                    },
                    { type: 'strong', text: '4. Data retention period' },
                    {
                        type: 'paragraph',
                        text: 'We retain personal data for up to two years after the last transaction or contact, unless a longer period is required by law.',
                    },
                    { type: 'strong', text: '5. Sharing data with third parties' },
                    {
                        type: 'paragraph',
                        text: 'We share data only with partners necessary for delivery and technical website maintenance.',
                    },
                    {
                        type: 'list',
                        items: [
                            'Courier services that deliver the products',
                            'Technical partners that maintain the website',
                        ],
                    },
                    { type: 'strong', text: '6. Cookies and visitor statistics' },
                    {
                        type: 'paragraph',
                        text: 'To improve the website, we look at how visitors use it with the help of PostHog, a service that stores the data on servers in the European Union. A separate page explains what we record and how to change your choice.',
                    },
                    { type: 'link', text: 'Cookies', href: '/uslovi/kolacici' },
                    { type: 'strong', text: '7. Your rights' },
                    {
                        type: 'list',
                        items: [
                            'Right of access',
                            'Right to rectification',
                            'Right to erasure',
                            'Right to restrict processing',
                            'Right to object',
                        ],
                    },
                    { type: 'strong', text: '8. Contact' },
                    {
                        type: 'paragraph',
                        text: 'For questions about data protection, contact us at tamarailic11@gmail.com or by phone at +381 63 427 280.',
                    },
                ],
            },
            ru: {
                title: 'Онлайн-продажа комбучи - Политика конфиденциальности',
                seoTitle: 'Онлайн-продажа комбучи - Политика конфиденциальности',
                description:
                    'Узнайте, как bucha.rs собирает, использует и защищает ваши персональные данные при оформлении заказа онлайн.',
                lastUpdated: 'Последнее обновление: 25.12.2026.',
                blocks: [
                    { type: 'strong', text: '1. Общие положения' },
                    {
                        type: 'paragraph',
                        text: 'bucha.rs уделяет особое внимание защите конфиденциальности и персональных данных своих клиентов и посетителей.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Эта политика объясняет, как мы собираем, используем и защищаем информацию при использовании сайта и оформлении заказов.',
                    },
                    { type: 'strong', text: '2. Какие данные мы собираем' },
                    {
                        type: 'list',
                        items: [
                            'Имя и фамилия',
                            'Адрес доставки',
                            'Страна или регион',
                            'Номер телефона',
                            'Email',
                            'Данные о транзакции при онлайн-покупке',
                        ],
                    },
                    { type: 'strong', text: '3. Цели обработки данных' },
                    {
                        type: 'list',
                        items: [
                            'Исполнение заказа и доставка',
                            'Связь по поводу заказа',
                            'Послепродажная поддержка',
                            'Оформление оплаты при получении и учет транзакций',
                        ],
                    },
                    { type: 'strong', text: '4. Срок хранения данных' },
                    {
                        type: 'paragraph',
                        text: 'Персональные данные хранятся до двух лет после последней транзакции или контакта, если более длительный срок не требуется законом.',
                    },
                    { type: 'strong', text: '5. Передача данных третьим лицам' },
                    {
                        type: 'paragraph',
                        text: 'Мы передаем данные только тем партнерам, которые необходимы для доставки и технического обслуживания сайта.',
                    },
                    {
                        type: 'list',
                        items: ['Курьерские службы для доставки продукции', 'Технические партнеры по поддержке сайта'],
                    },
                    { type: 'strong', text: '6. Файлы cookie и статистика посещений' },
                    {
                        type: 'paragraph',
                        text: 'Чтобы улучшать сайт, мы смотрим, как им пользуются посетители, с помощью сервиса PostHog, который хранит данные на серверах в Европейском союзе. Что мы записываем и как изменить свой выбор, описано на отдельной странице.',
                    },
                    { type: 'link', text: 'Файлы cookie', href: '/uslovi/kolacici' },
                    { type: 'strong', text: '7. Ваши права' },
                    {
                        type: 'list',
                        items: [
                            'Право доступа',
                            'Право на исправление',
                            'Право на удаление',
                            'Право на ограничение обработки',
                            'Право на возражение',
                        ],
                    },
                    { type: 'strong', text: '8. Контакт' },
                    {
                        type: 'paragraph',
                        text: 'По вопросам защиты данных свяжитесь с нами по адресу tamarailic11@gmail.com или по телефону +381 63 427 280.',
                    },
                ],
            },
        },
    },
    cookies: {
        pathname: '/uslovi/kolacici',
        locales: {
            sr: {
                title: 'Kolačići',
                seoTitle: 'Kolačići - bucha.rs',
                description:
                    'Koje kolačiće koristi bucha.rs, šta beležimo o posetama sajtu i kako da promenite svoj izbor.',
                lastUpdated: 'Poslednja izmena: 25.12.2026.',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Kolačići su mali fajlovi koje sajt čuva u vašem pregledaču. Pomažu nam da vidimo šta je na sajtu jasno, a šta nije, kako bismo ga poboljšali.',
                    },
                    { type: 'strong', text: 'Ako prihvatite' },
                    {
                        type: 'paragraph',
                        text: 'Koristimo kolačiće servisa PostHog i beležimo:',
                    },
                    {
                        type: 'list',
                        items: [
                            'stranice koje otvorite i na šta kliknete',
                            'šta dodate u korpu i da li je porudžbina uspela',
                            'vrstu uređaja i približnu lokaciju',
                            'snimak kretanja po stranicama',
                        ],
                    },
                    { type: 'strong', text: 'Ako odbijete' },
                    {
                        type: 'paragraph',
                        text: 'Posetu beležimo anonimno, bez kolačića i bez snimanja. Sajt i poručivanje rade isto.',
                    },
                    { type: 'strong', text: 'Šta ne snimamo' },
                    {
                        type: 'paragraph',
                        text: 'Podaci koje upisujete su sakriveni. Stranice za poručivanje i potvrdu porudžbine se ne snimaju, pa vaše ime, adresa i telefon nisu deo ove statistike.',
                    },
                    { type: 'strong', text: 'Šta sajtu treba da bi radio' },
                    {
                        type: 'paragraph',
                        text: 'Sadržaj korpe i vaš izbor o kolačićima čuvaju se samo u vašem pregledaču. Isto važi i za podatke iz nezavršene porudžbine, koji se brišu kad zatvorite karticu.',
                    },
                    { type: 'strong', text: 'Koliko dugo čuvamo podatke' },
                    {
                        type: 'paragraph',
                        text: 'Podaci su na serverima u Evropskoj uniji i čuvamo ih najduže godinu dana.',
                    },
                    { type: 'strong', text: 'Vaš izbor' },
                    {
                        type: 'paragraph',
                        text: 'Izbor možete promeniti kad god želite, dugmetom ispod.',
                    },
                ],
            },
            en: {
                title: 'Cookies',
                seoTitle: 'Cookies - bucha.rs',
                description:
                    'Which cookies bucha.rs uses, what we record about visits to the website and how to change your choice.',
                lastUpdated: 'Last updated: 25 Dec 2026',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Cookies are small files that a website keeps in your browser. They help us see what is clear on the website and what is not, so we can improve it.',
                    },
                    { type: 'strong', text: 'If you accept' },
                    {
                        type: 'paragraph',
                        text: 'We use cookies from a service called PostHog and record:',
                    },
                    {
                        type: 'list',
                        items: [
                            'the pages you open and what you click',
                            'what you add to the cart and whether the order went through',
                            'your device type and approximate location',
                            'a recording of how you move through the pages',
                        ],
                    },
                    { type: 'strong', text: 'If you decline' },
                    {
                        type: 'paragraph',
                        text: 'We measure your visit anonymously, without cookies and without a recording. The website and ordering work the same.',
                    },
                    { type: 'strong', text: 'What we do not record' },
                    {
                        type: 'paragraph',
                        text: 'Anything you type is hidden. The checkout and order confirmation pages are not recorded, so your name, address and phone number are not part of these statistics.',
                    },
                    { type: 'strong', text: 'What the website needs to work' },
                    {
                        type: 'paragraph',
                        text: 'The contents of your cart and your cookie choice are kept only in your browser. So are the details of an unfinished order, which are deleted when you close the tab.',
                    },
                    { type: 'strong', text: 'How long we keep the data' },
                    {
                        type: 'paragraph',
                        text: 'The data is on servers in the European Union, and we keep it for up to one year.',
                    },
                    { type: 'strong', text: 'Your choice' },
                    {
                        type: 'paragraph',
                        text: 'You can change your choice at any time with the button below.',
                    },
                ],
            },
            ru: {
                title: 'Файлы cookie',
                seoTitle: 'Файлы cookie - bucha.rs',
                description:
                    'Какие файлы cookie использует bucha.rs, что мы записываем о посещениях сайта и как изменить свой выбор.',
                lastUpdated: 'Последнее обновление: 25.12.2026.',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Файлы cookie — это небольшие файлы, которые сайт хранит в вашем браузере. Они помогают нам увидеть, что на сайте понятно, а что нет, и сделать его лучше.',
                    },
                    { type: 'strong', text: 'Если вы согласитесь' },
                    {
                        type: 'paragraph',
                        text: 'Мы используем файлы cookie сервиса PostHog и записываем:',
                    },
                    {
                        type: 'list',
                        items: [
                            'какие страницы вы открываете и на что нажимаете',
                            'что вы добавляете в корзину и удалось ли оформить заказ',
                            'тип устройства и примерное местоположение',
                            'запись перемещений по страницам',
                        ],
                    },
                    { type: 'strong', text: 'Если вы откажетесь' },
                    {
                        type: 'paragraph',
                        text: 'Посещение учитывается анонимно, без cookie и без записи. Сайт и оформление заказа работают так же.',
                    },
                    { type: 'strong', text: 'Что мы не записываем' },
                    {
                        type: 'paragraph',
                        text: 'То, что вы вводите, скрыто. Страницы оформления и подтверждения заказа не записываются, поэтому ваше имя, адрес и телефон не попадают в эту статистику.',
                    },
                    { type: 'strong', text: 'Что нужно сайту для работы' },
                    {
                        type: 'paragraph',
                        text: 'Содержимое корзины и ваш выбор о файлах cookie хранятся только в вашем браузере. Там же хранятся данные незавершенного заказа, которые удаляются, когда вы закрываете вкладку.',
                    },
                    { type: 'strong', text: 'Как долго мы храним данные' },
                    {
                        type: 'paragraph',
                        text: 'Данные находятся на серверах в Европейском союзе и хранятся не дольше одного года.',
                    },
                    { type: 'strong', text: 'Ваш выбор' },
                    {
                        type: 'paragraph',
                        text: 'Изменить выбор можно в любой момент кнопкой ниже.',
                    },
                ],
            },
        },
    },
    consumerRights: {
        pathname: '/uslovi/prava-potrosaca',
        locales: {
            sr: {
                title: 'Online prodaja kombuche - Prava potrošača',
                seoTitle: 'Online prodaja kombuche - Prava potrošača',
                description:
                    'Prava potrošača pri kupovini proizvoda na bucha.rs, uključujući otkazivanje porudžbine, reklamacije i povrat.',
                lastUpdated: 'Poslednja izmena: 17.11.2024.',
                blocks: [
                    { type: 'strong', text: '1. Opšte odredbe' },
                    {
                        type: 'paragraph',
                        text: 'Kupovina preko sajta bucha.rs smatra se kupovinom na daljinu u skladu sa Zakonom o zaštiti potrošača Republike Srbije.',
                    },
                    { type: 'strong', text: '2. Odustanak od porudžbine pre slanja' },
                    {
                        type: 'paragraph',
                        text: 'Ako porudžbina još nije poslata, kupac može da je otkaže slanjem zahteva na email adresu za podršku.',
                    },
                    { type: 'strong', text: '3. Reklamacije i povrat' },
                    {
                        type: 'list',
                        items: [
                            'Ako tokom transporta dođe do oštećenja pakovanja i curenja starter tečnosti, kupac ima pravo na novu pošiljku bez dodatnih troškova.',
                            'Zbog prirode proizvoda ne prihvatamo povrat ispravnih i neoštećenih prehrambenih proizvoda.',
                            'U specifičnim slučajevima povrat se dogovara direktno sa korisničkom podrškom.',
                        ],
                    },
                    { type: 'strong', text: '4. Procedura reklamacije' },
                    {
                        type: 'list',
                        items: [
                            'Pregledajte paket odmah po prijemu.',
                            'U slučaju oštećenja fotografišite pošiljku pre otvaranja.',
                            'Prijavite problem u najkraćem roku putem emaila ili telefona.',
                        ],
                    },
                    { type: 'strong', text: '5. Ograničenja prava na povrat' },
                    {
                        type: 'list',
                        items: [
                            'Otvoreni proizvodi',
                            'Proizvodi sa narušenom ambalažom',
                            'Proizvodi koji su pravilno isporučeni i nisu oštećeni tokom transporta',
                        ],
                    },
                    { type: 'strong', text: '6. Kontakt za reklamacije' },
                    {
                        type: 'paragraph',
                        text: 'Za pitanja u vezi sa reklamacijama i pravima potrošača pišite na tamarailic11@gmail.com ili pozovite +381 63 427 280 radnim danima od 9 do 17 časova.',
                    },
                ],
            },
            en: {
                title: 'Online kombucha shop - Consumer rights',
                seoTitle: 'Online kombucha shop - Consumer rights',
                description:
                    'Consumer rights for purchases on bucha.rs, including order cancellation, complaints and return rules.',
                lastUpdated: 'Last updated: 17 Nov 2024',
                blocks: [
                    { type: 'strong', text: '1. General provisions' },
                    {
                        type: 'paragraph',
                        text: 'Purchases made through bucha.rs are considered distance sales under Serbian consumer protection law.',
                    },
                    { type: 'strong', text: '2. Cancelling an order before shipment' },
                    {
                        type: 'paragraph',
                        text: 'If an order has not been shipped yet, the buyer may cancel it by sending a request to our support email address.',
                    },
                    { type: 'strong', text: '3. Complaints and returns' },
                    {
                        type: 'list',
                        items: [
                            'If packaging is damaged during transport and starter liquid leaks, the buyer is entitled to a replacement shipment at no extra cost.',
                            'Because of the nature of the products, we do not accept returns of food products that are sound and undamaged.',
                            'In specific situations, returns are arranged directly with customer support.',
                        ],
                    },
                    { type: 'strong', text: '4. Complaint procedure' },
                    {
                        type: 'list',
                        items: [
                            'Inspect the package immediately upon delivery.',
                            'If damage is visible, photograph the shipment before opening it.',
                            'Report the issue as soon as possible by email or phone.',
                        ],
                    },
                    { type: 'strong', text: '5. Return limitations' },
                    {
                        type: 'list',
                        items: [
                            'Opened products',
                            'Products with damaged original packaging',
                            'Products that were delivered correctly and were not damaged in transit',
                        ],
                    },
                    { type: 'strong', text: '6. Complaint contact' },
                    {
                        type: 'paragraph',
                        text: 'For complaints and consumer rights questions, contact us at tamarailic11@gmail.com or +381 63 427 280 on business days from 9:00 to 17:00.',
                    },
                ],
            },
            ru: {
                title: 'Онлайн-продажа комбучи - Права потребителей',
                seoTitle: 'Онлайн-продажа комбучи - Права потребителей',
                description:
                    'Права потребителей при покупке на bucha.rs, включая отмену заказа, претензии и правила возврата.',
                lastUpdated: 'Последнее обновление: 17.11.2024.',
                blocks: [
                    { type: 'strong', text: '1. Общие положения' },
                    {
                        type: 'paragraph',
                        text: 'Покупки через сайт bucha.rs считаются дистанционной продажей в соответствии с законодательством Сербии о защите прав потребителей.',
                    },
                    { type: 'strong', text: '2. Отмена заказа до отправки' },
                    {
                        type: 'paragraph',
                        text: 'Если заказ еще не отправлен, покупатель может отменить его, написав на адрес службы поддержки.',
                    },
                    { type: 'strong', text: '3. Претензии и возврат' },
                    {
                        type: 'list',
                        items: [
                            'Если во время доставки упаковка повреждена и стартовая жидкость вытекла, покупатель имеет право на повторную отправку без дополнительной оплаты.',
                            'Из-за характера продукции возврат исправных и неповрежденных пищевых товаров не принимается.',
                            'В особых случаях возврат согласовывается напрямую со службой поддержки.',
                        ],
                    },
                    { type: 'strong', text: '4. Порядок подачи претензии' },
                    {
                        type: 'list',
                        items: [
                            'Проверьте посылку сразу при получении.',
                            'Если повреждения заметны, сфотографируйте упаковку до вскрытия.',
                            'Сообщите о проблеме как можно быстрее по электронной почте или по телефону.',
                        ],
                    },
                    { type: 'strong', text: '5. Ограничения на возврат' },
                    {
                        type: 'list',
                        items: [
                            'Открытые продукты',
                            'Товары с нарушенной оригинальной упаковкой',
                            'Товары, доставленные корректно и без повреждений при транспортировке',
                        ],
                    },
                    { type: 'strong', text: '6. Контакт для претензий' },
                    {
                        type: 'paragraph',
                        text: 'По вопросам претензий и прав потребителей пишите на tamarailic11@gmail.com или звоните +381 63 427 280 в рабочие дни с 9:00 до 17:00.',
                    },
                ],
            },
        },
    },
    shipping: {
        pathname: '/uslovi/nacin-isporuke',
        locales: {
            sr: {
                title: 'Online prodaja kombuche - Način isporuke',
                seoTitle: 'Online prodaja kombuche - Način isporuke',
                description:
                    'Informacije o načinu isporuke, rokovima dostave i postupanju sa oštećenim pošiljkama na bucha.rs.',
                lastUpdated: 'Poslednja izmena: 17.11.2024.',
                blocks: [
                    { type: 'strong', text: 'Obaveza pregleda proizvoda' },
                    {
                        type: 'paragraph',
                        text: 'Pre potpisivanja primopredajnog dokumenta pregledajte paket i svako oštećenje evidentirajte sa dostavljačem. Vidljivo oštećene pošiljke ne morate preuzeti.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Eventualne nedostatke prijavite u roku od 24 sata pozivom na +381 63 427 280 ili slanjem emaila na tamarailic11@gmail.com.',
                    },
                    { type: 'strong', text: 'Isporuka na teritoriji Srbije' },
                    {
                        type: 'list',
                        items: [
                            'Isporuka se vrši na teritoriji Srbije preko kurirske službe.',
                            'Troškovi dostave se obračunavaju prema važećem cenovniku.',
                            'Za porudžbine preko 10.000 dinara dostava je besplatna.',
                            'Standardni rok isporuke je 2 do 7 radnih dana.',
                            'Isporuka se vrši radnim danima.',
                        ],
                    },
                    { type: 'strong', text: 'Ograničenja isporuke' },
                    {
                        type: 'list',
                        items: [
                            'Isporuka se vrši isključivo na teritoriji Republike Srbije bez Kosova i Metohije.',
                            'Ne vršimo međunarodnu isporuku.',
                            'Zbog prirode proizvoda pošiljke šaljemo radnim danima.',
                        ],
                    },
                    { type: 'strong', text: 'Dodatne napomene' },
                    {
                        type: 'list',
                        items: [
                            'Ako ne možete da primite pošiljku u očekivanom terminu, javite nam unapred.',
                            'Uz proizvode isporučujemo i osnovna uputstva za korišćenje.',
                            'Ako starter tečnost iscuri zbog oštećenja u transportu, šaljemo novu pošiljku bez dodatne naplate.',
                        ],
                    },
                ],
            },
            en: {
                title: 'Online kombucha shop - Shipping',
                seoTitle: 'Online kombucha shop - Shipping',
                description:
                    'Information about shipping, delivery times and how damaged shipments are handled on bucha.rs.',
                lastUpdated: 'Last updated: 17 Nov 2024',
                blocks: [
                    { type: 'strong', text: 'Package inspection on delivery' },
                    {
                        type: 'paragraph',
                        text: 'Please inspect the package before signing for delivery and record any visible damage together with the courier. You are not required to accept a visibly damaged shipment.',
                    },
                    {
                        type: 'paragraph',
                        text: 'Any issues should be reported within 24 hours by phone at +381 63 427 280 or by email to tamarailic11@gmail.com.',
                    },
                    { type: 'strong', text: 'Shipping within Serbia' },
                    {
                        type: 'list',
                        items: [
                            'Shipping is available within Serbia through a courier service.',
                            'Shipping costs are charged according to the current courier price list.',
                            'Orders above RSD 10,000 qualify for free delivery.',
                            'Standard delivery time is 2 to 7 business days.',
                            'Deliveries are made on business days.',
                        ],
                    },
                    { type: 'strong', text: 'Shipping limitations' },
                    {
                        type: 'list',
                        items: [
                            'Shipping is available only within the Republic of Serbia, excluding Kosovo and Metohija.',
                            'We do not currently ship internationally.',
                            'Because of the nature of the products, parcels are dispatched on business days only.',
                        ],
                    },
                    { type: 'strong', text: 'Additional notes' },
                    {
                        type: 'list',
                        items: [
                            'If you cannot receive the package in the expected time slot, please notify us in advance.',
                            'Products are delivered with basic instructions for use.',
                            'If starter liquid leaks because of transport damage, a replacement shipment is sent at no extra charge.',
                        ],
                    },
                ],
            },
            ru: {
                title: 'Онлайн-продажа комбучи - Доставка',
                seoTitle: 'Онлайн-продажа комбучи - Доставка',
                description:
                    'Информация о способе доставки, сроках и порядке действий при повреждении посылки на bucha.rs.',
                lastUpdated: 'Последнее обновление: 17.11.2024.',
                blocks: [
                    { type: 'strong', text: 'Проверка товара при получении' },
                    {
                        type: 'paragraph',
                        text: 'Перед подписанием документов осмотрите посылку и зафиксируйте все видимые повреждения вместе с курьером. Посылку с видимыми повреждениями можно не принимать.',
                    },
                    {
                        type: 'paragraph',
                        text: 'О любых проблемах сообщите в течение 24 часов по телефону +381 63 427 280 или по электронной почте по адресу tamarailic11@gmail.com.',
                    },
                    { type: 'strong', text: 'Доставка по Сербии' },
                    {
                        type: 'list',
                        items: [
                            'Доставка осуществляется по территории Сербии через курьерскую службу.',
                            'Стоимость рассчитывается по актуальному тарифу службы доставки.',
                            'Заказы свыше 10 000 динаров доставляются бесплатно.',
                            'Стандартный срок доставки составляет от 2 до 7 рабочих дней.',
                            'Доставка осуществляется в рабочие дни.',
                        ],
                    },
                    { type: 'strong', text: 'Ограничения доставки' },
                    {
                        type: 'list',
                        items: [
                            'Доставка доступна только по территории Республики Сербия, без Косово и Метохии.',
                            'Международная доставка в настоящее время недоступна.',
                            'Из-за особенностей продукции отправка производится только в рабочие дни.',
                        ],
                    },
                    { type: 'strong', text: 'Дополнительные примечания' },
                    {
                        type: 'list',
                        items: [
                            'Если вы не можете принять посылку в ожидаемый интервал, сообщите нам заранее.',
                            'С товарами поставляется базовая инструкция по использованию.',
                            'Если стартовая жидкость вытечет из-за повреждения при доставке, мы отправим замену без дополнительной оплаты.',
                        ],
                    },
                ],
            },
        },
    },
};
