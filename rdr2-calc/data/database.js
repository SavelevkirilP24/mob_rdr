// === БАЗА ДАНИХ RDR2 RP ===

export const defaultDB = {
    // --- БАЗОВІ РЕСУРСИ (РУДИ, ДОМІШКИ) ---
    "copper_ore": { name: "Мідна руда", image: require('../assets/images/Мідна руда.png'), category: "Базовий ресурс", level: 1, ingredients: {} },
    "lead_ore": { name: "Свинцева руда", image: require('../assets/images/lead.png'), category: "Базовий ресурс", level: 1, ingredients: {} },
    "iron_ore": { name: "Залізна руда", image: require('../assets/images/iron.png'), category: "Базовий ресурс", level: 1, ingredients: {} },
    "zinc_ore": { name: "Цинкова руда", image: require('../assets/images/zinc.png'), category: "Базовий ресурс", level: 1, ingredients: {} },
    "coal": { name: "Вугілля", image: require('../assets/images/coal.png'), category: "Базовий ресурс", level: 1, ingredients: {} },
    "salt": { name: "Сіль", image: require('../assets/images/saltrock.png'), category: "Базовий ресурс", level: 1, ingredients: {} },

    // (Для цих предметів картинок на скрінах нема, тому стоїть rag.png. Як закинеш їх - зміниш назву тут)
    "sulfur": { name: "Сірка", image: require('../assets/images/rag.png'), category: "Базовий ресурс", level: 1, ingredients: {} },
    "meat": { name: "Сире м'ясо", image: require('../assets/images/rag.png'), category: "Базовий ресурс", level: 1, ingredients: {} },

    // --- ЗЛИТКИ (ПІЧ) ---
    "iron_ingot": { name: "Залізний злиток", image: require('../assets/images/iron_ingot.png'), category: "Піч", level: 1, ingredients: { "iron_ore": 10, "coal": 1 } },
    "brass_ingot": { name: "Латунний злиток", image: require('../assets/images/brass_bar.png'), category: "Піч", level: 1, ingredients: { "zinc_ore": 10, "copper_ore": 10, "coal": 1 } },
    "copper_ingot": { name: "Мідний злиток", image: require('../assets/images/copper_ingot.png'), category: "Піч", level: 1, ingredients: { "copper_ore": 10, "coal": 1 } },
    "lead_ingot": { name: "Свинцевий злиток", image: require('../assets/images/lead_bar.png'), category: "Піч", level: 1, ingredients: { "lead_ore": 10, "coal": 1 } },
    "silver_ingot": { name: "Срібний злиток", image: require('../assets/images/silver_bar.png'), category: "Піч", level: 1, ingredients: { "iron_ore": 10, "lead_ore": 10, "salt": 10, "coal": 1 } },
    "steel_ingot": { name: "Сталевий злиток", image: require('../assets/images/steel_bar.png'), category: "Піч", level: 1, ingredients: { "iron_ore": 10, "sulfur": 2, "coal": 2 } },
    "zinc_ingot": { name: "Цинковий злиток", image: require('../assets/images/zinc_bar.png'), category: "Піч", level: 1, ingredients: { "zinc_ore": 10, "coal": 1 } },

    // --- ІНШИЙ КРАФТ ---
    "gunpowder": { name: "Порох", image: require('../assets/images/rag.png'), category: "Стіл крафтів", level: 1, ingredients: {} },
    "shells": { name: "Гільзи", image: require('../assets/images/rag.png'), category: "Коваль", level: 2, ingredients: { "copper_ingot": 1, "lead_ingot": 1 } },
    "ammo_pistol": { name: "Патрони для пістолета", image: require('../assets/images/rag.png'), category: "Зброяр", level: 2, ingredients: { "shells": 1, "gunpowder": 1 } },
    "cooked_meat": { name: "Смажене м'ясо", image: require('../assets/images/rag.png'), category: "Багаття", level: 1, ingredients: { "meat": 1 } }
};

// 2. Тварини для ранчо (ТЕПЕР ІЗ РЕАЛЬНИМИ КАРТИНКАМИ)
export const animalDB = {
    "chicken": { name: "Курка", basePrice: 15.00, image: require('../assets/images/Chickens_Female.png'), maxAge: 8, maxWeight: 3 },
    "pig": { name: "Свиня", basePrice: 80.00, image: require('../assets/images/Pigs_Female.png'), maxAge: 15, maxWeight: 300 },
    "sheep": { name: "Вівця", basePrice: 100.00, image: require('../assets/images/Sheeps_Female.png'), maxAge: 12, maxWeight: 150 },
    "goat": { name: "Коза", basePrice: 90.00, image: require('../assets/images/Goats_Female.png'), maxAge: 15, maxWeight: 100 },
    "cow": { name: "Корова", basePrice: 150.00, image: require('../assets/images/Cows_Female.png'), maxAge: 15, maxWeight: 700 },
};