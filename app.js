/* ==========================================================================
   SPORT STORE — FULL INTERACTIVE APPLICATION (script.js)
   60+ Products | 15 Categories | 3 Languages | Dark/Light Mode | LocalStorage
   ========================================================================== */

   $(document).ready(function () {
    "use strict";

    // ==================== 1. 15 SPORT CATEGORIES ====================
    const CATEGORIES = [
        { id: "men-apparel", icon: "fa-shirt", uz: "Erkaklar sport kiyimlari", en: "Men's Sportswear", ru: "Мужская спортивная одежда" },
        { id: "women-apparel", icon: "fa-person-running", uz: "Ayollar sport kiyimlari", en: "Women's Sportswear", ru: "Женская спортивная одежда" },
        { id: "kids-apparel", icon: "fa-child-reaching", uz: "Bolalar sport kiyimlari", en: "Kids' Sportswear", ru: "Детская спортивная одежда" },
        { id: "sneakers", icon: "fa-shoe-prints", uz: "Krossovkalar", en: "Sneakers", ru: "Кроссовки" },
        { id: "football", icon: "fa-futbol", uz: "Futbol anjomlari", en: "Football Gear", ru: "Футбольные товары" },
        { id: "basketball", icon: "fa-basketball", uz: "Basketbol anjomlari", en: "Basketball Gear", ru: "Баскетбольные товары" },
        { id: "fitness", icon: "fa-dumbbell", uz: "Fitness anjomlari", en: "Fitness Equipment", ru: "Фитнес-оборудование" },
        { id: "bags", icon: "fa-bag-shopping", uz: "Sport sumkalari", en: "Sports Bags", ru: "Спортивные сумки" },
        { id: "accessories", icon: "fa-medal", uz: "Sport aksessuarlari", en: "Sports Accessories", ru: "Спортивные аксессуары" },
        { id: "cycling", icon: "fa-bicycle", uz: "Velosiped va anjomlar", en: "Cycling & Gear", ru: "Велосипеды и аксессуары" },
        { id: "swimming", icon: "fa-person-swimming", uz: "Suzish anjomlari", en: "Swimming Gear", ru: "Товары для плавания" },
        { id: "running", icon: "fa-gauge-high", uz: "Yugurish anjomlari", en: "Running Gear", ru: "Товары для бега" },
        { id: "home-gym", icon: "fa-house-laptop", uz: "Uy trenajyorlari", en: "Home Gym Machines", ru: "Домашние тренажеры" },
        { id: "gloves", icon: "fa-hand-fist", uz: "Sport qo‘lqoplari", en: "Sports Gloves", ru: "Спортивные перчатки" },
        { id: "socks", icon: "fa-socks", uz: "Sport paypoqlari", en: "Sports Socks", ru: "Спортивные носки" }
    ];

    // ==================== 2. 60 DISTINCT SPORT PRODUCTS ====================
    const PRODUCTS = [
        // --- SNEAKERS (10 items) ---
        {
            id: 1,
            name: { uz: "Nike Air Max 270", en: "Nike Air Max 270", ru: "Nike Air Max 270" },
            brand: "Nike",
            category: "sneakers",
            price: 1450000,
            oldPrice: 1750000,
            rating: 4.9,
            sizes: ["40", "41", "42", "43", "44"],
            colors: ["Qora", "Oq", "Qizil"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "shoe",
            image: "images/nike-air-max-270.jpg",
            gallery: ["images/nike-air-max-270.jpg", "images/nike-air-max-270-side.jpg", "images/nike-air-max-270-sole.jpg"],
            desc: {
                uz: "Katta Air yostiqchali kundalik va yugurish krossovkasi. Yuqori nafas oluvchi to‘r matodan tayyorlangan.",
                en: "Everyday and running sneaker with large Air cushioning and breathable mesh upper.",
                ru: "Повседневные и беговые кроссовки с крупной воздушной подушкой Air и дышащим верхом."
            }
        },
        {
            id: 2,
            name: { uz: "Nike Air Force 1 '07", en: "Nike Air Force 1 '07", ru: "Nike Air Force 1 '07" },
            brand: "Nike",
            category: "sneakers",
            price: 1320000,
            oldPrice: null,
            rating: 4.9,
            sizes: ["40", "41", "42", "43", "44"],
            colors: ["Oq", "Qora"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "shoe",
            image: "images/nike-air-force-1.jpg",
            gallery: ["images/nike-air-force-1.jpg", "images/nike-air-force-1-2.jpg"],
            desc: {
                uz: "Klassik charm uslubidagi afsonaviy basketbol va ko‘cha krossovkasi, mustahkam taglik bilan.",
                en: "Iconic leather court sneaker with durable cupsole and timeless street style.",
                ru: "Легендарные кожаные кроссовки с прочной подошвой и классическим уличным стилем."
            }
        },
        {
            id: 3,
            name: { uz: "Nike Revolution 7", en: "Nike Revolution 7", ru: "Nike Revolution 7" },
            brand: "Nike",
            category: "running",
            price: 890000,
            oldPrice: 1050000,
            rating: 4.7,
            sizes: ["40", "41", "42", "43", "44"],
            colors: ["Ko‘k", "Qora", "Kulrang"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "shoe",
            image: "images/nike-revolution-7.jpg",
            gallery: ["images/nike-revolution-7.jpg", "images/nike-revolution-7-2.jpg"],
            desc: {
                uz: "Yengil ko‘pikli o‘rta taglikka ega yugurish krossovkasi. Uzoq masofali mashg‘ulotlar uchun qulay.",
                en: "Lightweight foam-cushioned road running shoe built for smooth daily miles.",
                ru: "Легкие беговые кроссовки с мягкой пенной подошвой для комфортных пробежек."
            }
        },
        {
            id: 4,
            name: { uz: "Adidas Ultraboost Light", en: "Adidas Ultraboost Light", ru: "Adidas Ultraboost Light" },
            brand: "Adidas",
            category: "sneakers",
            price: 1680000,
            oldPrice: 1990000,
            rating: 4.9,
            sizes: ["40", "41", "42", "43", "44"],
            colors: ["Qora", "Oq", "Ko‘k"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "shoe",
            image: "images/adidas-ultraboost.jpg",
            gallery: ["images/adidas-ultraboost.jpg", "images/adidas-ultraboost-2.jpg"],
            desc: {
                uz: "Eng yengil Boost amortizatsiyasi va Continental rezina taglikka ega yuqori unumdor krossovka.",
                en: "Ultra-responsive Light BOOST midsole with Primeknit+ upper and Continental rubber grip.",
                ru: "Максимальный возврат энергии с облегченным Boost, верхом Primeknit и подошвой Continental."
            }
        },
        {
            id: 5,
            name: { uz: "Adidas Superstar Originals", en: "Adidas Superstar Originals", ru: "Adidas Superstar Originals" },
            brand: "Adidas",
            category: "sneakers",
            price: 1150000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["40", "41", "42", "43"],
            colors: ["Oq", "Qora"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "shoe",
            image: "images/adidas-superstar.jpg",
            gallery: ["images/adidas-superstar.jpg", "images/adidas-superstar-2.jpg"],
            desc: {
                uz: "Mashhur 'shell-toe' burun qismiga ega original charm krossovka. Har qanday kiyimga mos.",
                en: "Original leather sneaker featuring the famous rubber shell toe and serrated 3-Stripes.",
                ru: "Культовые кожаные кроссовки с фирменным резиновым мыском-ракушкой и тремя полосками."
            }
        },
        {
            id: 6,
            name: { uz: "Adidas Runfalcon 3.0", en: "Adidas Runfalcon 3.0", ru: "Adidas Runfalcon 3.0" },
            brand: "Adidas",
            category: "running",
            price: 760000,
            oldPrice: 920000,
            rating: 4.6,
            sizes: ["40", "41", "42", "43", "44"],
            colors: ["Kulrang", "Qora", "Ko‘k"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "shoe",
            image: "images/adidas-runfalcon.jpg",
            gallery: ["images/adidas-runfalcon.jpg"],
            desc: {
                uz: "Cloudfoam yumshoq taglikli sport va sayr krossovkasi. Kun bo‘yi qulaylik beradi.",
                en: "Versatile training and walking sneaker with plush Cloudfoam cushioning.",
                ru: "Универсальные кроссовки для бега и прогулок с мягкой амортизацией Cloudfoam."
            }
        },
        {
            id: 7,
            name: { uz: "Puma RS-X Efekt", en: "Puma RS-X Efekt", ru: "Puma RS-X Efekt" },
            brand: "Puma",
            category: "sneakers",
            price: 1240000,
            oldPrice: 1450000,
            rating: 4.7,
            sizes: ["40", "41", "42", "43"],
            colors: ["Qizil", "Qora", "Oq"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "shoe",
            image: "images/puma-rsx.jpg",
            gallery: ["images/puma-rsx.jpg"],
            desc: {
                uz: "Running System texnologiyali zamonaviy hajmli dizaynli sport krossovkasi.",
                en: "Futuristic chunky sneaker powered by Puma Running System cushioning technology.",
                ru: "Эффектные кроссовки с объемным силуэтом и системой амортизации Running System."
            }
        },
        {
            id: 8,
            name: { uz: "Puma Suede Classic XXI", en: "Puma Suede Classic XXI", ru: "Puma Suede Classic XXI" },
            brand: "Puma",
            category: "sneakers",
            price: 980000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["40", "41", "42", "43"],
            colors: ["Qora", "Qizil", "Ko‘k"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "shoe",
            image: "images/puma-suede.jpg",
            gallery: ["images/puma-suede.jpg"],
            desc: {
                uz: "Tabiiy zamsha (suede) matodan ishlangan klassik sport oyoq kiyimi.",
                en: "Timeless low-top sneaker crafted with rich suede upper and clean lines.",
                ru: "Классическая модель из мягкой замши с лаконичным спортивным дизайном."
            }
        },
        {
            id: 9,
            name: { uz: "New Balance 574 Core", en: "New Balance 574 Core", ru: "New Balance 574 Core" },
            brand: "New Balance",
            category: "sneakers",
            price: 1210000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["40", "41", "42", "43", "44"],
            colors: ["Kulrang", "Ko‘k", "Qora"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "shoe",
            image: "images/nb-574.jpg",
            gallery: ["images/nb-574.jpg"],
            desc: {
                uz: "ENCAP o‘rta taglikka ega ishonchli va qulay kundalik sport krossovkasi.",
                en: "Reliable everyday classic featuring ENCAP midsole cushioning for support and wear.",
                ru: "Надежные кроссовки на каждый день с амортизирующей вставкой ENCAP."
            }
        },
        {
            id: 10,
            name: { uz: "New Balance 9060", en: "New Balance 9060", ru: "New Balance 9060" },
            brand: "New Balance",
            category: "sneakers",
            price: 1790000,
            oldPrice: 2100000,
            rating: 4.9,
            sizes: ["40", "41", "42", "43"],
            colors: ["Kulrang", "Oq", "Qora"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "shoe",
            image: "images/nb-9060.jpg",
            gallery: ["images/nb-9060.jpg"],
            desc: {
                uz: "ABZORB va SBS amortizatsiyali futuristik sport krossovkasi. Premium ko‘rinish.",
                en: "Bold reinterpretation of classic 99X series with dual-density ABZORB and SBS cushioning.",
                ru: "Смелая модель с двойной амортизацией ABZORB и SBS и выразительной подошвой."
            }
        },

        // --- APPAREL (10 items) ---
        {
            id: 11,
            name: { uz: "Nike Sport T-shirt Dri-FIT", en: "Nike Sport T-shirt Dri-FIT", ru: "Nike Sport T-shirt Dri-FIT" },
            brand: "Nike",
            category: "men-apparel",
            price: 340000,
            oldPrice: 420000,
            rating: 4.8,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Qora", "Oq", "Qizil"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "shirt",
            image: "images/nike-sport-tshirt.jpg",
            gallery: ["images/nike-sport-tshirt.jpg"],
            desc: {
                uz: "Terni tez quritadigan Dri-FIT texnologiyali erkaklar sport futbolkasi.",
                en: "Breathable men's training tee with sweat-wicking Dri-FIT fabric.",
                ru: "Мужская спортивная футболка с технологией отвода влаги Dri-FIT."
            }
        },
        {
            id: 12,
            name: { uz: "Adidas Training T-shirt Aeroready", en: "Adidas Training T-shirt Aeroready", ru: "Adidas Training T-shirt Aeroready" },
            brand: "Adidas",
            category: "men-apparel",
            price: 360000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Ko‘k", "Qora", "Kulrang"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "shirt",
            image: "images/adidas-training-tshirt.jpg",
            gallery: ["images/adidas-training-tshirt.jpg"],
            desc: {
                uz: "Zal va ochiq havodagi mashg‘ulotlar uchun qulay Aeroready sport futbolkasi.",
                en: "Moisture-absorbing Aeroready training t-shirt designed for dynamic workouts.",
                ru: "Тренировочная футболка Aeroready для зала и активных нагрузок."
            }
        },
        {
            id: 13,
            name: { uz: "Puma Hoodie Essentials", en: "Puma Hoodie Essentials", ru: "Puma Hoodie Essentials" },
            brand: "Puma",
            category: "men-apparel",
            price: 540000,
            oldPrice: 650000,
            rating: 4.8,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Qora", "Kulrang", "Qizil"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "hoodie",
            image: "images/puma-hoodie.jpg",
            gallery: ["images/puma-hoodie.jpg"],
            desc: {
                uz: "Yumshoq paxta aralashmasidan ishlangan kapyushonli sport xudi (hoodie).",
                en: "Soft fleece-lined pullover hoodie with kangaroo pocket and ribbed cuffs.",
                ru: "Уютное худи с капюшоном и карманом-кенгуру для спорта и отдыха."
            }
        },
        {
            id: 14,
            name: { uz: "Nike Running Shorts Challenger", en: "Nike Running Shorts Challenger", ru: "Nike Running Shorts Challenger" },
            brand: "Nike",
            category: "running",
            price: 310000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Qora", "Ko‘k"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "shirt",
            image: "images/nike-running-shorts.jpg",
            gallery: ["images/nike-running-shorts.jpg"],
            desc: {
                uz: "Yengil va yon cho‘ntakli yugurish shortigi, erkin harakatlanish uchun.",
                en: "Lightweight woven running shorts with side pockets and breathable side panels.",
                ru: "Легкие беговые шорты с боковыми карманами для свободы движений."
            }
        },
        {
            id: 15,
            name: { uz: "Adidas Tracksuit Tiro 24", en: "Adidas Tracksuit Tiro 24", ru: "Adidas Tracksuit Tiro 24" },
            brand: "Adidas",
            category: "men-apparel",
            price: 890000,
            oldPrice: 1100000,
            rating: 4.9,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Qora", "Ko‘k"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "hoodie",
            image: "images/adidas-tracksuit.jpg",
            gallery: ["images/adidas-tracksuit.jpg"],
            desc: {
                uz: "Olimpiya (kurtka + shim) sport kostyumi. Futbol va kundalik mashg‘ulotlar uchun.",
                en: "Full athletic tracksuit set (jacket and pants) inspired by football training gear.",
                ru: "Спортивный костюм (олимпийка и брюки) в футбольном тренировочном стиле."
            }
        },
        {
            id: 16,
            name: { uz: "Sport Leggings High-Waist", en: "Sport Leggings High-Waist", ru: "Sport Leggings High-Waist" },
            brand: "Under Armour",
            category: "women-apparel",
            price: 390000,
            oldPrice: 480000,
            rating: 4.9,
            sizes: ["S", "M", "L"],
            colors: ["Qora", "Ko‘k", "Qizil"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "shirt",
            image: "images/sport-leggings.jpg",
            gallery: ["images/sport-leggings.jpg"],
            desc: {
                uz: "Yuqori bellik, elastik ayollar fitness losinasi. Yoga va zal uchun ideal.",
                en: "High-waisted four-way stretch women's training leggings for studio and gym.",
                ru: "Эластичные женские леггинсы с высокой посадкой для фитнеса и йоги."
            }
        },
        {
            id: 17,
            name: { uz: "Sport Jacket Windbreaker Pro", en: "Sport Jacket Windbreaker Pro", ru: "Sport Jacket Windbreaker Pro" },
            brand: "Nike",
            category: "women-apparel",
            price: 670000,
            oldPrice: 790000,
            rating: 4.8,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Oq", "Qora", "Ko‘k"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "hoodie",
            image: "images/sport-jacket.jpg",
            gallery: ["images/sport-jacket.jpg"],
            desc: {
                uz: "Shamol va yengil yomg‘irdan himoyalovchi zamonaviy sport vetrovkasi.",
                en: "Water-repellent windbreaker jacket with adjustable hood and packable design.",
                ru: "Легкая спортивная ветровка с защитой от ветра и влаги."
            }
        },
        {
            id: 18,
            name: { uz: "Training Pants Tapered Fit", en: "Training Pants Tapered Fit", ru: "Training Pants Tapered Fit" },
            brand: "Puma",
            category: "men-apparel",
            price: 460000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Qora", "Kulrang"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "shirt",
            image: "images/training-pants.jpg",
            gallery: ["images/training-pants.jpg"],
            desc: {
                uz: "Pastki qismi toraygan zamonaviy sport shimi, zamokli cho‘ntaklar bilan.",
                en: "Tapered athletic training joggers with zippered pockets and flexible waist.",
                ru: "Зауженные спортивные брюки с карманами на молнии для тренировок."
            }
        },
        {
            id: 19,
            name: { uz: "Sport Hoodie Kids Junior", en: "Sport Hoodie Kids Junior", ru: "Sport Hoodie Kids Junior" },
            brand: "Adidas",
            category: "kids-apparel",
            price: 380000,
            oldPrice: 450000,
            rating: 4.8,
            sizes: ["S", "M", "L"],
            colors: ["Ko‘k", "Qizil", "Oq"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "hoodie",
            image: "images/sport-hoodie-kids.jpg",
            gallery: ["images/sport-hoodie-kids.jpg"],
            desc: {
                uz: "Bolalar uchun yumshoq va chidamli sport xudisi, maktab va sport to‘garaklari uchun.",
                en: "Comfortable junior sports hoodie made for active kids and school PE.",
                ru: "Удобное детское худи для активных игр и спортивных секций."
            }
        },
        {
            id: 20,
            name: { uz: "Compression Shirt HeatGear", en: "Compression Shirt HeatGear", ru: "Compression Shirt HeatGear" },
            brand: "Under Armour",
            category: "fitness",
            price: 410000,
            oldPrice: null,
            rating: 4.9,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Qora", "Kulrang"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "shirt",
            image: "images/compression-shirt.jpg",
            gallery: ["images/compression-shirt.jpg"],
            desc: {
                uz: "Mushaklarni qo‘llab-quvvatlovchi kompressiyon sport futbolkasi, intensiv mashg‘ulotlar uchun.",
                en: "Second-skin compression base layer shirt supporting muscles during intense training.",
                ru: "Компрессионная футболка для поддержки мышц во время интенсивных тренировок."
            }
        },

        // --- FOOTBALL GEAR (8 items) ---
        {
            id: 21,
            name: { uz: "Adidas Football UCL Pro", en: "Adidas Football UCL Pro", ru: "Adidas Football UCL Pro" },
            brand: "Adidas",
            category: "football",
            price: 480000,
            oldPrice: 560000,
            rating: 4.9,
            sizes: ["Standard"],
            colors: ["Oq", "Ko‘k", "Qizil"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "ball",
            image: "images/adidas-football.jpg",
            gallery: ["images/adidas-football.jpg"],
            desc: {
                uz: "Yuqori aniqlikdagi choksiz termobog‘langan 5-o‘lchamli futbol to‘pi.",
                en: "Size 5 thermally bonded match-style football with high-visibility graphics.",
                ru: "Футбольный мяч 5-го размера с термосклеенными панелями для точного удара."
            }
        },
        {
            id: 22,
            name: { uz: "Nike Football Flight Match", en: "Nike Football Flight Match", ru: "Nike Football Flight Match" },
            brand: "Nike",
            category: "football",
            price: 450000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Oq", "Sariq"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "ball",
            image: "images/nike-football.jpg",
            gallery: ["images/nike-football.jpg"],
            desc: {
                uz: "Aerodinamik chuqurchali Nike futbol to‘pi, barqaror parvoz trayektoriyasi bilan.",
                en: "Aerowsculpt grooved football engineered for consistent flight through the air.",
                ru: "Футбольный мяч Nike с аэродинамическими желобками для стабильной траектории."
            }
        },
        {
            id: 23,
            name: { uz: "Professional Football Boots", en: "Professional Football Boots", ru: "Professional Football Boots" },
            brand: "Nike",
            category: "football",
            price: 1390000,
            oldPrice: 1620000,
            rating: 4.9,
            sizes: ["40", "41", "42", "43", "44"],
            colors: ["Qizil", "Qora"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "shoe",
            image: "images/football-boots.jpg",
            gallery: ["images/football-boots.jpg"],
            desc: {
                uz: "Tabiiy va sun’iy maydonlar uchun yengil tishli professional futbol butsalari.",
                en: "Studded firm-ground football boots designed for explosive acceleration and grip.",
                ru: "Профессиональные бутсы с шипами для отличного сцепления на поле."
            }
        },
        {
            id: 24,
            name: { uz: "Football Goalkeeper Gloves", en: "Football Goalkeeper Gloves", ru: "Football Goalkeeper Gloves" },
            brand: "Adidas",
            category: "gloves",
            price: 370000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Ko‘k", "Qora"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "glove",
            image: "images/football-gloves.jpg",
            gallery: ["images/football-gloves.jpg"],
            desc: {
                uz: "Kuchli lateks kaftli darvozabon qo‘lqoplari, to‘pni ishonchli ushlash uchun.",
                en: "Grippy latex palm goalkeeper gloves with wrist strap support.",
                ru: "Вратарские перчатки с цепким латексом и фиксирующим ремешком."
            }
        },
        {
            id: 25,
            name: { uz: "Shin Guards Carbon Shield", en: "Shin Guards Carbon Shield", ru: "Shin Guards Carbon Shield" },
            brand: "Puma",
            category: "football",
            price: 195000,
            oldPrice: 240000,
            rating: 4.6,
            sizes: ["S", "M", "L"],
            colors: ["Qora", "Oq"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/shin-guards.jpg",
            gallery: ["images/shin-guards.jpg"],
            desc: {
                uz: "Zarbalardan himoyalovchi yengil futbol shchitkalari (himoya vositasi).",
                en: "Impact-absorbing lightweight shin guards with comfortable backing.",
                ru: "Легкие футбольные щитки для надежной защиты голени во время игры."
            }
        },
        {
            id: 26,
            name: { uz: "Football Socks Pro Knee", en: "Football Socks Pro Knee", ru: "Football Socks Pro Knee" },
            brand: "Adidas",
            category: "socks",
            price: 120000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["M", "L"],
            colors: ["Oq", "Qora", "Qizil"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/football-socks.jpg",
            gallery: ["images/football-socks.jpg"],
            desc: {
                uz: "Tizzagacha bo‘lgan uzun futbol getralari, tovon va uchi mustahkamlangan.",
                en: "Knee-high football socks with cushioned footbed and arch compression.",
                ru: "Высокие футбольные гетры с усиленной стопой и поддержкой свода."
            }
        },
        {
            id: 27,
            name: { uz: "Training Cones Set (20 pcs)", en: "Training Cones Set (20 pcs)", ru: "Training Cones Set (20 pcs)" },
            brand: "Sport Pro",
            category: "football",
            price: 150000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Sariq", "Qizil"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/training-cones.jpg",
            gallery: ["images/training-cones.jpg"],
            desc: {
                uz: "20 donalik moslashuvchan mashg‘ulot konuslari to‘plami, tezlik va chaqqonlik uchun.",
                en: "Set of 20 flexible agility cones for dribbling drills and speed training.",
                ru: "Набор из 20 гибких тренировочных фишек для отработки скорости и маневренности."
            }
        },
        {
            id: 28,
            name: { uz: "Football Net Portable Goal", en: "Football Net Portable Goal", ru: "Football Net Portable Goal" },
            brand: "Sport Pro",
            category: "football",
            price: 690000,
            oldPrice: 820000,
            rating: 4.7,
            sizes: ["Standard"],
            colors: ["Oq", "Qora"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "gear",
            image: "images/football-net.jpg",
            gallery: ["images/football-net.jpg"],
            desc: {
                uz: "Bog‘ va maydonchalar uchun tez yig‘iladigan mustahkam futbol darvozasi to‘ri bilan.",
                en: "Portable goal frame with durable weather-resistant netting for backyard practice.",
                ru: "Переносные футбольные ворота с прочной сеткой для тренировок."
            }
        },

        // --- FITNESS EQUIPMENT (10 items) ---
        {
            id: 29,
            name: { uz: "Hex Dumbbells Pair (10 kg)", en: "Hex Dumbbells Pair (10 kg)", ru: "Hex Dumbbells Pair (10 kg)" },
            brand: "Sport Pro",
            category: "fitness",
            price: 520000,
            oldPrice: 600000,
            rating: 4.9,
            sizes: ["Standard"],
            colors: ["Qora"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "dumbbell",
            image: "images/dumbbells.jpg",
            gallery: ["images/dumbbells.jpg"],
            desc: {
                uz: "Rezina qoplamali olti burchakli gantellar jufti (har biri 10 kg). Polni tirnamaydi.",
                en: "Rubber-coated hex dumbbell pair (10 kg each) with knurled ergonomic grip.",
                ru: "Пара шестигранных гантелей (по 10 кг) в прочном резиновом покрытии."
            }
        },
        {
            id: 30,
            name: { uz: "Olympic Barbell Set (50 kg)", en: "Olympic Barbell Set (50 kg)", ru: "Olympic Barbell Set (50 kg)" },
            brand: "Sport Pro",
            category: "fitness",
            price: 1850000,
            oldPrice: 2150000,
            rating: 4.9,
            sizes: ["Standard"],
            colors: ["Qora", "Kulrang"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "dumbbell",
            image: "images/barbell.jpg",
            gallery: ["images/barbell.jpg"],
            desc: {
                uz: "50 kg og‘irlikdagi shtanga to‘plami — kuch mashqlari va uy zali uchun.",
                en: "50 kg barbell weight set with durable plates for strength training.",
                ru: "Набор штанги 50 кг с дисками для силовых тренировок дома и в зале."
            }
        },
        {
            id: 31,
            name: { uz: "Cast Iron Kettlebell (16 kg)", en: "Cast Iron Kettlebell (16 kg)", ru: "Cast Iron Kettlebell (16 kg)" },
            brand: "Sport Pro",
            category: "fitness",
            price: 440000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Qora"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "dumbbell",
            image: "images/kettlebell.jpg",
            gallery: ["images/kettlebell.jpg"],
            desc: {
                uz: "16 kg quyma temir gir (kettlebell). Krossfit va funksional mashg‘ulotlar uchun.",
                en: "16 kg solid cast iron kettlebell for functional conditioning and swings.",
                ru: "Гиря 16 кг из цельного чугуна для функционального тренинга и кроссфита."
            }
        },
        {
            id: 32,
            name: { uz: "Resistance Bands Set (5 pcs)", en: "Resistance Bands Set (5 pcs)", ru: "Resistance Bands Set (5 pcs)" },
            brand: "Under Armour",
            category: "fitness",
            price: 175000,
            oldPrice: 220000,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Ko‘k", "Qizil", "Yashil"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "gear",
            image: "images/resistance-bands.jpg",
            gallery: ["images/resistance-bands.jpg"],
            desc: {
                uz: "Turli qarshilik darajasidagi 5 ta elastik espander-tasma to‘plami.",
                en: "5-level latex resistance band set for mobility, glutes, and home workouts.",
                ru: "Набор из 5 эластичных лент разного сопротивления для фитнеса и растяжки."
            }
        },
        {
            id: 33,
            name: { uz: "Yoga Mat Non-Slip (10 mm)", en: "Yoga Mat Non-Slip (10 mm)", ru: "Yoga Mat Non-Slip (10 mm)" },
            brand: "Sport Pro",
            category: "fitness",
            price: 230000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Ko‘k", "Qora"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "gear",
            image: "images/yoga-mat.jpg",
            gallery: ["images/yoga-mat.jpg"],
            desc: {
                uz: "10 mm qalinlikdagi sirpanmaydigan yoga va pilates gilamchasi, tasmasimon olib yurish qulayligi bilan.",
                en: "10 mm extra-cushioned non-slip yoga and floor exercise mat with carry strap.",
                ru: "Коврик для йоги и фитнеса толщиной 10 мм с противоскользящей поверхностью."
            }
        },
        {
            id: 34,
            name: { uz: "Speed Jump Rope Pro", en: "Speed Jump Rope Pro", ru: "Speed Jump Rope Pro" },
            brand: "Nike",
            category: "fitness",
            price: 145000,
            oldPrice: 180000,
            rating: 4.7,
            sizes: ["Standard"],
            colors: ["Qora", "Qizil"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/jump-rope.jpg",
            gallery: ["images/jump-rope.jpg"],
            desc: {
                uz: "Kardio va tezlik uchun podshipnikli sakrash arqoni (uzunligi sozlanadi).",
                en: "Ball-bearing adjustable speed jump rope for cardio and boxing conditioning.",
                ru: "Скоростная скакалка на подшипниках с регулировкой длины для кардио."
            }
        },
        {
            id: 35,
            name: { uz: "Push-up Bars Ergonomic", en: "Push-up Bars Ergonomic", ru: "Push-up Bars Ergonomic" },
            brand: "Sport Pro",
            category: "fitness",
            price: 160000,
            oldPrice: null,
            rating: 4.6,
            sizes: ["Standard"],
            colors: ["Qora", "Qizil"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/pushup-bars.jpg",
            gallery: ["images/pushup-bars.jpg"],
            desc: {
                uz: "Bilaklarni zo‘riqtirmasdan chuqur otjimaniya qilish uchun mustahkam tayanchlar.",
                en: "Non-slip push-up stands reducing wrist strain and increasing range of motion.",
                ru: "Упоры для отжиманий, снижающие нагрузку на запястья."
            }
        },
        {
            id: 36,
            name: { uz: "Gym Training Gloves", en: "Gym Training Gloves", ru: "Gym Training Gloves" },
            brand: "Under Armour",
            category: "gloves",
            price: 210000,
            oldPrice: 260000,
            rating: 4.7,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Qora", "Kulrang"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "glove",
            image: "images/gym-gloves.jpg",
            gallery: ["images/gym-gloves.jpg"],
            desc: {
                uz: "Qadoq paydo bo‘lishining oldini oluvchi, bilak fiksatorli zal qo‘lqoplari.",
                en: "Padded palm gym gloves with breathable back and wrist closure.",
                ru: "Перчатки для тренажерного зала с мягкой накладкой на ладони."
            }
        },
        {
            id: 37,
            name: { uz: "Adjustable Weight Bench", en: "Adjustable Weight Bench", ru: "Adjustable Weight Bench" },
            brand: "Sport Pro",
            category: "home-gym",
            price: 1590000,
            oldPrice: 1890000,
            rating: 4.9,
            sizes: ["Standard"],
            colors: ["Qora"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "gear",
            image: "images/weight-bench.jpg",
            gallery: ["images/weight-bench.jpg"],
            desc: {
                uz: "Nishab burchagi o‘zgaradigan kuch mashqlari skamyasi (jim lyuja va gantellar uchun).",
                en: "Multi-angle adjustable workout bench for dumbbell and incline press routines.",
                ru: "Регулируемая атлетическая скамья для жима и силовых упражнений."
            }
        },
        {
            id: 38,
            name: { uz: "Doorway Pull-up Bar", en: "Doorway Pull-up Bar", ru: "Doorway Pull-up Bar" },
            brand: "Sport Pro",
            category: "home-gym",
            price: 295000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Qora"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "gear",
            image: "images/pullup-bar.jpg",
            gallery: ["images/pullup-bar.jpg"],
            desc: {
                uz: "Eshik romiga o‘rnatiladigan mustahkam turnik, yumshoq tutqichlar bilan.",
                en: "Heavy-duty doorway pull-up bar with comfortable foam grips.",
                ru: "Турник в дверной проем с мягкими накладками для домашних тренировок."
            }
        },

        // --- OTHER SPORT PRODUCTS (22 items to reach 60 total) ---
        {
            id: 39,
            name: { uz: "Spalding NBA Basketball", en: "Spalding NBA Basketball", ru: "Spalding NBA Basketball" },
            brand: "Wilson",
            category: "basketball",
            price: 420000,
            oldPrice: 490000,
            rating: 4.9,
            sizes: ["Standard"],
            colors: ["Sariq", "Qora"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "ball",
            image: "images/basketball.jpg",
            gallery: ["images/basketball.jpg"],
            desc: {
                uz: "7-o‘lchamli yuqori tutushli basketbol to‘pi, zal va ko‘cha maydonchalari uchun.",
                en: "Size 7 indoor/outdoor basketball with deep channels for superior control.",
                ru: "Баскетбольный мяч 7-го размера для зала и уличных площадок."
            }
        },
        {
            id: 40,
            name: { uz: "Pro Indoor Volleyball", en: "Pro Indoor Volleyball", ru: "Pro Indoor Volleyball" },
            brand: "Sport Pro",
            category: "basketball",
            price: 350000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["Standard"],
            colors: ["Oq", "Ko‘k", "Sariq"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "ball",
            image: "images/volleyball.jpg",
            gallery: ["images/volleyball.jpg"],
            desc: {
                uz: "Yumshoq mikrofiber qoplamali voleybol to‘pi, aniq pas va zarbalar uchun.",
                en: "Soft-touch composite volleyball built for clean passes and controlled spikes.",
                ru: "Волейбольный мяч с мягким покрытием для точных передач и ударов."
            }
        },
        {
            id: 41,
            name: { uz: "Pro Tennis Racket Graphite", en: "Pro Tennis Racket Graphite", ru: "Pro Tennis Racket Graphite" },
            brand: "Wilson",
            category: "accessories",
            price: 940000,
            oldPrice: 1120000,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Qora", "Qizil"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "gear",
            image: "images/tennis-racket.jpg",
            gallery: ["images/tennis-racket.jpg"],
            desc: {
                uz: "Yengil grafit ramkali katta tennis raketkasi, kuchli zarba va boshqaruv uchun.",
                en: "Graphite-composite tennis racket combining power, spin, and maneuverability.",
                ru: "Теннисная ракетка с графитовым ободом для контроля и мощности удара."
            }
        },
        {
            id: 42,
            name: { uz: "Boxing Gloves Leather (12 oz)", en: "Boxing Gloves Leather (12 oz)", ru: "Boxing Gloves Leather (12 oz)" },
            brand: "Everlast",
            category: "gloves",
            price: 580000,
            oldPrice: 690000,
            rating: 4.9,
            sizes: ["L", "XL"],
            colors: ["Qizil", "Qora"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "glove",
            image: "images/boxing-gloves.jpg",
            gallery: ["images/boxing-gloves.jpg"],
            desc: {
                uz: "Ko‘p qatlamli ko‘pikli 12 oz boks qo‘lqoplari, qop va sparring mashg‘ulotlari uchun.",
                en: "12 oz multi-layer foam boxing gloves with secure hook-and-loop wrist strap.",
                ru: "Боксерские перчатки 12 oz с многослойным наполнителем и фиксацией запястья."
            }
        },
        {
            id: 43,
            name: { uz: "Sports Backpack 30L", en: "Sports Backpack 30L", ru: "Sports Backpack 30L" },
            brand: "Nike",
            category: "bags",
            price: 490000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Qora", "Kulrang"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "bag",
            image: "images/sports-backpack.jpg",
            gallery: ["images/sports-backpack.jpg"],
            desc: {
                uz: "30 litr hajmli sport ryukzagi, alohida oyoq kiyim va noutbuk bo‘limi bilan.",
                en: "30L training backpack with ventilated shoe compartment and laptop sleeve.",
                ru: "Спортивный рюкзак 30 л с отделением для обуви и множеством карманов."
            }
        },
        {
            id: 44,
            name: { uz: "Gym Duffel Bag 45L", en: "Gym Duffel Bag 45L", ru: "Gym Duffel Bag 45L" },
            brand: "Adidas",
            category: "bags",
            price: 530000,
            oldPrice: 620000,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Qora", "Ko‘k"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "bag",
            image: "images/gym-bag.jpg",
            gallery: ["images/gym-bag.jpg"],
            desc: {
                uz: "45 litr hajmli keng sport sumkasi, yelkaga taqiladigan yumshoq tasma bilan.",
                en: "Spacious 45L gym duffel bag with padded shoulder strap and durable base.",
                ru: "Вместительная спортивная сумка 45 л с удобным плечевым ремнем."
            }
        },
        {
            id: 45,
            name: { uz: "Bicycle Helmet Aero Pro", en: "Bicycle Helmet Aero Pro", ru: "Bicycle Helmet Aero Pro" },
            brand: "Giant",
            category: "cycling",
            price: 470000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["M", "L"],
            colors: ["Qora", "Oq", "Qizil"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "gear",
            image: "images/bicycle-helmet.jpg",
            gallery: ["images/bicycle-helmet.jpg"],
            desc: {
                uz: "Havo oqimi kanalli yengil velosiped shlemi, xavfsizlik va shamollatish uchun.",
                en: "Ventilated lightweight cycling helmet with dial-fit adjustment system.",
                ru: "Легкий велошлем с вентиляционными каналами и регулировкой посадки."
            }
        },
        {
            id: 46,
            name: { uz: "Mountain Bicycle 29\" Alloy", en: "Mountain Bicycle 29\" Alloy", ru: "Mountain Bicycle 29\" Alloy" },
            brand: "Giant",
            category: "cycling",
            price: 4850000,
            oldPrice: 5400000,
            rating: 4.9,
            sizes: ["L", "XL"],
            colors: ["Qora", "Ko‘k"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "bike",
            image: "images/bicycle.jpg",
            gallery: ["images/bicycle.jpg"],
            desc: {
                uz: "29 dyuymli g‘ildirak va 21 tezlikli alyuminiy ramali tog‘ velosipedi.",
                en: "29-inch wheel mountain bike with lightweight aluminum frame and suspension fork.",
                ru: "Горный велосипед 29\" на алюминиевой раме с амортизационной вилкой."
            }
        },
        {
            id: 47,
            name: { uz: "Sport Water Bottle Tritan (1L)", en: "Sport Water Bottle Tritan (1L)", ru: "Sport Water Bottle Tritan (1L)" },
            brand: "Nike",
            category: "accessories",
            price: 135000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["Standard"],
            colors: ["Ko‘k", "Qora", "Oq"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "gear",
            image: "images/water-bottle.jpg",
            gallery: ["images/water-bottle.jpg"],
            desc: {
                uz: "1 litr hajmli BPA-free sport suv idishi, o‘lchov shkalasi va bir qo‘lda ochiladigan qopqoq bilan.",
                en: "1L BPA-free sports water bottle with volume markings and flip-top spout.",
                ru: "Спортивная бутылка для воды 1 л без BPA с мерной шкалой."
            }
        },
        {
            id: 48,
            name: { uz: "Fitness Watch GPS Sport", en: "Fitness Watch GPS Sport", ru: "Fitness Watch GPS Sport" },
            brand: "Garmin",
            category: "accessories",
            price: 2350000,
            oldPrice: 2690000,
            rating: 4.9,
            sizes: ["Standard"],
            colors: ["Qora"],
            inStock: true,
            isNew: true,
            isBestseller: true,
            shape: "gear",
            image: "images/fitness-watch.jpg",
            gallery: ["images/fitness-watch.jpg"],
            desc: {
                uz: "GPS, yurak urish datchigi, uyqu va mashg‘ulot statistikasini yurituvchi aqlli sport soati.",
                en: "GPS multisport smartwatch with heart-rate tracking, pace alerts, and 10-day battery.",
                ru: "Спортивные GPS-часы с пульсометром, анализом тренировок и длительной автономностью."
            }
        },
        {
            id: 49,
            name: { uz: "Swimming Goggles Anti-Fog", en: "Swimming Goggles Anti-Fog", ru: "Swimming Goggles Anti-Fog" },
            brand: "Speedo",
            category: "swimming",
            price: 215000,
            oldPrice: null,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Ko‘k", "Qora"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/swim-goggles.jpg",
            gallery: ["images/swim-goggles.jpg"],
            desc: {
                uz: "Xiralashishga qarshi (Anti-Fog) qoplamali suzish ko‘zoynagi, suv o‘tkazmaydigan silikon bilan.",
                en: "Anti-fog UV-protected swimming goggles with soft silicone gaskets.",
                ru: "Очки для плавания с защитой от запотевания и мягким уплотнителем."
            }
        },
        {
            id: 50,
            name: { uz: "Silicone Swim Cap", en: "Silicone Swim Cap", ru: "Silicone Swim Cap" },
            brand: "Speedo",
            category: "swimming",
            price: 110000,
            oldPrice: null,
            rating: 4.6,
            sizes: ["Standard"],
            colors: ["Ko‘k", "Qizil", "Qora"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/swim-cap.jpg",
            gallery: ["images/swim-cap.jpg"],
            desc: {
                uz: "Hovuz mashg‘ulotlari uchun elastik silikon suzish shapkasi.",
                en: "Hydrodynamic silicone swim cap designed for comfortable pool training.",
                ru: "Эластичная силиконовая шапочка для плавания в бассейне."
            }
        },
        {
            id: 51,
            name: { uz: "Women Sports Bra Medium Support", en: "Women Sports Bra Medium Support", ru: "Women Sports Bra Medium Support" },
            brand: "Nike",
            category: "women-apparel",
            price: 350000,
            oldPrice: 410000,
            rating: 4.8,
            sizes: ["S", "M", "L"],
            colors: ["Qora", "Qizil", "Oq"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "shirt",
            image: "images/sports-bra.jpg",
            gallery: ["images/sports-bra.jpg"],
            desc: {
                uz: "O‘rta darajadagi ishonchli qo‘llab-quvvatlovchi ayollar sport top-bra.",
                en: "Medium-support women's sports bra with breathable racerback design.",
                ru: "Женский спортивный топ средней фиксации с дышащей спинкой."
            }
        },
        {
            id: 52,
            name: { uz: "Kids Football Kit Set", en: "Kids Football Kit Set", ru: "Kids Football Kit Set" },
            brand: "Adidas",
            category: "kids-apparel",
            price: 320000,
            oldPrice: 390000,
            rating: 4.8,
            sizes: ["S", "M", "L"],
            colors: ["Qizil", "Oq", "Ko‘k"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "shirt",
            image: "images/kids-football-kit.jpg",
            gallery: ["images/kids-football-kit.jpg"],
            desc: {
                uz: "Bolalar uchun futbolka va shortikdan iborat yengil futbol formasi to‘plami.",
                en: "Youth jersey and shorts football kit made with lightweight moisture-wicking fabric.",
                ru: "Детский футбольный комплект (футболка и шорты) из легкого материала."
            }
        },
        {
            id: 53,
            name: { uz: "Foam Roller Muscle Recovery", en: "Foam Roller Muscle Recovery", ru: "Foam Roller Muscle Recovery" },
            brand: "Sport Pro",
            category: "fitness",
            price: 190000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["Standard"],
            colors: ["Qora", "Ko‘k"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/foam-roller.jpg",
            gallery: ["images/foam-roller.jpg"],
            desc: {
                uz: "Mushaklarni bo‘shashtirish va massaj qilish uchun teksturali massaj roligi.",
                en: "Textured myofascial release foam roller for post-workout muscle recovery.",
                ru: "Массажный ролик для миофасциального релиза и восстановления мышц."
            }
        },
        {
            id: 54,
            name: { uz: "Bicycle LED Light Set", en: "Bicycle LED Light Set", ru: "Bicycle LED Light Set" },
            brand: "Giant",
            category: "cycling",
            price: 165000,
            oldPrice: null,
            rating: 4.7,
            sizes: ["Standard"],
            colors: ["Qora"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/bike-lights.jpg",
            gallery: ["images/bike-lights.jpg"],
            desc: {
                uz: "Kechki va tungi yurishlar uchun USB-quvvatlanuvchi old va orqa velosiped chiroqlari.",
                en: "USB-rechargeable front headlight and rear taillight set for safe night cycling.",
                ru: "Комплект переднего и заднего велофонаря с зарядкой от USB."
            }
        },
        {
            id: 55,
            name: { uz: "Running Waist Belt Bag", en: "Running Waist Belt Bag", ru: "Running Waist Belt Bag" },
            brand: "Nike",
            category: "running",
            price: 185000,
            oldPrice: 225000,
            rating: 4.7,
            sizes: ["Standard"],
            colors: ["Qora", "Kulrang"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "bag",
            image: "images/running-belt.jpg",
            gallery: ["images/running-belt.jpg"],
            desc: {
                uz: "Telefon, kalit va karta sig‘adigan sirpanmaydigan yugurish kamar-sumkasi.",
                en: "Bounce-free running waist pack holding smartphone, keys, and cards securely.",
                ru: "Поясная сумка для бега для смартфона и ключей без болтания."
            }
        },
        {
            id: 56,
            name: { uz: "Basketball Hoop Rim & Net", en: "Basketball Hoop Rim & Net", ru: "Basketball Hoop Rim & Net" },
            brand: "Wilson",
            category: "basketball",
            price: 640000,
            oldPrice: 750000,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Qizil", "Oq"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "gear",
            image: "images/basketball-hoop.jpg",
            gallery: ["images/basketball-hoop.jpg"],
            desc: {
                uz: "Devorga o‘rnatiladigan mustahkam po‘lat basketbol halqasi va to‘ri.",
                en: "Heavy-duty steel wall-mount basketball rim with all-weather net.",
                ru: "Прочное баскетбольное кольцо из стали с сеткой для крепления на стену."
            }
        },
        {
            id: 57,
            name: { uz: "Sports Captain Armband (3 pcs)", en: "Sports Captain Armband (3 pcs)", ru: "Sports Captain Armband (3 pcs)" },
            brand: "Puma",
            category: "accessories",
            price: 85000,
            oldPrice: null,
            rating: 4.5,
            sizes: ["Standard"],
            colors: ["Sariq", "Ko‘k", "Qizil"],
            inStock: true,
            isNew: false,
            isBestseller: false,
            shape: "gear",
            image: "images/captain-armband.jpg",
            gallery: ["images/captain-armband.jpg"],
            desc: {
                uz: "Futbol va jamoaviy o‘yinlar uchun elastik sardorlik bog‘ichi to‘plami.",
                en: "Elastic hook-and-loop team captain armbands for football and team sports.",
                ru: "Капитанские повязки на липучке для футбола и командных игр."
            }
        },
        {
            id: 58,
            name: { uz: "Home Mini Elliptical Trainer", en: "Home Mini Elliptical Trainer", ru: "Home Mini Elliptical Trainer" },
            brand: "Sport Pro",
            category: "home-gym",
            price: 1980000,
            oldPrice: 2300000,
            rating: 4.8,
            sizes: ["Standard"],
            colors: ["Qora", "Kulrang"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "gear",
            image: "images/elliptical-trainer.jpg",
            gallery: ["images/elliptical-trainer.jpg"],
            desc: {
                uz: "Uy va ofisda o‘tirgan yoki tik turgan holda oyoq mushaklarini ishlatuvchi ixcham trenajyor.",
                en: "Compact low-impact under-desk elliptical trainer for home and office cardio.",
                ru: "Компактный эллиптический тренажер для домашних и офисных кардиотренировок."
            }
        },
        {
            id: 59,
            name: { uz: "Ankle Crew Sport Socks (3-Pack)", en: "Ankle Crew Sport Socks (3-Pack)", ru: "Ankle Crew Sport Socks (3-Pack)" },
            brand: "Nike",
            category: "socks",
            price: 130000,
            oldPrice: 160000,
            rating: 4.8,
            sizes: ["S", "M", "L", "XL"],
            colors: ["Oq", "Qora"],
            inStock: true,
            isNew: false,
            isBestseller: true,
            shape: "gear",
            image: "images/crew-socks.jpg",
            gallery: ["images/crew-socks.jpg"],
            desc: {
                uz: "3 juftlik nafas oluvchi sport paypoqlari to‘plami, yugurish va kundalik kiyish uchun.",
                en: "3-pack cushioned athletic crew socks with sweat-wicking yarn.",
                ru: "Комплект из 3 пар спортивных носков с мягкой подошвой для тренировок."
            }
        },
        {
            id: 60,
            name: { uz: "Running Hydration Vest 5L", en: "Running Hydration Vest 5L", ru: "Running Hydration Vest 5L" },
            brand: "Under Armour",
            category: "running",
            price: 620000,
            oldPrice: 740000,
            rating: 4.9,
            sizes: ["S", "M", "L"],
            colors: ["Qora", "Ko‘k"],
            inStock: true,
            isNew: true,
            isBestseller: false,
            shape: "bag",
            image: "images/hydration-vest.jpg",
            gallery: ["images/hydration-vest.jpg"],
            desc: {
                uz: "Marafon va trail-yugurish uchun 5 litr hajmli yengil gidratatsiya nimchasi.",
                en: "Lightweight 5L trail running hydration vest with front flask pockets.",
                ru: "Легкий беговой жилет 5 л с карманами для фляг на длинные дистанции."
            }
        }
    ];

    // ==================== 3. TRANSLATIONS (UZ / EN / RU) ====================
    const I18N = {
        uz: {
            top_promo: "500 000 so‘mdan yuqori xaridlarga bepul yetkazib berish!",
            dark_mode: "Tungi rejim",
            light_mode: "Kunduzgi rejim",
            search_placeholder: "Mahsulot, brend yoki kategoriya qidirish...",
            nav_wishlist: "Sevimlilar",
            nav_cart: "Savatcha",
            nav_login: "Kirish",
            nav_register: "Ro‘yxatdan o‘tish",
            nav_home: "Bosh sahifa",
            nav_all_products: "Barcha mahsulotlar",
            nav_sportswear: "Sport kiyimlari",
            nav_sneakers: "Krossovkalar",
            nav_football: "Futbol anjomlari",
            nav_fitness: "Fitness anjomlari",
            nav_bags: "Sport sumkalari",
            nav_brands: "Brendlar",
            nav_discounts: "Chegirmalar",
            nav_about: "Biz haqimizda",
            nav_contact: "Aloqa",
            hero_badge: "2026 PRO KO‘LLEKSIYA",
            hero_title: "SPORT BILAN YANGI DARAJAGA CHIQING!",
            hero_subtitle: "Nike, Adidas, Puma va New Balance brendlarining original sport kiyimlari, yugurish krossovkalari hamda professional fitness anjomlari bir joyda.",
            hero_cta_shop: "Xarid qilish",
            hero_cta_sale: "Chegirmalarni ko‘rish",
            stat_products: "Original mahsulotlar",
            stat_categories: "Sport kategoriyalari",
            stat_delivery: "Tezkor yetkazib berish",
            cat_tag: "KENG TANLOV",
            cat_title: "Sport Kategoriyalari",
            show_all_cats: "Barchasini ko‘rsatish",
            collection_tag: "TANLANGAN TO‘PLAM",
            collection_title: "Yangi Kolleksiya va Xitlar",
            tab_new: "Yangi kolleksiya",
            tab_bestseller: "Eng ko‘p sotilgan",
            tab_featured: "Yangi mahsulotlar",
            tab_discount: "Chegirmadagi",
            brands_tag: "RASMIY HAMKORLAR",
            brands_title: "Mashhur Sport Brendlari",
            catalog_tag: "TO‘LIQ KATALOG",
            catalog_title: "Barcha Sport Mahsulotlari",
            filter_btn: "Filterlar",
            sort_default: "Saralash: Standart",
            sort_cheap: "Eng arzon",
            sort_expensive: "Eng qimmat",
            sort_newest: "Eng yangi",
            sort_bestseller: "Eng ko‘p sotilgan",
            sort_rating: "Eng yuqori reyting",
            filter_heading: "Filterlash",
            filter_clear: "Tozalash",
            filter_name: "Mahsulot nomi",
            filter_name_ph: "Masalan: Nike Air Max...",
            filter_category: "Kategoriya",
            filter_brand: "Brend",
            all_brands: "Barcha brendlar",
            filter_price: "Narx oralig‘i (so‘m)",
            min_price: "Min",
            max_price: "Max",
            filter_size: "O‘lcham",
            all_sizes: "Barcha o‘lchamlar",
            filter_color: "Rang",
            all_colors: "Barcha ranglar",
            color_black: "Qora",
            color_white: "Oq",
            color_red: "Qizil",
            color_blue: "Ko‘k",
            color_gray: "Kulrang",
            color_green: "Yashil",
            color_yellow: "Sariq",
            filter_rating: "Minimal reyting",
            all_ratings: "Barcha reytinglar",
            filter_discount_only: "Faqat chegirmadagi mahsulotlar",
            found_count_label: "Topilgan mahsulotlar:",
            no_products_found: "Hech qanday mahsulot topilmadi",
            no_products_desc: "Qidiruv so‘zini yoki filter parametrlarini o‘zgartirib ko‘ring.",
            promo_1_badge: "HAFTALIK AKSIYA -35%",
            promo_1_title: "Yugurish va Fitness To‘plami",
            promo_1_desc: "Krossovka + Sport futbolka + Shortik to‘plamini 35% chegirma bilan xarid qiling!",
            promo_btn: "Aksiyadan foydalanish",
            promo_2_badge: "PRO FUTBOL PAKETI -25%",
            promo_2_title: "Professional Futbol Anjomlari",
            promo_2_desc: "Butsalar, original FIFA to‘pi va darvozabon qo‘lqoplariga maxsus narxlar.",
            discount_tag: "MAXSUS NARXLAR",
            discount_title: "Chegirmadagi Mahsulotlar",
            wishlist_tag: "SAQLANGANLAR",
            wishlist_title: "Sevimli Mahsulotlarim",
            clear_wishlist: "Sevimlilarni tozalash",
            wishlist_empty: "Sevimlilar ro‘yxati hozircha bo‘sh",
            wishlist_empty_desc: "Mahsulot kartasidagi yurakcha belgisini bosib sevimlilarga qo‘shishingiz mumkin.",
            profile_tag: "SHAXSIY KABINET",
            profile_title: "Foydalanuvchi Kabineti",
            logout_btn: "Tizimdan chiqish",
            prof_personal: "Shaxsiy ma’lumotlar",
            prof_orders: "Buyurtmalar tarixi",
            prof_addresses: "Yetkazib berish manzillari",
            prof_edit_title: "Shaxsiy ma’lumotlarni tahrirlash",
            first_name: "Ism",
            last_name: "Familiya",
            phone: "Telefon raqami",
            email: "Email",
            save_changes: "O‘zgarishlarni saqlash",
            region_ph: "Viloyat / Shahar",
            street_ph: "Ko‘cha va uy raqami",
            add_address: "Manzilni saqlash",
            about_tag: "BIZ HAQIMIZDA",
            about_title: "Nega aynan SPORT STORE?",
            about_desc: "SPORT STORE — bu professional sportchilar va faol hayot tarzini sevuvchilar uchun yaratilgan zamonaviy sport ekotizimi. Biz faqat sertifikatlangan original brend mahsulotlarini O‘zbekiston bo‘ylab tezkor yetkazib beramiz.",
            feat_1_title: "100% Original Kafolat",
            feat_1_desc: "Rasmiy distribyutorlardan keltirilgan mahsulotlar.",
            feat_2_title: "Tezkor Yetkazish",
            feat_2_desc: "Toshkent ichida 24 soatda, viloyatlarga 2-3 kunda.",
            leave_review_title: "Mijoz fikrini qoldirish",
            your_name: "Ismingiz",
            product_name_ph: "Mahsulot nomi (masalan: Nike Air Max)",
            review_text_ph: "Mahsulot sifati haqida fikringiz...",
            demo_review_note: "* Demo rejim: sharh brauzerda saqlanadi.",
            submit_review: "Fikr yuborish",
            reviews_tag: "MIJOZLAR FIKRI",
            reviews_title: "Xaridorlarimiz Sharhlari",
            footer_about: "SPORT STORE — O‘zbekistondagi eng yirik zamonaviy sport kiyimlari, krossovkalar va professional fitness anjomlari internet-do‘koni.",
            footer_links_title: "Bo‘limlar",
            footer_info_title: "Ma’lumotlar",
            footer_delivery: "Yetkazib berish haqida",
            footer_terms: "Foydalanish shartlari",
            footer_privacy: "Maxfiylik siyosati",
            footer_contact_title: "Aloqa",
            footer_address: "Toshkent sh., Amir Temur shoh ko‘chasi, 108",
            footer_rights: "Barcha huquqlar himoyalangan.",
            cart_title: "Savatcha",
            cart_empty: "Savatchangiz bo‘sh",
            cart_empty_desc: "Xaridni boshlash uchun mahsulotlarni savatchaga qo‘shing.",
            cart_subtotal: "Mahsulotlar narxi:",
            cart_shipping: "Yetkazib berish:",
            cart_total: "Jami summa:",
            checkout_btn: "Buyurtma berish",
            select_size: "O‘lchamni tanlang:",
            select_color: "Rangni tanlang:",
            in_stock: "Sotuvda mavjud",
            add_to_cart: "Savatchaga qo‘shish",
            details_btn: "Batafsil",
            checkout_modal_title: "Buyurtmani rasmiylashtirish",
            region: "Viloyat",
            district: "Shahar yoki tuman",
            street: "Ko‘cha",
            house_num: "Uy raqami",
            delivery_method: "Yetkazib berish usuli",
            del_courier: "Kuryer orqali (30 000 so‘m / 500k+ bepul)",
            del_pickup: "Do‘kondan olib ketish (Bepul)",
            payment_method: "To‘lov usuli",
            pay_cash: "Naqd pul",
            pay_card: "Bank kartasi (Uzcard / Humo)",
            order_note: "Buyurtma haqida izoh",
            order_items_summary: "Buyurtma tarkibi:",
            demo_payment_notice: "* Eslatma: Bu frontend demo buyurtma tizimi. Haqiqiy Click/Payme onlayn tranzaksiyalar uchun backend server va rasmiy merchant API ulanishi talab etiladi.",
            confirm_order_btn: "Buyurtmani tasdiqlash",
            login_identifier: "Email yoki telefon raqami",
            password: "Parol",
            confirm_password: "Parolni tasdiqlash",
            demo_auth_notice: "* Frontend demo autentifikatsiya (localStorage). Haqiqiy akkauntlar xavfsizligi uchun backend va ma’lumotlar bazasi talab qilinadi.",
            currency: "so‘m",
            free_shipping: "Bepul"
        },
        en: {
            top_promo: "Free delivery on orders above 500,000 UZS!",
            dark_mode: "Dark mode",
            light_mode: "Light mode",
            search_placeholder: "Search products, brands, or categories...",
            nav_wishlist: "Wishlist",
            nav_cart: "Cart",
            nav_login: "Login",
            nav_register: "Register",
            nav_home: "Home",
            nav_all_products: "All products",
            nav_sportswear: "Sportswear",
            nav_sneakers: "Sneakers",
            nav_football: "Football gear",
            nav_fitness: "Fitness gear",
            nav_bags: "Sports bags",
            nav_brands: "Brands",
            nav_discounts: "Discounts",
            nav_about: "About us",
            nav_contact: "Contact",
            hero_badge: "2026 PRO COLLECTION",
            hero_title: "LEVEL UP YOUR GAME WITH SPORT!",
            hero_subtitle: "Original sportswear, running sneakers, and pro fitness equipment from Nike, Adidas, Puma, and New Balance in one place.",
            hero_cta_shop: "Shop now",
            hero_cta_sale: "View discounts",
            stat_products: "Original products",
            stat_categories: "Sport categories",
            stat_delivery: "Fast delivery",
            cat_tag: "WIDE SELECTION",
            cat_title: "Sport Categories",
            show_all_cats: "Show all",
            collection_tag: "CURATED PICKS",
            collection_title: "New Collection & Bestsellers",
            tab_new: "New collection",
            tab_bestseller: "Bestsellers",
            tab_featured: "New arrivals",
            tab_discount: "On sale",
            brands_tag: "OFFICIAL PARTNERS",
            brands_title: "Popular Sport Brands",
            catalog_tag: "FULL CATALOG",
            catalog_title: "All Sport Products",
            filter_btn: "Filters",
            sort_default: "Sort: Default",
            sort_cheap: "Price: Low to High",
            sort_expensive: "Price: High to Low",
            sort_newest: "Newest",
            sort_bestseller: "Most popular",
            sort_rating: "Highest rated",
            filter_heading: "Filters",
            filter_clear: "Clear",
            filter_name: "Product name",
            filter_name_ph: "E.g. Nike Air Max...",
            filter_category: "Category",
            filter_brand: "Brand",
            all_brands: "All brands",
            filter_price: "Price range (UZS)",
            min_price: "Min",
            max_price: "Max",
            filter_size: "Size",
            all_sizes: "All sizes",
            filter_color: "Color",
            all_colors: "All colors",
            color_black: "Black",
            color_white: "White",
            color_red: "Red",
            color_blue: "Blue",
            color_gray: "Gray",
            color_green: "Green",
            color_yellow: "Yellow",
            filter_rating: "Minimum rating",
            all_ratings: "All ratings",
            filter_discount_only: "Discounted items only",
            found_count_label: "Products found:",
            no_products_found: "No products found",
            no_products_desc: "Try changing your search query or filter criteria.",
            promo_1_badge: "WEEKLY DEAL -35%",
            promo_1_title: "Running & Fitness Bundle",
            promo_1_desc: "Get sneakers + sport tee + shorts bundle at 35% off!",
            promo_btn: "Shop deal",
            promo_2_badge: "PRO FOOTBALL PACK -25%",
            promo_2_title: "Professional Football Gear",
            promo_2_desc: "Special prices on boots, match balls, and keeper gloves.",
            discount_tag: "SPECIAL PRICES",
            discount_title: "Discounted Products",
            wishlist_tag: "SAVED ITEMS",
            wishlist_title: "My Wishlist",
            clear_wishlist: "Clear wishlist",
            wishlist_empty: "Your wishlist is currently empty",
            wishlist_empty_desc: "Click the heart icon on any product card to save it here.",
            profile_tag: "PERSONAL ACCOUNT",
            profile_title: "User Profile",
            logout_btn: "Log out",
            prof_personal: "Personal info",
            prof_orders: "Order history",
            prof_addresses: "Delivery addresses",
            prof_edit_title: "Edit personal information",
            first_name: "First name",
            last_name: "Last name",
            phone: "Phone number",
            email: "Email",
            save_changes: "Save changes",
            region_ph: "Region / City",
            street_ph: "Street and house number",
            add_address: "Save address",
            about_tag: "ABOUT US",
            about_title: "Why choose SPORT STORE?",
            about_desc: "SPORT STORE is a modern athletic store built for athletes and active lifestyles. We deliver 100% authentic branded gear across Uzbekistan.",
            feat_1_title: "100% Authentic Guarantee",
            feat_1_desc: "Sourced from official brand distributors.",
            feat_2_title: "Fast Delivery",
            feat_2_desc: "Within 24 hours in Tashkent, 2-3 days nationwide.",
            leave_review_title: "Leave a customer review",
            your_name: "Your name",
            product_name_ph: "Product name (e.g. Nike Air Max)",
            review_text_ph: "Share your thoughts on product quality...",
            demo_review_note: "* Demo mode: review saved in browser.",
            submit_review: "Submit review",
            reviews_tag: "CUSTOMER REVIEWS",
            reviews_title: "What Our Buyers Say",
            footer_about: "SPORT STORE — Modern online store for athletic apparel, sneakers, and fitness equipment.",
            footer_links_title: "Sections",
            footer_info_title: "Information",
            footer_delivery: "Delivery info",
            footer_terms: "Terms of use",
            footer_privacy: "Privacy policy",
            footer_contact_title: "Contact",
            footer_address: "Tashkent, Amir Temur Ave, 108",
            footer_rights: "All rights reserved.",
            cart_title: "Shopping Cart",
            cart_empty: "Your cart is empty",
            cart_empty_desc: "Add products to the cart to start shopping.",
            cart_subtotal: "Subtotal:",
            cart_shipping: "Delivery:",
            cart_total: "Total:",
            checkout_btn: "Proceed to checkout",
            select_size: "Select size:",
            select_color: "Select color:",
            in_stock: "In stock",
            add_to_cart: "Add to cart",
            details_btn: "Details",
            checkout_modal_title: "Checkout",
            region: "Region",
            district: "City or district",
            street: "Street",
            house_num: "House number",
            delivery_method: "Delivery method",
            del_courier: "Courier (30,000 UZS / Free 500k+)",
            del_pickup: "Store pickup (Free)",
            payment_method: "Payment method",
            pay_cash: "Cash",
            pay_card: "Bank card (Uzcard / Humo)",
            order_note: "Order note",
            order_items_summary: "Order summary:",
            demo_payment_notice: "* Note: Frontend demo checkout. Real Click/Payme online payments require a backend server and official merchant integration.",
            confirm_order_btn: "Confirm order",
            login_identifier: "Email or phone number",
            password: "Password",
            confirm_password: "Confirm password",
            demo_auth_notice: "* Frontend demo auth (localStorage). Real accounts require a backend server and database.",
            currency: "UZS",
            free_shipping: "Free"
        },
        ru: {
            top_promo: "Бесплатная доставка при заказе от 500 000 сум!",
            dark_mode: "Темная тема",
            light_mode: "Светлая тема",
            search_placeholder: "Поиск товаров, брендов или категорий...",
            nav_wishlist: "Избранное",
            nav_cart: "Корзина",
            nav_login: "Войти",
            nav_register: "Регистрация",
            nav_home: "Главная",
            nav_all_products: "Все товары",
            nav_sportswear: "Спортивная одежда",
            nav_sneakers: "Кроссовки",
            nav_football: "Футбольные товары",
            nav_fitness: "Фитнес-оборудование",
            nav_bags: "Спортивные сумки",
            nav_brands: "Бренды",
            nav_discounts: "Скидки",
            nav_about: "О нас",
            nav_contact: "Контакты",
            hero_badge: "PRO КОЛЛЕКЦИЯ 2026",
            hero_title: "ВЫХОДИТЕ НА НОВЫЙ УРОВЕНЬ В СПОРТЕ!",
            hero_subtitle: "Оригинальная спортивная одежда, беговые кроссовки и инвентарь от Nike, Adidas, Puma и New Balance в одном магазине.",
            hero_cta_shop: "Купить сейчас",
            hero_cta_sale: "Смотреть скидки",
            stat_products: "Оригинальных товаров",
            stat_categories: "Спортивных категорий",
            stat_delivery: "Быстрая доставка",
            cat_tag: "БОЛЬШОЙ ВЫБОР",
            cat_title: "Спортивные Категории",
            show_all_cats: "Показать все",
            collection_tag: "ПОДБОРКА",
            collection_title: "Новая Коллекция и Хиты",
            tab_new: "Новая коллекция",
            tab_bestseller: "Хиты продаж",
            tab_featured: "Новинки",
            tab_discount: "Со скидкой",
            brands_tag: "ОФИЦИАЛЬНЫЕ БРЕНДЫ",
            brands_title: "Популярные Спортивные Бренды",
            catalog_tag: "ПОЛНЫЙ КАТАЛОГ",
            catalog_title: "Все Спортивные Товары",
            filter_btn: "Фильтры",
            sort_default: "Сортировка: По умолчанию",
            sort_cheap: "Сначала дешевые",
            sort_expensive: "Сначала дорогие",
            sort_newest: "Сначала новые",
            sort_bestseller: "Популярные",
            sort_rating: "Высокий рейтинг",
            filter_heading: "Фильтры",
            filter_clear: "Сбросить",
            filter_name: "Название товара",
            filter_name_ph: "Например: Nike Air Max...",
            filter_category: "Категория",
            filter_brand: "Бренд",
            all_brands: "Все бренды",
            filter_price: "Диапазон цен (сум)",
            min_price: "Мин",
            max_price: "Макс",
            filter_size: "Размер",
            all_sizes: "Все размеры",
            filter_color: "Цвет",
            all_colors: "Все цвета",
            color_black: "Черный",
            color_white: "Белый",
            color_red: "Красный",
            color_blue: "Синий",
            color_gray: "Серый",
            color_green: "Зеленый",
            color_yellow: "Желтый",
            filter_rating: "Минимальный рейтинг",
            all_ratings: "Любой рейтинг",
            filter_discount_only: "Только товары со скидкой",
            found_count_label: "Найдено товаров:",
            no_products_found: "Товары не найдены",
            no_products_desc: "Попробуйте изменить запрос или параметры фильтрации.",
            promo_1_badge: "АКЦИЯ НЕДЕЛИ -35%",
            promo_1_title: "Набор для Бега и Фитнеса",
            promo_1_desc: "Кроссовки + футболка + шорты со скидкой 35%!",
            promo_btn: "К акции",
            promo_2_badge: "ФУТБОЛЬНЫЙ ПАКЕТ -25%",
            promo_2_title: "Профессиональный Футбол",
            promo_2_desc: "Специальные цены на бутсы, мячи и перчатки вратаря.",
            discount_tag: "СПЕЦЦЕНЫ",
            discount_title: "Товары со Скидкой",
            wishlist_tag: "СОХРАНЕННОЕ",
            wishlist_title: "Избранные Товары",
            clear_wishlist: "Очистить избранное",
            wishlist_empty: "Список избранного пока пуст",
            wishlist_empty_desc: "Нажмите сердечко на карточке товара, чтобы добавить в избранное.",
            profile_tag: "ЛИЧНЫЙ КАБИНЕТ",
            profile_title: "Кабинет Пользователя",
            logout_btn: "Выйти",
            prof_personal: "Личные данные",
            prof_orders: "История заказов",
            prof_addresses: "Адреса доставки",
            prof_edit_title: "Редактирование профиля",
            first_name: "Имя",
            last_name: "Фамилия",
            phone: "Телефон",
            email: "Email",
            save_changes: "Сохранить изменения",
            region_ph: "Область / Город",
            street_ph: "Улица и номер дома",
            add_address: "Сохранить адрес",
            about_tag: "О НАС",
            about_title: "Почему выбирают SPORT STORE?",
            about_desc: "SPORT STORE — современный спортивный магазин для спортсменов и любителей активного образа жизни. Оригинальная продукция с доставкой по Узбекистану.",
            feat_1_title: "100% Оригинал",
            feat_1_desc: "Прямые поставки от официальных брендов.",
            feat_2_title: "Быстрая Доставка",
            feat_2_desc: "По Ташкенту за 24 часа, по регионам за 2-3 дня.",
            leave_review_title: "Оставить отзыв",
            your_name: "Ваше имя",
            product_name_ph: "Название товара (например: Nike Air Max)",
            review_text_ph: "Ваш отзыв о качестве товара...",
            demo_review_note: "* Демо-режим: отзыв сохраняется в браузере.",
            submit_review: "Отправить отзыв",
            reviews_tag: "ОТЗЫВЫ КЛИЕНТОВ",
            reviews_title: "Отзывы Покупателей",
            footer_about: "SPORT STORE — интернет-магазин спортивной одежды, кроссовок и инвентаря.",
            footer_links_title: "Разделы",
            footer_info_title: "Информация",
            footer_delivery: "Доставка",
            footer_terms: "Условия использования",
            footer_privacy: "Политика конфиденциальности",
            footer_contact_title: "Контакты",
            footer_address: "г. Ташкент, пр. Амира Темура, 108",
            footer_rights: "Все права защищены.",
            cart_title: "Корзина",
            cart_empty: "Ваша корзина пуста",
            cart_empty_desc: "Добавьте товары в корзину, чтобы оформить заказ.",
            cart_subtotal: "Сумма товаров:",
            cart_shipping: "Доставка:",
            cart_total: "Итого:",
            checkout_btn: "Оформить заказ",
            select_size: "Выберите размер:",
            select_color: "Выберите цвет:",
            in_stock: "В наличии",
            add_to_cart: "В корзину",
            details_btn: "Подробнее",
            checkout_modal_title: "Оформление заказа",
            region: "Область",
            district: "Город или район",
            street: "Улица",
            house_num: "Номер дома",
            delivery_method: "Способ доставки",
            del_courier: "Курьером (30 000 сум / Бесплатно от 500 тыс.)",
            del_pickup: "Самовывоз (Бесплатно)",
            payment_method: "Способ оплаты",
            pay_cash: "Наличными",
            pay_card: "Банковская карта (Uzcard / Humo)",
            order_note: "Комментарий к заказу",
            order_items_summary: "Состав заказа:",
            demo_payment_notice: "* Примечание: Демо-оформление на фронтенде. Для реальной оплаты через Click/Payme нужен бэкенд и подключение мерчанта.",
            confirm_order_btn: "Подтвердить заказ",
            login_identifier: "Email или телефон",
            password: "Пароль",
            confirm_password: "Подтвердите пароль",
            demo_auth_notice: "* Демо-авторизация (localStorage). Для реальных аккаунтов необходимы бэкенд и база данных.",
            currency: "сум",
            free_shipping: "Бесплатно"
        }
    };

    // ==================== 4. INITIAL DEMO REVIEWS & STATE ====================
    const DEFAULT_REVIEWS = [
        {
            id: 1,
            author: "Javohir Karimov",
            product: "Nike Air Max 270",
            rating: 5,
            text: "Krossovka juda yengil va oyoqni umuman charchatmaydi. Toshkentga 1 kunda yetkazib berishdi!"
        },
        {
            id: 2,
            author: "Madina Rustamova",
            product: "Yoga Mat Non-Slip (10 mm)",
            rating: 5,
            text: "Qalinligi a’lo darajada, pilates va yoga vaqtida sirpanmaydi. Sifatiga gap yo‘q."
        },
        {
            id: 3,
            author: "Sanjarbek Alimov",
            product: "Adidas Football UCL Pro",
            rating: 5,
            text: "To‘pning zarba yo‘nalishi juda aniq, choki mustahkam. Jamoamiz bilan har hafta o‘ynaymiz."
        }
    ];

    let state = {
        lang: localStorage.getItem("sportstore_lang") || "uz",
        theme: localStorage.getItem("sportstore_theme") || "light",
        cart: JSON.parse(localStorage.getItem("sportstore_cart") || "[]"),
        wishlist: JSON.parse(localStorage.getItem("sportstore_wishlist") || "[]"),
        reviews: JSON.parse(localStorage.getItem("sportstore_reviews") || JSON.stringify(DEFAULT_REVIEWS)),
        users: JSON.parse(localStorage.getItem("sportstore_users") || "[]"),
        currentUser: JSON.parse(localStorage.getItem("sportstore_current_user") || "null"),
        orders: JSON.parse(localStorage.getItem("sportstore_orders") || "[]"),
        addresses: JSON.parse(localStorage.getItem("sportstore_addresses") || "[]"),
        activeShowcase: "new",
        filters: {
            search: "",
            category: "all",
            brand: "all",
            minPrice: "",
            maxPrice: "",
            size: "all",
            color: "all",
            rating: 0,
            discountOnly: false,
            sort: "default"
        },
        activeModalProduct: null,
        selectedModalSize: null,
        selectedModalColor: null
    };

    // ==================== 5. HELPER FUNCTIONS ====================
    function t(key) {
        return (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key;
    }

    function formatPrice(amount) {
        const num = Number(amount) || 0;
        return `${num.toLocaleString("en-US").replace(/,/g, " ")} ${t("currency")}`;
    }

    function getDiscountPercent(product) {
        if (!product.oldPrice || product.oldPrice <= product.price) return 0;
        return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    }

    function getCategoryName(catId) {
        const found = CATEGORIES.find(c => c.id === catId);
        return found ? (found[state.lang] || found.uz) : catId;
    }

    function colorToHex(colorName) {
        const map = {
            "Qora": "#181B20", "Black": "#181B20", "Черный": "#181B20",
            "Oq": "#E2E8F0", "White": "#E2E8F0", "Белый": "#E2E8F0",
            "Qizil": "#E11D48", "Red": "#E11D48", "Красный": "#E11D48",
            "Ko‘k": "#0284C7", "Blue": "#0284C7", "Синий": "#0284C7",
            "Kulrang": "#64748B", "Gray": "#64748B", "Серый": "#64748B",
            "Yashil": "#16A34A", "Green": "#16A34A", "Зеленый": "#16A34A",
            "Sariq": "#EAB308", "Yellow": "#EAB308", "Желтый": "#EAB308"
        };
        return map[colorName] || "#0284C7";
    }

    // Distinct fallback visual per product when images/ file is not placed yet
    function buildProductFallbackImage(product) {
        const accent = colorToHex(product.colors[0]);
        const title = encodeURIComponent(product.name[state.lang] || product.name.uz);
        const brand = encodeURIComponent(product.brand);
        const bg = state.theme === "dark" ? "%231F242D" : "%23F8FAFC";
        const fg = state.theme === "dark" ? "%23F8FAFC" : "%23111317";
        const hexClean = accent.replace("#", "%23");

        let shapeSvg = "";
        switch (product.shape) {
            case "shoe":
                shapeSvg = `<path d="M55 125 L165 125 L195 110 L205 135 L50 135 Z" fill="${hexClean}"/><rect x="50" y="135" width="155" height="10" rx="4" fill="${fg}" opacity="0.75"/>`;
                break;
            case "ball":
                shapeSvg = `<circle cx="130" cy="112" r="36" fill="${hexClean}" stroke="${fg}" stroke-width="2.5"/><path d="M94 112 Q130 95 166 112 M130 76 Q112 112 130 148" fill="none" stroke="${fg}" stroke-width="2"/>`;
                break;
            case "dumbbell":
                shapeSvg = `<rect x="75" y="106" width="110" height="10" rx="4" fill="${fg}"/><rect x="65" y="88" width="16" height="46" rx="4" fill="${hexClean}"/><rect x="179" y="88" width="16" height="46" rx="4" fill="${hexClean}"/>`;
                break;
            case "shirt":
            case "hoodie":
                shapeSvg = `<path d="M95 82 L115 74 L145 74 L165 82 L182 102 L164 114 L156 100 L156 146 L104 146 L104 100 L96 114 L78 102 Z" fill="${hexClean}"/>`;
                break;
            case "bag":
                shapeSvg = `<rect x="85" y="92" width="90" height="52" rx="12" fill="${hexClean}"/><path d="M105 92 Q130 68 155 92" fill="none" stroke="${fg}" stroke-width="4"/>`;
                break;
            case "bike":
                shapeSvg = `<circle cx="92" cy="130" r="22" fill="none" stroke="${fg}" stroke-width="4"/><circle cx="168" cy="130" r="22" fill="none" stroke="${fg}" stroke-width="4"/><path d="M92 130 L122 102 L152 102 L168 130 M122 102 L134 130" fill="none" stroke="${hexClean}" stroke-width="4"/>`;
                break;
            case "glove":
                shapeSvg = `<rect x="98" y="84" width="64" height="60" rx="16" fill="${hexClean}"/><rect x="102" y="134" width="56" height="14" rx="4" fill="${fg}"/>`;
                break;
            default:
                shapeSvg = `<polygon points="130,74 166,112 130,150 94,112" fill="${hexClean}"/><circle cx="130" cy="112" r="14" fill="${bg}"/>`;
        }

        return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="260" height="220" viewBox="0 0 260 220"><rect width="260" height="220" fill="${bg}"/><text x="130" y="28" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="${hexClean}">${brand}</text>${shapeSvg}<text x="130" y="182" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="${fg}">${title}</text><text x="130" y="200" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" fill="%2364748B">images/${product.id} • SPORT STORE</text></svg>`;
    }

    function showToast(msg, type = "dark") {
        const toastEl = $("#liveToast");
        toastEl.removeClass("text-bg-dark text-bg-success text-bg-danger text-bg-primary").addClass(`text-bg-${type}`);
        $("#toastMessage").text(msg);
        const toast = bootstrap.Toast.getOrCreateInstance(toastEl[0], { delay: 2600 });
        toast.show();
    }

    // ==================== 6. THEME & LANGUAGE MANAGEMENT ====================
    function applyTheme(theme) {
        state.theme = theme;
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("sportstore_theme", theme);

        if (theme === "dark") {
            $("#themeIcon").removeClass("fa-moon").addClass("fa-sun");
            $("#themeText").text(t("light_mode"));
        } else {
            $("#themeIcon").removeClass("fa-sun").addClass("fa-moon");
            $("#themeText").text(t("dark_mode"));
        }
    }

    function applyLanguage(lang) {
        state.lang = lang;
        document.documentElement.setAttribute("lang", lang);
        localStorage.setItem("sportstore_lang", lang);
        $("#languageSelect").val(lang);

        $("[data-i18n]").each(function () {
            const key = $(this).data("i18n");
            $(this).text(t(key));
        });

        $("[data-i18n-placeholder]").each(function () {
            const key = $(this).data("i18n-placeholder");
            $(this).attr("placeholder", t(key));
        });

        applyTheme(state.theme);
        populateCategoryDropdown();
        renderCategories();
        renderShowcase();
        renderCatalog();
        renderDiscounts();
        renderWishlist();
        renderCart();
        renderReviews();
        updateAuthUI();
    }

    // ==================== 7. RENDER CATEGORIES (15) ====================
    function populateCategoryDropdown() {
        const select = $("#filterCategorySelect");
        const currentVal = state.filters.category || "all";
        let html = `<option value="all">${state.lang === "en" ? "All categories" : state.lang === "ru" ? "Все категории" : "Barcha kategoriyalar"}</option>`;
        CATEGORIES.forEach(cat => {
            html += `<option value="${cat.id}">${cat[state.lang] || cat.uz}</option>`;
        });
        select.html(html).val(currentVal);
    }

    function renderCategories() {
        const grid = $("#categoriesGrid");
        let html = "";
        CATEGORIES.forEach(cat => {
            const count = PRODUCTS.filter(p => p.category === cat.id).length;
            const isActive = state.filters.category === cat.id ? "active" : "";
            html += `
                <div class="category-tile ${isActive}" data-category-id="${cat.id}">
                    <div class="category-icon-circle">
                        <i class="fa-solid ${cat.icon}"></i>
                    </div>
                    <p class="category-tile-name">${cat[state.lang] || cat.uz}</p>
                    <span class="category-tile-count">${count} ${state.lang === "en" ? "items" : state.lang === "ru" ? "товаров" : "mahsulot"}</span>
                </div>
            `;
        });
        grid.html(html);
    }

    // ==================== 8. PRODUCT CARD BUILDER ====================
    function buildProductCardHtml(product, colClass = "col-sm-6 col-xl-4") {
        const disc = getDiscountPercent(product);
        const isWished = state.wishlist.includes(product.id);
        const name = product.name[state.lang] || product.name.uz;
        const catLabel = getCategoryName(product.category);
        const fallbackSrc = buildProductFallbackImage(product);

        return `
            <div class="${colClass}">
                <article class="product-card" data-product-id="${product.id}">
                    <div class="product-img-wrapper">
                        <div class="product-badges">
                            ${disc > 0 ? `<span class="badge-discount">-${disc}%</span>` : ""}
                            ${product.isNew ? `<span class="badge-new">${state.lang === "en" ? "NEW" : state.lang === "ru" ? "NEW" : "YANGI"}</span>` : ""}
                        </div>
                        <button type="button" class="wishlist-float-btn ${isWished ? "active" : ""}" data-wishlist-id="${product.id}" aria-label="Sevimlilar">
                            <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i>
                        </button>
                        <img src="${product.image}" alt="${name} - ${product.brand}" loading="lazy" onerror="this.onerror=null; this.src='${fallbackSrc}';">
                    </div>

                    <div class="product-card-body">
                        <div class="product-meta-top">
                            <span class="product-brand-label">${product.brand}</span>
                            <span class="product-rating-label">★ ${product.rating.toFixed(1)}</span>
                        </div>
                        <h5 class="product-title">${name}</h5>
                        <p class="product-cat-sub">${catLabel}</p>

                        <div class="product-specs-row">
                            <span class="spec-pill">${state.lang === "en" ? "Size" : state.lang === "ru" ? "Размер" : "O‘lcham"}: ${product.sizes.slice(0, 3).join(", ")}</span>
                            <span class="spec-pill">${state.lang === "en" ? "Color" : state.lang === "ru" ? "Цвет" : "Rang"}: ${product.colors[0]}</span>
                            <span class="spec-pill text-success">${t("in_stock")}</span>
                        </div>

                        <div class="product-price-box">
                            <span class="current-price">${formatPrice(product.price)}</span>
                            ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
                        </div>

                        <div class="product-actions-row">
                            <button type="button" class="btn btn-sport-red btn-sm quick-add-cart-btn" data-product-id="${product.id}">
                                <i class="fa-solid fa-cart-plus me-1"></i>
                                ${t("add_to_cart")}
                            </button>
                            <button type="button" class="btn btn-outline-sport btn-sm open-detail-btn" data-product-id="${product.id}">
                                ${t("details_btn")}
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        `;
    }

    // ==================== 9. SHOWCASE & DISCOUNTS RENDER ====================
    function renderShowcase() {
        let list = [];
        if (state.activeShowcase === "new") {
            list = PRODUCTS.filter(p => p.isNew).slice(0, 8);
        } else if (state.activeShowcase === "bestseller") {
            list = PRODUCTS.filter(p => p.isBestseller).slice(0, 8);
        } else if (state.activeShowcase === "discount") {
            list = PRODUCTS.filter(p => getDiscountPercent(p) > 0).slice(0, 8);
        } else {
            list = PRODUCTS.slice(10, 18);
        }
        $("#showcaseProductsGrid").html(list.map(p => buildProductCardHtml(p, "col-sm-6 col-md-4 col-lg-3")).join(""));
    }

    function renderDiscounts() {
        const discounted = PRODUCTS.filter(p => getDiscountPercent(p) > 0).slice(0, 8);
        $("#discountProductsGrid").html(discounted.map(p => buildProductCardHtml(p, "col-sm-6 col-md-4 col-lg-3")).join(""));
    }

    // ==================== 10. FILTER, SEARCH & SORT CATALOG ====================
    function getFilteredProducts() {
        const f = state.filters;
        const q = (f.search || "").trim().toLowerCase();

        let filtered = PRODUCTS.filter(p => {
            const uzName = p.name.uz.toLowerCase();
            const enName = p.name.en.toLowerCase();
            const ruName = p.name.ru.toLowerCase();
            const brandLower = p.brand.toLowerCase();
            const catLower = getCategoryName(p.category).toLowerCase();

            if (q && !(uzName.includes(q) || enName.includes(q) || ruName.includes(q) || brandLower.includes(q) || catLower.includes(q))) {
                return false;
            }
            if (f.category && f.category !== "all" && p.category !== f.category) return false;
            if (f.brand && f.brand !== "all" && p.brand !== f.brand) return false;
            if (f.minPrice !== "" && p.price < Number(f.minPrice)) return false;
            if (f.maxPrice !== "" && p.price > Number(f.maxPrice)) return false;
            if (f.size && f.size !== "all" && !p.sizes.includes(f.size)) return false;
            if (f.color && f.color !== "all" && !p.colors.includes(f.color)) return false;
            if (f.rating > 0 && p.rating < Number(f.rating)) return false;
            if (f.discountOnly && getDiscountPercent(p) <= 0) return false;
            return true;
        });

        switch (f.sort) {
            case "price-asc":
                filtered.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                filtered.sort((a, b) => b.price - a.price);
                break;
            case "newest":
                filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id - a.id);
                break;
            case "bestseller":
                filtered.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0) || b.rating - a.rating);
                break;
            case "rating":
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            default:
                filtered.sort((a, b) => a.id - b.id);
        }

        return filtered;
    }

    function renderActiveFilterBadges() {
        const f = state.filters;
        const badges = [];
        if (f.search) badges.push(`"${f.search}"`);
        if (f.category !== "all") badges.push(getCategoryName(f.category));
        if (f.brand !== "all") badges.push(f.brand);
        if (f.minPrice) badges.push(`Min: ${f.minPrice}`);
        if (f.maxPrice) badges.push(`Max: ${f.maxPrice}`);
        if (f.size !== "all") badges.push(`${t("filter_size")}: ${f.size}`);
        if (f.color !== "all") badges.push(`${t("filter_color")}: ${f.color}`);
        if (f.rating > 0) badges.push(`${f.rating}★+`);
        if (f.discountOnly) badges.push(t("nav_discounts"));

        $("#activeFilterBadges").html(
            badges.map(b => `<span class="badge bg-sport-blue">${b}</span>`).join("")
        );
    }

    function renderCatalog() {
        const list = getFilteredProducts();
        $("#catalogResultCount").text(list.length);
        renderActiveFilterBadges();

        if (list.length === 0) {
            $("#catalogProductsGrid").empty();
            $("#emptyCatalogState").removeClass("d-none");
        } else {
            $("#emptyCatalogState").addClass("d-none");
            $("#catalogProductsGrid").html(list.map(p => buildProductCardHtml(p, "col-sm-6 col-xl-4")).join(""));
        }
    }

    function resetAllFilters() {
        state.filters = {
            search: "",
            category: "all",
            brand: "all",
            minPrice: "",
            maxPrice: "",
            size: "all",
            color: "all",
            rating: 0,
            discountOnly: false,
            sort: "default"
        };
        $("#globalSearchInput, #filterNameInput, #filterMinPrice, #filterMaxPrice").val("");
        $("#filterCategorySelect, #filterBrandSelect, #filterSizeSelect, #filterColorSelect").val("all");
        $("#filterRatingSelect").val("0");
        $("#filterDiscountOnly").prop("checked", false);
        $("#sortSelect").val("default");
        renderCategories();
        renderCatalog();
    }

    // ==================== 11. PRODUCT DETAILS MODAL ====================
    function openProductModal(productId) {
        const product = PRODUCTS.find(p => p.id === Number(productId));
        if (!product) return;

        state.activeModalProduct = product;
        state.selectedModalSize = product.sizes[0];
        state.selectedModalColor = product.colors[0];
        $("#modalQtyInput").val(1);

        const name = product.name[state.lang] || product.name.uz;
        const desc = product.desc[state.lang] || product.desc.uz;
        const fallback = buildProductFallbackImage(product);

        $("#modalProductCategoryBadge").text(getCategoryName(product.category));
        $("#modalProductBrand").text(product.brand);
        $("#modalProductRating").text(`★ ${product.rating.toFixed(1)}`);
        $("#modalProductTitle").text(name);
        $("#modalProductPrice").text(formatPrice(product.price));
        $("#modalProductOldPrice").text(product.oldPrice ? formatPrice(product.oldPrice) : "");
        $("#modalProductDesc").text(desc);

        $("#modalMainImg").attr("src", product.image).attr("alt", name).on("error", function () {
            $(this).off("error").attr("src", fallback);
        });

        // Gallery thumbnails
        const thumbs = (product.gallery && product.gallery.length ? product.gallery : [product.image]).map((imgSrc, idx) => `
            <button type="button" class="modal-thumb-btn ${idx === 0 ? "active" : ""}" data-img-src="${imgSrc}">
                <img src="${imgSrc}" alt="${name} view ${idx + 1}" onerror="this.onerror=null; this.src='${fallback}';">
            </button>
        `).join("");
        $("#modalThumbnails").html(thumbs);

        // Size chips
        $("#modalSizeOptions").html(product.sizes.map((sz, i) => `
            <button type="button" class="option-chip modal-size-chip ${i === 0 ? "active" : ""}" data-size="${sz}">${sz}</button>
        `).join(""));

        // Color chips
        $("#modalColorOptions").html(product.colors.map((col, i) => `
            <button type="button" class="option-chip modal-color-chip ${i === 0 ? "active" : ""}" data-color="${col}">${col}</button>
        `).join(""));

        // Wishlist icon state inside modal
        const wished = state.wishlist.includes(product.id);
        $("#modalWishlistBtn").toggleClass("btn-danger text-white", wished).toggleClass("btn-outline-danger", !wished)
            .find("i").removeClass("fa-regular fa-solid").addClass(wished ? "fa-solid" : "fa-regular");

        const modalInstance = bootstrap.Modal.getOrCreateInstance(document.getElementById("productDetailModal"));
        modalInstance.show();
    }

    // ==================== 12. SHOPPING CART (localStorage) ====================
    function saveCart() {
        localStorage.setItem("sportstore_cart", JSON.stringify(state.cart));
    }

    function addToCart(productId, qty = 1, size = null, color = null) {
        const product = PRODUCTS.find(p => p.id === Number(productId));
        if (!product) return;

        const chosenSize = size || product.sizes[0];
        const chosenColor = color || product.colors[0];
        const existingIndex = state.cart.findIndex(
            item => item.productId === product.id && item.size === chosenSize && item.color === chosenColor
        );

        if (existingIndex > -1) {
            state.cart[existingIndex].qty += Number(qty);
        } else {
            state.cart.push({
                productId: product.id,
                size: chosenSize,
                color: chosenColor,
                qty: Number(qty)
            });
        }

        saveCart();
        renderCart();
        showToast(`${product.name[state.lang] || product.name.uz} (${chosenSize}, ${chosenColor}) — ${t("add_to_cart")}`, "success");
    }

    function calculateCartTotals() {
        let subtotal = 0;
        let totalItems = 0;

        state.cart.forEach(item => {
            const p = PRODUCTS.find(prod => prod.id === item.productId);
            if (p) {
                subtotal += p.price * item.qty;
                totalItems += item.qty;
            }
        });

        const deliveryMethod = $("#orderDeliveryMethod").val() || "courier";
        let shipping = 0;
        if (subtotal === 0 || deliveryMethod === "pickup" || subtotal >= 500000) {
            shipping = 0;
        } else {
            shipping = 30000;
        }

        return {
            subtotal,
            shipping,
            total: subtotal + shipping,
            totalItems
        };
    }

    function renderCart() {
        const totals = calculateCartTotals();
        $("#cartCount").text(totals.totalItems);

        if (state.cart.length === 0) {
            $("#cartItemsContainer").empty();
            $("#emptyCartState").removeClass("d-none");
            $("#cartSummaryBox").addClass("d-none");
            return;
        }

        $("#emptyCartState").addClass("d-none");
        $("#cartSummaryBox").removeClass("d-none");

        const html = state.cart.map((item, idx) => {
            const p = PRODUCTS.find(prod => prod.id === item.productId);
            if (!p) return "";
            const name = p.name[state.lang] || p.name.uz;
            const fallback = buildProductFallbackImage(p);

            return `
                <div class="cart-item-card">
                    <img src="${p.image}" alt="${name}" class="cart-item-img" onerror="this.onerror=null; this.src='${fallback}';">
                    <div class="flex-grow-1 min-w-0">
                        <div class="d-flex justify-content-between align-items-start">
                            <h6 class="mb-0 fw-bold text-truncate">${name}</h6>
                            <button type="button" class="btn btn-sm text-danger p-0 ms-2 remove-cart-item" data-index="${idx}" aria-label="O‘chirish">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                        <div class="text-muted small mb-1">${p.brand} • ${item.size} • ${item.color}</div>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="fw-bold small text-sport-red">${formatPrice(p.price * item.qty)}</span>
                            <div class="quantity-stepper">
                                <button type="button" class="btn btn-sm cart-qty-minus" data-index="${idx}">-</button>
                                <input type="text" value="${item.qty}" readonly style="width:32px; font-size:0.8rem;">
                                <button type="button" class="btn btn-sm cart-qty-plus" data-index="${idx}">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join("");

        $("#cartItemsContainer").html(html);
        $("#cartSubtotalAmount").text(formatPrice(totals.subtotal));
        $("#cartShippingAmount").text(totals.shipping === 0 ? t("free_shipping") : formatPrice(totals.shipping));
        $("#cartTotalAmount").text(formatPrice(totals.total));
    }

    // ==================== 13. WISHLIST (localStorage) ====================
    function saveWishlist() {
        localStorage.setItem("sportstore_wishlist", JSON.stringify(state.wishlist));
    }

    function toggleWishlist(productId) {
        const id = Number(productId);
        const idx = state.wishlist.indexOf(id);
        if (idx > -1) {
            state.wishlist.splice(idx, 1);
            showToast("Sevimlilardan olib tashlandi", "dark");
        } else {
            state.wishlist.push(id);
            showToast("Sevimlilarga qo‘shildi", "danger");
        }
        saveWishlist();
        $("#wishlistCount").text(state.wishlist.length);
        renderShowcase();
        renderCatalog();
        renderDiscounts();
        renderWishlist();
    }

    function renderWishlist() {
        $("#wishlistCount").text(state.wishlist.length);
        const wishedProducts = PRODUCTS.filter(p => state.wishlist.includes(p.id));

        if (wishedProducts.length === 0) {
            $("#wishlistProductsGrid").empty();
            $("#emptyWishlistState").removeClass("d-none");
        } else {
            $("#emptyWishlistState").addClass("d-none");
            $("#wishlistProductsGrid").html(wishedProducts.map(p => buildProductCardHtml(p, "col-sm-6 col-md-4 col-lg-3")).join(""));
        }
    }

    // ==================== 14. CHECKOUT & ORDERS ====================
    function openCheckoutModal() {
        if (state.cart.length === 0) {
            showToast(t("cart_empty"), "danger");
            return;
        }

        if (state.currentUser) {
            $("#orderFirstName").val(state.currentUser.firstName || "");
            $("#orderLastName").val(state.currentUser.lastName || "");
            $("#orderPhone").val(state.currentUser.phone || "");
            $("#orderEmail").val(state.currentUser.email || "");
        }

        const totals = calculateCartTotals();
        const previewHtml = state.cart.map(item => {
            const p = PRODUCTS.find(prod => prod.id === item.productId);
            if (!p) return "";
            const name = p.name[state.lang] || p.name.uz;
            return `<div class="d-flex justify-content-between py-1 border-bottom">
                <span>${name} (${item.size}, ${item.color}) × ${item.qty}</span>
                <strong>${formatPrice(p.price * item.qty)}</strong>
            </div>`;
        }).join("");

        $("#checkoutItemsPreview").html(previewHtml);
        $("#checkoutFinalTotal").text(formatPrice(totals.total));

        const cartOffcanvas = bootstrap.Offcanvas.getInstance(document.getElementById("cartOffcanvas"));
        if (cartOffcanvas) cartOffcanvas.hide();

        const checkoutModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("checkoutModal"));
        checkoutModal.show();
    }

    // ==================== 15. AUTH & USER CABINET ====================
    function updateAuthUI() {
        if (state.currentUser) {
            $("#guestAuthControls").addClass("d-none");
            $("#loggedInUserControls").removeClass("d-none");
            $("#profile-section").removeClass("d-none");
            $("#headerUserName").text(state.currentUser.firstName);
            $("#profileSidebarName").text(`${state.currentUser.firstName} ${state.currentUser.lastName}`);
            $("#profileSidebarEmail").text(state.currentUser.email);

            $("#profFirstName").val(state.currentUser.firstName);
            $("#profLastName").val(state.currentUser.lastName);
            $("#profPhone").val(state.currentUser.phone);
            $("#profEmail").val(state.currentUser.email);

            renderUserOrders();
            renderSavedAddresses();
        } else {
            $("#guestAuthControls").removeClass("d-none");
            $("#loggedInUserControls").addClass("d-none");
            $("#profile-section").addClass("d-none");
        }
    }

    function renderUserOrders() {
        const listEl = $("#userOrdersList");
        if (!state.orders.length) {
            listEl.html(`<p class="text-muted small">Hozircha buyurtmalar mavjud emas.</p>`);
            return;
        }
        listEl.html(state.orders.map(ord => `
            <div class="border rounded-3 p-3 mb-2">
                <div class="d-flex justify-content-between align-items-center mb-1">
                    <strong>Buyurtma #${ord.id}</strong>
                    <span class="badge bg-sport-blue">${ord.paymentMethod}</span>
                </div>
                <div class="small text-muted">${ord.date} • ${ord.region}, ${ord.district}</div>
                <div class="fw-bold text-sport-red mt-1">${formatPrice(ord.total)}</div>
            </div>
        `).join(""));
    }

    function renderSavedAddresses() {
        const listEl = $("#savedAddressesList");
        if (!state.addresses.length) {
            listEl.html(`<p class="text-muted small">Saqlangan manzillar yo‘q.</p>`);
            return;
        }
        listEl.html(state.addresses.map((addr, i) => `
            <div class="d-flex justify-content-between align-items-center border rounded-3 p-2 mb-2">
                <span class="small"><i class="fa-solid fa-location-dot text-sport-red me-2"></i>${addr.region} — ${addr.street}</span>
                <button type="button" class="btn btn-sm text-danger delete-addr-btn" data-idx="${i}"><i class="fa-solid fa-trash"></i></button>
            </div>
        `).join(""));
    }

    // ==================== 16. CUSTOMER REVIEWS ====================
    function renderReviews() {
        const html = state.reviews.map(r => {
            const stars = "★".repeat(Number(r.rating) || 5) + "☆".repeat(5 - (Number(r.rating) || 5));
            return `
                <div class="col-md-4">
                    <div class="review-card">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <strong class="fw-bold">${r.author}</strong>
                            <span class="text-warning">${stars}</span>
                        </div>
                        <span class="badge bg-sport-blue mb-2">${r.product}</span>
                        <p class="text-muted small mb-0">"${r.text}"</p>
                    </div>
                </div>
            `;
        }).join("");
        $("#customerReviewsGrid").html(html);
    }

    // ==================== 17. EVENT LISTENERS ====================
    // Theme & Language
    $("#languageSelect").on("change", function () {
        applyLanguage($(this).val());
    });

    $("#themeToggleBtn").on("click", function () {
        applyTheme(state.theme === "light" ? "dark" : "light");
    });

    // Navigation & Section Routing
    $(document).on("click", ".nav-route", function (e) {
        const targetId = $(this).data("target");
        const filterCat = $(this).data("filter-cat");

        if (filterCat) {
            state.filters.category = filterCat;
            $("#filterCategorySelect").val(filterCat);
            renderCategories();
            renderCatalog();
        }

        if (targetId) {
            const el = document.getElementById(targetId);
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }

        // Collapse mobile menu if open
        const navCollapse = document.getElementById("primaryNavbar");
        if (navCollapse && navCollapse.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
    });

    // Category Tile Click
    $(document).on("click", ".category-tile", function () {
        const catId = $(this).data("category-id");
        state.filters.category = (state.filters.category === catId) ? "all" : catId;
        $("#filterCategorySelect").val(state.filters.category);
        renderCategories();
        renderCatalog();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    $("#resetCategoryBtn").on("click", function () {
        state.filters.category = "all";
        $("#filterCategorySelect").val("all");
        renderCategories();
        renderCatalog();
    });

    // Showcase Tabs
    $("#showcaseTabs .nav-link").on("click", function () {
        $("#showcaseTabs .nav-link").removeClass("active");
        $(this).addClass("active");
        state.activeShowcase = $(this).data("showcase");
        renderShowcase();
    });

    // Brand Cards
    $(document).on("click", ".brand-card", function () {
        const brand = $(this).data("brand");
        state.filters.brand = brand;
        $("#filterBrandSelect").val(brand);
        renderCatalog();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    // Search & Filters
    $("#headerSearchForm").on("submit", function (e) {
        e.preventDefault();
        state.filters.search = $("#globalSearchInput").val();
        $("#filterNameInput").val(state.filters.search);
        renderCatalog();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    $("#globalSearchInput, #filterNameInput").on("input", function () {
        const val = $(this).val();
        $("#globalSearchInput, #filterNameInput").val(val);
        state.filters.search = val;
        renderCatalog();
    });

    $("#filterCategorySelect").on("change", function () {
        state.filters.category = $(this).val();
        renderCategories();
        renderCatalog();
    });

    $("#filterBrandSelect").on("change", function () {
        state.filters.brand = $(this).val();
        renderCatalog();
    });

    $("#filterMinPrice, #filterMaxPrice").on("input", function () {
        state.filters.minPrice = $("#filterMinPrice").val();
        state.filters.maxPrice = $("#filterMaxPrice").val();
        renderCatalog();
    });

    $("#filterSizeSelect").on("change", function () {
        state.filters.size = $(this).val();
        renderCatalog();
    });

    $("#filterColorSelect").on("change", function () {
        state.filters.color = $(this).val();
        renderCatalog();
    });

    $("#filterRatingSelect").on("change", function () {
        state.filters.rating = Number($(this).val());
        renderCatalog();
    });

    $("#filterDiscountOnly").on("change", function () {
        state.filters.discountOnly = $(this).is(":checked");
        renderCatalog();
    });

    $("#sortSelect").on("change", function () {
        state.filters.sort = $(this).val();
        renderCatalog();
    });

    $("#clearFiltersBtn, #emptyResetBtn").on("click", resetAllFilters);

    $(".filter-discount-trigger").on("click", function () {
        state.filters.discountOnly = true;
        $("#filterDiscountOnly").prop("checked", true);
        renderCatalog();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    // Product Card Actions
    $(document).on("click", ".quick-add-cart-btn", function () {
        addToCart($(this).data("product-id"), 1);
    });

    $(document).on("click", ".open-detail-btn", function () {
        openProductModal($(this).data("product-id"));
    });

    $(document).on("click", ".wishlist-float-btn", function (e) {
        e.stopPropagation();
        toggleWishlist($(this).data("wishlist-id"));
    });

    // Product Detail Modal Interactions
    $(document).on("click", ".modal-thumb-btn", function () {
        $(".modal-thumb-btn").removeClass("active");
        $(this).addClass("active");
        $("#modalMainImg").attr("src", $(this).data("img-src"));
    });

    $(document).on("click", ".modal-size-chip", function () {
        $(".modal-size-chip").removeClass("active");
        $(this).addClass("active");
        state.selectedModalSize = $(this).data("size");
    });

    $(document).on("click", ".modal-color-chip", function () {
        $(".modal-color-chip").removeClass("active");
        $(this).addClass("active");
        state.selectedModalColor = $(this).data("color");
    });

    $("#modalQtyMinus").on("click", function () {
        const val = Math.max(1, Number($("#modalQtyInput").val()) - 1);
        $("#modalQtyInput").val(val);
    });

    $("#modalQtyPlus").on("click", function () {
        const val = Math.min(20, Number($("#modalQtyInput").val()) + 1);
        $("#modalQtyInput").val(val);
    });

    $("#modalAddToCartBtn").on("click", function () {
        if (!state.activeModalProduct) return;
        const qty = Number($("#modalQtyInput").val()) || 1;
        addToCart(state.activeModalProduct.id, qty, state.selectedModalSize, state.selectedModalColor);
        bootstrap.Modal.getInstance(document.getElementById("productDetailModal")).hide();
    });

    $("#modalWishlistBtn").on("click", function () {
        if (!state.activeModalProduct) return;
        toggleWishlist(state.activeModalProduct.id);
        const wished = state.wishlist.includes(state.activeModalProduct.id);
        $(this).toggleClass("btn-danger text-white", wished).toggleClass("btn-outline-danger", !wished)
            .find("i").removeClass("fa-regular fa-solid").addClass(wished ? "fa-solid" : "fa-regular");
    });

    // Cart Quantity & Remove
    $(document).on("click", ".cart-qty-plus", function () {
        const idx = Number($(this).data("index"));
        if (state.cart[idx]) {
            state.cart[idx].qty += 1;
            saveCart();
            renderCart();
        }
    });

    $(document).on("click", ".cart-qty-minus", function () {
        const idx = Number($(this).data("index"));
        if (state.cart[idx]) {
            if (state.cart[idx].qty > 1) {
                state.cart[idx].qty -= 1;
            } else {
                state.cart.splice(idx, 1);
            }
            saveCart();
            renderCart();
        }
    });

    $(document).on("click", ".remove-cart-item", function () {
        const idx = Number($(this).data("index"));
        state.cart.splice(idx, 1);
        saveCart();
        renderCart();
    });

    // Clear Wishlist
    $("#clearWishlistBtn").on("click", function () {
        state.wishlist = [];
        saveWishlist();
        renderWishlist();
        renderCatalog();
        renderShowcase();
        renderDiscounts();
    });

    // Checkout Flow
    $("#proceedCheckoutBtn").on("click", openCheckoutModal);
    $("#orderDeliveryMethod").on("change", function () {
        const totals = calculateCartTotals();
        $("#checkoutFinalTotal").text(formatPrice(totals.total));
    });

    $("#checkoutForm").on("submit", function (e) {
        e.preventDefault();
        const totals = calculateCartTotals();
        const newOrder = {
            id: Math.floor(100000 + Math.random() * 900000),
            date: new Date().toLocaleDateString("uz-UZ"),
            firstName: $("#orderFirstName").val().trim(),
            lastName: $("#orderLastName").val().trim(),
            phone: $("#orderPhone").val().trim(),
            email: $("#orderEmail").val().trim(),
            region: $("#orderRegion").val(),
            district: $("#orderDistrict").val().trim(),
            street: $("#orderStreet").val().trim(),
            house: $("#orderHouse").val().trim(),
            paymentMethod: $("#orderPaymentMethod").val(),
            total: totals.total,
            items: [...state.cart]
        };

        state.orders.unshift(newOrder);
        localStorage.setItem("sportstore_orders", JSON.stringify(state.orders));

        state.cart = [];
        saveCart();
        renderCart();
        renderUserOrders();

        bootstrap.Modal.getInstance(document.getElementById("checkoutModal")).hide();
        this.reset();
        showToast(`Buyurtma #${newOrder.id} muvaffaqiyatli qabul qilindi!`, "success");
    });

    // Auth Modal Tab Switcher
    $("[data-auth-tab]").on("click", function () {
        const tab = $(this).data("auth-tab");
        if (tab === "register") {
            $("#register-tab-btn").tab("show");
        } else {
            $("#login-tab-btn").tab("show");
        }
    });

    // Show / Hide Password
    $(document).on("click", ".toggle-password-btn", function () {
        const input = $(`#${$(this).data("target")}`);
        const icon = $(this).find("i");
        if (input.attr("type") === "password") {
            input.attr("type", "text");
            icon.removeClass("fa-eye").addClass("fa-eye-slash");
        } else {
            input.attr("type", "password");
            icon.removeClass("fa-eye-slash").addClass("fa-eye");
        }
    });

    // Register Form Validation & Submit
    $("#registerForm").on("submit", function (e) {
        e.preventDefault();
        const errBox = $("#registerErrorBox");
        errBox.addClass("d-none").empty();

        const firstName = $("#regFirstName").val().trim();
        const lastName = $("#regLastName").val().trim();
        const phone = $("#regPhone").val().trim();
        const email = $("#regEmail").val().trim();
        const pass = $("#regPassword").val();
        const confirmPass = $("#regConfirmPassword").val();

        if (!firstName || !lastName || !phone || !email || !pass) {
            errBox.text("Barcha majburiy maydonlarni to‘ldiring!").removeClass("d-none");
            return;
        }
        if (pass.length < 6) {
            errBox.text("Parol kamida 6 ta belgidan iborat bo‘lishi kerak!").removeClass("d-none");
            return;
        }
        if (pass !== confirmPass) {
            errBox.text("Parollar bir-biriga mos kelmadi!").removeClass("d-none");
            return;
        }

        const newUser = { firstName, lastName, phone, email, password: pass };
        state.users.push(newUser);
        state.currentUser = newUser;
        localStorage.setItem("sportstore_users", JSON.stringify(state.users));
        localStorage.setItem("sportstore_current_user", JSON.stringify(state.currentUser));

        updateAuthUI();
        bootstrap.Modal.getInstance(document.getElementById("authModal")).hide();
        this.reset();
        showToast(`Xush kelibsiz, ${firstName}!`, "success");
    });

    // Login Form Validation & Submit
    $("#loginForm").on("submit", function (e) {
        e.preventDefault();
        const errBox = $("#loginErrorBox");
        errBox.addClass("d-none").empty();

        const identifier = $("#loginIdentifier").val().trim();
        const pass = $("#loginPassword").val();

        if (!identifier || !pass) {
            errBox.text("Email/telefon va parolni kiriting!").removeClass("d-none");
            return;
        }

        const found = state.users.find(
            u => (u.email.toLowerCase() === identifier.toLowerCase() || u.phone === identifier) && u.password === pass
        );

        if (found) {
            state.currentUser = found;
        } else {
            // Demo quick login for convenience
            const namePart = identifier.split("@")[0] || "Foydalanuvchi";
            state.currentUser = {
                firstName: namePart.charAt(0).toUpperCase() + namePart.slice(1),
                lastName: "Sportchi",
                phone: identifier.includes("@") ? "+998 90 000 00 00" : identifier,
                email: identifier.includes("@") ? identifier : "user@sportstore.uz"
            };
        }

        localStorage.setItem("sportstore_current_user", JSON.stringify(state.currentUser));
        updateAuthUI();
        bootstrap.Modal.getInstance(document.getElementById("authModal")).hide();
        this.reset();
        showToast(`Hisobga kirildi: ${state.currentUser.firstName}`, "success");
    });

    // Logout
    $("#logoutBtn").on("click", function () {
        state.currentUser = null;
        localStorage.removeItem("sportstore_current_user");
        updateAuthUI();
        showToast("Tizimdan chiqildi", "dark");
    });

    // Profile Edit & Addresses
    $("#editProfileForm").on("submit", function (e) {
        e.preventDefault();
        if (!state.currentUser) return;
        state.currentUser.firstName = $("#profFirstName").val().trim();
        state.currentUser.lastName = $("#profLastName").val().trim();
        state.currentUser.phone = $("#profPhone").val().trim();
        state.currentUser.email = $("#profEmail").val().trim();
        localStorage.setItem("sportstore_current_user", JSON.stringify(state.currentUser));
        updateAuthUI();
        showToast("Profil ma’lumotlari yangilandi!", "success");
    });

    $("#saveAddressForm").on("submit", function (e) {
        e.preventDefault();
        state.addresses.push({
            region: $("#savedRegionInput").val().trim(),
            street: $("#savedStreetInput").val().trim()
        });
        localStorage.setItem("sportstore_addresses", JSON.stringify(state.addresses));
        renderSavedAddresses();
        this.reset();
        showToast("Manzil saqlandi!", "success");
    });

    $(document).on("click", ".delete-addr-btn", function () {
        const idx = Number($(this).data("idx"));
        state.addresses.splice(idx, 1);
        localStorage.setItem("sportstore_addresses", JSON.stringify(state.addresses));
        renderSavedAddresses();
    });

    // Customer Review Submit
    $("#customerReviewForm").on("submit", function (e) {
        e.preventDefault();
        const review = {
            id: Date.now(),
            author: $("#reviewAuthorInput").val().trim(),
            product: $("#reviewProductInput").val().trim(),
            rating: Number($("#reviewRatingSelect").val()),
            text: $("#reviewTextInput").val().trim()
        };
        state.reviews.unshift(review);
        localStorage.setItem("sportstore_reviews", JSON.stringify(state.reviews));
        renderReviews();
        this.reset();
        showToast("Fikringiz uchun rahmat!", "success");
    });

    // Footer Info Modal
    $("[data-info-type]").on("click", function () {
        const type = $(this).data("info-type");
        const titles = {
            delivery: t("footer_delivery"),
            terms: t("footer_terms"),
            privacy: t("footer_privacy")
        };
        const bodies = {
            delivery: "<p>Toshkent shahri bo‘ylab yetkazib berish 24 soat ichida amalga oshiriladi. Viloyatlarga kuryerlik yoki pochta orqali 2-3 ish kunida yetkaziladi. 500 000 so‘mdan yuqori buyurtmalarga yetkazib berish BEPUL.</p>",
            terms: "<p>SPORT STORE internet-do‘konidagi barcha mahsulotlar asl holatida va yorliqlari bilan 14 kun ichida qaytarilishi yoki almashtirilishi mumkin.</p>",
            privacy: "<p>Foydalanuvchilarning shaxsiy ma’lumotlari buyurtmalarni yetkazib berish va xizmat sifatini oshirish maqsadida ishlatiladi.</p>"
        };
        $("#infoModalTitle").text(titles[type] || "Ma’lumot");
        $("#infoModalBody").html(bodies[type] || "");
    });

    // ==================== 18. INITIALIZATION ====================
    applyLanguage(state.lang);
});