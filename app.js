	const APP_VERSION = "3.3";

	const LANGUAGE_STORAGE_KEYS = {
		patient: "maVoixPatientLanguage",
		caregiver: "maVoixCaregiverLanguage"
	};

	const BUTTON_MODE_STORAGE_KEY = "voxHelpButtonMode";

	const SUPPORTED_LANGUAGES = [
		"fr",
		"en",
		"de",
		"it"
	];

	/*
	   Langues disponibles pour l'affichage
	   destiné au patient.
	*/
	const PATIENT_LANGUAGES = [
		"fr",
		"en",
		"de",
		"it",
		"es",
		"pt",
		"sq",
		"ar",
		"bs",
		"tr",
		"uk",
		"ru"
	];

	const LANGUAGE_LOCALES = {
		fr: "fr-FR",
		en: "en-GB",
		de: "de-DE",
		it: "it-IT",
		es: "es-ES",
		pt: "pt-PT",
		sq: "sq-AL",
		ar: "ar-SA",
		bs: "bs-BA",
		tr: "tr-TR",
		uk: "uk-UA",
		ru: "ru-RU",
	};


	/* =========================================
	   ALIMENTATION / LOISIRS — PICTOGRAMMES
	   ========================================= */

	const FOOD_LEISURE_PICTOGRAM_BASE = "pictogrammes/alimentation-loisirs/";

	const FOOD_LEISURE_CATEGORIES = {
		food: {
			feculents: [
				"pain", "pates", "riz", "pommes_de_terre",
				"puree", "cereales", "biscottes", "lentilles"
			],
			legumes: [
				"carottes", "tomates", "salade", "haricots_verts",
				"courgettes", "brocolis", "epinards", "petits_pois"
			],
			fruits: [
				"pomme", "banane", "orange", "poire",
				"fraise", "raisin", "peche", "melon"
			],
			viandes: [
				"poulet", "boeuf", "porc", "jambon",
				"saucisse", "poisson", "crevettes", "oeufs"
			],
			laitiers: [
				"lait", "yogourt", "fromage", "beurre",
				"creme", "sere", "fromage_blanc", "lait_vegetal"
			],
			desserts: [
				"gateau", "glace", "chocolat", "bonbons",
				"tarte", "biscuits", "compote", "creme_dessert"
			],
			boissons: [
				"eau_plate", "eau_gazeuse", "jus_de_fruits", "cafe",
				"the", "chocolat_chaud", "biere", "vin"
			],
			plats: [
				"petit_dejeuner", "repas_de_midi", "repas_du_soir", "soupe",
				"sandwich", "pizza", "plat_vegetarien", "plat_du_jour"
			]
		},
		leisure: {
			lecture: [
				"livre", "magazine", "journal", "ecrire",
				"livre_audio", "bande_dessinee"
			],
			musique: [
				"ecouter_musique", "radio", "chanter", "concert",
				"jouer_instrument", "danser"
			],
			cinema: [
				"film", "serie", "documentaire", "actualites",
				"sport", "emission_tv", "cinema"
			],
			jeux: [
				"jeux_video", "sudoku", "echecs", "jeux_de_cartes",
				"jeux_de_societe", "puzzle", "mots_croises", "jeu_de_dames"
			],
			creatif: [
				"dessiner", "peindre", "cuisiner", "poterie",
				"tricot", "couture", "bricolage", "photographie"
			],
			pleinair: [
				"se_promener", "velo", "randonnee", "observer_nature",
				"jardiner", "peche", "se_reposer", "mediter"
			],
			social: [
				"restaurant", "cafe", "musee", "theatre",
				"amis", "famille", "discuter", "voyager"
			],
			numerique: [
				"telephone", "tablette", "internet", "emails",
				"messages", "appels_video", "photos", "reseaux_sociaux"
			]
		}
	};


	/* =========================================
	   ALIMENTATION / LOISIRS — TRADUCTIONS DES MENUS
	   ========================================= */

	const FOOD_LEISURE_MENU_TRANSLATIONS = {
		fr: {
			food: "Alimentation", leisure: "Loisirs",
			feculents: "Féculents", legumes: "Légumes", fruits: "Fruits",
			viandes: "Viande, poisson et œufs", laitiers: "Produits laitiers",
			desserts: "Desserts", boissons: "Boissons", plats: "Plats et repas",
			lecture: "Lecture et écriture", musique: "Musique",
			cinema: "Télévision et cinéma", jeux: "Jeux", creatif: "Activités créatives",
			pleinair: "Plein air et détente", social: "Vie sociale",
			numerique: "Activités numériques"
		},
		en: {
			food: "Food and drink", leisure: "Leisure",
			feculents: "Starchy foods", legumes: "Vegetables", fruits: "Fruit",
			viandes: "Meat, fish and eggs", laitiers: "Dairy products",
			desserts: "Desserts", boissons: "Drinks", plats: "Dishes and meals",
			lecture: "Reading and writing", musique: "Music",
			cinema: "TV and cinema", jeux: "Games", creatif: "Creative activities",
			pleinair: "Outdoors and relaxation", social: "Social life",
			numerique: "Digital activities"
		},
		de: {
			food: "Essen und Trinken", leisure: "Freizeit",
			feculents: "Stärkehaltige Lebensmittel", legumes: "Gemüse", fruits: "Obst",
			viandes: "Fleisch, Fisch und Eier", laitiers: "Milchprodukte",
			desserts: "Desserts", boissons: "Getränke", plats: "Gerichte und Mahlzeiten",
			lecture: "Lesen und Schreiben", musique: "Musik",
			cinema: "Fernsehen und Kino", jeux: "Spiele", creatif: "Kreative Aktivitäten",
			pleinair: "Draußen und Entspannung", social: "Soziales Leben",
			numerique: "Digitale Aktivitäten"
		},
		it: {
			food: "Alimentazione", leisure: "Tempo libero",
			feculents: "Alimenti amidacei", legumes: "Verdure", fruits: "Frutta",
			viandes: "Carne, pesce e uova", laitiers: "Latticini",
			desserts: "Dolci", boissons: "Bevande", plats: "Piatti e pasti",
			lecture: "Lettura e scrittura", musique: "Musica",
			cinema: "Televisione e cinema", jeux: "Giochi", creatif: "Attività creative",
			pleinair: "Aria aperta e relax", social: "Vita sociale",
			numerique: "Attività digitali"
		},
		es: {
			food: "Alimentación", leisure: "Ocio",
			feculents: "Alimentos ricos en almidón", legumes: "Verduras", fruits: "Frutas",
			viandes: "Carne, pescado y huevos", laitiers: "Productos lácteos",
			desserts: "Postres", boissons: "Bebidas", plats: "Platos y comidas",
			lecture: "Lectura y escritura", musique: "Música",
			cinema: "Televisión y cine", jeux: "Juegos", creatif: "Actividades creativas",
			pleinair: "Aire libre y relajación", social: "Vida social",
			numerique: "Actividades digitales"
		},
		pt: {
			food: "Alimentação", leisure: "Lazer",
			feculents: "Alimentos ricos em amido", legumes: "Legumes e verduras", fruits: "Fruta",
			viandes: "Carne, peixe e ovos", laitiers: "Laticínios",
			desserts: "Sobremesas", boissons: "Bebidas", plats: "Pratos e refeições",
			lecture: "Leitura e escrita", musique: "Música",
			cinema: "Televisão e cinema", jeux: "Jogos", creatif: "Atividades criativas",
			pleinair: "Ar livre e descanso", social: "Vida social",
			numerique: "Atividades digitais"
		},
		sq: {
			food: "Ushqimi", leisure: "Koha e lirë",
			feculents: "Ushqime me niseshte", legumes: "Perime", fruits: "Fruta",
			viandes: "Mish, peshk dhe vezë", laitiers: "Produkte qumështi",
			desserts: "Ëmbëlsira", boissons: "Pije", plats: "Gatime dhe vakte",
			lecture: "Lexim dhe shkrim", musique: "Muzikë",
			cinema: "Televizion dhe kinema", jeux: "Lojëra", creatif: "Aktivitete krijuese",
			pleinair: "Ajër i pastër dhe çlodhje", social: "Jeta shoqërore",
			numerique: "Aktivitete digjitale"
		},
		ar: {
			food: "الطعام والشراب", leisure: "الترفيه",
			feculents: "النشويات", legumes: "الخضروات", fruits: "الفواكه",
			viandes: "اللحوم والأسماك والبيض", laitiers: "منتجات الألبان",
			desserts: "الحلويات", boissons: "المشروبات", plats: "الأطباق والوجبات",
			lecture: "القراءة والكتابة", musique: "الموسيقى",
			cinema: "التلفزيون والسينما", jeux: "الألعاب", creatif: "أنشطة إبداعية",
			pleinair: "الهواء الطلق والاسترخاء", social: "الحياة الاجتماعية",
			numerique: "أنشطة رقمية"
		},
		bs: {
			food: "Hrana i piće", leisure: "Slobodno vrijeme",
			feculents: "Namirnice bogate škrobom", legumes: "Povrće", fruits: "Voće",
			viandes: "Meso, riba i jaja", laitiers: "Mliječni proizvodi",
			desserts: "Deserti", boissons: "Pića", plats: "Jela i obroci",
			lecture: "Čitanje i pisanje", musique: "Muzika",
			cinema: "Televizija i kino", jeux: "Igre", creatif: "Kreativne aktivnosti",
			pleinair: "Boravak na otvorenom i odmor", social: "Društveni život",
			numerique: "Digitalne aktivnosti"
		},
		tr: {
			food: "Yeme ve içme", leisure: "Boş zaman",
			feculents: "Nişastalı yiyecekler", legumes: "Sebzeler", fruits: "Meyveler",
			viandes: "Et, balık ve yumurta", laitiers: "Süt ürünleri",
			desserts: "Tatlılar", boissons: "İçecekler", plats: "Yemekler ve öğünler",
			lecture: "Okuma ve yazma", musique: "Müzik",
			cinema: "Televizyon ve sinema", jeux: "Oyunlar", creatif: "Yaratıcı etkinlikler",
			pleinair: "Açık hava ve dinlenme", social: "Sosyal yaşam",
			numerique: "Dijital etkinlikler"
		},
		uk: {
			food: "Харчування", leisure: "Дозвілля",
			feculents: "Крохмалисті продукти", legumes: "Овочі", fruits: "Фрукти",
			viandes: "М’ясо, риба та яйця", laitiers: "Молочні продукти",
			desserts: "Десерти", boissons: "Напої", plats: "Страви та прийоми їжі",
			lecture: "Читання та письмо", musique: "Музика",
			cinema: "Телебачення та кіно", jeux: "Ігри", creatif: "Творчі заняття",
			pleinair: "Свіже повітря та відпочинок", social: "Соціальне життя",
			numerique: "Цифрові заняття"
		},
		ru: {
			food: "Питание", leisure: "Досуг",
			feculents: "Крахмалистые продукты", legumes: "Овощи", fruits: "Фрукты",
			viandes: "Мясо, рыба и яйца", laitiers: "Молочные продукты",
			desserts: "Десерты", boissons: "Напитки", plats: "Блюда и приёмы пищи",
			lecture: "Чтение и письмо", musique: "Музыка",
			cinema: "Телевидение и кино", jeux: "Игры", creatif: "Творческие занятия",
			pleinair: "Свежий воздух и отдых", social: "Общение",
			numerique: "Цифровые занятия"
		}
	};

	/* =========================================
	   ALIMENTATION — LIBELLÉS ET VOCALISATION
	   ========================================= */

	const FOOD_ITEM_TRANSLATIONS = {
		feculents: {
			pain: {
				label: {
					fr: "Pain", en: "Bread", de: "Brot", it: "Pane",
					es: "Pan", pt: "Pão", sq: "Bukë", ar: "خبز",
					bs: "Hljeb", tr: "Ekmek", uk: "Хліб", ru: "Хлеб"
				},
				speech: {
					fr: "Je voudrais du pain.", en: "I would like some bread.", de: "Ich möchte Brot.", it: "Vorrei del pane."
				}
			},
			pates: {
				label: {
					fr: "Pâtes", en: "Pasta", de: "Nudeln", it: "Pasta",
					es: "Pasta", pt: "Massa", sq: "Makarona", ar: "معكرونة",
					bs: "Tjestenina", tr: "Makarna", uk: "Макарони", ru: "Макароны"
				},
				speech: {
					fr: "Je voudrais des pâtes.", en: "I would like some pasta.", de: "Ich möchte Nudeln.", it: "Vorrei della pasta."
				}
			},
			riz: {
				label: {
					fr: "Riz", en: "Rice", de: "Reis", it: "Riso",
					es: "Arroz", pt: "Arroz", sq: "Oriz", ar: "أرز",
					bs: "Riža", tr: "Pirinç", uk: "Рис", ru: "Рис"
				},
				speech: {
					fr: "Je voudrais du riz.", en: "I would like some rice.", de: "Ich möchte Reis.", it: "Vorrei del riso."
				}
			},
			pommes_de_terre: {
				label: {
					fr: "Pommes de terre", en: "Potatoes", de: "Kartoffeln", it: "Patate",
					es: "Patatas", pt: "Batatas", sq: "Patate", ar: "بطاطس",
					bs: "Krompir", tr: "Patates", uk: "Картопля", ru: "Картофель"
				},
				speech: {
					fr: "Je voudrais des pommes de terre.", en: "I would like some potatoes.", de: "Ich möchte Kartoffeln.", it: "Vorrei delle patate."
				}
			},
			puree: {
				label: {
					fr: "Purée", en: "Mashed potatoes", de: "Kartoffelpüree", it: "Purè di patate",
					es: "Puré de patatas", pt: "Puré de batata", sq: "Pure patatesh", ar: "بطاطس مهروسة",
					bs: "Pire krompir", tr: "Patates püresi", uk: "Картопляне пюре", ru: "Картофельное пюре"
				},
				speech: {
					fr: "Je voudrais de la purée de pommes de terre.", en: "I would like some mashed potatoes.", de: "Ich möchte Kartoffelpüree.", it: "Vorrei del purè di patate."
				}
			},
			cereales: {
				label: {
					fr: "Céréales", en: "Breakfast cereals", de: "Frühstücksflocken", it: "Cereali",
					es: "Cereales", pt: "Cereais", sq: "Drithëra mëngjesi", ar: "حبوب الإفطار",
					bs: "Žitarice za doručak", tr: "Kahvaltılık gevrek", uk: "Сухі сніданки", ru: "Хлопья для завтрака"
				},
				speech: {
					fr: "Je voudrais des céréales.", en: "I would like some breakfast cereal.", de: "Ich möchte Frühstücksflocken.", it: "Vorrei dei cereali."
				}
			},
			biscottes: {
				label: {
					fr: "Biscottes", en: "Rusks", de: "Zwieback", it: "Fette biscottate",
					es: "Biscotes", pt: "Tostas", sq: "Bukë e thekur e thatë", ar: "بقسماط",
					bs: "Dvopek", tr: "Peksimet", uk: "Сухарі", ru: "Сухари"
				},
				speech: {
					fr: "Je voudrais des biscottes.", en: "I would like some rusks.", de: "Ich möchte Zwieback.", it: "Vorrei delle fette biscottate."
				}
			},
			lentilles: {
				label: {
					fr: "Lentilles", en: "Lentils", de: "Linsen", it: "Lenticchie",
					es: "Lentejas", pt: "Lentilhas", sq: "Thjerrëza", ar: "عدس",
					bs: "Leća", tr: "Mercimek", uk: "Сочевиця", ru: "Чечевица"
				},
				speech: {
					fr: "Je voudrais des lentilles.", en: "I would like some lentils.", de: "Ich möchte Linsen.", it: "Vorrei delle lenticchie."
				}
			}
		},
		legumes: {
			carottes: {
				label: {
					fr: "Carottes", en: "Carrots", de: "Karotten", it: "Carote",
					es: "Zanahorias", pt: "Cenouras", sq: "Karota", ar: "جزر",
					bs: "Mrkva", tr: "Havuç", uk: "Морква", ru: "Морковь"
				},
				speech: {
					fr: "Je voudrais des carottes.", en: "I would like some carrots.", de: "Ich möchte Karotten.", it: "Vorrei delle carote."
				}
			},
			tomates: {
				label: {
					fr: "Tomates", en: "Tomatoes", de: "Tomaten", it: "Pomodori",
					es: "Tomates", pt: "Tomates", sq: "Domate", ar: "طماطم",
					bs: "Paradajz", tr: "Domates", uk: "Помідори", ru: "Помидоры"
				},
				speech: {
					fr: "Je voudrais des tomates.", en: "I would like some tomatoes.", de: "Ich möchte Tomaten.", it: "Vorrei dei pomodori."
				}
			},
			salade: {
				label: {
					fr: "Salade", en: "Salad", de: "Salat", it: "Insalata",
					es: "Ensalada", pt: "Salada", sq: "Sallatë", ar: "سلطة",
					bs: "Salata", tr: "Salata", uk: "Салат", ru: "Салат"
				},
				speech: {
					fr: "Je voudrais de la salade.", en: "I would like some salad.", de: "Ich möchte Salat.", it: "Vorrei dell’insalata."
				}
			},
			haricots_verts: {
				label: {
					fr: "Haricots verts", en: "Green beans", de: "Grüne Bohnen", it: "Fagiolini",
					es: "Judías verdes", pt: "Feijão-verde", sq: "Bishtaja", ar: "فاصوليا خضراء",
					bs: "Mahune", tr: "Taze fasulye", uk: "Стручкова квасоля", ru: "Стручковая фасоль"
				},
				speech: {
					fr: "Je voudrais des haricots verts.", en: "I would like some green beans.", de: "Ich möchte grüne Bohnen.", it: "Vorrei dei fagiolini."
				}
			},
			courgettes: {
				label: {
					fr: "Courgettes", en: "Courgettes", de: "Zucchini", it: "Zucchine",
					es: "Calabacines", pt: "Curgetes", sq: "Kungulleshka", ar: "كوسا",
					bs: "Tikvice", tr: "Kabak", uk: "Кабачки", ru: "Кабачки"
				},
				speech: {
					fr: "Je voudrais des courgettes.", en: "I would like some courgettes.", de: "Ich möchte Zucchini.", it: "Vorrei delle zucchine."
				}
			},
			brocolis: {
				label: {
					fr: "Brocolis", en: "Broccoli", de: "Brokkoli", it: "Broccoli",
					es: "Brócoli", pt: "Brócolos", sq: "Brokoli", ar: "بروكلي",
					bs: "Brokula", tr: "Brokoli", uk: "Броколі", ru: "Брокколи"
				},
				speech: {
					fr: "Je voudrais des brocolis.", en: "I would like some broccoli.", de: "Ich möchte Brokkoli.", it: "Vorrei dei broccoli."
				}
			},
			epinards: {
				label: {
					fr: "Épinards", en: "Spinach", de: "Spinat", it: "Spinaci",
					es: "Espinacas", pt: "Espinafres", sq: "Spinaq", ar: "سبانخ",
					bs: "Špinat", tr: "Ispanak", uk: "Шпинат", ru: "Шпинат"
				},
				speech: {
					fr: "Je voudrais des épinards.", en: "I would like some spinach.", de: "Ich möchte Spinat.", it: "Vorrei degli spinaci."
				}
			},
			petits_pois: {
				label: {
					fr: "Petits pois", en: "Peas", de: "Erbsen", it: "Piselli",
					es: "Guisantes", pt: "Ervilhas", sq: "Bizele", ar: "بازلاء",
					bs: "Grašak", tr: "Bezelye", uk: "Горошок", ru: "Зелёный горошек"
				},
				speech: {
					fr: "Je voudrais des petits pois.", en: "I would like some peas.", de: "Ich möchte Erbsen.", it: "Vorrei dei piselli."
				}
			}
		},
		fruits: {
			pomme: {
				label: {
					fr: "Pomme", en: "Apple", de: "Apfel", it: "Mela",
					es: "Manzana", pt: "Maçã", sq: "Mollë", ar: "تفاحة",
					bs: "Jabuka", tr: "Elma", uk: "Яблуко", ru: "Яблоко"
				},
				speech: {
					fr: "Je voudrais une pomme.", en: "I would like an apple.", de: "Ich möchte einen Apfel.", it: "Vorrei una mela."
				}
			},
			banane: {
				label: {
					fr: "Banane", en: "Banana", de: "Banane", it: "Banana",
					es: "Plátano", pt: "Banana", sq: "Banane", ar: "موزة",
					bs: "Banana", tr: "Muz", uk: "Банан", ru: "Банан"
				},
				speech: {
					fr: "Je voudrais une banane.", en: "I would like a banana.", de: "Ich möchte eine Banane.", it: "Vorrei una banana."
				}
			},
			orange: {
				label: {
					fr: "Orange", en: "Orange", de: "Orange", it: "Arancia",
					es: "Naranja", pt: "Laranja", sq: "Portokall", ar: "برتقالة",
					bs: "Narandža", tr: "Portakal", uk: "Апельсин", ru: "Апельсин"
				},
				speech: {
					fr: "Je voudrais une orange.", en: "I would like an orange.", de: "Ich möchte eine Orange.", it: "Vorrei un’arancia."
				}
			},
			poire: {
				label: {
					fr: "Poire", en: "Pear", de: "Birne", it: "Pera",
					es: "Pera", pt: "Pera", sq: "Dardhë", ar: "كمثرى",
					bs: "Kruška", tr: "Armut", uk: "Груша", ru: "Груша"
				},
				speech: {
					fr: "Je voudrais une poire.", en: "I would like a pear.", de: "Ich möchte eine Birne.", it: "Vorrei una pera."
				}
			},
			fraise: {
				label: {
					fr: "Fraise", en: "Strawberry", de: "Erdbeere", it: "Fragola",
					es: "Fresa", pt: "Morango", sq: "Luleshtrydhe", ar: "فراولة",
					bs: "Jagoda", tr: "Çilek", uk: "Полуниця", ru: "Клубника"
				},
				speech: {
					fr: "Je voudrais des fraises.", en: "I would like some strawberries.", de: "Ich möchte Erdbeeren.", it: "Vorrei delle fragole."
				}
			},
			raisin: {
				label: {
					fr: "Raisin", en: "Grapes", de: "Weintrauben", it: "Uva",
					es: "Uvas", pt: "Uvas", sq: "Rrush", ar: "عنب",
					bs: "Grožđe", tr: "Üzüm", uk: "Виноград", ru: "Виноград"
				},
				speech: {
					fr: "Je voudrais du raisin.", en: "I would like some grapes.", de: "Ich möchte Weintrauben.", it: "Vorrei dell’uva."
				}
			},
			peche: {
				label: {
					fr: "Pêche", en: "Peach", de: "Pfirsich", it: "Pesca",
					es: "Melocotón", pt: "Pêssego", sq: "Pjeshkë", ar: "خوخ",
					bs: "Breskva", tr: "Şeftali", uk: "Персик", ru: "Персик"
				},
				speech: {
					fr: "Je voudrais une pêche.", en: "I would like a peach.", de: "Ich möchte einen Pfirsich.", it: "Vorrei una pesca."
				}
			},
			melon: {
				label: {
					fr: "Melon", en: "Melon", de: "Melone", it: "Melone",
					es: "Melón", pt: "Melão", sq: "Pjepër", ar: "شمام",
					bs: "Dinja", tr: "Kavun", uk: "Диня", ru: "Дыня"
				},
				speech: {
					fr: "Je voudrais du melon.", en: "I would like some melon.", de: "Ich möchte Melone.", it: "Vorrei del melone."
				}
			}
		},
		viandes: {
			poulet: {
				label: {
					fr: "Poulet", en: "Chicken", de: "Hähnchen", it: "Pollo",
					es: "Pollo", pt: "Frango", sq: "Mish pule", ar: "دجاج",
					bs: "Piletina", tr: "Tavuk", uk: "Курятина", ru: "Курица"
				},
				speech: {
					fr: "Je voudrais du poulet.", en: "I would like some chicken.", de: "Ich möchte Hähnchen.", it: "Vorrei del pollo."
				}
			},
			boeuf: {
				label: {
					fr: "Bœuf", en: "Beef", de: "Rindfleisch", it: "Manzo",
					es: "Carne de vacuno", pt: "Carne de vaca", sq: "Mish viçi", ar: "لحم بقري",
					bs: "Govedina", tr: "Dana eti", uk: "Яловичина", ru: "Говядина"
				},
				speech: {
					fr: "Je voudrais du bœuf.", en: "I would like some beef.", de: "Ich möchte Rindfleisch.", it: "Vorrei del manzo."
				}
			},
			porc: {
				label: {
					fr: "Porc", en: "Pork", de: "Schweinefleisch", it: "Maiale",
					es: "Cerdo", pt: "Carne de porco", sq: "Mish derri", ar: "لحم خنزير",
					bs: "Svinjetina", tr: "Domuz eti", uk: "Свинина", ru: "Свинина"
				},
				speech: {
					fr: "Je voudrais du porc.", en: "I would like some pork.", de: "Ich möchte Schweinefleisch.", it: "Vorrei della carne di maiale."
				}
			},
			jambon: {
				label: {
					fr: "Jambon", en: "Ham", de: "Schinken", it: "Prosciutto",
					es: "Jamón", pt: "Fiambre", sq: "Proshutë", ar: "لحم خنزير (هام)",
					bs: "Šunka", tr: "Jambon", uk: "Шинка", ru: "Ветчина"
				},
				speech: {
					fr: "Je voudrais du jambon.", en: "I would like some ham.", de: "Ich möchte Schinken.", it: "Vorrei del prosciutto."
				}
			},
			saucisse: {
				label: {
					fr: "Saucisse", en: "Sausage", de: "Wurst", it: "Salsiccia",
					es: "Salchicha", pt: "Salsicha", sq: "Salsiçe", ar: "نقانق",
					bs: "Kobasica", tr: "Sosis", uk: "Ковбаска", ru: "Сосиска"
				},
				speech: {
					fr: "Je voudrais une saucisse.", en: "I would like a sausage.", de: "Ich möchte eine Wurst.", it: "Vorrei una salsiccia."
				}
			},
			poisson: {
				label: {
					fr: "Poisson", en: "Fish", de: "Fisch", it: "Pesce",
					es: "Pescado", pt: "Peixe", sq: "Peshk", ar: "سمك",
					bs: "Riba", tr: "Balık", uk: "Риба", ru: "Рыба"
				},
				speech: {
					fr: "Je voudrais du poisson.", en: "I would like some fish.", de: "Ich möchte Fisch.", it: "Vorrei del pesce."
				}
			},
			crevettes: {
				label: {
					fr: "Crevettes", en: "Prawns", de: "Garnelen", it: "Gamberetti",
					es: "Gambas", pt: "Camarões", sq: "Karkaleca deti", ar: "روبيان",
					bs: "Kozice", tr: "Karides", uk: "Креветки", ru: "Креветки"
				},
				speech: {
					fr: "Je voudrais des crevettes.", en: "I would like some prawns.", de: "Ich möchte Garnelen.", it: "Vorrei dei gamberetti."
				}
			},
			oeufs: {
				label: {
					fr: "Œufs", en: "Eggs", de: "Eier", it: "Uova",
					es: "Huevos", pt: "Ovos", sq: "Vezë", ar: "بيض",
					bs: "Jaja", tr: "Yumurta", uk: "Яйця", ru: "Яйца"
				},
				speech: {
					fr: "Je voudrais des œufs.", en: "I would like some eggs.", de: "Ich möchte Eier.", it: "Vorrei delle uova."
				}
			}
		},
		laitiers: {
			lait: {
				label: {
					fr: "Lait", en: "Milk", de: "Milch", it: "Latte",
					es: "Leche", pt: "Leite", sq: "Qumësht", ar: "حليب",
					bs: "Mlijeko", tr: "Süt", uk: "Молоко", ru: "Молоко"
				},
				speech: {
					fr: "Je voudrais du lait.", en: "I would like some milk.", de: "Ich möchte Milch.", it: "Vorrei del latte."
				}
			},
			yogourt: {
				label: {
					fr: "Yogourt", en: "Yoghurt", de: "Joghurt", it: "Yogurt",
					es: "Yogur", pt: "Iogurte", sq: "Kos", ar: "زبادي",
					bs: "Jogurt", tr: "Yoğurt", uk: "Йогурт", ru: "Йогурт"
				},
				speech: {
					fr: "Je voudrais un yogourt.", en: "I would like some yoghurt.", de: "Ich möchte einen Joghurt.", it: "Vorrei uno yogurt."
				}
			},
			fromage: {
				label: {
					fr: "Fromage", en: "Cheese", de: "Käse", it: "Formaggio",
					es: "Queso", pt: "Queijo", sq: "Djathë", ar: "جبن",
					bs: "Sir", tr: "Peynir", uk: "Сир", ru: "Сыр"
				},
				speech: {
					fr: "Je voudrais du fromage.", en: "I would like some cheese.", de: "Ich möchte Käse.", it: "Vorrei del formaggio."
				}
			},
			beurre: {
				label: {
					fr: "Beurre", en: "Butter", de: "Butter", it: "Burro",
					es: "Mantequilla", pt: "Manteiga", sq: "Gjalpë", ar: "زبدة",
					bs: "Maslac", tr: "Tereyağı", uk: "Вершкове масло", ru: "Сливочное масло"
				},
				speech: {
					fr: "Je voudrais du beurre.", en: "I would like some butter.", de: "Ich möchte Butter.", it: "Vorrei del burro."
				}
			},
			creme: {
				label: {
					fr: "Crème", en: "Cream", de: "Rahm", it: "Panna",
					es: "Nata", pt: "Natas", sq: "Ajkë", ar: "قشدة",
					bs: "Vrhnje", tr: "Krema", uk: "Вершки", ru: "Сливки"
				},
				speech: {
					fr: "Je voudrais de la crème.", en: "I would like some cream.", de: "Ich möchte Rahm.", it: "Vorrei della panna."
				}
			},
			sere: {
				label: {
					fr: "Séré", en: "Quark", de: "Quark", it: "Quark",
					es: "Queso quark", pt: "Queijo quark", sq: "Gjizë e butë (quark)", ar: "جبن كوارك",
					bs: "Svježi sir (quark)", tr: "Quark peyniri", uk: "Кварк", ru: "Кварк"
				},
				speech: {
					fr: "Je voudrais du séré.", en: "I would like some quark.", de: "Ich möchte Quark.", it: "Vorrei del quark."
				}
			},
			fromage_blanc: {
				label: {
					fr: "Fromage blanc", en: "Fromage blanc", de: "Frischkäse (Fromage blanc)", it: "Formaggio fresco (fromage blanc)",
					es: "Queso fresco batido", pt: "Queijo fresco batido", sq: "Djathë i freskët kremoz", ar: "جبن أبيض طازج كريمي",
					bs: "Kremasti svježi sir", tr: "Taze kremamsı peynir", uk: "М’який кисломолочний сир", ru: "Мягкий творог"
				},
				speech: {
					fr: "Je voudrais du fromage blanc.", en: "I would like some fromage blanc.", de: "Ich möchte Frischkäse (Fromage blanc).", it: "Vorrei del formaggio fresco (fromage blanc)."
				}
			},
			lait_vegetal: {
				label: {
					fr: "Lait végétal", en: "Plant-based milk", de: "Pflanzendrink", it: "Bevanda vegetale",
					es: "Bebida vegetal", pt: "Bebida vegetal", sq: "Qumësht bimor", ar: "حليب نباتي",
					bs: "Biljni napitak", tr: "Bitkisel süt", uk: "Рослинне молоко", ru: "Растительное молоко"
				},
				speech: {
					fr: "Je voudrais du lait végétal.", en: "I would like some plant-based milk.", de: "Ich möchte einen Pflanzendrink.", it: "Vorrei una bevanda vegetale."
				}
			}
		},
		desserts: {
			gateau: {
				label: {
					fr: "Gâteau", en: "Cake", de: "Kuchen", it: "Torta",
					es: "Pastel", pt: "Bolo", sq: "Tortë", ar: "كعكة",
					bs: "Kolač", tr: "Kek", uk: "Торт", ru: "Торт"
				},
				speech: {
					fr: "Je voudrais du gâteau.", en: "I would like some cake.", de: "Ich möchte Kuchen.", it: "Vorrei della torta."
				}
			},
			glace: {
				label: {
					fr: "Glace", en: "Ice cream", de: "Eis", it: "Gelato",
					es: "Helado", pt: "Gelado", sq: "Akullore", ar: "آيس كريم",
					bs: "Sladoled", tr: "Dondurma", uk: "Морозиво", ru: "Мороженое"
				},
				speech: {
					fr: "Je voudrais de la glace.", en: "I would like some ice cream.", de: "Ich möchte Eis.", it: "Vorrei del gelato."
				}
			},
			chocolat: {
				label: {
					fr: "Chocolat", en: "Chocolate", de: "Schokolade", it: "Cioccolato",
					es: "Chocolate", pt: "Chocolate", sq: "Çokollatë", ar: "شوكولاتة",
					bs: "Čokolada", tr: "Çikolata", uk: "Шоколад", ru: "Шоколад"
				},
				speech: {
					fr: "Je voudrais du chocolat.", en: "I would like some chocolate.", de: "Ich möchte Schokolade.", it: "Vorrei del cioccolato."
				}
			},
			bonbons: {
				label: {
					fr: "Bonbons", en: "Sweets", de: "Bonbons", it: "Caramelle",
					es: "Caramelos", pt: "Rebuçados", sq: "Karamele", ar: "حلوى",
					bs: "Bombone", tr: "Şekerleme", uk: "Цукерки", ru: "Конфеты"
				},
				speech: {
					fr: "Je voudrais des bonbons.", en: "I would like some sweets.", de: "Ich möchte Bonbons.", it: "Vorrei delle caramelle."
				}
			},
			tarte: {
				label: {
					fr: "Tarte", en: "Tart", de: "Wähe", it: "Crostata",
					es: "Tarta", pt: "Tarte", sq: "Tartë", ar: "تارت",
					bs: "Voćna pita", tr: "Tart", uk: "Тарт", ru: "Тарт"
				},
				speech: {
					fr: "Je voudrais de la tarte.", en: "I would like some tart.", de: "Ich möchte ein Stück Wähe.", it: "Vorrei della crostata."
				}
			},
			biscuits: {
				label: {
					fr: "Biscuits", en: "Biscuits", de: "Kekse", it: "Biscotti",
					es: "Galletas", pt: "Bolachas", sq: "Biskota", ar: "بسكويت",
					bs: "Keks", tr: "Bisküvi", uk: "Печиво", ru: "Печенье"
				},
				speech: {
					fr: "Je voudrais des biscuits.", en: "I would like some biscuits.", de: "Ich möchte Kekse.", it: "Vorrei dei biscotti."
				}
			},
			compote: {
				label: {
					fr: "Compote", en: "Fruit purée", de: "Fruchtkompott", it: "Composta di frutta",
					es: "Compota", pt: "Compota de fruta", sq: "Pure frutash", ar: "مهروس فواكه",
					bs: "Voćni pire", tr: "Meyve püresi", uk: "Фруктове пюре", ru: "Фруктовое пюре"
				},
				speech: {
					fr: "Je voudrais de la compote.", en: "I would like some fruit purée.", de: "Ich möchte Fruchtkompott.", it: "Vorrei della composta di frutta."
				}
			},
			creme_dessert: {
				label: {
					fr: "Crème dessert", en: "Dessert pudding", de: "Dessertcreme", it: "Crema dolce",
					es: "Natillas", pt: "Creme de sobremesa", sq: "Krem ëmbëlsire", ar: "حلوى كريمية",
					bs: "Desertna krema", tr: "Sütlü tatlı", uk: "Десертний крем", ru: "Десертный крем"
				},
				speech: {
					fr: "Je voudrais une crème dessert.", en: "I would like a dessert pudding.", de: "Ich möchte eine Dessertcreme.", it: "Vorrei una crema dolce."
				}
			}
		},
		boissons: {
			eau_plate: {
				label: {
					fr: "Eau plate", en: "Still water", de: "Stilles Wasser", it: "Acqua naturale",
					es: "Agua sin gas", pt: "Água sem gás", sq: "Ujë pa gaz", ar: "ماء غير غازي",
					bs: "Negazirana voda", tr: "Gazsız su", uk: "Негазована вода", ru: "Негазированная вода"
				},
				speech: {
					fr: "Je voudrais de l’eau plate.", en: "I would like some still water.", de: "Ich möchte stilles Wasser.", it: "Vorrei dell’acqua naturale."
				}
			},
			eau_gazeuse: {
				label: {
					fr: "Eau gazeuse", en: "Sparkling water", de: "Mineralwasser mit Kohlensäure", it: "Acqua frizzante",
					es: "Agua con gas", pt: "Água com gás", sq: "Ujë me gaz", ar: "ماء غازي",
					bs: "Gazirana voda", tr: "Gazlı su", uk: "Газована вода", ru: "Газированная вода"
				},
				speech: {
					fr: "Je voudrais de l’eau gazeuse.", en: "I would like some sparkling water.", de: "Ich möchte Wasser mit Kohlensäure.", it: "Vorrei dell’acqua frizzante."
				}
			},
			jus_de_fruits: {
				label: {
					fr: "Jus de fruits", en: "Fruit juice", de: "Fruchtsaft", it: "Succo di frutta",
					es: "Zumo de frutas", pt: "Sumo de fruta", sq: "Lëng frutash", ar: "عصير فواكه",
					bs: "Voćni sok", tr: "Meyve suyu", uk: "Фруктовий сік", ru: "Фруктовый сок"
				},
				speech: {
					fr: "Je voudrais du jus de fruits.", en: "I would like some fruit juice.", de: "Ich möchte Fruchtsaft.", it: "Vorrei del succo di frutta."
				}
			},
			cafe: {
				label: {
					fr: "Café", en: "Coffee", de: "Kaffee", it: "Caffè",
					es: "Café", pt: "Café", sq: "Kafe", ar: "قهوة",
					bs: "Kafa", tr: "Kahve", uk: "Кава", ru: "Кофе"
				},
				speech: {
					fr: "Je voudrais du café.", en: "I would like some coffee.", de: "Ich möchte Kaffee.", it: "Vorrei un caffè."
				}
			},
			the: {
				label: {
					fr: "Thé", en: "Tea", de: "Tee", it: "Tè",
					es: "Té", pt: "Chá", sq: "Çaj", ar: "شاي",
					bs: "Čaj", tr: "Çay", uk: "Чай", ru: "Чай"
				},
				speech: {
					fr: "Je voudrais du thé.", en: "I would like some tea.", de: "Ich möchte Tee.", it: "Vorrei del tè."
				}
			},
			chocolat_chaud: {
				label: {
					fr: "Chocolat chaud", en: "Hot chocolate", de: "Heisse Schokolade", it: "Cioccolata calda",
					es: "Chocolate caliente", pt: "Chocolate quente", sq: "Çokollatë e nxehtë", ar: "شوكولاتة ساخنة",
					bs: "Topla čokolada", tr: "Sıcak çikolata", uk: "Гарячий шоколад", ru: "Горячий шоколад"
				},
				speech: {
					fr: "Je voudrais un chocolat chaud.", en: "I would like some hot chocolate.", de: "Ich möchte eine heisse Schokolade.", it: "Vorrei una cioccolata calda."
				}
			},
			biere: {
				label: {
					fr: "Bière", en: "Beer", de: "Bier", it: "Birra",
					es: "Cerveza", pt: "Cerveja", sq: "Birrë", ar: "بيرة",
					bs: "Pivo", tr: "Bira", uk: "Пиво", ru: "Пиво"
				},
				speech: {
					fr: "Je voudrais de la bière.", en: "I would like some beer.", de: "Ich möchte Bier.", it: "Vorrei della birra."
				}
			},
			vin: {
				label: {
					fr: "Vin", en: "Wine", de: "Wein", it: "Vino",
					es: "Vino", pt: "Vinho", sq: "Verë", ar: "نبيذ",
					bs: "Vino", tr: "Şarap", uk: "Вино", ru: "Вино"
				},
				speech: {
					fr: "Je voudrais du vin.", en: "I would like some wine.", de: "Ich möchte Wein.", it: "Vorrei del vino."
				}
			}
		},
		plats: {
			petit_dejeuner: {
				label: {
					fr: "Petit-déjeuner", en: "Breakfast", de: "Frühstück", it: "Colazione",
					es: "Desayuno", pt: "Pequeno-almoço", sq: "Mëngjes", ar: "وجبة الإفطار",
					bs: "Doručak", tr: "Kahvaltı", uk: "Сніданок", ru: "Завтрак"
				},
				speech: {
					fr: "Je voudrais mon petit-déjeuner.", en: "I would like my breakfast.", de: "Ich möchte mein Frühstück.", it: "Vorrei la mia colazione."
				}
			},
			repas_de_midi: {
				label: {
					fr: "Repas de midi", en: "Lunch", de: "Mittagessen", it: "Pranzo",
					es: "Comida", pt: "Almoço", sq: "Drekë", ar: "وجبة الغداء",
					bs: "Ručak", tr: "Öğle yemeği", uk: "Обід", ru: "Обед"
				},
				speech: {
					fr: "Je voudrais mon repas de midi.", en: "I would like my lunch.", de: "Ich möchte mein Mittagessen.", it: "Vorrei il mio pranzo."
				}
			},
			repas_du_soir: {
				label: {
					fr: "Repas du soir", en: "Dinner", de: "Abendessen", it: "Cena",
					es: "Cena", pt: "Jantar", sq: "Darkë", ar: "وجبة العشاء",
					bs: "Večera", tr: "Akşam yemeği", uk: "Вечеря", ru: "Ужин"
				},
				speech: {
					fr: "Je voudrais mon repas du soir.", en: "I would like my dinner.", de: "Ich möchte mein Abendessen.", it: "Vorrei la mia cena."
				}
			},
			soupe: {
				label: {
					fr: "Soupe", en: "Soup", de: "Suppe", it: "Zuppa",
					es: "Sopa", pt: "Sopa", sq: "Supë", ar: "حساء",
					bs: "Supa", tr: "Çorba", uk: "Суп", ru: "Суп"
				},
				speech: {
					fr: "Je voudrais de la soupe.", en: "I would like some soup.", de: "Ich möchte Suppe.", it: "Vorrei della zuppa."
				}
			},
			sandwich: {
				label: {
					fr: "Sandwich", en: "Sandwich", de: "Sandwich", it: "Panino",
					es: "Bocadillo", pt: "Sandes", sq: "Sanduiç", ar: "ساندويتش",
					bs: "Sendvič", tr: "Sandviç", uk: "Сендвіч", ru: "Сэндвич"
				},
				speech: {
					fr: "Je voudrais un sandwich.", en: "I would like a sandwich.", de: "Ich möchte ein Sandwich.", it: "Vorrei un panino."
				}
			},
			pizza: {
				label: {
					fr: "Pizza", en: "Pizza", de: "Pizza", it: "Pizza",
					es: "Pizza", pt: "Pizza", sq: "Picë", ar: "بيتزا",
					bs: "Pizza", tr: "Pizza", uk: "Піца", ru: "Пицца"
				},
				speech: {
					fr: "Je voudrais de la pizza.", en: "I would like some pizza.", de: "Ich möchte Pizza.", it: "Vorrei della pizza."
				}
			},
			plat_vegetarien: {
				label: {
					fr: "Plat végétarien", en: "Vegetarian dish", de: "Vegetarisches Gericht", it: "Piatto vegetariano",
					es: "Plato vegetariano", pt: "Prato vegetariano", sq: "Pjatë vegjetariane", ar: "طبق نباتي",
					bs: "Vegetarijansko jelo", tr: "Vejetaryen yemek", uk: "Вегетаріанська страва", ru: "Вегетарианское блюдо"
				},
				speech: {
					fr: "Je voudrais un plat végétarien.", en: "I would like a vegetarian dish.", de: "Ich möchte ein vegetarisches Gericht.", it: "Vorrei un piatto vegetariano."
				}
			},
			plat_du_jour: {
				label: {
					fr: "Plat du jour", en: "Dish of the day", de: "Tagesgericht", it: "Piatto del giorno",
					es: "Plato del día", pt: "Prato do dia", sq: "Pjata e ditës", ar: "طبق اليوم",
					bs: "Jelo dana", tr: "Günün yemeği", uk: "Страва дня", ru: "Блюдо дня"
				},
				speech: {
					fr: "Je voudrais le plat du jour.", en: "I would like the dish of the day.", de: "Ich möchte das Tagesgericht.", it: "Vorrei il piatto del giorno."
				}
			}
		}
	};

	/* =========================================
	   LOISIRS — LIBELLÉS ET VOCALISATION
	   ========================================= */

	const LEISURE_ITEM_TRANSLATIONS = {
		lecture: {
			livre: {
				label: {
					fr: "Livre", en: "Book", de: "Buch", it: "Libro",
					es: "Libro", pt: "Livro", sq: "Libër", ar: "كتاب",
					bs: "Knjiga", tr: "Kitap", uk: "Книга", ru: "Книга"
				},
				speech: {
					fr: "Je voudrais lire un livre.", en: "I would like to read a book.", de: "Ich möchte ein Buch lesen.", it: "Vorrei leggere un libro."
				}
			},
			magazine: {
				label: {
					fr: "Magazine", en: "Magazine", de: "Zeitschrift", it: "Rivista",
					es: "Revista", pt: "Revista", sq: "Revistë", ar: "مجلة",
					bs: "Časopis", tr: "Dergi", uk: "Журнал", ru: "Журнал"
				},
				speech: {
					fr: "Je voudrais lire un magazine.", en: "I would like to read a magazine.", de: "Ich möchte eine Zeitschrift lesen.", it: "Vorrei leggere una rivista."
				}
			},
			journal: {
				label: {
					fr: "Journal", en: "Newspaper", de: "Zeitung", it: "Giornale",
					es: "Periódico", pt: "Jornal", sq: "Gazetë", ar: "صحيفة",
					bs: "Novine", tr: "Gazete", uk: "Газета", ru: "Газета"
				},
				speech: {
					fr: "Je voudrais lire le journal.", en: "I would like to read the newspaper.", de: "Ich möchte die Zeitung lesen.", it: "Vorrei leggere il giornale."
				}
			},
			ecrire: {
				label: {
					fr: "Écrire", en: "Writing", de: "Schreiben", it: "Scrivere",
					es: "Escribir", pt: "Escrever", sq: "Shkrim", ar: "الكتابة",
					bs: "Pisanje", tr: "Yazı yazmak", uk: "Писати", ru: "Писать"
				},
				speech: {
					fr: "Je voudrais écrire.", en: "I would like to write.", de: "Ich möchte schreiben.", it: "Vorrei scrivere."
				}
			},
			livre_audio: {
				label: {
					fr: "Livre audio", en: "Audiobook", de: "Hörbuch", it: "Audiolibro",
					es: "Audiolibro", pt: "Audiolivro", sq: "Libër audio", ar: "كتاب صوتي",
					bs: "Audioknjiga", tr: "Sesli kitap", uk: "Аудіокнига", ru: "Аудиокнига"
				},
				speech: {
					fr: "Je voudrais écouter un livre audio.", en: "I would like to listen to an audiobook.", de: "Ich möchte ein Hörbuch hören.", it: "Vorrei ascoltare un audiolibro."
				}
			},
			bande_dessinee: {
				label: {
					fr: "Bande dessinée", en: "Comic book", de: "Comic", it: "Fumetto",
					es: "Cómic", pt: "Banda desenhada", sq: "Libër me figura (komik)", ar: "قصص مصورة",
					bs: "Strip", tr: "Çizgi roman", uk: "Комікс", ru: "Комикс"
				},
				speech: {
					fr: "Je voudrais lire une bande dessinée.", en: "I would like to read a comic book.", de: "Ich möchte einen Comic lesen.", it: "Vorrei leggere un fumetto."
				}
			}
		},
		musique: {
			ecouter_musique: {
				label: {
					fr: "Écouter de la musique", en: "Listen to music", de: "Musik hören", it: "Ascoltare musica",
					es: "Escuchar música", pt: "Ouvir música", sq: "Dëgjoj muzikë", ar: "الاستماع إلى الموسيقى",
					bs: "Slušanje muzike", tr: "Müzik dinlemek", uk: "Слухати музику", ru: "Слушать музыку"
				},
				speech: {
					fr: "Je voudrais écouter de la musique.", en: "I would like to listen to music.", de: "Ich möchte Musik hören.", it: "Vorrei ascoltare musica."
				}
			},
			radio: {
				label: {
					fr: "Radio", en: "Radio", de: "Radio", it: "Radio",
					es: "Radio", pt: "Rádio", sq: "Radio", ar: "الراديو",
					bs: "Radio", tr: "Radyo", uk: "Радіо", ru: "Радио"
				},
				speech: {
					fr: "Je voudrais écouter la radio.", en: "I would like to listen to the radio.", de: "Ich möchte Radio hören.", it: "Vorrei ascoltare la radio."
				}
			},
			chanter: {
				label: {
					fr: "Chanter", en: "Singing", de: "Singen", it: "Cantare",
					es: "Cantar", pt: "Cantar", sq: "Këndoj", ar: "الغناء",
					bs: "Pjevanje", tr: "Şarkı söylemek", uk: "Співати", ru: "Петь"
				},
				speech: {
					fr: "Je voudrais chanter.", en: "I would like to sing.", de: "Ich möchte singen.", it: "Vorrei cantare."
				}
			},
			concert: {
				label: {
					fr: "Concert", en: "Concert", de: "Konzert", it: "Concerto",
					es: "Concierto", pt: "Concerto", sq: "Koncert", ar: "حفل موسيقي",
					bs: "Koncert", tr: "Konser", uk: "Концерт", ru: "Концерт"
				},
				speech: {
					fr: "Je voudrais assister à un concert.", en: "I would like to attend a concert.", de: "Ich möchte ein Konzert besuchen.", it: "Vorrei assistere a un concerto."
				}
			},
			jouer_instrument: {
				label: {
					fr: "Jouer d’un instrument", en: "Play an instrument", de: "Ein Instrument spielen", it: "Suonare uno strumento",
					es: "Tocar un instrumento", pt: "Tocar um instrumento", sq: "Luaj një instrument", ar: "العزف على آلة موسيقية",
					bs: "Sviranje instrumenta", tr: "Enstrüman çalmak", uk: "Грати на музичному інструменті", ru: "Играть на музыкальном инструменте"
				},
				speech: {
					fr: "Je voudrais jouer d’un instrument.", en: "I would like to play a musical instrument.", de: "Ich möchte ein Musikinstrument spielen.", it: "Vorrei suonare uno strumento musicale."
				}
			},
			danser: {
				label: {
					fr: "Danser", en: "Dancing", de: "Tanzen", it: "Ballare",
					es: "Bailar", pt: "Dançar", sq: "Vallëzoj", ar: "الرقص",
					bs: "Plesanje", tr: "Dans etmek", uk: "Танцювати", ru: "Танцевать"
				},
				speech: {
					fr: "Je voudrais danser.", en: "I would like to dance.", de: "Ich möchte tanzen.", it: "Vorrei ballare."
				}
			}
		},
		cinema: {
			film: {
				label: {
					fr: "Film", en: "Film", de: "Film", it: "Film",
					es: "Película", pt: "Filme", sq: "Film", ar: "فيلم",
					bs: "Film", tr: "Film", uk: "Фільм", ru: "Фильм"
				},
				speech: {
					fr: "Je voudrais regarder un film.", en: "I would like to watch a film.", de: "Ich möchte einen Film ansehen.", it: "Vorrei guardare un film."
				}
			},
			serie: {
				label: {
					fr: "Série", en: "TV series", de: "Fernsehserie", it: "Serie TV",
					es: "Serie de televisión", pt: "Série televisiva", sq: "Serial televiziv", ar: "مسلسل",
					bs: "TV serija", tr: "Dizi", uk: "Серіал", ru: "Сериал"
				},
				speech: {
					fr: "Je voudrais regarder une série.", en: "I would like to watch a TV series.", de: "Ich möchte eine Fernsehserie ansehen.", it: "Vorrei guardare una serie TV."
				}
			},
			documentaire: {
				label: {
					fr: "Documentaire", en: "Documentary", de: "Dokumentarfilm", it: "Documentario",
					es: "Documental", pt: "Documentário", sq: "Dokumentar", ar: "فيلم وثائقي",
					bs: "Dokumentarac", tr: "Belgesel", uk: "Документальний фільм", ru: "Документальный фильм"
				},
				speech: {
					fr: "Je voudrais regarder un documentaire.", en: "I would like to watch a documentary.", de: "Ich möchte eine Dokumentation ansehen.", it: "Vorrei guardare un documentario."
				}
			},
			actualites: {
				label: {
					fr: "Actualités", en: "News", de: "Nachrichten", it: "Notizie",
					es: "Noticias", pt: "Notícias", sq: "Lajme", ar: "الأخبار",
					bs: "Vijesti", tr: "Haberler", uk: "Новини", ru: "Новости"
				},
				speech: {
					fr: "Je voudrais regarder les actualités.", en: "I would like to watch the news.", de: "Ich möchte die Nachrichten ansehen.", it: "Vorrei guardare il telegiornale."
				}
			},
			sport: {
				label: {
					fr: "Sport", en: "Sport", de: "Sport", it: "Sport",
					es: "Deporte", pt: "Desporto", sq: "Sport", ar: "الرياضة",
					bs: "Sport", tr: "Spor", uk: "Спорт", ru: "Спорт"
				},
				speech: {
					fr: "Je voudrais regarder du sport.", en: "I would like to watch sport.", de: "Ich möchte Sport im Fernsehen sehen.", it: "Vorrei guardare lo sport."
				}
			},
			emission_tv: {
				label: {
					fr: "Émission TV", en: "TV programme", de: "Fernsehsendung", it: "Programma TV",
					es: "Programa de televisión", pt: "Programa de televisão", sq: "Emision televiziv", ar: "برنامج تلفزيوني",
					bs: "TV emisija", tr: "TV programı", uk: "Телепередача", ru: "Телепередача"
				},
				speech: {
					fr: "Je voudrais regarder une émission de télévision.", en: "I would like to watch a TV programme.", de: "Ich möchte eine Fernsehsendung ansehen.", it: "Vorrei guardare un programma televisivo."
				}
			},
			cinema: {
				label: {
					fr: "Cinéma", en: "Cinema", de: "Kino", it: "Cinema",
					es: "Cine", pt: "Cinema", sq: "Kinema", ar: "السينما",
					bs: "Kino", tr: "Sinema", uk: "Кінотеатр", ru: "Кинотеатр"
				},
				speech: {
					fr: "Je voudrais aller au cinéma.", en: "I would like to go to the cinema.", de: "Ich möchte ins Kino gehen.", it: "Vorrei andare al cinema."
				}
			}
		},
		jeux: {
			jeux_video: {
				label: {
					fr: "Jeux vidéo", en: "Video games", de: "Videospiele", it: "Videogiochi",
					es: "Videojuegos", pt: "Videojogos", sq: "Lojëra video", ar: "ألعاب الفيديو",
					bs: "Videoigre", tr: "Video oyunları", uk: "Відеоігри", ru: "Видеоигры"
				},
				speech: {
					fr: "Je voudrais jouer à des jeux vidéo.", en: "I would like to play video games.", de: "Ich möchte Videospiele spielen.", it: "Vorrei giocare ai videogiochi."
				}
			},
			sudoku: {
				label: {
					fr: "Sudoku", en: "Sudoku", de: "Sudoku", it: "Sudoku",
					es: "Sudoku", pt: "Sudoku", sq: "Sudoku", ar: "سودوكو",
					bs: "Sudoku", tr: "Sudoku", uk: "Судоку", ru: "Судоку"
				},
				speech: {
					fr: "Je voudrais faire un sudoku.", en: "I would like to do a sudoku puzzle.", de: "Ich möchte ein Sudoku lösen.", it: "Vorrei fare un sudoku."
				}
			},
			echecs: {
				label: {
					fr: "Échecs", en: "Chess", de: "Schach", it: "Scacchi",
					es: "Ajedrez", pt: "Xadrez", sq: "Shah", ar: "الشطرنج",
					bs: "Šah", tr: "Satranç", uk: "Шахи", ru: "Шахматы"
				},
				speech: {
					fr: "Je voudrais jouer aux échecs.", en: "I would like to play chess.", de: "Ich möchte Schach spielen.", it: "Vorrei giocare a scacchi."
				}
			},
			jeux_de_cartes: {
				label: {
					fr: "Jeux de cartes", en: "Card games", de: "Kartenspiele", it: "Giochi di carte",
					es: "Juegos de cartas", pt: "Jogos de cartas", sq: "Lojëra me letra", ar: "ألعاب الورق",
					bs: "Igre s kartama", tr: "Kart oyunları", uk: "Карткові ігри", ru: "Карточные игры"
				},
				speech: {
					fr: "Je voudrais jouer aux cartes.", en: "I would like to play cards.", de: "Ich möchte Karten spielen.", it: "Vorrei giocare a carte."
				}
			},
			jeux_de_societe: {
				label: {
					fr: "Jeux de société", en: "Board games", de: "Gesellschaftsspiele", it: "Giochi da tavolo",
					es: "Juegos de mesa", pt: "Jogos de tabuleiro", sq: "Lojëra tavoline", ar: "ألعاب الطاولة",
					bs: "Društvene igre", tr: "Masa oyunları", uk: "Настільні ігри", ru: "Настольные игры"
				},
				speech: {
					fr: "Je voudrais jouer à un jeu de société.", en: "I would like to play a board game.", de: "Ich möchte ein Gesellschaftsspiel spielen.", it: "Vorrei giocare a un gioco da tavolo."
				}
			},
			puzzle: {
				label: {
					fr: "Puzzle", en: "Jigsaw puzzle", de: "Puzzle", it: "Puzzle",
					es: "Puzle", pt: "Puzzle", sq: "Pazëll", ar: "أحجية تركيب الصور",
					bs: "Slagalica", tr: "Yapboz", uk: "Пазл", ru: "Пазл"
				},
				speech: {
					fr: "Je voudrais faire un puzzle.", en: "I would like to do a jigsaw puzzle.", de: "Ich möchte ein Puzzle machen.", it: "Vorrei fare un puzzle."
				}
			},
			mots_croises: {
				label: {
					fr: "Mots croisés", en: "Crossword", de: "Kreuzworträtsel", it: "Cruciverba",
					es: "Crucigrama", pt: "Palavras cruzadas", sq: "Fjalëkryq", ar: "كلمات متقاطعة",
					bs: "Ukrštenica", tr: "Çapraz bulmaca", uk: "Кросворд", ru: "Кроссворд"
				},
				speech: {
					fr: "Je voudrais faire des mots croisés.", en: "I would like to do a crossword.", de: "Ich möchte ein Kreuzworträtsel lösen.", it: "Vorrei fare un cruciverba."
				}
			},
			jeu_de_dames: {
				label: {
					fr: "Jeu de dames", en: "Draughts", de: "Dame", it: "Dama",
					es: "Damas", pt: "Damas", sq: "Damë", ar: "لعبة الداما",
					bs: "Dama", tr: "Dama", uk: "Шашки", ru: "Шашки"
				},
				speech: {
					fr: "Je voudrais jouer aux dames.", en: "I would like to play draughts.", de: "Ich möchte Dame spielen.", it: "Vorrei giocare a dama."
				}
			}
		},
		creatif: {
			dessiner: {
				label: {
					fr: "Dessiner", en: "Drawing", de: "Zeichnen", it: "Disegnare",
					es: "Dibujar", pt: "Desenhar", sq: "Vizatoj", ar: "الرسم",
					bs: "Crtanje", tr: "Resim çizmek", uk: "Малювати", ru: "Рисовать"
				},
				speech: {
					fr: "Je voudrais dessiner.", en: "I would like to draw.", de: "Ich möchte zeichnen.", it: "Vorrei disegnare."
				}
			},
			peindre: {
				label: {
					fr: "Peindre", en: "Painting", de: "Malen", it: "Dipingere",
					es: "Pintar", pt: "Pintar", sq: "Pikturoj", ar: "الرسم بالألوان",
					bs: "Slikanje", tr: "Boya ile resim yapmak", uk: "Малювати фарбами", ru: "Рисовать красками"
				},
				speech: {
					fr: "Je voudrais peindre.", en: "I would like to paint.", de: "Ich möchte malen.", it: "Vorrei dipingere."
				}
			},
			cuisiner: {
				label: {
					fr: "Cuisiner", en: "Cooking", de: "Kochen", it: "Cucinare",
					es: "Cocinar", pt: "Cozinhar", sq: "Gatuaj", ar: "الطبخ",
					bs: "Kuhanje", tr: "Yemek yapmak", uk: "Готувати їжу", ru: "Готовить еду"
				},
				speech: {
					fr: "Je voudrais cuisiner.", en: "I would like to cook.", de: "Ich möchte kochen.", it: "Vorrei cucinare."
				}
			},
			poterie: {
				label: {
					fr: "Poterie", en: "Pottery", de: "Töpfern", it: "Ceramica",
					es: "Cerámica", pt: "Cerâmica", sq: "Punim me argjilë", ar: "صناعة الفخار",
					bs: "Grnčarstvo", tr: "Çömlekçilik", uk: "Гончарство", ru: "Гончарное дело"
				},
				speech: {
					fr: "Je voudrais faire de la poterie.", en: "I would like to do some pottery.", de: "Ich möchte töpfern.", it: "Vorrei fare della ceramica."
				}
			},
			tricot: {
				label: {
					fr: "Tricot", en: "Knitting", de: "Stricken", it: "Lavoro a maglia",
					es: "Tejer", pt: "Tricô", sq: "Thurje me shtiza", ar: "الحياكة بالإبر",
					bs: "Pletenje", tr: "Örgü örmek", uk: "В’язання спицями", ru: "Вязание спицами"
				},
				speech: {
					fr: "Je voudrais tricoter.", en: "I would like to knit.", de: "Ich möchte stricken.", it: "Vorrei lavorare a maglia."
				}
			},
			couture: {
				label: {
					fr: "Couture", en: "Sewing", de: "Nähen", it: "Cucito",
					es: "Costura", pt: "Costura", sq: "Qepje", ar: "الخياطة",
					bs: "Šivanje", tr: "Dikiş dikmek", uk: "Шиття", ru: "Шитьё"
				},
				speech: {
					fr: "Je voudrais coudre.", en: "I would like to sew.", de: "Ich möchte nähen.", it: "Vorrei cucire."
				}
			},
			bricolage: {
				label: {
					fr: "Bricolage", en: "DIY", de: "Heimwerken", it: "Fai da te",
					es: "Bricolaje", pt: "Bricolage", sq: "Punime shtëpiake", ar: "أعمال يدوية وإصلاحات منزلية",
					bs: "Uradi sam", tr: "Kendin yap işleri", uk: "Майстрування", ru: "Мастерить"
				},
				speech: {
					fr: "Je voudrais bricoler.", en: "I would like to do some DIY.", de: "Ich möchte heimwerken.", it: "Vorrei fare del bricolage."
				}
			},
			photographie: {
				label: {
					fr: "Photographie", en: "Photography", de: "Fotografie", it: "Fotografia",
					es: "Fotografía", pt: "Fotografia", sq: "Fotografi", ar: "التصوير الفوتوغرافي",
					bs: "Fotografisanje", tr: "Fotoğraf çekmek", uk: "Фотографування", ru: "Фотографирование"
				},
				speech: {
					fr: "Je voudrais prendre des photos.", en: "I would like to take photographs.", de: "Ich möchte fotografieren.", it: "Vorrei scattare fotografie."
				}
			}
		},
		pleinair: {
			se_promener: {
				label: {
					fr: "Se promener", en: "Go for a walk", de: "Spazieren gehen", it: "Passeggiare",
					es: "Pasear", pt: "Passear", sq: "Shëtitje", ar: "التنزه",
					bs: "Šetnja", tr: "Yürüyüşe çıkmak", uk: "Прогулянка", ru: "Прогулка"
				},
				speech: {
					fr: "Je voudrais me promener.", en: "I would like to go for a walk.", de: "Ich möchte spazieren gehen.", it: "Vorrei fare una passeggiata."
				}
			},
			velo: {
				label: {
					fr: "Faire du vélo", en: "Cycling", de: "Radfahren", it: "Andare in bicicletta",
					es: "Montar en bicicleta", pt: "Andar de bicicleta", sq: "Çiklizëm", ar: "ركوب الدراجة",
					bs: "Vožnja bicikla", tr: "Bisiklete binmek", uk: "Їздити на велосипеді", ru: "Ездить на велосипеде"
				},
				speech: {
					fr: "Je voudrais faire du vélo.", en: "I would like to ride a bicycle.", de: "Ich möchte Rad fahren.", it: "Vorrei andare in bicicletta."
				}
			},
			randonnee: {
				label: {
					fr: "Randonnée", en: "Hiking", de: "Wandern", it: "Escursionismo",
					es: "Senderismo", pt: "Caminhada", sq: "Ecje në natyrë", ar: "المشي لمسافات طويلة",
					bs: "Planinarenje", tr: "Doğa yürüyüşü", uk: "Піший похід", ru: "Пеший поход"
				},
				speech: {
					fr: "Je voudrais faire une randonnée.", en: "I would like to go hiking.", de: "Ich möchte wandern gehen.", it: "Vorrei fare un’escursione."
				}
			},
			observer_nature: {
				label: {
					fr: "Observer la nature", en: "Watch nature", de: "Natur beobachten", it: "Osservare la natura",
					es: "Observar la naturaleza", pt: "Observar a natureza", sq: "Vëzhgoj natyrën", ar: "مراقبة الطبيعة",
					bs: "Posmatranje prirode", tr: "Doğayı gözlemlemek", uk: "Спостерігати за природою", ru: "Наблюдать за природой"
				},
				speech: {
					fr: "Je voudrais observer la nature.", en: "I would like to observe nature.", de: "Ich möchte die Natur beobachten.", it: "Vorrei osservare la natura."
				}
			},
			jardiner: {
				label: {
					fr: "Jardiner", en: "Gardening", de: "Gärtnern", it: "Giardinaggio",
					es: "Jardinería", pt: "Jardinagem", sq: "Kopshtari", ar: "البستنة",
					bs: "Vrtlarstvo", tr: "Bahçeyle uğraşmak", uk: "Садівництво", ru: "Садоводство"
				},
				speech: {
					fr: "Je voudrais jardiner.", en: "I would like to do some gardening.", de: "Ich möchte im Garten arbeiten.", it: "Vorrei fare giardinaggio."
				}
			},
			peche: {
				label: {
					fr: "Pêcher", en: "Fishing", de: "Angeln", it: "Pescare",
					es: "Pescar", pt: "Pescar", sq: "Peshkim", ar: "صيد السمك",
					bs: "Pecanje", tr: "Balık tutmak", uk: "Риболовля", ru: "Рыбалка"
				},
				speech: {
					fr: "Je voudrais pêcher.", en: "I would like to go fishing.", de: "Ich möchte angeln gehen.", it: "Vorrei andare a pescare."
				}
			},
			se_reposer: {
				label: {
					fr: "Se reposer", en: "Rest", de: "Sich ausruhen", it: "Riposarsi",
					es: "Descansar", pt: "Descansar", sq: "Pushim", ar: "الراحة",
					bs: "Odmor", tr: "Dinlenmek", uk: "Відпочивати", ru: "Отдыхать"
				},
				speech: {
					fr: "Je voudrais me reposer.", en: "I would like to rest.", de: "Ich möchte mich ausruhen.", it: "Vorrei riposarmi."
				}
			},
			mediter: {
				label: {
					fr: "Méditer", en: "Meditation", de: "Meditieren", it: "Meditare",
					es: "Meditar", pt: "Meditar", sq: "Meditim", ar: "التأمل",
					bs: "Meditacija", tr: "Meditasyon yapmak", uk: "Медитувати", ru: "Медитировать"
				},
				speech: {
					fr: "Je voudrais méditer.", en: "I would like to meditate.", de: "Ich möchte meditieren.", it: "Vorrei meditare."
				}
			}
		},
		social: {
			restaurant: {
				label: {
					fr: "Restaurant", en: "Restaurant", de: "Restaurant", it: "Ristorante",
					es: "Restaurante", pt: "Restaurante", sq: "Restorant", ar: "مطعم",
					bs: "Restoran", tr: "Restoran", uk: "Ресторан", ru: "Ресторан"
				},
				speech: {
					fr: "Je voudrais aller au restaurant.", en: "I would like to go to a restaurant.", de: "Ich möchte ins Restaurant gehen.", it: "Vorrei andare al ristorante."
				}
			},
			cafe: {
				label: {
					fr: "Café", en: "Café", de: "Café", it: "Bar (caffetteria)",
					es: "Cafetería", pt: "Café", sq: "Kafene", ar: "مقهى",
					bs: "Kafić", tr: "Kafeye gitmek", uk: "Кав’ярня", ru: "Кафе"
				},
				speech: {
					fr: "Je voudrais aller dans un café.", en: "I would like to go to a café.", de: "Ich möchte in ein Café gehen.", it: "Vorrei andare al bar."
				}
			},
			musee: {
				label: {
					fr: "Musée", en: "Museum", de: "Museum", it: "Museo",
					es: "Museo", pt: "Museu", sq: "Muze", ar: "متحف",
					bs: "Muzej", tr: "Müze", uk: "Музей", ru: "Музей"
				},
				speech: {
					fr: "Je voudrais visiter un musée.", en: "I would like to visit a museum.", de: "Ich möchte ein Museum besuchen.", it: "Vorrei visitare un museo."
				}
			},
			theatre: {
				label: {
					fr: "Théâtre", en: "Theatre", de: "Theater", it: "Teatro",
					es: "Teatro", pt: "Teatro", sq: "Teatër", ar: "مسرح",
					bs: "Pozorište", tr: "Tiyatro", uk: "Театр", ru: "Театр"
				},
				speech: {
					fr: "Je voudrais aller au théâtre.", en: "I would like to go to the theatre.", de: "Ich möchte ins Theater gehen.", it: "Vorrei andare a teatro."
				}
			},
			amis: {
				label: {
					fr: "Voir des amis", en: "See friends", de: "Freunde treffen", it: "Vedere gli amici",
					es: "Ver a mis amigos", pt: "Ver os meus amigos", sq: "Takim me miqtë", ar: "لقاء الأصدقاء",
					bs: "Vidjeti prijatelje", tr: "Arkadaşları görmek", uk: "Побачитися з друзями", ru: "Увидеться с друзьями"
				},
				speech: {
					fr: "Je voudrais voir mes amis.", en: "I would like to see my friends.", de: "Ich möchte meine Freunde treffen.", it: "Vorrei vedere i miei amici."
				}
			},
			famille: {
				label: {
					fr: "Voir sa famille", en: "See family", de: "Familie sehen", it: "Vedere la famiglia",
					es: "Ver a mi familia", pt: "Ver a minha família", sq: "Takim me familjen", ar: "لقاء العائلة",
					bs: "Vidjeti porodicu", tr: "Aileyi görmek", uk: "Побачитися з родиною", ru: "Увидеться с семьёй"
				},
				speech: {
					fr: "Je voudrais voir ma famille.", en: "I would like to see my family.", de: "Ich möchte meine Familie sehen.", it: "Vorrei vedere la mia famiglia."
				}
			},
			discuter: {
				label: {
					fr: "Discuter", en: "Chat", de: "Sich unterhalten", it: "Chiacchierare",
					es: "Conversar", pt: "Conversar", sq: "Bisedoj", ar: "التحدث مع الآخرين",
					bs: "Razgovor", tr: "Sohbet etmek", uk: "Спілкуватися", ru: "Общаться"
				},
				speech: {
					fr: "Je voudrais discuter.", en: "I would like to have a chat.", de: "Ich möchte mich unterhalten.", it: "Vorrei chiacchierare."
				}
			},
			voyager: {
				label: {
					fr: "Voyager", en: "Travelling", de: "Reisen", it: "Viaggiare",
					es: "Viajar", pt: "Viajar", sq: "Udhëtim", ar: "السفر",
					bs: "Putovanje", tr: "Seyahat etmek", uk: "Подорожувати", ru: "Путешествовать"
				},
				speech: {
					fr: "Je voudrais voyager.", en: "I would like to travel.", de: "Ich möchte reisen.", it: "Vorrei viaggiare."
				}
			}
		},
		numerique: {
			telephone: {
				label: {
					fr: "Téléphone", en: "Phone", de: "Telefon", it: "Telefono",
					es: "Teléfono", pt: "Telefone", sq: "Telefon", ar: "هاتف",
					bs: "Telefon", tr: "Telefon", uk: "Телефон", ru: "Телефон"
				},
				speech: {
					fr: "Je voudrais utiliser mon téléphone.", en: "I would like to use my phone.", de: "Ich möchte mein Telefon benutzen.", it: "Vorrei usare il mio telefono."
				}
			},
			tablette: {
				label: {
					fr: "Tablette", en: "Tablet", de: "Tablet", it: "Tablet",
					es: "Tableta", pt: "Tablet", sq: "Tablet", ar: "جهاز لوحي",
					bs: "Tablet", tr: "Tablet", uk: "Планшет", ru: "Планшет"
				},
				speech: {
					fr: "Je voudrais utiliser ma tablette.", en: "I would like to use my tablet.", de: "Ich möchte mein Tablet benutzen.", it: "Vorrei usare il mio tablet."
				}
			},
			internet: {
				label: {
					fr: "Internet", en: "Internet", de: "Internet", it: "Internet",
					es: "Internet", pt: "Internet", sq: "Internet", ar: "الإنترنت",
					bs: "Internet", tr: "İnternet", uk: "Інтернет", ru: "Интернет"
				},
				speech: {
					fr: "Je voudrais aller sur Internet.", en: "I would like to go online.", de: "Ich möchte ins Internet gehen.", it: "Vorrei navigare in Internet."
				}
			},
			emails: {
				label: {
					fr: "E-mails", en: "Emails", de: "E-Mails", it: "E-mail",
					es: "Correos electrónicos", pt: "E-mails", sq: "Postë elektronike", ar: "البريد الإلكتروني",
					bs: "E-mailovi", tr: "E-postalar", uk: "Електронна пошта", ru: "Электронная почта"
				},
				speech: {
					fr: "Je voudrais consulter mes e-mails.", en: "I would like to check my emails.", de: "Ich möchte meine E-Mails lesen.", it: "Vorrei controllare le mie e-mail."
				}
			},
			messages: {
				label: {
					fr: "Messages", en: "Messages", de: "Nachrichten", it: "Messaggi",
					es: "Mensajes", pt: "Mensagens", sq: "Mesazhe", ar: "الرسائل",
					bs: "Poruke", tr: "Mesajlar", uk: "Повідомлення", ru: "Сообщения"
				},
				speech: {
					fr: "Je voudrais consulter mes messages.", en: "I would like to check my messages.", de: "Ich möchte meine Nachrichten lesen.", it: "Vorrei controllare i miei messaggi."
				}
			},
			appels_video: {
				label: {
					fr: "Appels vidéo", en: "Video calls", de: "Videoanrufe", it: "Videochiamate",
					es: "Videollamadas", pt: "Videochamadas", sq: "Videotelefonata", ar: "مكالمات الفيديو",
					bs: "Videopozivi", tr: "Görüntülü aramalar", uk: "Відеодзвінки", ru: "Видеозвонки"
				},
				speech: {
					fr: "Je voudrais passer un appel vidéo.", en: "I would like to make a video call.", de: "Ich möchte einen Videoanruf machen.", it: "Vorrei fare una videochiamata."
				}
			},
			photos: {
				label: {
					fr: "Regarder des photos", en: "Look at photos", de: "Fotos ansehen", it: "Guardare le foto",
					es: "Ver fotos", pt: "Ver fotografias", sq: "Shikoj fotografi", ar: "مشاهدة الصور",
					bs: "Gledanje fotografija", tr: "Fotoğraflara bakmak", uk: "Переглядати фотографії", ru: "Смотреть фотографии"
				},
				speech: {
					fr: "Je voudrais regarder des photos.", en: "I would like to look at photos.", de: "Ich möchte Fotos ansehen.", it: "Vorrei guardare delle foto."
				}
			},
			reseaux_sociaux: {
				label: {
					fr: "Réseaux sociaux", en: "Social media", de: "Soziale Medien", it: "Social network",
					es: "Redes sociales", pt: "Redes sociais", sq: "Rrjete sociale", ar: "وسائل التواصل الاجتماعي",
					bs: "Društvene mreže", tr: "Sosyal medya", uk: "Соціальні мережі", ru: "Социальные сети"
				},
				speech: {
					fr: "Je voudrais consulter les réseaux sociaux.", en: "I would like to check social media.", de: "Ich möchte soziale Medien nutzen.", it: "Vorrei consultare i social network."
				}
			}
		}
	};


	const QUICK_PHRASES = {

		yes: {
			fr: {
				label: "OUI",
				speech: "Oui"
			},
			en: {
				label: "YES",
				speech: "Yes"
			},
			de: {
				label: "JA",
				speech: "Ja"
			},
			it: {
				label: "SÌ",
				speech: "Sì"
			},

			es: {
				label: "SÍ",
				speech: "Sí"
			},

			pt: {
				label: "SIM",
				speech: "Sim"
			}
		},

		no: {
			fr: {
				label: "NON",
				speech: "Non"
			},
			en: {
				label: "NO",
				speech: "No"
			},
			de: {
				label: "NEIN",
				speech: "Nein"
			},
			it: {
				label: "NO",
				speech: "No"
			},

			es: {
				label: "NO",
				speech: "No"
			},

			pt: {
				label: "NÃO",
				speech: "Não"
			}
		},

		stop: {
			fr: {
				label: "STOP",
				speech: "Stop, s’il vous plaît"
			},
			en: {
				label: "STOP",
				speech: "Stop, please"
			},
			de: {
				label: "STOPP",
				speech: "Stopp, bitte"
			},
			it: {
				label: "STOP",
				speech: "Stop, per favore"
			},

			es: {
				label: "STOP",
				speech: "Pare, por favor"
			},

			pt: {
				label: "STOP",
				speech: "Pare, por favor"
			}
		}

	};

/* Traductions complémentaires — VoxHelp 3.1 */

	Object.assign(QUICK_PHRASES.yes, {
		sq: { label: "PO", speech: "Po" },
		ar: { label: "نعم", speech: "نعم" },
		bs: { label: "DA", speech: "Da" },
		tr: { label: "EVET", speech: "Evet" },
		uk: { label: "ТАК", speech: "Так" },
		ru: { label: "ДА", speech: "Да" }
	});

	Object.assign(QUICK_PHRASES.no, {
		sq: { label: "JO", speech: "Jo" },
		ar: { label: "لا", speech: "لا" },
		bs: { label: "NE", speech: "Ne" },
		tr: { label: "HAYIR", speech: "Hayır" },
		uk: { label: "НІ", speech: "Ні" },
		ru: { label: "НЕТ", speech: "Нет" }
	});

	Object.assign(QUICK_PHRASES.stop, {
		sq: { label: "NDAL", speech: "Ndaloni, ju lutem" },
		ar: { label: "توقف", speech: "توقف، من فضلك" },
		bs: { label: "STOP", speech: "Stanite, molim vas" },
		tr: { label: "DUR", speech: "Durun, lütfen" },
		uk: { label: "СТОП", speech: "Зупиніться, будь ласка" },
		ru: { label: "СТОП", speech: "Остановитесь, пожалуйста" }
	});

	/* =========================================
	   ÉCRAN PRINCIPAL — TRADUCTIONS
	   ========================================= */

	const HOME_TRANSLATIONS = {

		fr: {
			title: "Je veux vous dire…",
			respiration: "RESPIRATION",
			pain: "J'AI MAL",
			position: "POSITIONNEMENT",
			care: "INCONFORT",
			hygiene: "BESOINS QUOTIDIENS",
			environment: "MA CHAMBRE",
			questions: "QUESTIONS<br>MÉDECIN",
			careTeam: "ÉQUIPE SOINS",
			movement: "DÉPLACEMENTS",
			planning: "TEMPS",
			talk: "FAMILLE / AMIS",
			emotions: "ÉMOTIONS",
			recharge: "RECHARGEZ<br>MON TÉLÉPHONE",
			rechargeSpeech: "Rechargez mon téléphone, s’il vous plaît",
			phrases: "MES PHRASES",
			voice: "VOIX",
			about: "À PROPOS"
		},

		en: {
			title: "I want to tell you…",
			respiration: "BREATHING",
			pain: "I'M IN PAIN",
			position: "POSITIONING",
			care: "DISCOMFORT",
			hygiene: "DAILY NEEDS",
			environment: "MY ROOM",
			questions: "QUESTIONS<br>FOR THE DOCTOR",
			careTeam: "CARE TEAM",
			movement: "GETTING AROUND",
			planning: "TIME",
			talk: "FAMILY / FRIENDS",
			emotions: "EMOTIONS",
			recharge: "CHARGE<br>MY PHONE",
			rechargeSpeech: "Please charge my phone",
			phrases: "MY PHRASES",
			voice: "VOICE",
			about: "ABOUT"
		},

		de: {
			title: "Ich möchte Ihnen sagen…",
			respiration: "ATMUNG",
			pain: "ICH HABE SCHMERZEN",
			position: "POSITIONIERUNG",
			care: "BESCHWERDEN",
			hygiene: "ALLTAGSBEDÜRFNISSE",
			environment: "	MEIN ZIMMER",
			questions: "FRAGEN AN<br>DEN ARZT",
			careTeam: "BEHANDLUNGSTEAM",
			movement: "MOBILITÄT",
			planning: "ZEIT",
			talk: "FAMILIE / FREUNDE",
			emotions: "GEFÜHLE",
			recharge: "BITTE MEIN<br>HANDY LADEN",
			rechargeSpeech: "Bitte laden Sie mein Handy auf",
			phrases: "MEINE SÄTZE",
			voice: "STIMME",
			about: "ÜBER DIE APP"
		},

		it: {
			title: "Vorrei dirle…",
			respiration: "RESPIRAZIONE",
			pain: "HO DOLORE",
			position: "POSIZIONAMENTO",
			care: "DISAGIO",
			hygiene: "BISOGNI QUOTIDIANI",
			environment: "LA MIA CAMERA",
			questions: "DOMANDE<br>AL MEDICO",
			careTeam: "TEAM CURANTE",
			movement: "SPOSTAMENTI",
			planning: "TEMPO",
			talk: "FAMIGLIA / AMICI",
			emotions: "EMOZIONI",
			recharge: "CARICATE<br>IL MIO TELEFONO",
			rechargeSpeech: "Per favore, caricate il mio telefono",
			phrases: "LE MIE FRASI",
			voice: "VOCE",
			about: "INFORMAZIONI"
		},

		es: {
			title: "Quiero decirle…",
			respiration: "RESPIRACIÓN",
			pain: "TENGO DOLOR",
			position: "POSICIONAMIENTO",
			care: "MALESTAR",
			hygiene: "NECESIDADES COTIDIANAS",
			environment: "MI HABITACIÓN",
			questions: "PREGUNTAS<br>AL MÉDICO",
			careTeam: "EQUIPO ASISTENCIAL",
			movement: "DESPLAZAMIENTOS",
			planning: "TIEMPO",
			talk: "FAMILIA / AMIGOS",
			emotions: "EMOCIONES",
			recharge: "CARGUE<br>MI TELÉFONO",
			rechargeSpeech: "Cargue mi teléfono, por favor",
			phrases: "MIS FRASES",
			voice: "VOZ",
			about: "ACERCA DE"
		},

		pt: {
			title: "Quero dizer-lhe…",
			respiration: "RESPIRAÇÃO",
			pain: "TENHO DOR",
			position: "POSICIONAMENTO",
			care: "DESCONFORTO",
			hygiene: "NECESSIDADES DIÁRIAS",
			environment: "O MEU QUARTO",
			questions: "PERGUNTAS<br>AO MÉDICO",
			careTeam: "EQUIPA DE CUIDADOS",
			movement: "DESLOCAÇÕES",
			planning: "TEMPO",
			talk: "FAMÍLIA / AMIGOS",
			emotions: "EMOÇÕES",
			recharge: "CARREGUE<br>O MEU TELEFONE",
			rechargeSpeech: "Carregue o meu telefone, por favor",
			phrases: "AS MINHAS FRASES",
			voice: "VOZ",
			about: "SOBRE"
		}

	};

/* =========================================
   ACCUEIL — NOUVELLES LANGUES 3.1
   ========================================= */

	Object.assign(HOME_TRANSLATIONS, {

		sq: {
			title: "Dua t'ju them…",
			respiration: "FRYMËMARRJA",
			pain: "KAM DHIMBJE",
			position: "POZICIONIMI",
			care: "PAREHATI",
			hygiene: "NEVOJAT E PËRDITSHME",
			environment: "DHOMA IME",
			questions: "PYETJE PËR<br>MJEKUN",
			careTeam: "EKIPI MJEKËSOR",
			movement: "LËVIZJA",
			planning: "KOHA",
			talk: "FAMILJA / MIQTË",
			emotions: "EMOCIONET",
			recharge: "MA KARIKONI<br>TELEFONIN",
			rechargeSpeech: "Ju lutem, ma karikoni telefonin",
			phrases: "FRAZAT E MIA",
			voice: "ZËRI",
			about: "RRETH APLIKACIONIT"
		},

		ar: {
			title: "أريد أن أخبركم…",
			respiration: "التنفس",
			pain: "لدي ألم",
			position: "تغيير الوضعية",
			care: "انزعاج",
			hygiene: "الاحتياجات اليومية",
			environment: "غرفتي",
			questions: "أسئلة<br>للطبيب",
			careTeam: "الفريق الطبي",
			movement: "التنقل",
			planning: "الوقت",
			talk: "العائلة / الأصدقاء",
			emotions: "المشاعر",
			recharge: "اشحنوا<br>هاتفي",
			rechargeSpeech: "يرجى شحن هاتفي",
			phrases: "عباراتي",
			voice: "الصوت",
			about: "حول التطبيق"
		},

		bs: {
			title: "Želim vam reći…",
			respiration: "DISANJE",
			pain: "BOLI ME",
			position: "PROMJENA POLOŽAJA",
			care: "NELAGODA",
			hygiene: "SVAKODNEVNE POTREBE",
			environment: "MOJA SOBA",
			questions: "PITANJA<br>ZA DOKTORA",
			careTeam: "MEDICINSKO OSOBLJE",
			movement: "KRETANJE",
			planning: "VRIJEME",
			talk: "PORODICA / PRIJATELJI",
			emotions: "EMOCIJE",
			recharge: "NAPUNITE<br>MOJ TELEFON",
			rechargeSpeech: "Napunite moj telefon, molim vas",
			phrases: "MOJE FRAZE",
			voice: "GLAS",
			about: "O APLIKACIJI"
		},

		tr: {
			title: "Size söylemek istiyorum…",
			respiration: "SOLUNUM",
			pain: "AĞRIM VAR",
			position: "POZİSYON",
			care: "RAHATSIZLIK",
			hygiene: "GÜNLÜK İHTİYAÇLAR",
			environment: "ODAM",
			questions: "DOKTORA<br>SORULAR",
			careTeam: "SAĞLIK EKİBİ",
			movement: "HAREKET",
			planning: "ZAMAN",
			talk: "AİLE / ARKADAŞLAR",
			emotions: "DUYGULAR",
			recharge: "TELEFONUMU<br>ŞARJ EDİN",
			rechargeSpeech: "Lütfen telefonumu şarj edin",
			phrases: "CÜMLELERİM",
			voice: "SES",
			about: "HAKKINDA"
		},

		uk: {
			title: "Я хочу вам сказати…",
			respiration: "ДИХАННЯ",
			pain: "МЕНІ БОЛИТЬ",
			position: "ПОЛОЖЕННЯ ТІЛА",
			care: "ДИСКОМФОРТ",
			hygiene: "ЩОДЕННІ ПОТРЕБИ",
			environment: "МОЯ ПАЛАТА",
			questions: "ЗАПИТАННЯ<br>ЛІКАРЮ",
			careTeam: "МЕДИЧНИЙ ПЕРСОНАЛ",
			movement: "ПЕРЕСУВАННЯ",
			planning: "ЧАС",
			talk: "РОДИНА / ДРУЗІ",
			emotions: "ЕМОЦІЇ",
			recharge: "ЗАРЯДІТЬ<br>МІЙ ТЕЛЕФОН",
			rechargeSpeech: "Зарядіть мій телефон, будь ласка",
			phrases: "МОЇ ФРАЗИ",
			voice: "ГОЛОС",
			about: "ПРО ЗАСТОСУНОК"
		},

		ru: {
			title: "Я хочу вам сказать…",
			respiration: "ДЫХАНИЕ",
			pain: "У МЕНЯ БОЛИТ",
			position: "ПОЛОЖЕНИЕ ТЕЛА",
			care: "ДИСКОМФОРТ",
			hygiene: "ЕЖЕДНЕВНЫЕ ПОТРЕБНОСТИ",
			environment: "МОЯ ПАЛАТА",
			questions: "ВОПРОСЫ<br>ВРАЧУ",
			careTeam: "МЕДПЕРСОНАЛ",
			movement: "ПЕРЕДВИЖЕНИЕ",
			planning: "ВРЕМЯ",
			talk: "СЕМЬЯ / ДРУЗЬЯ",
			emotions: "ЭМОЦИИ",
			recharge: "ЗАРЯДИТЕ<br>МОЙ ТЕЛЕФОН",
			rechargeSpeech: "Зарядите мой телефон, пожалуйста",
			phrases: "МОИ ФРАЗЫ",
			voice: "ГОЛОС",
			about: "О ПРИЛОЖЕНИИ"
		}

	});

	/* =========================================
	   RESPIRATION — TRADUCTIONS
	   ========================================= */

	const RESPIRATION_TRANSLATIONS = {

		fr: {

			title: "Respiration",

			breathing: {
				label: "J'AI DU MAL<br>À RESPIRER",
				speech: "J’ai du mal à respirer"
			},

			suction: {
				label: "J'AI BESOIN<br>D'ÊTRE ASPIRÉ",
				speech: "J’ai besoin d’être aspiré"
			},

			secretions: {
				label: "SÉCRÉTIONS",
				speech: "J’ai des sécrétions qui me gênent"
			},

			blocked: {
				label: "ÇA SEMBLE<br>BOUCHÉ",
				speech: "J’ai l’impression que quelque chose est bouché"
			},

			tracheostomyPain: {
				label: "DOULEUR AUTOUR<br>DE LA TRACHÉOTOMIE",
				speech: "J’ai mal autour de ma trachéotomie"
			},

			dryThroat: {
				label: "GORGE SÈCHE",
				speech: "J’ai la gorge sèche"
			},

			dryMouth: {
				label: "BOUCHE SÈCHE",
				speech: "J’ai la bouche très sèche"
			},

			better: {
				label: "ÇA VA MIEUX",
				speech: "Ça va mieux maintenant"
			},

			notBetter: {
				label: "ÇA NE VA<br>PAS MIEUX",
				speech: "Ça ne va toujours pas mieux"
			},

			stay: {
				label: "RESTEZ<br>AVEC MOI",
				speech: "Restez avec moi, s’il vous plaît"
			}
		},


		en: {

			title: "Breathing",

			breathing: {
				label: "I'M HAVING TROUBLE<br>BREATHING",
				speech: "I'm having trouble breathing"
			},

			suction: {
				label: "I NEED<br>SUCTION",
				speech: "I need to be suctioned"
			},

			secretions: {
				label: "SECRETIONS",
				speech: "I have secretions that are bothering me"
			},

			blocked: {
				label: "IT FEELS<br>BLOCKED",
				speech: "It feels like something is blocked"
			},

			tracheostomyPain: {
				label: "PAIN AROUND<br>TRACHEOSTOMY",
				speech: "I have pain around my tracheostomy"
			},

			dryThroat: {
				label: "DRY THROAT",
				speech: "My throat is dry"
			},

			dryMouth: {
				label: "DRY MOUTH",
				speech: "My mouth is very dry"
			},

			better: {
				label: "I FEEL BETTER",
				speech: "I feel better now"
			},

			notBetter: {
				label: "STILL NOT<br>BETTER",
				speech: "I still don't feel better"
			},

			stay: {
				label: "STAY<br>WITH ME",
				speech: "Please stay with me"
			}
		},


		de: {

			title: "Atmung",

			breathing: {
				label: "ICH BEKOMME<br>SCHLECHT LUFT",
				speech: "Ich bekomme schlecht Luft"
			},

			suction: {
				label: "BITTE<br>ABSAUGEN",
				speech: "Ich muss abgesaugt werden"
			},

			secretions: {
				label: "SEKRET",
				speech: "Ich habe Sekret, das mich stört"
			},

			blocked: {
				label: "ETWAS IST<br>BLOCKIERT",
				speech: "Ich habe das Gefühl, dass etwas blockiert ist"
			},

			tracheostomyPain: {
				label: "SCHMERZEN AN DER<br>TRACHEOSTOMIE",
				speech: "Ich habe Schmerzen im Bereich der Tracheostomie"
			},

			dryThroat: {
				label: "TROCKENER HALS",
				speech: "Mein Hals ist trocken"
			},

			dryMouth: {
				label: "TROCKENER MUND",
				speech: "Mein Mund ist sehr trocken"
			},

			better: {
				label: "ES GEHT<br>BESSER",
				speech: "Jetzt geht es mir besser"
			},

			notBetter: {
				label: "NOCH NICHT<br>BESSER",
				speech: "Es geht mir immer noch nicht besser"
			},

			stay: {
				label: "BLEIBEN SIE<br>BEI MIR",
				speech: "Bitte bleiben Sie bei mir"
			}
		},


		it: {

			title: "Respirazione",

			breathing: {
				label: "FACCIO FATICA<br>A RESPIRARE",
				speech: "Faccio fatica a respirare"
			},

			suction: {
				label: "HO BISOGNO<br>DI ASPIRAZIONE",
				speech: "Ho bisogno di essere aspirato"
			},

			secretions: {
				label: "SECREZIONI",
				speech: "Ho delle secrezioni che mi danno fastidio"
			},

			blocked: {
				label: "SEMBRA<br>OSTRUITO",
				speech: "Ho l'impressione che ci sia qualcosa di ostruito"
			},

			tracheostomyPain: {
				label: "DOLORE INTORNO<br>ALLA TRACHEOSTOMIA",
				speech: "Ho dolore intorno alla tracheostomia"
			},

			dryThroat: {
				label: "GOLA SECCA",
				speech: "Ho la gola secca"
			},

			dryMouth: {
				label: "BOCCA SECCA",
				speech: "Ho la bocca molto secca"
			},

			better: {
				label: "ORA VA MEGLIO",
				speech: "Adesso va meglio"
			},

			notBetter: {
				label: "NON VA<br>ANCORA MEGLIO",
				speech: "Non va ancora meglio"
			},

			stay: {
				label: "RESTI<br>CON ME",
				speech: "Rimanga con me, per favore"
			}
		},


		es: {

			title: "Respiración",

			breathing: {
				label: "ME CUESTA<br>RESPIRAR"
			},

			suction: {
				label: "NECESITO<br>ASPIRACIÓN"
			},

			secretions: {
				label: "SECRECIONES"
			},

			blocked: {
				label: "PARECE<br>OBSTRUIDO"
			},

			tracheostomyPain: {
				label: "DOLOR ALREDEDOR<br>DE LA TRAQUEOSTOMÍA"
			},

			dryThroat: {
				label: "GARGANTA SECA"
			},

			dryMouth: {
				label: "BOCA SECA"
			},

			better: {
				label: "ESTOY MEJOR"
			},

			notBetter: {
				label: "NO ESTOY<br>MEJOR"
			},

			stay: {
				label: "QUÉDESE<br>CONMIGO"
			}
		},


		pt: {

			title: "Respiração",

			breathing: {
				label: "TENHO DIFICULDADE<br>EM RESPIRAR"
			},

			suction: {
				label: "PRECISO DE<br>ASPIRAÇÃO"
			},

			secretions: {
				label: "SECREÇÕES"
			},

			blocked: {
				label: "PARECE<br>OBSTRUÍDO"
			},

			tracheostomyPain: {
				label: "DOR À VOLTA<br>DA TRAQUEOSTOMIA"
			},

			dryThroat: {
				label: "GARGANTA SECA"
			},

			dryMouth: {
				label: "BOCA SECA"
			},

			better: {
				label: "ESTOU MELHOR"
			},

			notBetter: {
				label: "AINDA NÃO<br>ESTOU MELHOR"
			},

			stay: {
				label: "FIQUE<br>COMIGO"
			}
		}

	};

/* =========================================
   RESPIRATION — NOUVELLES LANGUES 3.1
   ========================================= */

Object.assign(RESPIRATION_TRANSLATIONS, {

    sq: {
        title: "Frymëmarrja",
        breathing: { label: "E KAM TË VËSHTIRË<br>TË MARR FRYMË" },
        suction: { label: "KAM NEVOJË<br>PËR ASPIRIM" },
        secretions: { label: "SEKRECIONE" },
        blocked: { label: "DUKET<br>E BLLOKUAR" },
        tracheostomyPain: { label: "DHIMBJE RRETH<br>TRAKEOSTOMISË" },
        dryThroat: { label: "FYTI I THATË" },
        dryMouth: { label: "GOJË E THATË" },
        better: { label: "NDIHEM MË MIRË" },
        notBetter: { label: "NUK JAM<br>MË MIRË" },
        stay: { label: "QËNDRONI<br>ME MUA" }
    },

    ar: {
        title: "التنفس",
        breathing: { label: "أواجه صعوبة<br>في التنفس" },
        suction: { label: "أحتاج إلى<br>شفط الإفرازات" },
        secretions: { label: "إفرازات" },
        blocked: { label: "يبدو<br>مسدودًا" },
        tracheostomyPain: { label: "ألم حول<br>فتحة القصبة الهوائية" },
        dryThroat: { label: "جفاف الحلق" },
        dryMouth: { label: "جفاف الفم" },
        better: { label: "أشعر بتحسن" },
        notBetter: { label: "لم أتحسن<br>بعد" },
        stay: { label: "ابقوا<br>معي" }
    },

    bs: {
        title: "Disanje",
        breathing: { label: "TEŠKO<br>DIŠEM" },
        suction: { label: "TREBA MI<br>ASPIRACIJA" },
        secretions: { label: "SEKRET" },
        blocked: { label: "NEŠTO JE<br>ZAČEPLJENO" },
        tracheostomyPain: { label: "BOL OKO<br>TRAHEOSTOME" },
        dryThroat: { label: "SUHO GRLO" },
        dryMouth: { label: "SUHA USTA" },
        better: { label: "BOLJE MI JE" },
        notBetter: { label: "NIJE MI<br>BOLJE" },
        stay: { label: "OSTANITE<br>SA MNOM" }
    },

    tr: {
        title: "Solunum",
        breathing: { label: "NEFES ALMAKTA<br>ZORLANIYORUM" },
        suction: { label: "ASPİRASYONA<br>İHTİYACIM VAR" },
        secretions: { label: "SALGILAR" },
        blocked: { label: "TIKANMIŞ<br>GİBİ" },
        tracheostomyPain: { label: "TRAKEOSTOMİ<br>ÇEVRESİNDE AĞRI" },
        dryThroat: { label: "BOĞAZIM KURU" },
        dryMouth: { label: "AĞZIM KURU" },
        better: { label: "DAHA İYİYİM" },
        notBetter: { label: "HALA İYİ<br>DEĞİLİM" },
        stay: { label: "LÜTFEN<br>YANIMDA KALIN" }
    },

    uk: {
        title: "Дихання",
        breathing: { label: "МЕНІ ВАЖКО<br>ДИХАТИ" },
        suction: { label: "МЕНІ ПОТРІБНЕ<br>ВІДСМОКТУВАННЯ" },
        secretions: { label: "ВИДІЛЕННЯ" },
        blocked: { label: "НІБИ<br>ЗАКУПОРЕНО" },
        tracheostomyPain: { label: "БІЛЬ НАВКОЛО<br>ТРАХЕОСТОМИ" },
        dryThroat: { label: "СУХІСТЬ У ГОРЛІ" },
        dryMouth: { label: "СУХІСТЬ У РОТІ" },
        better: { label: "МЕНІ КРАЩЕ" },
        notBetter: { label: "МЕНІ ВСЕ ЩЕ<br>НЕ КРАЩЕ" },
        stay: { label: "ЗАЛИШІТЬСЯ<br>ЗІ МНОЮ" }
    },

    ru: {
        title: "Дыхание",
        breathing: { label: "МНЕ ТРУДНО<br>ДЫШАТЬ" },
        suction: { label: "МНЕ НУЖНО<br>ОТСАСЫВАНИЕ СЛИЗИ" },
        secretions: { label: "ВЫДЕЛЕНИЯ" },
        blocked: { label: "КАЖЕТСЯ,<br>ЗАКУПОРЕНО" },
        tracheostomyPain: { label: "БОЛЬ В ОБЛАСТИ<br>ТРАХЕОСТОМЫ" },
        dryThroat: { label: "СУХОСТЬ В ГОРЛЕ" },
        dryMouth: { label: "СУХОСТЬ ВО РТУ" },
        better: { label: "МНЕ ЛУЧШЕ" },
        notBetter: { label: "МНЕ ПОКА<br>НЕ ЛУЧШЕ" },
        stay: { label: "ПОБУДЬТЕ<br>СО МНОЙ" }
    }

});

	const RESPIRATION_PICTOGRAMS = {
		breathing: "pictogrammes/respiration.jpg",
		suction: "pictogrammes/aspirer.jpg",
		secretions: "pictogrammes/secretions.jpg",
		tracheostomyPain: "pictogrammes/tracheodouleur.jpg",
		dryMouth: "pictogrammes/boucheseche.jpg",
		better: "pictogrammes/respiremieux.jpg"
	};

	/* =========================================
	   DOULEUR — TRADUCTIONS
	   ========================================= */

	const PAIN_TRANSLATIONS = {

		fr: {
			title: "Douleur",
			where: "Où avez-vous mal ?",
			detail: "Où exactement ?",
			intensity: "Quelle intensité ?",
			changeLocation: "← CHANGER L'ENDROIT"
		},

		en: {
			title: "Pain",
			where: "Where does it hurt?",
			detail: "Where exactly?",
			intensity: "How severe is the pain?",
			changeLocation: "← CHANGE LOCATION"
		},

		de: {
			title: "Schmerzen",
			where: "Wo haben Sie Schmerzen?",
			detail: "Wo genau?",
			intensity: "Wie stark sind die Schmerzen?",
			changeLocation: "← ANDERE STELLE"
		},

		it: {
			title: "Dolore",
			where: "Dove ha dolore?",
			detail: "Dove esattamente?",
			intensity: "Quanto è forte il dolore?",
			changeLocation: "← CAMBIA ZONA"
		},

		es: {
			title: "Dolor",
			where: "¿Dónde le duele?",
			detail: "¿Dónde exactamente?",
			intensity: "¿Qué intensidad tiene?",
			changeLocation: "← CAMBIAR ZONA"
		},

		pt: {
			title: "Dor",
			where: "Onde lhe dói?",
			detail: "Onde exatamente?",
			intensity: "Qual é a intensidade?",
			changeLocation: "← MUDAR LOCAL"
		}

	};

/* =========================================
   DOULEUR — NOUVELLES LANGUES 3.1
   ========================================= */

Object.assign(PAIN_TRANSLATIONS, {

    sq: {
        title: "Dhimbje",
        where: "Ku ju dhemb?",
        detail: "Ku saktësisht?",
        intensity: "Sa e fortë është dhimbja?",
        changeLocation: "← NDRYSHO VENDIN"
    },

    ar: {
        title: "الألم",
        where: "أين تشعر بالألم؟",
        detail: "أين بالضبط؟",
        intensity: "ما شدة الألم؟",
        changeLocation: "← غيّر موضع الألم"
    },

    bs: {
        title: "Bol",
        where: "Gdje vas boli?",
        detail: "Gdje tačno?",
        intensity: "Koliko je jak bol?",
        changeLocation: "← PROMIJENI MJESTO"
    },

    tr: {
        title: "Ağrı",
        where: "Nereniz ağrıyor?",
        detail: "Tam olarak neresi?",
        intensity: "Ağrınız ne kadar şiddetli?",
        changeLocation: "← BÖLGEYİ DEĞİŞTİR"
    },

    uk: {
        title: "Біль",
        where: "Де у вас болить?",
        detail: "Де саме?",
        intensity: "Наскільки сильний біль?",
        changeLocation: "← ЗМІНИТИ МІСЦЕ"
    },

    ru: {
        title: "Боль",
        where: "Где у вас болит?",
        detail: "Где именно?",
        intensity: "Насколько сильная боль?",
        changeLocation: "← ИЗМЕНИТЬ МЕСТО"
    }

});

	/* =========================================
	   DOULEUR — LOCALISATIONS
	   ========================================= */

	const PAIN_LOCATIONS = {

		head: {

			fr: {
				label: "TÊTE",
				speech: "J’ai mal à la tête"
			},

			en: {
				label: "HEAD",
				speech: "My head hurts"
			},

			de: {
				label: "KOPF",
				speech: "Ich habe Kopfschmerzen"
			},

			it: {
				label: "TESTA",
				speech: "Ho mal di testa"
			}
		},


		neck: {

			fr: {
				label: "COU",
				speech: "J’ai mal au cou"
			},

			en: {
				label: "NECK",
				speech: "I have pain in my neck"
			},

			de: {
				label: "NACKEN",
				speech: "Ich habe Schmerzen im Nacken"
			},

			it: {
				label: "COLLO",
				speech: "Ho dolore al collo"
			}
		},


		chest: {

			fr: {
				label: "POITRINE",
				speech: "J’ai mal à la poitrine"
			},

			en: {
				label: "CHEST",
				speech: "I have pain in my chest"
			},

			de: {
				label: "BRUST",
				speech: "Ich habe Schmerzen in der Brust"
			},

			it: {
				label: "PETTO",
				speech: "Ho dolore al petto"
			}
		},


		back: {

			fr: {
				label: "DOS",
				speech: "J’ai mal au dos"
			},

			en: {
				label: "BACK",
				speech: "I have pain in my back"
			},

			de: {
				label: "RÜCKEN",
				speech: "Ich habe Schmerzen im Rücken"
			},

			it: {
				label: "SCHIENA",
				speech: "Ho dolore alla schiena"
			}
		},


		abdomen: {

			fr: {
				label: "VENTRE",
				speech: "J’ai mal au ventre"
			},

			en: {
				label: "ABDOMEN",
				speech: "I have pain in my abdomen"
			},

			de: {
				label: "BAUCH",
				speech: "Ich habe Schmerzen im Bauch"
			},

			it: {
				label: "PANCIA",
				speech: "Ho dolore alla pancia"
			}
		},


		leftShoulder: {

			fr: {
				label: "ÉPAULE",
				speech: "J’ai mal à l’épaule"
			},

			en: {
				label: "SHOULDER",
				speech: "I have pain in my shoulder"
			},

			de: {
				label: "SCHULTER",
				speech: "Ich habe Schmerzen in der Schulter"
			},

			it: {
				label: "SPALLA",
				speech: "Ho dolore alla spalla"
			}
		},


		leftArm: {

			fr: {
				label: "BRAS",
				speech: "J’ai mal au bras"
			},

			en: {
				label: "ARM",
				speech: "I have pain in my arm"
			},

			de: {
				label: "ARM",
				speech: "Ich habe Schmerzen im Arm"
			},

			it: {
				label: "BRACCIO",
				speech: "Ho dolore al braccio"
			}
		},


		leftHand: {

			fr: {
				label: "MAIN",
				speech: "J’ai mal à la main"
			},

			en: {
				label: "HAND",
				speech: "I have pain in my hand"
			},

			de: {
				label: "HAND",
				speech: "Ich habe Schmerzen in der Hand"
			},

			it: {
				label: "MANO",
				speech: "Ho dolore alla mano"
			}
		},


		leftHip: {

			fr: {
				label: "HANCHE",
				speech: "J’ai mal à la hanche"
			},

			en: {
				label: "HIP",
				speech: "I have pain in my hip"
			},

			de: {
				label: "HÜFTE",
				speech: "Ich habe Schmerzen in der Hüfte"
			},

			it: {
				label: "ANCA",
				speech: "Ho dolore all’anca"
			}
		},

		buttocks: {

			fr: {
				label: "FESSES",
				speech: "J’ai mal aux fesses"
			},

			en: {
				label: "BUTTOCKS",
				speech: "I have pain in my buttocks"
			},

			de: {
				label: "GESÄSS",
				speech: "Ich habe Schmerzen am Gesäß"
			},

			it: {
				label: "NATICHE",
				speech: "Ho dolore alle natiche"
			}
		},

		leftLeg: {

			fr: {
				label: "JAMBE",
				speech: "J’ai mal à la jambe"
			},

			en: {
				label: "LEG",
				speech: "I have pain in my leg"
			},

			de: {
				label: "BEIN",
				speech: "Ich habe Schmerzen im Bein"
			},

			it: {
				label: "GAMBA",
				speech: "Ho dolore alla gamba"
			}
		},


		leftFoot: {

			fr: {
				label: "PIED",
				speech: "J’ai mal au pied"
			},

			en: {
				label: "FOOT",
				speech: "I have pain in my foot"
			},

			de: {
				label: "FUSS",
				speech: "Ich habe Schmerzen im Fuß"
			},

			it: {
				label: "PIEDE",
				speech: "Ho dolore al piede"
			}
		},

	};
	
	const PAIN_LOCATION_PICTOGRAMS = {
		head: "pictogrammes/mal-tête.jpg",
		neck: "pictogrammes/mal-cou.jpg",
		chest: "pictogrammes/mal-poitrine.jpg",
		back: "pictogrammes/mal-dos.jpg",
		abdomen: "pictogrammes/mal-ventre.jpg",
		leftShoulder: "pictogrammes/mal-epaule.jpg",
		leftArm: "pictogrammes/mal-bras.jpg",
		leftHand: "pictogrammes/mal-main.jpg",
		leftHip: "pictogrammes/mal-hanche.jpg",
		buttocks: "pictogrammes/ma-cul.jpg",
		leftLeg: "pictogrammes/mal-jambe.jpg",
		leftFoot: "pictogrammes/mal-pied.jpg"
	};	

	const PAIN_LOCATION_PATIENT_LABELS = {

		es: {
			head: "CABEZA",
			neck: "CUELLO",
			chest: "PECHO",
			back: "ESPALDA",
			abdomen: "VIENTRE",

			leftShoulder: "HOMBRO",
			leftArm: "BRAZO",
			leftHand: "MANO",
			leftHip: "CADERA",

			buttocks: "NALGAS",

			leftLeg: "PIERNA",
			leftFoot: "PIE"
		},

		pt: {
			head: "CABEÇA",
			neck: "PESCOÇO",
			chest: "PEITO",
			back: "COSTAS",
			abdomen: "BARRIGA",

			leftShoulder: "OMBRO",
			leftArm: "BRAÇO",
			leftHand: "MÃO",
			leftHip: "ANCA",

			buttocks: "NÁDEGAS",

			leftLeg: "PERNA",
			leftFoot: "PÉ"
		}

	};

/* =========================================
   DOULEUR — LOCALISATIONS — LANGUES 3.1
   ========================================= */

Object.assign(PAIN_LOCATION_PATIENT_LABELS, {

    sq: {
        head: "KOKA",
        neck: "QAFA",
        chest: "KRAHARORI",
        back: "SHPINA",
        abdomen: "BARKU",
        leftShoulder: "SUPI",
        leftArm: "KRAHU",
        leftHand: "DORA",
        leftHip: "IJA",
        buttocks: "VITHET",
        leftLeg: "KËMBA",
        leftFoot: "SHPUTA"
    },
	
    ar: {
        head: "الرأس",
        neck: "الرقبة",
        chest: "الصدر",
        back: "الظهر",
        abdomen: "البطن",
        leftShoulder: "الكتف",
        leftArm: "الذراع",
        leftHand: "اليد",
        leftHip: "الورك",
        buttocks: "الأرداف",
        leftLeg: "الساق",
        leftFoot: "القدم"
    },

    bs: {
        head: "GLAVA",
        neck: "VRAT",
        chest: "PRSA",
        back: "LEĐA",
        abdomen: "STOMAK",
        leftShoulder: "RAME",
        leftArm: "RUKA",
        leftHand: "ŠAKA",
        leftHip: "KUK",
        buttocks: "STRAŽNJICA",
        leftLeg: "NOGA",
        leftFoot: "STOPALO"
    },

    tr: {
        head: "BAŞ",
        neck: "BOYUN",
        chest: "GÖĞÜS",
        back: "SIRT",
        abdomen: "KARIN",
        leftShoulder: "OMUZ",
        leftArm: "KOL",
        leftHand: "EL",
        leftHip: "KALÇA",
        buttocks: "KALÇALAR",
        leftLeg: "BACAK",
        leftFoot: "AYAK"
    },

    uk: {
        head: "ГОЛОВА",
        neck: "ШИЯ",
        chest: "ГРУДИ",
        back: "СПИНА",
        abdomen: "ЖИВІТ",
        leftShoulder: "ПЛЕЧЕ",
        leftArm: "РУКА",
        leftHand: "КИСТЬ",
        leftHip: "КУЛЬША",
        buttocks: "СІДНИЦІ",
        leftLeg: "НОГА",
        leftFoot: "СТОПА"
    },

    ru: {
        head: "ГОЛОВА",
        neck: "ШЕЯ",
        chest: "ГРУДЬ",
        back: "СПИНА",
        abdomen: "ЖИВОТ",
        leftShoulder: "ПЛЕЧО",
        leftArm: "РУКА",
        leftHand: "КИСТЬ",
        leftHip: "БЕДРО",
        buttocks: "ЯГОДИЦЫ",
        leftLeg: "НОГА",
        leftFoot: "СТОПА"
    }

});

	/* =========================================
	   DOULEUR — SOUS-LOCALISATIONS
	   ========================================= */

	const PAIN_SUBLOCATIONS = {

		head: {

			front: {
				label: {
					fr: "FRONT",
					en: "FOREHEAD",
					de: "STIRN",
					it: "FRONTE"
				},
				speech: {
					fr: "J’ai mal au front",
					en: "My forehead hurts",
					de: "Ich habe Schmerzen an der Stirn",
					it: "Ho dolore alla fronte"
				}
			},

			backHead: {
				label: {
					fr: "ARRIÈRE",
					en: "BACK OF HEAD",
					de: "HINTERKOPF",
					it: "DIETRO LA TESTA"
				},
				speech: {
					fr: "J’ai mal à l’arrière de la tête",
					en: "I have pain in the back of my head",
					de: "Ich habe Schmerzen am Hinterkopf",
					it: "Ho dolore dietro la testa"
				}
			},

			leftEye: {
				label: {
					fr: "ŒIL",
					en: "EYE",
					de: "AUGE",
					it: "OCCHIO"
				},
				speech: {
					fr: "J’ai mal à l’œil",
					en: "My eye hurts",
					de: "Mein Auge tut weh",
					it: "Ho dolore all’occhio"
				}
			},

			leftEar: {
				label: {
					fr: "OREILLE",
					en: "EAR",
					de: "OHR",
					it: "ORECCHIO"
				},
				speech: {
					fr: "J’ai mal à l’oreille",
					en: "My ear hurts",
					de: "Mein Ohr tut weh",
					it: "Ho dolore all’orecchio"
				}
			},

			jaw: {
				label: {
					fr: "MÂCHOIRE",
					en: "JAW",
					de: "KIEFER",
					it: "MASCELLA"
				},
				speech: {
					fr: "J’ai mal à la mâchoire",
					en: "My jaw hurts",
					de: "Ich habe Schmerzen am Kiefer",
					it: "Ho dolore alla mascella"
				}
			},

			wholeHead: {
				label: {
					fr: "TOUTE LA TÊTE",
					en: "WHOLE HEAD",
					de: "GANZER KOPF",
					it: "TUTTA LA TESTA"
				},
				speech: {
					fr: "J’ai mal à toute la tête",
					en: "My whole head hurts",
					de: "Mein ganzer Kopf tut weh",
					it: "Mi fa male tutta la testa"
				}
			}
		},


		chest: {

			left: {
				label: {
					fr: "GAUCHE",
					en: "LEFT",
					de: "LINKS",
					it: "SINISTRA"
				},
				speech: {
					fr: "J’ai mal du côté gauche de la poitrine",
					en: "I have pain on the left side of my chest",
					de: "Ich habe Schmerzen auf der linken Seite der Brust",
					it: "Ho dolore sul lato sinistro del petto"
				}
			},

			right: {
				label: {
					fr: "DROITE",
					en: "RIGHT",
					de: "RECHTS",
					it: "DESTRA"
				},
				speech: {
					fr: "J’ai mal du côté droit de la poitrine",
					en: "I have pain on the right side of my chest",
					de: "Ich habe Schmerzen auf der rechten Seite der Brust",
					it: "Ho dolore sul lato destro del petto"
				}
			},

			leftRibs: {
				label: {
					fr: "CÔTES",
					en: "RIBS",
					de: "RIPPEN",
					it: "COSTOLE"
				},
				speech: {
					fr: "J’ai mal aux côtes",
					en: "I have pain in my ribs",
					de: "Ich habe Schmerzen an den Rippen",
					it: "Ho dolore alle costole"
				}
			},

			center: {
				label: {
					fr: "CENTRE",
					en: "CENTER",
					de: "MITTE",
					it: "CENTRO"
				},
				speech: {
					fr: "J’ai mal au centre de la poitrine",
					en: "I have pain in the center of my chest",
					de: "Ich habe Schmerzen in der Mitte der Brust",
					it: "Ho dolore al centro del petto"
				}
			},

			wholeChest: {
				label: {
					fr: "TOUTE LA POITRINE",
					en: "WHOLE CHEST",
					de: "GANZE BRUST",
					it: "TUTTO IL PETTO"
				},
				speech: {
					fr: "J’ai mal dans toute la poitrine",
					en: "My whole chest hurts",
					de: "Ich habe Schmerzen in der ganzen Brust",
					it: "Ho dolore in tutto il petto"
				}
			}

		},


		back: {

			upper: {
				label: {
					fr: "HAUT",
					en: "UPPER",
					de: "OBEN",
					it: "ALTO"
				},
				speech: {
					fr: "J’ai mal dans le haut du dos",
					en: "I have pain in my upper back",
					de: "Ich habe Schmerzen im oberen Rücken",
					it: "Ho dolore nella parte alta della schiena"
				}
			},

			middle: {
				label: {
					fr: "MILIEU",
					en: "MIDDLE",
					de: "MITTE",
					it: "CENTRO"
				},
				speech: {
					fr: "J’ai mal au milieu du dos",
					en: "I have pain in the middle of my back",
					de: "Ich habe Schmerzen im mittleren Rücken",
					it: "Ho dolore al centro della schiena"
				}
			},

			left: {
				label: {
					fr: "GAUCHE",
					en: "LEFT",
					de: "LINKS",
					it: "SINISTRA"
				},
				speech: {
					fr: "J’ai mal du côté gauche du dos",
					en: "I have pain on the left side of my back",
					de: "Ich habe Schmerzen auf der linken Seite des Rückens",
					it: "Ho dolore sul lato sinistro della schiena"
				}
			},

			right: {
				label: {
					fr: "DROITE",
					en: "RIGHT",
					de: "RECHTS",
					it: "DESTRA"
				},
				speech: {
					fr: "J’ai mal du côté droit du dos",
					en: "I have pain on the right side of my back",
					de: "Ich habe Schmerzen auf der rechten Seite des Rückens",
					it: "Ho dolore sul lato destro della schiena"
				}
			},

			lower: {
				label: {
					fr: "BAS",
					en: "LOWER",
					de: "UNTEN",
					it: "BASSO"
				},
				speech: {
					fr: "J’ai mal dans le bas du dos",
					en: "I have pain in my lower back",
					de: "Ich habe Schmerzen im unteren Rücken",
					it: "Ho dolore nella parte bassa della schiena"
				}
			},

			wholeBack: {
				label: {
					fr: "TOUT LE DOS",
					en: "WHOLE BACK",
					de: "GANZER RÜCKEN",
					it: "TUTTA LA SCHIENA"
				},
				speech: {
					fr: "J’ai mal dans tout le dos",
					en: "My whole back hurts",
					de: "Mein ganzer Rücken tut weh",
					it: "Mi fa male tutta la schiena"
				}
			}

		},


		abdomen: {

			upper: {
				label: {
					fr: "HAUT",
					en: "UPPER",
					de: "OBERBAUCH",
					it: "ALTO"
				},
				speech: {
					fr: "J’ai mal dans le haut du ventre",
					en: "I have pain in my upper abdomen",
					de: "Ich habe Schmerzen im Oberbauch",
					it: "Ho dolore nella parte alta dell’addome"
				}
			},

			center: {
				label: {
					fr: "CENTRE",
					en: "CENTER",
					de: "MITTE",
					it: "CENTRO"
				},
				speech: {
					fr: "J’ai mal au centre du ventre",
					en: "I have pain in the center of my abdomen",
					de: "Ich habe Schmerzen in der Mitte des Bauchs",
					it: "Ho dolore al centro dell’addome"
				}
			},

			left: {
				label: {
					fr: "GAUCHE",
					en: "LEFT",
					de: "LINKS",
					it: "SINISTRA"
				},
				speech: {
					fr: "J’ai mal du côté gauche du ventre",
					en: "I have pain on the left side of my abdomen",
					de: "Ich habe Schmerzen auf der linken Seite des Bauchs",
					it: "Ho dolore sul lato sinistro dell’addome"
				}
			},

			right: {
				label: {
					fr: "DROITE",
					en: "RIGHT",
					de: "RECHTS",
					it: "DESTRA"
				},
				speech: {
					fr: "J’ai mal du côté droit du ventre",
					en: "I have pain on the right side of my abdomen",
					de: "Ich habe Schmerzen auf der rechten Seite des Bauchs",
					it: "Ho dolore sul lato destro dell’addome"
				}
			},

			lowerAbdomen: {
				label: {
					fr: "BAS-VENTRE",
					en: "LOWER ABDOMEN",
					de: "UNTERBAUCH",
					it: "BASSO VENTRE"
				},
				speech: {
					fr: "J’ai mal dans le bas-ventre",
					en: "I have pain in my lower abdomen",
					de: "Ich habe Schmerzen im Unterbauch",
					it: "Ho dolore nel basso ventre"
				}
			},

			bladder: {
				label: {
					fr: "VESSIE",
					en: "BLADDER",
					de: "BLASE",
					it: "VESCICA"
				},
				speech: {
					fr: "J’ai mal à la vessie",
					en: "I have pain in my bladder area",
					de: "Ich habe Schmerzen im Bereich der Blase",
					it: "Ho dolore alla vescica"
				}
			},

			genitals: {
				label: {
					fr: "ORGANES GÉNITAUX",
					en: "GENITAL AREA",
					de: "GENITAL BEREICH",
					it: "GENITALI"
				},
				speech: {
					fr: "J’ai mal aux organes génitaux",
					en: "I have pain in my genital area",
					de: "Ich habe Schmerzen im Genitalbereich",
					it: "Ho dolore nella zona genitale"
				}
			},

			wholeAbdomen: {
				label: {
					fr: "TOUT LE VENTRE",
					en: "WHOLE ABDOMEN",
					de: "GANZER BAUCH",
					it: "TUTTO L’ADDOME"
				},
				speech: {
					fr: "J’ai mal dans tout le ventre",
					en: "My whole abdomen hurts",
					de: "Ich habe Schmerzen im ganzen Bauch",
					it: "Ho dolore in tutto l’addome"
				}
			}
		},
		
			buttocks: {

			left: {
				label: {
					fr: "GAUCHE",
					en: "LEFT",
					de: "LINKS",
					it: "SINISTRA"
				},
				speech: {
					fr: "J’ai mal à la fesse gauche",
					en: "I have pain in my left buttock",
					de: "Ich habe Schmerzen an der linken Gesäßhälfte",
					it: "Ho dolore alla natica sinistra"
				}
			},

			right: {
				label: {
					fr: "DROITE",
					en: "RIGHT",
					de: "RECHTS",
					it: "DESTRA"
				},
				speech: {
					fr: "J’ai mal à la fesse droite",
					en: "I have pain in my right buttock",
					de: "Ich habe Schmerzen an der rechten Gesäßhälfte",
					it: "Ho dolore alla natica destra"
				}
			},

			sacrumCoccyx: {
				label: {
					fr: "SACRUM / COCCYX",
					en: "SACRUM / COCCYX",
					de: "KREUZBEIN / STEISSBEIN",
					it: "SACRO / COCCIGE"
				},
				speech: {
					fr: "J’ai mal au niveau du sacrum ou du coccyx",
					en: "I have pain around my sacrum or coccyx",
					de: "Ich habe Schmerzen am Kreuzbein oder Steißbein",
					it: "Ho dolore al sacro o al coccige"
				}
			},

			anus: {
				label: {
					fr: "ANUS",
					en: "ANUS",
					de: "ANUS",
					it: "ANO"
				},
				speech: {
					fr: "J’ai mal à l’anus",
					en: "I have pain in my anus",
					de: "Ich habe Schmerzen am Anus",
					it: "Ho dolore all’ano"
				}
			},

			both: {
				label: {
					fr: "LES DEUX FESSES",
					en: "BOTH BUTTOCKS",
					de: "BEIDE GESÄSSHÄLFTEN",
					it: "ENTRAMBE LE NATICHE"
				},
				speech: {
					fr: "J’ai mal aux deux fesses",
					en: "I have pain in both buttocks",
					de: "Ich habe Schmerzen an beiden Gesäßhälften",
					it: "Ho dolore a entrambe le natiche"
				}
			}

		}

	};

	const PAIN_SUBLOCATION_PICTOGRAMS = {

		head: {
			front: "pictogrammes/mal-front.jpg",
			backHead: "pictogrammes/mal-nuque.jpg",
			leftEye: "pictogrammes/mal-oeil.jpg",
			leftEar: "pictogrammes/mal-oreille.jpg",
			jaw: "pictogrammes/mal-machoire.jpg",
			wholeHead: "pictogrammes/mal-toute-tete.jpg"
		},

		chest: {
			left: "pictogrammes/mal-poitrine-gauche.jpg",
			right: "pictogrammes/mal-poitrine-droite.jpg",
			leftRibs: "pictogrammes/mal-cotes.jpg",
			center: "pictogrammes/mal-poitrine-centre.jpg",
			wholeChest: "pictogrammes/mal-poitrine-toute.jpg"
		},

		back: {
			upper: "pictogrammes/mal-dos-haut.jpg",
			middle: "pictogrammes/mal-dos-centre.jpg",
			left: "pictogrammes/mal-dos-gauche.jpg",
			right: "pictogrammes/mal-dos-droite.jpg",
			lower: "pictogrammes/mal-dos-bas.jpg",
			wholeBack: "pictogrammes/mal-dos-tout.jpg"
		},

		abdomen: {
			upper: "pictogrammes/mal-ventre-haut.jpg",
			center: "pictogrammes/mal-ventre-centre.jpg",
			left: "pictogrammes/mal-ventre-gauche.jpg",
			right: "pictogrammes/mal-ventre-droite.jpg",
			lowerAbdomen: "pictogrammes/mal-ventre-bas.jpg",
			bladder: "pictogrammes/mal-ventre-vessie.jpg",
			genitals: "pictogrammes/mal-ventre-genital.jpg",
			wholeAbdomen: "pictogrammes/mal-ventre-tout.jpg"
		},

		buttocks: {
			left: "pictogrammes/fesse-gauche.jpg",
			right: "pictogrammes/fesse-droite.jpg",
			sacrumCoccyx: "pictogrammes/sacrum.jpg",
			anus: "pictogrammes/anus.jpg",
			both: "pictogrammes/fesses-deux.jpg"
		}

	};

	const PAIN_SUBLOCATION_PATIENT_LABELS = {

		es: {

			head: {
				front: "FRENTE",
				backHead: "PARTE POSTERIOR<br>DE LA CABEZA",
				leftEye: "OJO",
				leftEar: "OÍDO",
				jaw: "MANDÍBULA",
				wholeHead: "TODA LA CABEZA"
			},

			chest: {
				left: "IZQUIERDA",
				right: "DERECHA",
				leftRibs: "COSTILLAS",
				center: "CENTRO",
				wholeChest: "TODO EL PECHO"
			},

			back: {
				upper: "PARTE SUPERIOR",
				middle: "CENTRO",
				left: "IZQUIERDA",
				right: "DERECHA",
				lower: "PARTE INFERIOR",
				wholeBack: "TODA LA ESPALDA"
			},

			abdomen: {
				upper: "PARTE SUPERIOR",
				center: "CENTRO",
				left: "IZQUIERDA",
				right: "DERECHA",
				lowerAbdomen: "BAJO VIENTRE",
				bladder: "VEJIGA",
				genitals: "ÓRGANOS<br>GENITALES",
				wholeAbdomen: "TODO EL VIENTRE"
			},

			buttocks: {
				left: "IZQUIERDA",
				right: "DERECHA",
				sacrumCoccyx: "SACRO / CÓCCIX",
				anus: "ANO",
				both: "AMBAS NALGAS"
			}

		},


		pt: {

			head: {
				front: "TESTA",
				backHead: "PARTE DE TRÁS<br>DA CABEÇA",
				leftEye: "OLHO",
				leftEar: "OUVIDO",
				jaw: "MANDÍBULA",
				wholeHead: "TODA A CABEÇA"
			},

			chest: {
				left: "ESQUERDA",
				right: "DIREITA",
				leftRibs: "COSTELAS",
				center: "CENTRO",
				wholeChest: "TODO O PEITO"
			},

			back: {
				upper: "PARTE SUPERIOR",
				middle: "MEIO",
				left: "ESQUERDA",
				right: "DIREITA",
				lower: "PARTE INFERIOR",
				wholeBack: "TODAS AS COSTAS"
			},

			abdomen: {
				upper: "PARTE SUPERIOR",
				center: "CENTRO",
				left: "ESQUERDA",
				right: "DIREITA",
				lowerAbdomen: "BAIXO VENTRE",
				bladder: "BEXIGA",
				genitals: "ÓRGÃOS GENITAIS",
				wholeAbdomen: "TODA A BARRIGA"
			},

			buttocks: {
				left: "ESQUERDA",
				right: "DIREITA",
				sacrumCoccyx: "SACRO / CÓCCIX",
				anus: "ÂNUS",
				both: "AMBAS<br>AS NÁDEGAS"
			}

		}

	};

/* =========================================
   DOULEUR — TÊTE — LANGUES 3.1
   ========================================= */

Object.assign(PAIN_SUBLOCATION_PATIENT_LABELS, {

    sq: {
        head: {
            front: "BALLI",
            backHead: "PJESA E PASME<br>E KOKËS",
            leftEye: "SYRI",
            leftEar: "VESHI",
            jaw: "NOFULLA",
            wholeHead: "E GJITHË KOKA"
        }
    },

    ar: {
        head: {
            front: "الجبهة",
            backHead: "مؤخرة الرأس",
            leftEye: "العين",
            leftEar: "الأذن",
            jaw: "الفك",
            wholeHead: "الرأس بالكامل"
        }
    },

    bs: {
        head: {
            front: "ČELO",
            backHead: "POTILJAK",
            leftEye: "OKO",
            leftEar: "UHO",
            jaw: "VILICA",
            wholeHead: "CIJELA GLAVA"
        }
    },

    tr: {
        head: {
            front: "ALIN",
            backHead: "BAŞIN ARKASI",
            leftEye: "GÖZ",
            leftEar: "KULAK",
            jaw: "ÇENE",
            wholeHead: "TÜM BAŞ"
        }
    },

    uk: {
        head: {
            front: "ЛОБ",
            backHead: "ПОТИЛИЦЯ",
            leftEye: "ОКО",
            leftEar: "ВУХО",
            jaw: "ЩЕЛЕПА",
            wholeHead: "УСЯ ГОЛОВА"
        }
    },

    ru: {
        head: {
            front: "ЛОБ",
            backHead: "ЗАТЫЛОК",
            leftEye: "ГЛАЗ",
            leftEar: "УХО",
            jaw: "ЧЕЛЮСТЬ",
            wholeHead: "ВСЯ ГОЛОВА"
        }
    }

});

/* =========================================
   DOULEUR — POITRINE — LANGUES 3.1
   ========================================= */

PAIN_SUBLOCATION_PATIENT_LABELS.sq.chest = {
    left: "MAJTAS",
    right: "DJATHTAS",
    leftRibs: "BRINJËT",
    center: "NË MES",
    wholeChest: "I GJITHË KRAHARORI"
};

PAIN_SUBLOCATION_PATIENT_LABELS.ar.chest = {
    left: "الجهة اليسرى",
    right: "الجهة اليمنى",
    leftRibs: "الأضلاع",
    center: "الوسط",
    wholeChest: "الصدر بالكامل"
};

PAIN_SUBLOCATION_PATIENT_LABELS.bs.chest = {
    left: "LIJEVO",
    right: "DESNO",
    leftRibs: "REBRA",
    center: "SREDINA",
    wholeChest: "CIJELA PRSA"
};

PAIN_SUBLOCATION_PATIENT_LABELS.tr.chest = {
    left: "SOL",
    right: "SAĞ",
    leftRibs: "KABURGALAR",
    center: "ORTA",
    wholeChest: "TÜM GÖĞÜS"
};

PAIN_SUBLOCATION_PATIENT_LABELS.uk.chest = {
    left: "ЛІВОРУЧ",
    right: "ПРАВОРУЧ",
    leftRibs: "РЕБРА",
    center: "ЦЕНТР",
    wholeChest: "УСЯ ГРУДНА КЛІТКА"
};

PAIN_SUBLOCATION_PATIENT_LABELS.ru.chest = {
    left: "СЛЕВА",
    right: "СПРАВА",
    leftRibs: "РЁБРА",
    center: "ЦЕНТР",
    wholeChest: "ВСЯ ГРУДНАЯ КЛЕТКА"
};

/* =========================================
   DOULEUR — DOS — LANGUES 3.1
   ========================================= */

PAIN_SUBLOCATION_PATIENT_LABELS.sq.back = {
    upper: "SIPËR",
    middle: "MESI",
    left: "MAJTAS",
    right: "DJATHTAS",
    lower: "POSHTË",
    wholeBack: "E GJITHË SHPINA"
};

PAIN_SUBLOCATION_PATIENT_LABELS.ar.back = {
    upper: "أعلى الظهر",
    middle: "منتصف الظهر",
    left: "الجهة اليسرى",
    right: "الجهة اليمنى",
    lower: "أسفل الظهر",
    wholeBack: "الظهر بالكامل"
};

PAIN_SUBLOCATION_PATIENT_LABELS.bs.back = {
    upper: "GORNJI DIO",
    middle: "SREDINA",
    left: "LIJEVO",
    right: "DESNO",
    lower: "DONJI DIO",
    wholeBack: "CIJELA LEĐA"
};

PAIN_SUBLOCATION_PATIENT_LABELS.tr.back = {
    upper: "ÜST KISIM",
    middle: "ORTA",
    left: "SOL",
    right: "SAĞ",
    lower: "ALT KISIM",
    wholeBack: "TÜM SIRT"
};

PAIN_SUBLOCATION_PATIENT_LABELS.uk.back = {
    upper: "ВЕРХ СПИНИ",
    middle: "СЕРЕДИНА",
    left: "ЛІВОРУЧ",
    right: "ПРАВОРУЧ",
    lower: "НИЗ СПИНИ",
    wholeBack: "УСЯ СПИНА"
};

PAIN_SUBLOCATION_PATIENT_LABELS.ru.back = {
    upper: "ВЕРХ СПИНЫ",
    middle: "СЕРЕДИНА",
    left: "СЛЕВА",
    right: "СПРАВА",
    lower: "НИЗ СПИНЫ",
    wholeBack: "ВСЯ СПИНА"
};

/* =========================================
   DOULEUR — VENTRE — LANGUES 3.1
   ========================================= */

PAIN_SUBLOCATION_PATIENT_LABELS.sq.abdomen = {
    upper: "SIPËR",
    center: "NË MES",
    left: "MAJTAS",
    right: "DJATHTAS",
    lowerAbdomen: "FUNDI I BARKUT",
    bladder: "FSHIKËZA",
    genitals: "ORGANET<br>GJENITALE",
    wholeAbdomen: "I GJITHË BARKU"
};

PAIN_SUBLOCATION_PATIENT_LABELS.ar.abdomen = {
    upper: "أعلى البطن",
    center: "وسط البطن",
    left: "الجهة اليسرى",
    right: "الجهة اليمنى",
    lowerAbdomen: "أسفل البطن",
    bladder: "المثانة",
    genitals: "الأعضاء التناسلية",
    wholeAbdomen: "البطن بالكامل"
};

PAIN_SUBLOCATION_PATIENT_LABELS.bs.abdomen = {
    upper: "GORNJI DIO",
    center: "SREDINA",
    left: "LIJEVO",
    right: "DESNO",
    lowerAbdomen: "DONJI DIO STOMAKA",
    bladder: "MOKRAĆNI MJEHUR",
    genitals: "GENITALIJE",
    wholeAbdomen: "CIJELI STOMAK"
};

PAIN_SUBLOCATION_PATIENT_LABELS.tr.abdomen = {
    upper: "ÜST KARIN",
    center: "ORTA",
    left: "SOL",
    right: "SAĞ",
    lowerAbdomen: "ALT KARIN",
    bladder: "MESANE",
    genitals: "GENİTAL BÖLGE",
    wholeAbdomen: "TÜM KARIN"
};

PAIN_SUBLOCATION_PATIENT_LABELS.uk.abdomen = {
    upper: "ВЕРХ ЖИВОТА",
    center: "СЕРЕДИНА",
    left: "ЛІВОРУЧ",
    right: "ПРАВОРУЧ",
    lowerAbdomen: "НИЗ ЖИВОТА",
    bladder: "СЕЧОВИЙ МІХУР",
    genitals: "СТАТЕВІ ОРГАНИ",
    wholeAbdomen: "УВЕСЬ ЖИВІТ"
};

PAIN_SUBLOCATION_PATIENT_LABELS.ru.abdomen = {
    upper: "ВЕРХ ЖИВОТА",
    center: "СЕРЕДИНА",
    left: "СЛЕВА",
    right: "СПРАВА",
    lowerAbdomen: "НИЗ ЖИВОТА",
    bladder: "МОЧЕВОЙ ПУЗЫРЬ",
    genitals: "ПОЛОВЫЕ ОРГАНЫ",
    wholeAbdomen: "ВЕСЬ ЖИВОТ"
};

/* =========================================
   DOULEUR — FESSES — LANGUES 3.1
   ========================================= */

PAIN_SUBLOCATION_PATIENT_LABELS.sq.buttocks = {
    left: "MAJTAS",
    right: "DJATHTAS",
    sacrumCoccyx: "KOCKA E KRYQIT<br>/ KOKSIKSI",
    anus: "ANUSI",
    both: "TË DYJA VITHET"
};

PAIN_SUBLOCATION_PATIENT_LABELS.ar.buttocks = {
    left: "الجهة اليسرى",
    right: "الجهة اليمنى",
    sacrumCoccyx: "العجز / العصعص",
    anus: "الشرج",
    both: "كلتا الأليتين"
};

PAIN_SUBLOCATION_PATIENT_LABELS.bs.buttocks = {
    left: "LIJEVO",
    right: "DESNO",
    sacrumCoccyx: "KRSTAČA /<br>TRTIČNA KOST",
    anus: "ANUS",
    both: "OBJE STRANE"
};

PAIN_SUBLOCATION_PATIENT_LABELS.tr.buttocks = {
    left: "SOL KALÇA",
    right: "SAĞ KALÇA",
    sacrumCoccyx: "SAKRUM /<br>KUYRUK SOKUMU",
    anus: "ANÜS",
    both: "HER İKİ KALÇA"
};

PAIN_SUBLOCATION_PATIENT_LABELS.uk.buttocks = {
    left: "ЛІВА",
    right: "ПРАВА",
    sacrumCoccyx: "КРИЖІ / КУПРИК",
    anus: "АНУС",
    both: "ОБИДВІ СІДНИЦІ"
};

PAIN_SUBLOCATION_PATIENT_LABELS.ru.buttocks = {
    left: "ЛЕВАЯ",
    right: "ПРАВАЯ",
    sacrumCoccyx: "КРЕСТЕЦ / КОПЧИК",
    anus: "АНУС",
    both: "ОБЕ ЯГОДИЦЫ"
};



	/* =========================================
	   POSITION / CONFORT — TRADUCTIONS
	   ========================================= */

	const POSITION_TRANSLATIONS = {

		fr: {

			title: "Positionnement",

			bed: {
				label: "ALLER AU LIT",
				speech: "Aidez-moi à aller au lit, s’il vous plaît"
			},

			chair: {
				label: "ALLER AU FAUTEUIL",
				speech: "Aidez-moi à aller au fauteuil, s’il vous plaît"
			},

			moveUp: {
				label: "REMONTEZ-MOI",
				speech: "Remontez-moi dans le lit, s’il vous plaît"
			},

			moveDown: {
				label: "DESCENDEZ-MOI",
				speech: "Descendez-moi un peu, s’il vous plaît"
			},

			turnRight: {
				label: "TOURNEZ-MOI",
				speech: "Tournez-moi, s’il vous plaît"
			},

			sitUp: {
				label: "REDRESSEZ-MOI",
				speech: "Redressez-moi, s’il vous plaît"
			},

			flatter: {
				label: "ALLONGEZ-MOI",
				speech: "Allongez-moi davantage, s’il vous plaît"
			},

			headUp: {
				label: "MONTEZ<br>LA TÊTE DU LIT",
				speech: "Montez la tête du lit, s’il vous plaît"
			},

			headDown: {
				label: "BAISSEZ<br>LA TÊTE DU LIT",
				speech: "Baissez la tête du lit, s’il vous plaît"
			},

			legsUp: {
				label: "MONTEZ<br>MES JAMBES",
				speech: "Montez mes jambes, s’il vous plaît"
			},

			legsDown: {
				label: "BAISSEZ<br>MES JAMBES",
				speech: "Baissez mes jambes, s’il vous plaît"
			},

			pillow: {
				label: "OREILLER",
				speech: "J’ai besoin d’un oreiller"
			},

			removePillow: {
				label: "ENLEVEZ<br>L'OREILLER",
				speech: "Enlevez cet oreiller, s’il vous plaît"
			},

			hot: {
				label: "J'AI CHAUD",
				speech: "J’ai chaud"
			},

			cold: {
				label: "J'AI FROID",
				speech: "J’ai froid"
			},

			blanket: {
				label: "COUVERTURE",
				speech: "Mettez-moi une couverture, s’il vous plaît"
			},

			removeBlanket: {
				label: "ENLEVEZ<br>LA COUVERTURE",
				speech: "Enlevez la couverture, s’il vous plaît"
			},

			positionHurts: {
				label: "CETTE POSITION<br>ME FAIT MAL",
				speech: "Cette position me fait mal"
			},

			comfortable: {
				label: "JE SUIS BIEN<br>COMME ÇA",
				speech: "Je suis bien comme ça"
			}
		},


		en: {

			title: "Positioning",

			bed: {
				label: "PUT ME<br>BACK IN BED",
				speech: "Please put me back in bed"
			},

			moveUp: {
				label: "MOVE ME<br>UP IN BED",
				speech: "Please move me up in the bed"
			},

			moveDown: {
				label: "MOVE ME<br>DOWN A LITTLE",
				speech: "Please move me down a little"
			},

			turnRight: {
				label: "TURN ME",
				speech: "Please turn me"
			},

			sitUp: {
				label: "SIT ME UP",
				speech: "Please sit me more upright"
			},

			flatter: {
				label: "LAY ME<br>FLATTER",
				speech: "Please lay me flatter"
			},

			headUp: {
				label: "RAISE THE<br>HEAD OF THE BED",
				speech: "Please raise the head of the bed"
			},

			headDown: {
				label: "LOWER THE<br>HEAD OF THE BED",
				speech: "Please lower the head of the bed"
			},

			legsUp: {
				label: "RAISE<br>MY LEGS",
				speech: "Please raise my legs"
			},

			legsDown: {
				label: "LOWER<br>MY LEGS",
				speech: "Please lower my legs"
			},

			pillow: {
				label: "PILLOW",
				speech: "I need a pillow"
			},

			removePillow: {
				label: "REMOVE<br>THE PILLOW",
				speech: "Please remove this pillow"
			},

			hot: {
				label: "I'M HOT",
				speech: "I'm hot"
			},

			cold: {
				label: "I'M COLD",
				speech: "I'm cold"
			},

			blanket: {
				label: "BLANKET",
				speech: "Please give me a blanket"
			},

			removeBlanket: {
				label: "REMOVE<br>THE BLANKET",
				speech: "Please remove the blanket"
			},

			positionHurts: {
				label: "THIS POSITION<br>HURTS",
				speech: "This position hurts"
			},

			comfortable: {
				label: "I'M COMFORTABLE<br>LIKE THIS",
				speech: "I'm comfortable like this"
			}
		},


		de: {

			title: "Positionierung",

			bed: {
				label: "INS BETT<br>LEGEN",
				speech: "Bitte legen Sie mich wieder ins Bett"
			},

			moveUp: {
				label: "IM BETT<br>HÖHER",
				speech: "Bitte schieben Sie mich im Bett höher"
			},

			moveDown: {
				label: "ETWAS<br>TIEFER",
				speech: "Bitte schieben Sie mich etwas tiefer"
			},

			turnRight: {
				label: "DREHEN SIE MICH",
				speech: "Bitte drehen Sie mich"
			},

			sitUp: {
				label: "AUFRICHTEN",
				speech: "Bitte richten Sie mich auf"
			},

			flatter: {
				label: "FLACHER<br>LEGEN",
				speech: "Bitte legen Sie mich flacher"
			},

			headUp: {
				label: "KOPFTEIL<br>HÖHER",
				speech: "Bitte stellen Sie das Kopfteil höher"
			},

			headDown: {
				label: "KOPFTEIL<br>TIEFER",
				speech: "Bitte stellen Sie das Kopfteil tiefer"
			},

			legsUp: {
				label: "BEINE<br>HÖHER",
				speech: "Bitte lagern Sie meine Beine höher"
			},

			legsDown: {
				label: "BEINE<br>TIEFER",
				speech: "Bitte lagern Sie meine Beine tiefer"
			},

			pillow: {
				label: "KISSEN",
				speech: "Ich brauche ein Kissen"
			},

			removePillow: {
				label: "KISSEN<br>ENTFERNEN",
				speech: "Bitte nehmen Sie dieses Kissen weg"
			},

			hot: {
				label: "MIR IST WARM",
				speech: "Mir ist warm"
			},

			cold: {
				label: "MIR IST KALT",
				speech: "Mir ist kalt"
			},

			blanket: {
				label: "DECKE",
				speech: "Bitte geben Sie mir eine Decke"
			},

			removeBlanket: {
				label: "DECKE<br>ENTFERNEN",
				speech: "Bitte nehmen Sie die Decke weg"
			},

			positionHurts: {
				label: "DIESE POSITION<br>TUT WEH",
				speech: "Diese Position tut mir weh"
			},

			comfortable: {
				label: "SO IST<br>ES GUT",
				speech: "So ist es gut"
			}
		},


		it: {

			title: "Posizionamento",

			bed: {
				label: "RIMETTETEMI<br>A LETTO",
				speech: "Rimettetemi a letto, per favore"
			},

			moveUp: {
				label: "SPOSTATEMI<br>PIÙ IN ALTO",
				speech: "Spostatemi più in alto nel letto, per favore"
			},

			moveDown: {
				label: "SPOSTATEMI<br>PIÙ IN BASSO",
				speech: "Spostatemi un po’ più in basso, per favore"
			},

			turnRight: {
				label: "GIRATEMI",
				speech: "Giratemi, per favore"
			},

			sitUp: {
				label: "RADDRIZZATEMI",
				speech: "Raddrizzatemi, per favore"
			},

			flatter: {
				label: "SDRAIATEMI<br>DI PIÙ",
				speech: "Sdraiami di più, per favore"
			},

			headUp: {
				label: "ALZATE<br>LA TESTIERA",
				speech: "Alzate la testiera del letto, per favore"
			},

			headDown: {
				label: "ABBASSATE<br>LA TESTIERA",
				speech: "Abbassate la testiera del letto, per favore"
			},

			legsUp: {
				label: "ALZATE<br>LE MIE GAMBE",
				speech: "Alzate le mie gambe, per favore"
			},

			legsDown: {
				label: "ABBASSATE<br>LE MIE GAMBE",
				speech: "Abbassate le mie gambe, per favore"
			},

			pillow: {
				label: "CUSCINO",
				speech: "Ho bisogno di un cuscino"
			},

			removePillow: {
				label: "TOGLIETE<br>IL CUSCINO",
				speech: "Togliete questo cuscino, per favore"
			},

			hot: {
				label: "HO CALDO",
				speech: "Ho caldo"
			},

			cold: {
				label: "HO FREDDO",
				speech: "Ho freddo"
			},

			blanket: {
				label: "COPERTA",
				speech: "Mettetemi una coperta, per favore"
			},

			removeBlanket: {
				label: "TOGLIETE<br>LA COPERTA",
				speech: "Togliete la coperta, per favore"
			},

			positionHurts: {
				label: "QUESTA POSIZIONE<br>MI FA MALE",
				speech: "Questa posizione mi fa male"
			},

			comfortable: {
				label: "STO BENE<br>COSÌ",
				speech: "Sto bene così"
			}
		},


		es: {

			title: "Posicionamiento",

			bed: {
				label: "ACUÉSTEME"
			},

			moveUp: {
				label: "SÚBAME<br>EN LA CAMA"
			},

			moveDown: {
				label: "BÁJEME<br>UN POCO"
			},

			turnRight: {
				label: "GÍREME"
			},

			sitUp: {
				label: "INCORPÓREME"
			},

			flatter: {
				label: "ACUÉSTEME<br>MÁS"
			},

			headUp: {
				label: "SUBA LA CABECERA<br>DE LA CAMA"
			},

			headDown: {
				label: "BAJE LA CABECERA<br>DE LA CAMA"
			},

			legsUp: {
				label: "SUBA<br>MIS PIERNAS"
			},

			legsDown: {
				label: "BAJE<br>MIS PIERNAS"
			},

			pillow: {
				label: "ALMOHADA"
			},

			removePillow: {
				label: "QUITE<br>LA ALMOHADA"
			},

			hot: {
				label: "TENGO CALOR"
			},

			cold: {
				label: "TENGO FRÍO"
			},

			blanket: {
				label: "MANTA"
			},

			removeBlanket: {
				label: "QUITE<br>LA MANTA"
			},

			positionHurts: {
				label: "ESTA POSICIÓN<br>ME DUELE"
			},

			comfortable: {
				label: "ESTOY BIEN<br>ASÍ"
			}
		},


		pt: {

			title: "Posicionamento",

			bed: {
				label: "DEITE-ME"
			},

			moveUp: {
				label: "SUBA-ME<br>NA CAMA"
			},

			moveDown: {
				label: "DESÇA-ME<br>UM POUCO"
			},

			turnRight: {
				label: "VIRE-ME"
			},

			sitUp: {
				label: "SENTE-ME<br>MAIS DIREITO"
			},

			flatter: {
				label: "DEITE-ME<br>MAIS"
			},

			headUp: {
				label: "SUBA A CABECEIRA<br>DA CAMA"
			},

			headDown: {
				label: "BAIXE A CABECEIRA<br>DA CAMA"
			},

			legsUp: {
				label: "LEVANTE<br>AS MINHAS PERNAS"
			},

			legsDown: {
				label: "BAIXE<br>AS MINHAS PERNAS"
			},

			pillow: {
				label: "ALMOFADA"
			},

			removePillow: {
				label: "TIRE<br>A ALMOFADA"
			},

			hot: {
				label: "TENHO CALOR"
			},

			cold: {
				label: "TENHO FRIO"
			},

			blanket: {
				label: "COBERTOR"
			},

			removeBlanket: {
				label: "TIRE<br>O COBERTOR"
			},

			positionHurts: {
				label: "ESTA POSIÇÃO<br>DÓI"
			},

			comfortable: {
				label: "ESTOU BEM<br>ASSIM"
			}
		}

	};

/* =========================================
   POSITIONNEMENT — LANGUES 3.1
   ========================================= */

Object.assign(POSITION_TRANSLATIONS, {

    sq: {
        title: "Pozicionimi",
        bed: { label: "MË KTHENI<br>NË SHTRAT" },
        sitUp: { label: "MË NGRINI<br>NË POZICION ULUR" },
        moveUp: { label: "MË NGRINI<br>MË LART NË SHTRAT" },
        turnRight: { label: "MË KTHENI" },
        headUp: { label: "NGRINI<br>KOKËN E SHTRATIT" },
        headDown: { label: "ULNI<br>KOKËN E SHTRATIT" },
        legsUp: { label: "MË NGRINI<br>KËMBËT" },
        legsDown: { label: "MË ULNI<br>KËMBËT" },
        pillow: { label: "JASTËK" },
        blanket: { label: "BATANIJE" },
        positionHurts: { label: "KY POZICION<br>MË SHKAKTON DHIMBJE" },
        comfortable: { label: "JAM MIRË<br>KËSHTU" }
    },

    ar: {
        title: "تغيير الوضعية",
        bed: { label: "أعيدوني<br>إلى السرير" },
        sitUp: { label: "ساعدوني<br>على الجلوس" },
        moveUp: { label: "ارفعوني<br>أعلى السرير" },
        turnRight: { label: "غيّروا وضعيتي" },
        headUp: { label: "ارفعوا<br>رأس السرير" },
        headDown: { label: "اخفضوا<br>رأس السرير" },
        legsUp: { label: "ارفعوا<br>ساقيّ" },
        legsDown: { label: "اخفضوا<br>ساقيّ" },
        pillow: { label: "وسادة" },
        blanket: { label: "بطانية" },
        positionHurts: { label: "هذه الوضعية<br>تؤلمني" },
        comfortable: { label: "أنا مرتاح<br>هكذا" }
    },

    bs: {
        title: "Promjena položaja",
        bed: { label: "VRATITE ME<br>U KREVET" },
        sitUp: { label: "PODIGNITE ME<br>DA SJEDIM" },
        moveUp: { label: "POMJERITE ME<br>VIŠE U KREVETU" },
        turnRight: { label: "OKRENITE ME" },
        headUp: { label: "PODIGNITE<br>UZGLAVLJE" },
        headDown: { label: "SPUSTITE<br>UZGLAVLJE" },
        legsUp: { label: "PODIGNITE<br>MI NOGE" },
        legsDown: { label: "SPUSTITE<br>MI NOGE" },
        pillow: { label: "JASTUK" },
        blanket: { label: "POKRIVAČ" },
        positionHurts: { label: "OVAJ POLOŽAJ<br>ME BOLI" },
        comfortable: { label: "OVAKO MI<br>ODGOVARA" }
    },

    tr: {
        title: "Pozisyon",
        bed: { label: "BENİ YATAĞA<br>GERİ YATIRIN" },
        sitUp: { label: "BENİ<br>DOĞRULTUN" },
        moveUp: { label: "BENİ YATAKTA<br>YUKARI KAYDIRIN" },
        turnRight: { label: "BENİ ÇEVİRİN" },
        headUp: { label: "YATAĞIN BAŞ<br>KISMINI YÜKSELTİN" },
        headDown: { label: "YATAĞIN BAŞ<br>KISMINI İNDİRİN" },
        legsUp: { label: "BACAKLARIMI<br>KALDIRIN" },
        legsDown: { label: "BACAKLARIMI<br>İNDİRİN" },
        pillow: { label: "YASTIK" },
        blanket: { label: "BATTANİYE" },
        positionHurts: { label: "BU POZİSYON<br>CANIMI AĞRITIYOR" },
        comfortable: { label: "BÖYLE<br>RAHATIM" }
    },

    uk: {
        title: "Положення тіла",
        bed: { label: "ПОВЕРНІТЬ МЕНЕ<br>В ЛІЖКО" },
        sitUp: { label: "ДОПОМОЖІТЬ МЕНІ<br>СІСТИ" },
        moveUp: { label: "ПОСУНЬТЕ МЕНЕ<br>ВИЩЕ В ЛІЖКУ" },
        turnRight: { label: "ПОВЕРНІТЬ МЕНЕ" },
        headUp: { label: "ПІДНІМІТЬ<br>УЗГОЛІВ'Я" },
        headDown: { label: "ОПУСТІТЬ<br>УЗГОЛІВ'Я" },
        legsUp: { label: "ПІДНІМІТЬ<br>МОЇ НОГИ" },
        legsDown: { label: "ОПУСТІТЬ<br>МОЇ НОГИ" },
        pillow: { label: "ПОДУШКА" },
        blanket: { label: "КОВДРА" },
        positionHurts: { label: "У ЦЬОМУ ПОЛОЖЕННІ<br>МЕНІ БОЛЯЧЕ" },
        comfortable: { label: "МЕНІ ТАК<br>ЗРУЧНО" }
    },

    ru: {
        title: "Положение тела",
        bed: { label: "ВЕРНИТЕ МЕНЯ<br>В КРОВАТЬ" },
        sitUp: { label: "ПОМОГИТЕ МНЕ<br>СЕСТЬ" },
        moveUp: { label: "ПОДВИНЬТЕ МЕНЯ<br>ВЫШЕ В КРОВАТИ" },
        turnRight: { label: "ПОВЕРНИТЕ МЕНЯ" },
        headUp: { label: "ПОДНИМИТЕ<br>ИЗГОЛОВЬЕ" },
        headDown: { label: "ОПУСТИТЕ<br>ИЗГОЛОВЬЕ" },
        legsUp: { label: "ПОДНИМИТЕ<br>МОИ НОГИ" },
        legsDown: { label: "ОПУСТИТЕ<br>МОИ НОГИ" },
        pillow: { label: "ПОДУШКА" },
        blanket: { label: "ОДЕЯЛО" },
        positionHurts: { label: "В ЭТОМ ПОЛОЖЕНИИ<br>МНЕ БОЛЬНО" },
        comfortable: { label: "МНЕ ТАК<br>УДОБНО" }
    }


});

	// =========================================
	// ALLER AU FAUTEUIL — TRADUCTIONS
	// =========================================

	Object.entries({

		en: {
			label: "TO THE WHEELCHAIR",
			speech: "Please help me into the wheelchair"
		},

		de: {
			label: "IN DEN ROLLSTUHL",
			speech: "Bitte helfen Sie mir in den Rollstuhl"
		},

		it: {
			label: "ALLA SEDIA A ROTELLE",
			speech: "Mi aiuti a passare sulla sedia a rotelle, per favore"
		},

		es: {
			label: "A LA SILLA DE RUEDAS"
		},

		pt: {
			label: "PARA A CADEIRA DE RODAS"
		},

		sq: {
			label: "NË KARRIGEN ME RROTA"
		},

		ar: {
			label: "إلى الكرسي المتحرك"
		},

		bs: {
			label: "U INVALIDSKA KOLICA"
		},

		tr: {
			label: "TEKERLEKLİ SANDALYEYE"
		},

		uk: {
			label: "У КРІСЛО КОЛІСНЕ"
		},

		ru: {
			label: "В ИНВАЛИДНОЕ КРЕСЛО"
		}

	}).forEach(function(entry) {

		POSITION_TRANSLATIONS[entry[0]].chair = entry[1];

	});

	const POSITION_PICTOGRAMS = {
		bed: "pictogrammes/couchez.jpg",
		sitUp: "pictogrammes/redressez.jpg",
		moveUp: "pictogrammes/montez.jpg",
		turnRight: "pictogrammes/tournez.jpg",
		headUp: "pictogrammes/tete-lit-haute.jpg",
		headDown: "pictogrammes/tete-lit-bas.jpg",
		legsUp: "pictogrammes/jambes-haut.jpg",
		legsDown: "pictogrammes/jambes-bas.jpg",
		pillow: "pictogrammes/oreiller.jpg",
		blanket: "pictogrammes/couverture.jpg",
		positionHurts: "pictogrammes/position-mal.jpg",
		comfortable: "pictogrammes/position-ok.jpg"
	};

	/* =========================================
	   SOINS — TRADUCTIONS
	   ========================================= */

	const CARE_TRANSLATIONS = {

		fr: {

			title: "Inconfort",

			help: {
				label: "BESOIN D'AIDE",
				speech: "J’ai besoin d’aide"
			},

			unwell: {
				label: "JE NE ME SENS<br>PAS BIEN",
				speech: "Je ne me sens pas bien"
			},

			better: {
				label: "ÇA VA MIEUX",
				speech: "Ça va mieux"
			},

			privacy: {
				label: "JE VEUX<br>DE L'INTIMITÉ",
				speech: "Je voudrais un peu d’intimité"
			},

			constipation: {
				label: "CONSTIPÉ",
				speech: "Je suis constipé"
			},

			gas: {
				label: "GAZ",
				speech: "J’ai des gaz"
			},

			diarrhea: {
				label: "DIARRHÉE",
				speech: "J’ai la diarrhée"
			},

			nausea: {
				label: "NAUSÉES",
				speech: "J’ai des nausées"
			},

			dizziness: {
				label: "VERTIGES",
				speech: "J’ai des vertiges"
			},

			weakness: {
				label: "FAIBLE",
				speech: "Je me sens faible"
			},

			chills: {
				label: "FRISSONS",
				speech: "J’ai des frissons"
			},

			medicationNotEnough: {
				label: "MÉDICAMENTS<br>PAS EFFICACES",
				speech: "Mes médicaments ne sont pas efficaces"
			},

			hot: {
				label: "J'AI CHAUD",
				speech: "J’ai chaud"
			},

			cold: {
				label: "J'AI FROID",
				speech: "J’ai froid"
			}

		},

		en: {

			title: "Discomfort",

			help: {
				label: "I NEED HELP",
				speech: "I need help"
			},

			unwell: {
				label: "I DON'T FEEL<br>WELL",
				speech: "I don't feel well"
			},

			better: {
				label: "I FEEL BETTER",
				speech: "I feel better"
			},

			privacy: {
				label: "I WANT<br>PRIVACY",
				speech: "I would like some privacy"
			},

			constipation: {
				label: "CONSTIPATED",
				speech: "I'm constipated"
			},

			gas: {
				label: "GAS",
				speech: "I have gas"
			},

			diarrhea: {
				label: "DIARRHEA",
				speech: "I have diarrhea"
			},

			nausea: {
				label: "NAUSEA",
				speech: "I feel nauseous"
			},

			dizziness: {
				label: "DIZZY",
				speech: "I feel dizzy"
			},

			weakness: {
				label: "WEAK",
				speech: "I feel weak"
			},

			chills: {
				label: "CHILLS",
				speech: "I have chills"
			},

			medicationNotEnough: {
				label: "MEDICATION<br>NOT WORKING",
				speech: "My medication is not working"
			},

			hot: {
				label: "I'M HOT",
				speech: "I'm hot"
			},

			cold: {
				label: "I'M COLD",
				speech: "I'm cold"
			}

		},

		de: {

			title: "Beschwerden",

			help: {
				label: "ICH BRAUCHE HILFE",
				speech: "Ich brauche Hilfe"
			},

			unwell: {
				label: "MIR GEHT ES<br>NICHT GUT",
				speech: "Mir geht es nicht gut"
			},

			better: {
				label: "MIR GEHT ES<br>BESSER",
				speech: "Mir geht es besser"
			},

			privacy: {
				label: "ICH MÖCHTE<br>PRIVATSPHÄRE",
				speech: "Ich möchte etwas Privatsphäre"
			},

			constipation: {
				label: "VERSTOPFUNG",
				speech: "Ich habe Verstopfung"
			},

			gas: {
				label: "BLÄHUNGEN",
				speech: "Ich habe Blähungen"
			},

			diarrhea: {
				label: "DURCHFALL",
				speech: "Ich habe Durchfall"
			},

			nausea: {
				label: "ÜBELKEIT",
				speech: "Mir ist übel"
			},

			dizziness: {
				label: "SCHWINDEL",
				speech: "Mir ist schwindelig"
			},

			weakness: {
				label: "SCHWACH",
				speech: "Ich fühle mich schwach"
			},

			chills: {
				label: "SCHÜTTELFROST",
				speech: "Ich habe Schüttelfrost"
			},

			medicationNotEnough: {
				label: "MEDIKAMENTE<br>WIRKEN NICHT",
				speech: "Meine Medikamente wirken nicht"
			},

			hot: {
				label: "MIR IST WARM",
				speech: "Mir ist warm"
			},

			cold: {
				label: "MIR IST KALT",
				speech: "Mir ist kalt"
			}

		},

		it: {

			title: "Disagio",

			help: {
				label: "HO BISOGNO<br>DI AIUTO",
				speech: "Ho bisogno di aiuto"
			},

			unwell: {
				label: "NON MI SENTO<br>BENE",
				speech: "Non mi sento bene"
			},

			better: {
				label: "VA MEGLIO",
				speech: "Va meglio"
			},

			privacy: {
				label: "VOGLIO<br>PRIVACY",
				speech: "Vorrei un po’ di privacy"
			},

			constipation: {
				label: "STITICHEZZA",
				speech: "Ho stitichezza"
			},

			gas: {
				label: "GAS",
				speech: "Ho gas intestinali"
			},

			diarrhea: {
				label: "DIARREA",
				speech: "Ho diarrea"
			},

			nausea: {
				label: "NAUSEA",
				speech: "Ho nausea"
			},

			dizziness: {
				label: "VERTIGINI",
				speech: "Ho le vertigini"
			},

			weakness: {
				label: "DEBOLE",
				speech: "Mi sento debole"
			},

			chills: {
				label: "BRIVIDI",
				speech: "Ho i brividi"
			},

			medicationNotEnough: {
				label: "FARMACI<br>NON EFFICACI",
				speech: "I miei farmaci non sono efficaci"
			},

			hot: {
				label: "HO CALDO",
				speech: "Ho caldo"
			},

			cold: {
				label: "HO FREDDO",
				speech: "Ho freddo"
			}

		},

		es: {

			title: "Malestar",

			help: {
				label: "NECESITO AYUDA"
			},

			unwell: {
				label: "NO ME SIENTO<br>BIEN"
			},

			better: {
				label: "ESTOY MEJOR"
			},

			privacy: {
				label: "QUIERO<br>PRIVACIDAD"
			},

			constipation: {
				label: "ESTREÑIMIENTO"
			},

			gas: {
				label: "GASES"
			},

			diarrhea: {
				label: "DIARREA"
			},

			nausea: {
				label: "NÁUSEAS"
			},

			dizziness: {
				label: "MAREOS"
			},

			weakness: {
				label: "DÉBIL"
			},

			chills: {
				label: "ESCALOFRÍOS"
			},

			medicationNotEnough: {
				label: "MEDICAMENTOS<br>NO EFICACES"
			},

			hot: {
				label: "TENGO CALOR"
			},

			cold: {
				label: "TENGO FRÍO"
			}

		},

		pt: {

			title: "Desconforto",

			help: {
				label: "PRECISO DE AJUDA"
			},

			unwell: {
				label: "NÃO ME SINTO<br>BEM"
			},

			better: {
				label: "ESTOU MELHOR"
			},

			privacy: {
				label: "QUERO<br>PRIVACIDADE"
			},

			constipation: {
				label: "OBSTIPAÇÃO"
			},

			gas: {
				label: "GASES"
			},

			diarrhea: {
				label: "DIARREIA"
			},

			nausea: {
				label: "NÁUSEAS"
			},

			dizziness: {
				label: "TONTURAS"
			},

			weakness: {
				label: "FRACO/A"
			},

			chills: {
				label: "ARREPIOS"
			},

			medicationNotEnough: {
				label: "MEDICAMENTOS<br>NÃO EFICAZES"
			},

			hot: {
				label: "TENHO CALOR"
			},

			cold: {
				label: "TENHO FRIO"
			}

		}

	};

/* =========================================
   INCONFORT — NOUVELLES LANGUES 3.1
   ========================================= */

Object.assign(CARE_TRANSLATIONS, {

    sq: {
        title: "Parehati",
        help: { label: "KAM NEVOJË<br>PËR NDIHMË" },
        unwell: { label: "NUK NDIHEM<br>MIRË" },
        better: { label: "NDIHEM MË MIRË" },
        privacy: { label: "DUA<br>PRIVATËSI" },
        constipation: { label: "KAPSLLËK" },
        gas: { label: "KAM GAZRA" },
        diarrhea: { label: "DIARRE" },
        nausea: { label: "TË PËRZIERA" },
        dizziness: { label: "MARRAMENDJE" },
        weakness: { label: "JAM PA FUQI" },
        chills: { label: "TË DRIDHURA" },
        medicationNotEnough: { label: "ILAÇET<br>NUK PO BËJNË EFEKT" },
        hot: { label: "KAM NXEHTË" },
        cold: { label: "KAM FTOHTË" }
    },

    ar: {
        title: "الانزعاج",
        help: { label: "أحتاج إلى مساعدة" },
        unwell: { label: "لا أشعر<br>أنني بخير" },
        better: { label: "أشعر بتحسن" },
        privacy: { label: "أريد بعض<br>الخصوصية" },
        constipation: { label: "إمساك" },
        gas: { label: "غازات" },
        diarrhea: { label: "إسهال" },
        nausea: { label: "غثيان" },
        dizziness: { label: "دوخة" },
        weakness: { label: "أشعر بالضعف" },
        chills: { label: "قشعريرة" },
        medicationNotEnough: { label: "الأدوية<br>لا تنفع" },
        hot: { label: "أشعر بالحر" },
        cold: { label: "أشعر بالبرد" }
    },

    bs: {
        title: "Nelagoda",
        help: { label: "TREBA MI POMOĆ" },
        unwell: { label: "NE OSJEĆAM SE<br>DOBRO" },
        better: { label: "BOLJE MI JE" },
        privacy: { label: "TREBA MI<br>PRIVATNOST" },
        constipation: { label: "ZATVOR" },
        gas: { label: "GASOVI" },
        diarrhea: { label: "PROLJEV" },
        nausea: { label: "MUČNINA" },
        dizziness: { label: "VRTOGLAVICA" },
        weakness: { label: "SLABOST" },
        chills: { label: "DRHTAVICA" },
        medicationNotEnough: { label: "LIJEKOVI<br>NE DJELUJU" },
        hot: { label: "VRUĆE MI JE" },
        cold: { label: "HLADNO MI JE" }
    },

    tr: {
        title: "Rahatsızlık",
        help: { label: "YARDIMA<br>İHTİYACIM VAR" },
        unwell: { label: "KENDİMİ İYİ<br>HİSSETMİYORUM" },
        better: { label: "DAHA İYİYİM" },
        privacy: { label: "MAHREMİYET<br>İSTİYORUM" },
        constipation: { label: "KABIZLIK" },
        gas: { label: "GAZIM VAR" },
        diarrhea: { label: "İSHAL" },
        nausea: { label: "MİDEM BULANIYOR" },
        dizziness: { label: "BAŞIM DÖNÜYOR" },
        weakness: { label: "HALSİZİM" },
        chills: { label: "TİTREME" },
        medicationNotEnough: { label: "İLAÇLAR<br>ETKİ ETMİYOR" },
        hot: { label: "SICAKLADIM" },
        cold: { label: "ÜŞÜYORUM" }
    },

    uk: {
        title: "Дискомфорт",
        help: { label: "ПОТРІБНА<br>ДОПОМОГА" },
        unwell: { label: "МЕНІ НЕДОБРЕ" },
        better: { label: "МЕНІ КРАЩЕ" },
        privacy: { label: "МЕНІ ПОТРІБНА<br>ПРИВАТНІСТЬ" },
        constipation: { label: "ЗАКРЕП" },
        gas: { label: "ГАЗИ" },
        diarrhea: { label: "ДІАРЕЯ" },
        nausea: { label: "НУДОТА" },
        dizziness: { label: "ЗАПАМОРОЧЕННЯ" },
        weakness: { label: "СЛАБКІСТЬ" },
        chills: { label: "ОЗНОБ" },
        medicationNotEnough: { label: "ЛІКИ<br>НЕ ДІЮТЬ" },
        hot: { label: "МЕНІ СПЕКОТНО" },
        cold: { label: "МЕНІ ХОЛОДНО" }
    },

    ru: {
        title: "Дискомфорт",
        help: { label: "НУЖНА<br>ПОМОЩЬ" },
        unwell: { label: "МНЕ НЕХОРОШО" },
        better: { label: "МНЕ ЛУЧШЕ" },
        privacy: { label: "МНЕ НУЖНО<br>УЕДИНЕНИЕ" },
        constipation: { label: "ЗАПОР" },
        gas: { label: "ГАЗЫ" },
        diarrhea: { label: "ДИАРЕЯ" },
        nausea: { label: "ТОШНОТА" },
        dizziness: { label: "ГОЛОВОКРУЖЕНИЕ" },
        weakness: { label: "СЛАБОСТЬ" },
        chills: { label: "ОЗНОБ" },
        medicationNotEnough: { label: "ЛЕКАРСТВА<br>НЕ ПОМОГАЮТ" },
        hot: { label: "МНЕ ЖАРКО" },
        cold: { label: "МНЕ ХОЛОДНО" }
    }

});

	const CARE_TEAM_TRANSLATIONS = {

		fr: {

			title: "Équipe soignante",

			nurse: {
				label: "INFIRMIÈRE",
				speech: "Je voudrais voir une infirmière"
			},

			doctor: {
				label: "MÉDECIN",
				speech: "Je voudrais voir un médecin"
			},

			physio: {
				label: "PHYSIO",
				speech: "Je voudrais voir le physiothérapeute"
			},

			ergo: {
				label: "ERGO",
				speech: "Je voudrais voir l’ergothérapeute"
			},

			logo: {
				label: "LOGO",
				speech: "Je voudrais voir le logopédiste"
			},

			assistant: {
				label: "AIDE-SOIGNANTE",
				speech: "Je voudrais voir une aide-soignante"
			},

			dietitian: {
				label: "DIÉTÉTICIENNE",
				speech: "Je voudrais voir la diététicienne"
			},

			neuropsychologist: {
				label: "NEUROPSY",
				speech: "Je voudrais voir le neuropsychologue"
			},

			psychologist: {
				label: "PSY",
				speech: "Je voudrais voir le psychologue"
			},

			socialWorker: {
				label: "ASSISTANTE<br>SOCIALE",
				speech: "Je voudrais voir l’assistante sociale"
			},

			hospitality: {
				label: "AGENT<br>HÔTELIER",
				speech: "Je voudrais voir l’agent hôtelier"
			}

		},


		en: {

			title: "Care team",

			nurse: {
				label: "NURSE",
				speech: "I would like to see a nurse"
			},

			doctor: {
				label: "DOCTOR",
				speech: "I would like to see a doctor"
			},

			physio: {
				label: "PHYSIOTHERAPIST",
				speech: "I would like to see the physiotherapist"
			},

			ergo: {
				label: "OCCUPATIONAL<br>THERAPIST",
				speech: "I would like to see the occupational therapist"
			},

			logo: {
				label: "SPEECH<br>THERAPIST",
				speech: "I would like to see the speech therapist"
			},

			assistant: {
				label: "NURSING<br>ASSISTANT",
				speech: "I would like to see a nursing assistant"
			},

			dietitian: {
				label: "DIETITIAN",
				speech: "I would like to see the dietitian"
			},

			neuropsychologist: {
				label: "NEUROPSYCHOLOGIST",
				speech: "I would like to see the neuropsychologist"
			},

			psychologist: {
				label: "PSYCHOLOGIST",
				speech: "I would like to see the psychologist"
			},

			socialWorker: {
				label: "SOCIAL<br>WORKER",
				speech: "I would like to see the social worker"
			},

			hospitality: {
				label: "HOSPITALITY<br>ASSISTANT",
				speech: "I would like to see the hospitality assistant"
			}

		},


		de: {

			title: "Behandlungsteam",

			nurse: {
				label: "PFLEGEKRAFT",
				speech: "Ich möchte eine Pflegekraft sehen"
			},

			doctor: {
				label: "ARZT",
				speech: "Ich möchte einen Arzt sehen"
			},

			physio: {
				label: "PHYSIOTHERAPIE",
				speech: "Ich möchte den Physiotherapeuten sehen"
			},

			ergo: {
				label: "ERGOTHERAPIE",
				speech: "Ich möchte den Ergotherapeuten sehen"
			},

			logo: {
				label: "LOGOPÄDIE",
				speech: "Ich möchte den Logopäden sehen"
			},

			assistant: {
				label: "PFLEGEASSISTENZ",
				speech: "Ich möchte eine Pflegeassistenz sehen"
			},

			dietitian: {
				label: "ERNÄHRUNGS-<br>BERATUNG",
				speech: "Ich möchte die Ernährungsberaterin sehen"
			},

			neuropsychologist: {
				label: "NEUROPSYCHOLOGIE",
				speech: "Ich möchte den Neuropsychologen sehen"
			},

			psychologist: {
				label: "PSYCHOLOGIE",
				speech: "Ich möchte den Psychologen sehen"
			},

			socialWorker: {
				label: "SOZIALDIENST",
				speech: "Ich möchte die Sozialarbeiterin sehen"
			},

			hospitality: {
				label: "HOTELLERIE",
				speech: "Ich möchte jemanden vom Hotellerie-Service sehen"
			}

		},


		it: {

			title: "Équipe curante",

			nurse: {
				label: "INFERMIERE",
				speech: "Vorrei vedere un infermiere"
			},

			doctor: {
				label: "MEDICO",
				speech: "Vorrei vedere un medico"
			},

			physio: {
				label: "FISIOTERAPISTA",
				speech: "Vorrei vedere il fisioterapista"
			},

			ergo: {
				label: "ERGOTERAPISTA",
				speech: "Vorrei vedere l’ergoterapista"
			},

			logo: {
				label: "LOGOPEDISTA",
				speech: "Vorrei vedere il logopedista"
			},

			assistant: {
				label: "OPERATORE<br>SOCIO-SANITARIO",
				speech: "Vorrei vedere un operatore socio-sanitario"
			},

			dietitian: {
				label: "DIETISTA",
				speech: "Vorrei vedere la dietista"
			},

			neuropsychologist: {
				label: "NEUROPSICOLOGO",
				speech: "Vorrei vedere il neuropsicologo"
			},

			psychologist: {
				label: "PSICOLOGO",
				speech: "Vorrei vedere lo psicologo"
			},

			socialWorker: {
				label: "ASSISTENTE<br>SOCIALE",
				speech: "Vorrei vedere l’assistente sociale"
			},

			hospitality: {
				label: "SERVIZIO<br>ALBERGHIERO",
				speech: "Vorrei vedere un addetto al servizio alberghiero"
			}

		},


		es: {

			title: "Equipo asistencial",

			nurse: {
				label: "ENFERMERO/A"
			},

			doctor: {
				label: "MÉDICO"
			},

			physio: {
				label: "FISIOTERAPEUTA"
			},

			ergo: {
				label: "TERAPEUTA<br>OCUPACIONAL"
			},

			logo: {
				label: "LOGOPEDA"
			},

			assistant: {
				label: "AUXILIAR DE<br>ENFERMERÍA"
			},

			dietitian: {
				label: "DIETISTA"
			},

			neuropsychologist: {
				label: "NEUROPSICÓLOGO/A"
			},

			psychologist: {
				label: "PSICÓLOGO/A"
			},

			socialWorker: {
				label: "TRABAJADOR/A<br>SOCIAL"
			},

			hospitality: {
				label: "PERSONAL DE<br>HOSTELERÍA"
			}

		},


		pt: {

			title: "Equipa de cuidados",

			nurse: {
				label: "ENFERMEIRO/A"
			},

			doctor: {
				label: "MÉDICO"
			},

			physio: {
				label: "FISIOTERAPEUTA"
			},

			ergo: {
				label: "TERAPEUTA<br>OCUPACIONAL"
			},

			logo: {
				label: "TERAPEUTA<br>DA FALA"
			},

			assistant: {
				label: "AUXILIAR<br>DE SAÚDE"
			},

			dietitian: {
				label: "DIETISTA"
			},

			neuropsychologist: {
				label: "NEUROPSICÓLOGO/A"
			},

			psychologist: {
				label: "PSICÓLOGO/A"
			},

			socialWorker: {
				label: "ASSISTENTE<br>SOCIAL"
			},

			hospitality: {
				label: "SERVIÇO<br>HOTELEIRO"
			}

		}

	};

/* =========================================
   ÉQUIPE SOIGNANTE — LANGUES 3.1
   ========================================= */

Object.assign(CARE_TEAM_TRANSLATIONS, {

    sq: {
        title: "Ekipi i kujdesit",
        nurse: { label: "INFERMIER /<br>INFERMIERE" },
        doctor: { label: "MJEK" },
        physio: { label: "FIZIOTERAPIST" },
        ergo: { label: "ERGOTERAPIST" },
        logo: { label: "LOGOPED" },
        assistant: { label: "NDIHMËS<br>INFERMIER" },
        dietitian: { label: "DIETOLOG" },
        neuropsychologist: { label: "NEUROPSIKOLOG" },
        psychologist: { label: "PSIKOLOG" },
        socialWorker: { label: "PUNONJËS<br>SOCIAL" },
        hospitality: { label: "PERSONELI<br>HOTELIER" }
    },

    ar: {
        title: "الفريق الطبي",
        nurse: { label: "ممرّض / ممرّضة" },
        doctor: { label: "الطبيب" },
        physio: { label: "أخصائي<br>العلاج الطبيعي" },
        ergo: { label: "أخصائي<br>العلاج الوظيفي" },
        logo: { label: "أخصائي<br>النطق" },
        assistant: { label: "مساعد تمريض" },
        dietitian: { label: "أخصائي التغذية" },
        neuropsychologist: { label: "أخصائي<br>علم النفس العصبي" },
        psychologist: { label: "أخصائي نفسي" },
        socialWorker: { label: "أخصائي اجتماعي" },
        hospitality: { label: "موظف<br>الخدمات الفندقية" }
    },

    bs: {
        title: "Medicinski tim",
        nurse: { label: "MEDICINSKA<br>SESTRA" },
        doctor: { label: "LJEKAR" },
        physio: { label: "FIZIOTERAPEUT" },
        ergo: { label: "RADNI TERAPEUT" },
        logo: { label: "LOGOPED" },
        assistant: { label: "NJEGOVATELJ" },
        dietitian: { label: "NUTRICIONISTA" },
        neuropsychologist: { label: "NEUROPSIHOLOG" },
        psychologist: { label: "PSIHOLOG" },
        socialWorker: { label: "SOCIJALNI<br>RADNIK" },
        hospitality: { label: "BOLNIČKA<br>HOTELSKA SLUŽBA" }
    },

    tr: {
        title: "Sağlık ekibi",
        nurse: { label: "HEMŞİRE" },
        doctor: { label: "DOKTOR" },
        physio: { label: "FİZYOTERAPİST" },
        ergo: { label: "ERGOTERAPİST" },
        logo: { label: "DİL VE KONUŞMA<br>TERAPİSTİ" },
        assistant: { label: "BAKIM<br>PERSONELİ" },
        dietitian: { label: "DİYETİSYEN" },
        neuropsychologist: { label: "NÖROPSİKOLOG" },
        psychologist: { label: "PSİKOLOG" },
        socialWorker: { label: "SOSYAL HİZMET<br>UZMANI" },
        hospitality: { label: "HASTANE<br>DESTEK PERSONELİ" }
    },

    uk: {
        title: "Медична команда",
        nurse: { label: "МЕДСЕСТРА" },
        doctor: { label: "ЛІКАР" },
        physio: { label: "ФІЗІОТЕРАПЕВТ" },
        ergo: { label: "ЕРГОТЕРАПЕВТ" },
        logo: { label: "ЛОГОПЕД" },
        assistant: { label: "МОЛОДША<br>МЕДСЕСТРА" },
        dietitian: { label: "ДІЄТОЛОГ" },
        neuropsychologist: { label: "НЕЙРОПСИХОЛОГ" },
        psychologist: { label: "ПСИХОЛОГ" },
        socialWorker: { label: "СОЦІАЛЬНИЙ<br>ПРАЦІВНИК" },
        hospitality: { label: "ГОСПОДАРСЬКА<br>СЛУЖБА" }
    },

    ru: {
        title: "Медперсонал",
        nurse: { label: "МЕДСЕСТРА" },
        doctor: { label: "ВРАЧ" },
        physio: { label: "ФИЗИОТЕРАПЕВТ" },
        ergo: { label: "ЭРГОТЕРАПЕВТ" },
        logo: { label: "ЛОГОПЕД" },
        assistant: { label: "ПОМОЩНИК<br>ПО УХОДУ" },
        dietitian: { label: "ДИЕТОЛОГ" },
        neuropsychologist: { label: "НЕЙРОПСИХОЛОГ" },
        psychologist: { label: "ПСИХОЛОГ" },
        socialWorker: { label: "СОЦИАЛЬНЫЙ<br>РАБОТНИК" },
        hospitality: { label: "ХОЗЯЙСТВЕННАЯ<br>СЛУЖБА" }
    }

});

	const CARE_PICTOGRAMS = {
		help: "pictogrammes/aidezmoi.jpg",
		unwell: "pictogrammes/senspasbien.jpg",
		better: "pictogrammes/cavamieux.jpg",
		privacy: "pictogrammes/intimité.jpg",
		constipation: "pictogrammes/constipé.jpg",
		gas: "pictogrammes/gaz.jpg",	
		diarrhea: "pictogrammes/diarrhee.jpg",
		nausea: "pictogrammes/nausee.jpg",
		dizziness: "pictogrammes/vertiges.jpg",
		weakness: "pictogrammes/faible.jpg",
		chills: "pictogrammes/frissons.jpg",
		medicationNotEnough: "pictogrammes/medicpasok.jpg",
		hot: "pictogrammes/chaud.jpg",
		cold: "pictogrammes/froid.jpg"
	};

	const MOVEMENT_TRANSLATIONS = {

		fr: {

			title: "Déplacements",

			room: {
				label: "ALLER DANS<br>MA CHAMBRE",
				speech: "Je voudrais aller dans ma chambre"
			},

			loggia: {
				label: "ALLER À<br>LA CAFÉTÉRIA",
				speech: "Je voudrais aller à la cafétéria"
			},

			outside: {
				label: "ALLER<br>DEHORS",
				speech: "Je voudrais aller dehors"
			},

			home: {
				label: "RENTRER<br>CHEZ MOI",
				speech: "Je voudrais rentrer chez moi"
			}

		},


		en: {

			title: "Getting around",

			room: {
				label: "GO TO<br>MY ROOM",
				speech: "I would like to go to my room"
			},

			loggia: {
				label: "GO TO<br>THE CAFETERIA",
				speech: "I would like to go to the cafeteria"
			},

			outside: {
				label: "GO<br>OUTSIDE",
				speech: "I would like to go outside"
			},

			home: {
				label: "GO<br>HOME",
				speech: "I would like to go home"
			}

		},


		de: {

			title: "Mobilität",

			room: {
				label: "IN MEIN<br>ZIMMER",
				speech: "Ich möchte in mein Zimmer"
			},

			loggia: {
				label: "ZUR<br>CAFETERIA",
				speech: "Ich möchte zur Cafeteria"
			},

			outside: {
				label: "NACH<br>DRAUSSEN",
				speech: "Ich möchte nach draußen"
			},

			home: {
				label: "NACH<br>HAUSE",
				speech: "Ich möchte nach Hause"
			}

		},


		it: {

			title: "Spostamenti",

			room: {
				label: "ANDARE NELLA<br>MIA STANZA",
				speech: "Vorrei andare nella mia stanza"
			},

			loggia: {
				label: "ANDARE ALLA<br>CAFFETTERIA",
				speech: "Vorrei andare alla caffetteria"
			},

			outside: {
				label: "ANDARE<br>FUORI",
				speech: "Vorrei andare fuori"
			},

			home: {
				label: "TORNARE<br>A CASA",
				speech: "Vorrei tornare a casa"
			}

		},


		es: {

			title: "Desplazamientos",

			room: {
				label: "IR A<br>MI HABITACIÓN"
			},

			loggia: {
				label: "IR A<br>LA CAFETERÍA"
			},

			outside: {
				label: "SALIR<br>FUERA"
			},

			home: {
				label: "VOLVER<br>A CASA"
			}

		},


		pt: {

			title: "Deslocações",

			room: {
				label: "IR PARA<br>O MEU QUARTO"
			},

			loggia: {
				label: "IR PARA<br>A CAFETARIA"
			},

			outside: {
				label: "IR<br>LÁ FORA"
			},

			home: {
				label: "VOLTAR<br>PARA CASA"
			}

		}

	};

/* =========================================
   DÉPLACEMENTS — LANGUES 3.1
   ========================================= */

Object.assign(MOVEMENT_TRANSLATIONS, {

    sq: {
        title: "Lëvizjet",
        room: { label: "DUA TË SHKOJ<br>NË DHOMËN TIME" },
        loggia: { label: "DUA TË SHKOJ<br>NË KAFETERI" },
        outside: { label: "DUA TË DAL<br>JASHTË" },
        home: { label: "DUA TË KTHEHEM<br>NË SHTËPI" }
    },

    ar: {
        title: "التنقل",
        room: { label: "أريد الذهاب<br>إلى غرفتي" },
        loggia: { label: "أريد الذهاب<br>إلى الكافتيريا" },
        outside: { label: "أريد الخروج<br>إلى الخارج" },
        home: { label: "أريد العودة<br>إلى المنزل" }
    },

    bs: {
        title: "Kretanje",
        room: { label: "ŽELIM U<br>SVOJU SOBU" },
        loggia: { label: "ŽELIM U<br>KAFETERIJU" },
        outside: { label: "ŽELIM IZAĆI<br>NAPOLJE" },
        home: { label: "ŽELIM<br>KUĆI" }
    },

    tr: {
        title: "Yer değiştirme",
        room: { label: "ODAMA GİTMEK<br>İSTİYORUM" },
        loggia: { label: "KAFETERYAYA GİTMEK<br>İSTİYORUM" },
        outside: { label: "DIŞARI ÇIKMAK<br>İSTİYORUM" },
        home: { label: "EVE DÖNMEK<br>İSTİYORUM" }
    },

    uk: {
        title: "Пересування",
        room: { label: "ХОЧУ ДО СВОЄЇ<br>ПАЛАТИ" },
        loggia: { label: "ХОЧУ ДО<br>КАФЕТЕРІЮ" },
        outside: { label: "ХОЧУ ВИЙТИ<br>НАДВІР" },
        home: { label: "ХОЧУ ПОВЕРНУТИСЯ<br>ДОДОМУ" }
    },

    ru: {
        title: "Передвижение",
        room: { label: "ХОЧУ В СВОЮ<br>ПАЛАТУ" },
        loggia: { label: "ХОЧУ В<br>КАФЕТЕРИЙ" },
        outside: { label: "ХОЧУ ВЫЙТИ<br>НА УЛИЦУ" },
        home: { label: "ХОЧУ ВЕРНУТЬСЯ<br>ДОМОЙ" }
    }

});

	const MOVEMENT_PICTOGRAMS = {
		room: "pictogrammes/chambre.jpg",
		loggia: "pictogrammes/cafeteria.jpg",
		outside: "pictogrammes/dehors.jpg",
		home: "pictogrammes/maison.jpg"
	};

	const PLANNING_TRANSLATIONS = {

		fr: {

			title: "Planning / Temps",

			numbers: "CHIFFRES",
			days: "JOURS DE<br>LA SEMAINE",
			months: "MOIS",
			dayParts: "MOMENT DE<br>LA JOURNÉE",
			date: "DATE",

			dateDayTitle: "Quel jour ?",
			dateMonthTitle: "Quel mois ?",
			dateYearTitle: "Quelle année ?",

			dateClear: "EFFACER",
			dateValidate: "VALIDER",
			dateSpeak: "🔊 DIRE",

			numbersTitle: "Chiffres",
			daysTitle: "Jours de la semaine",
			monthsTitle: "Mois",
			dayPartsTitle: "Moment de la journée",
			deleteNumber: "⌫ EFFACER",
			clearNumber: "🗑️ TOUT EFFACER",
			speakNumber: "🔊 DIRE",
			back: "← RETOUR",
			today: {
				label: "AUJOURD'HUI",
				speech: "Aujourd’hui"
			},

			tomorrow: {
				label: "DEMAIN",
				speech: "Demain"
			},

			yesterday: {
				label: "HIER",
				speech: "Hier"
			},		

			monday: {
				label: "LUNDI",
				speech: "Lundi"
			},

			tuesday: {
				label: "MARDI",
				speech: "Mardi"
			},

			wednesday: {
				label: "MERCREDI",
				speech: "Mercredi"
			},

			thursday: {
				label: "JEUDI",
				speech: "Jeudi"
			},

			friday: {
				label: "VENDREDI",
				speech: "Vendredi"
			},

			saturday: {
				label: "SAMEDI",
				speech: "Samedi"
			},

			sunday: {
				label: "DIMANCHE",
				speech: "Dimanche"
			},
			
			january: {
				label: "JANVIER",
				speech: "Janvier"
			},

			february: {
				label: "FÉVRIER",
				speech: "Février"
			},

			march: {
				label: "MARS",
				speech: "Mars"
			},

			april: {
				label: "AVRIL",
				speech: "Avril"
			},

			may: {
				label: "MAI",
				speech: "Mai"
			},

			june: {
				label: "JUIN",
				speech: "Juin"
			},

			july: {
				label: "JUILLET",
				speech: "Juillet"
			},

			august: {
				label: "AOÛT",
				speech: "Août"
			},

			september: {
				label: "SEPTEMBRE",
				speech: "Septembre"
			},

			october: {
				label: "OCTOBRE",
				speech: "Octobre"
			},

			november: {
				label: "NOVEMBRE",
				speech: "Novembre"
			},

			december: {
				label: "DÉCEMBRE",
				speech: "Décembre"
			},

			morning: {
				label: "MATIN",
				speech: "Matin"
			},

			noon: {
				label: "MIDI",
				speech: "Midi"
			},

			afternoon: {
				label: "APRÈS-MIDI",
				speech: "Après-midi"
			},

			evening: {
				label: "SOIR",
				speech: "Soir"
			}		

		},


		en: {

			title: "Planning / Time",

			numbers: "NUMBERS",
			days: "DAYS OF<br>THE WEEK",
			months: "MONTHS",
			dayParts: "TIME OF<br>DAY",
			date: "DATE",

			dateDayTitle: "What day?",
			dateMonthTitle: "What month?",
			dateYearTitle: "What year?",

			dateClear: "CLEAR",
			dateValidate: "CONFIRM",
			dateSpeak: "🔊 SAY",

			numbersTitle: "Numbers",
			daysTitle: "Days of the week",
			monthsTitle: "Months",
			dayPartsTitle: "Time of day",
			deleteNumber: "⌫ DELETE",
			clearNumber: "🗑️ CLEAR ALL",
			speakNumber: "🔊 SAY",
			back: "← BACK",
			today: {
				label: "TODAY",
				speech: "Today"
			},

			tomorrow: {
				label: "TOMORROW",
				speech: "Tomorrow"
			},

			yesterday: {
				label: "YESTERDAY",
				speech: "Yesterday"
			},

			monday: {
				label: "MONDAY",
				speech: "Monday"
			},

			tuesday: {
				label: "TUESDAY",
				speech: "Tuesday"
			},

			wednesday: {
				label: "WEDNESDAY",
				speech: "Wednesday"
			},

			thursday: {
				label: "THURSDAY",
				speech: "Thursday"
			},

			friday: {
				label: "FRIDAY",
				speech: "Friday"
			},

			saturday: {
				label: "SATURDAY",
				speech: "Saturday"
			},

			sunday: {
				label: "SUNDAY",
				speech: "Sunday"
			},
			
			january: {
				label: "JANUARY",
				speech: "January"
			},

			february: {
				label: "FEBRUARY",
				speech: "February"
			},

			march: {
				label: "MARCH",
				speech: "March"
			},

			april: {
				label: "APRIL",
				speech: "April"
			},

			may: {
				label: "MAY",
				speech: "May"
			},

			june: {
				label: "JUNE",
				speech: "June"
			},

			july: {
				label: "JULY",
				speech: "July"
			},

			august: {
				label: "AUGUST",
				speech: "August"
			},

			september: {
				label: "SEPTEMBER",
				speech: "September"
			},

			october: {
				label: "OCTOBER",
				speech: "October"
			},

			november: {
				label: "NOVEMBER",
				speech: "November"
			},

			december: {
				label: "DECEMBER",
				speech: "December"
			},
			
			morning: {
				label: "MORNING",
				speech: "Morning"
			},

			noon: {
				label: "NOON",
				speech: "Noon"
			},

			afternoon: {
				label: "AFTERNOON",
				speech: "Afternoon"
			},

			evening: {
				label: "EVENING",
				speech: "Evening"
			}

		},


		de: {

			title: "Planung / Zeit",

			numbers: "ZAHLEN",
			days: "WOCHEN-<br>TAGE",
			months: "MONATE",
			dayParts: "TAGES-<br>ZEIT",
			date: "DATUM",

			dateDayTitle: "Welcher Tag?",
			dateMonthTitle: "Welcher Monat?",
			dateYearTitle: "Welches Jahr?",

			dateClear: "LÖSCHEN",
			dateValidate: "BESTÄTIGEN",
			dateSpeak: "🔊 SAGEN",

			numbersTitle: "Zahlen",
			daysTitle: "Wochentage",
			monthsTitle: "Monate",
			dayPartsTitle: "Tageszeit",
			deleteNumber: "⌫ LÖSCHEN",
			clearNumber: "🗑️ ALLES LÖSCHEN",
			speakNumber: "🔊 SAGEN",
			back: "← ZURÜCK",
			today: {
				label: "HEUTE",
				speech: "Heute"
			},

			tomorrow: {
				label: "MORGEN",
				speech: "Morgen"
			},

			yesterday: {
				label: "GESTERN",
				speech: "Gestern"
			},

			monday: {
				label: "MONTAG",
				speech: "Montag"
			},

			tuesday: {
				label: "DIENSTAG",
				speech: "Dienstag"
			},

			wednesday: {
				label: "MITTWOCH",
				speech: "Mittwoch"
			},

			thursday: {
				label: "DONNERSTAG",
				speech: "Donnerstag"
			},

			friday: {
				label: "FREITAG",
				speech: "Freitag"
			},

			saturday: {
				label: "SAMSTAG",
				speech: "Samstag"
			},

			sunday: {
				label: "SONNTAG",
				speech: "Sonntag"
			},
			
			january: {
				label: "JANUAR",
				speech: "Januar"
			},

			february: {
				label: "FEBRUAR",
				speech: "Februar"
			},

			march: {
				label: "MÄRZ",
				speech: "März"
			},

			april: {
				label: "APRIL",
				speech: "April"
			},

			may: {
				label: "MAI",
				speech: "Mai"
			},

			june: {
				label: "JUNI",
				speech: "Juni"
			},

			july: {
				label: "JULI",
				speech: "Juli"
			},

			august: {
				label: "AUGUST",
				speech: "August"
			},

			september: {
				label: "SEPTEMBER",
				speech: "September"
			},

			october: {
				label: "OKTOBER",
				speech: "Oktober"
			},

			november: {
				label: "NOVEMBER",
				speech: "November"
			},

			december: {
				label: "DEZEMBER",
				speech: "Dezember"
			},
			
			morning: {
				label: "MORGEN",
				speech: "Morgen"
			},

			noon: {
				label: "MITTAG",
				speech: "Mittag"
			},

			afternoon: {
				label: "NACHMITTAG",
				speech: "Nachmittag"
			},

			evening: {
				label: "ABEND",
				speech: "Abend"
			}

		},


		it: {

			title: "Pianificazione / Tempo",

			numbers: "NUMERI",
			days: "GIORNI DELLA<br>SETTIMANA",
			months: "MESI",
			dayParts: "MOMENTO DELLA<br>GIORNATA",
			date: "DATA",

			dateDayTitle: "Quale giorno?",
			dateMonthTitle: "Quale mese?",
			dateYearTitle: "Quale anno?",

			dateClear: "CANCELLA",
			dateValidate: "CONFERMA",
			dateSpeak: "🔊 DÌ",

			numbersTitle: "Numeri",
			daysTitle: "Giorni della settimana",
			monthsTitle: "Mesi",
			dayPartsTitle: "Momento della giornata",
			deleteNumber: "⌫ CANCELLA",
			clearNumber: "🗑️ CANCELLA TUTTO",
			speakNumber: "🔊 DÌ",
			back: "← INDIETRO",
			today: {
				label: "OGGI",
				speech: "Oggi"
			},

			tomorrow: {
				label: "DOMANI",
				speech: "Domani"
			},

			yesterday: {
				label: "IERI",
				speech: "Ieri"
			},

			monday: {
				label: "LUNEDÌ",
				speech: "Lunedì"
			},

			tuesday: {
				label: "MARTEDÌ",
				speech: "Martedì"
			},

			wednesday: {
				label: "MERCOLEDÌ",
				speech: "Mercoledì"
			},

			thursday: {
				label: "GIOVEDÌ",
				speech: "Giovedì"
			},

			friday: {
				label: "VENERDÌ",
				speech: "Venerdì"
			},

			saturday: {
				label: "SABATO",
				speech: "Sabato"
			},

			sunday: {
				label: "DOMENICA",
				speech: "Domenica"
			},
			
			january: {
				label: "GENNAIO",
				speech: "Gennaio"
			},

			february: {
				label: "FEBBRAIO",
				speech: "Febbraio"
			},

			march: {
				label: "MARZO",
				speech: "Marzo"
			},

			april: {
				label: "APRILE",
				speech: "Aprile"
			},

			may: {
				label: "MAGGIO",
				speech: "Maggio"
			},

			june: {
				label: "GIUGNO",
				speech: "Giugno"
			},

			july: {
				label: "LUGLIO",
				speech: "Luglio"
			},

			august: {
				label: "AGOSTO",
				speech: "Agosto"
			},

			september: {
				label: "SETTEMBRE",
				speech: "Settembre"
			},

			october: {
				label: "OTTOBRE",
				speech: "Ottobre"
			},

			november: {
				label: "NOVEMBRE",
				speech: "Novembre"
			},

			december: {
				label: "DICEMBRE",
				speech: "Dicembre"
			},
			
			morning: {
				label: "MATTINA",
				speech: "Mattina"
			},

			noon: {
				label: "MEZZOGIORNO",
				speech: "Mezzogiorno"
			},

			afternoon: {
				label: "POMERIGGIO",
				speech: "Pomeriggio"
			},

			evening: {
				label: "SERA",
				speech: "Sera"
			}

		},


		es: {

			title: "Planificación / Tiempo",

			numbers: "NÚMEROS",
			days: "DÍAS DE<br>LA SEMANA",
			months: "MESES",
			dayParts: "MOMENTO<br>DEL DÍA",
			date: "FECHA",

			dateDayTitle: "¿Qué día?",
			dateMonthTitle: "¿Qué mes?",
			dateYearTitle: "¿Qué año?",

			dateClear: "BORRAR",
			dateValidate: "VALIDAR",
			dateSpeak: "🔊 DECIR",

			numbersTitle: "Números",
			daysTitle: "Días de la semana",
			monthsTitle: "Meses",
			dayPartsTitle: "Momento del día",
			deleteNumber: "⌫ BORRAR",
			clearNumber: "🗑️ BORRAR TODO",
			speakNumber: "🔊 DECIR",
			back: "← VOLVER",
			today: {
				label: "HOY"
			},

			tomorrow: {
				label: "MAÑANA"
			},

			yesterday: {
				label: "AYER"
			},

			monday: {
				label: "LUNES"
			},

			tuesday: {
				label: "MARTES"
			},

			wednesday: {
				label: "MIÉRCOLES"
			},

			thursday: {
				label: "JUEVES"
			},

			friday: {
				label: "VIERNES"
			},

			saturday: {
				label: "SÁBADO"
			},

			sunday: {
				label: "DOMINGO"
			},
			
			january: {
				label: "ENERO"
			},

			february: {
				label: "FEBRERO"
			},

			march: {
				label: "MARZO"
			},

			april: {
				label: "ABRIL"
			},

			may: {
				label: "MAYO"
			},

			june: {
				label: "JUNIO"
			},

			july: {
				label: "JULIO"
			},

			august: {
				label: "AGOSTO"
			},

			september: {
				label: "SEPTIEMBRE"
			},

			october: {
				label: "OCTUBRE"
			},

			november: {
				label: "NOVIEMBRE"
			},

			december: {
				label: "DICIEMBRE"
			},
			
			morning: {
				label: "MAÑANA"
			},

			noon: {
				label: "MEDIODÍA"
			},

			afternoon: {
				label: "TARDE"
			},

			evening: {
				label: "NOCHE"
			}

		},


		pt: {

			title: "Planeamento / Tempo",

			numbers: "NÚMEROS",
			days: "DIAS DA<br>SEMANA",
			months: "MESES",
			dayParts: "MOMENTO<br>DO DIA",
			date: "DATA",

			dateDayTitle: "Que dia?",
			dateMonthTitle: "Que mês?",
			dateYearTitle: "Que ano?",

			dateClear: "APAGAR",
			dateValidate: "VALIDAR",
			dateSpeak: "🔊 DIZER",

			numbersTitle: "Números",
			daysTitle: "Dias da semana",
			monthsTitle: "Meses",
			dayPartsTitle: "Momento do dia",
			deleteNumber: "⌫ APAGAR",
			clearNumber: "🗑️ APAGAR TUDO",
			speakNumber: "🔊 DIZER",
			back: "← VOLTAR",
			today: {
				label: "HOJE"
			},

			tomorrow: {
				label: "AMANHÃ"
			},

			yesterday: {
				label: "ONTEM"
			},

			monday: {
				label: "SEGUNDA-FEIRA"
			},

			tuesday: {
				label: "TERÇA-FEIRA"
			},

			wednesday: {
				label: "QUARTA-FEIRA"
			},

			thursday: {
				label: "QUINTA-FEIRA"
			},

			friday: {
				label: "SEXTA-FEIRA"
			},

			saturday: {
				label: "SÁBADO"
			},

			sunday: {
				label: "DOMINGO"
			},
			
			january: {
				label: "JANEIRO"
			},

			february: {
				label: "FEVEREIRO"
			},

			march: {
				label: "MARÇO"
			},

			april: {
				label: "ABRIL"
			},

			may: {
				label: "MAIO"
			},

			june: {
				label: "JUNHO"
			},

			july: {
				label: "JULHO"
			},

			august: {
				label: "AGOSTO"
			},

			september: {
				label: "SETEMBRO"
			},

			october: {
				label: "OUTUBRO"
			},

			november: {
				label: "NOVEMBRO"
			},

			december: {
				label: "DEZEMBRO"
			},
			
			morning: {
				label: "MANHÃ"
			},

			noon: {
				label: "MEIO-DIA"
			},

			afternoon: {
				label: "TARDE"
			},

			evening: {
				label: "NOITE"
			}

		}

	};

/* =========================================
   PLANNING / TEMPS — LANGUES 3.1
   ÉTAPE 1 : MENUS ET COMMANDES
   ========================================= */

Object.assign(PLANNING_TRANSLATIONS, {

    sq: {
        title: "Planifikimi / Koha",
        numbers: "NUMRAT",
        days: "DITËT E<br>JAVËS",
        months: "MUAJT",
        dayParts: "PJESËT E<br>DITËS",
        date: "DATA",
        dateDayTitle: "Cila ditë?",
        dateMonthTitle: "Cili muaj?",
        dateYearTitle: "Cili vit?",
        dateClear: "FSHI",
        dateValidate: "KONFIRMO",
        dateSpeak: "🔊 THUAJ",
        numbersTitle: "Numrat",
        daysTitle: "Ditët e javës",
        monthsTitle: "Muajt",
        dayPartsTitle: "Pjesët e ditës",
        deleteNumber: "⌫ FSHI",
        clearNumber: "🗑️ FSHI TË GJITHA",
        speakNumber: "🔊 THUAJ",
        back: "← KTHEHU",
        today: { label: "SOT" },
        tomorrow: { label: "NESËR" },
        yesterday: { label: "DJE" },
        morning: { label: "MËNGJES" },
        noon: { label: "MESDITË" },
        afternoon: { label: "PASDITE" },
        evening: { label: "MBRËMJE" }
    },

    ar: {
        title: "التخطيط / الوقت",
        numbers: "الأرقام",
        days: "أيام<br>الأسبوع",
        months: "الأشهر",
        dayParts: "أوقات<br>اليوم",
        date: "التاريخ",
        dateDayTitle: "أي يوم؟",
        dateMonthTitle: "أي شهر؟",
        dateYearTitle: "أي سنة؟",
        dateClear: "مسح",
        dateValidate: "تأكيد",
        dateSpeak: "🔊 نطق",
        numbersTitle: "الأرقام",
        daysTitle: "أيام الأسبوع",
        monthsTitle: "الأشهر",
        dayPartsTitle: "أوقات اليوم",
        deleteNumber: "⌫ مسح",
        clearNumber: "🗑️ مسح الكل",
        speakNumber: "🔊 نطق",
        back: "رجوع",
        today: { label: "اليوم" },
        tomorrow: { label: "غدًا" },
        yesterday: { label: "أمس" },
        morning: { label: "الصباح" },
        noon: { label: "الظهر" },
        afternoon: { label: "بعد الظهر" },
        evening: { label: "المساء" }
    },

    bs: {
        title: "Planiranje / Vrijeme",
        numbers: "BROJEVI",
        days: "DANI U<br>SEDMICI",
        months: "MJESECI",
        dayParts: "DIJELOVI<br>DANA",
        date: "DATUM",
        dateDayTitle: "Koji dan?",
        dateMonthTitle: "Koji mjesec?",
        dateYearTitle: "Koja godina?",
        dateClear: "OBRIŠI",
        dateValidate: "POTVRDI",
        dateSpeak: "🔊 IZGOVORI",
        numbersTitle: "Brojevi",
        daysTitle: "Dani u sedmici",
        monthsTitle: "Mjeseci",
        dayPartsTitle: "Dijelovi dana",
        deleteNumber: "⌫ OBRIŠI",
        clearNumber: "🗑️ OBRIŠI SVE",
        speakNumber: "🔊 IZGOVORI",
        back: "← NAZAD",
        today: { label: "DANAS" },
        tomorrow: { label: "SUTRA" },
        yesterday: { label: "JUČER" },
        morning: { label: "JUTRO" },
        noon: { label: "PODNE" },
        afternoon: { label: "POSLIJEPODNE" },
        evening: { label: "VEČER" }
    },

    tr: {
        title: "Planlama / Zaman",
        numbers: "SAYILAR",
        days: "HAFTANIN<br>GÜNLERİ",
        months: "AYLAR",
        dayParts: "GÜNÜN<br>SAATLERİ",
        date: "TARİH",
        dateDayTitle: "Hangi gün?",
        dateMonthTitle: "Hangi ay?",
        dateYearTitle: "Hangi yıl?",
        dateClear: "SİL",
        dateValidate: "ONAYLA",
        dateSpeak: "🔊 SÖYLE",
        numbersTitle: "Sayılar",
        daysTitle: "Haftanın günleri",
        monthsTitle: "Aylar",
        dayPartsTitle: "Günün bölümleri",
        deleteNumber: "⌫ SİL",
        clearNumber: "🗑️ TÜMÜNÜ SİL",
        speakNumber: "🔊 SÖYLE",
        back: "← GERİ",
        today: { label: "BUGÜN" },
        tomorrow: { label: "YARIN" },
        yesterday: { label: "DÜN" },
        morning: { label: "SABAH" },
        noon: { label: "ÖĞLE" },
        afternoon: { label: "ÖĞLEDEN SONRA" },
        evening: { label: "AKŞAM" }
    },

    uk: {
        title: "Планування / Час",
        numbers: "ЧИСЛА",
        days: "ДНІ<br>ТИЖНЯ",
        months: "МІСЯЦІ",
        dayParts: "ЧАСТИНИ<br>ДОБИ",
        date: "ДАТА",
        dateDayTitle: "Який день?",
        dateMonthTitle: "Який місяць?",
        dateYearTitle: "Який рік?",
        dateClear: "ОЧИСТИТИ",
        dateValidate: "ПІДТВЕРДИТИ",
        dateSpeak: "🔊 СКАЗАТИ",
        numbersTitle: "Числа",
        daysTitle: "Дні тижня",
        monthsTitle: "Місяці",
        dayPartsTitle: "Частини доби",
        deleteNumber: "⌫ ВИДАЛИТИ",
        clearNumber: "🗑️ ОЧИСТИТИ ВСЕ",
        speakNumber: "🔊 СКАЗАТИ",
        back: "← НАЗАД",
        today: { label: "СЬОГОДНІ" },
        tomorrow: { label: "ЗАВТРА" },
        yesterday: { label: "ВЧОРА" },
        morning: { label: "РАНОК" },
        noon: { label: "ПОЛУДЕНЬ" },
        afternoon: { label: "ПІСЛЯ ОБІДУ" },
        evening: { label: "ВЕЧІР" }
    },

    ru: {
        title: "Планирование / Время",
        numbers: "ЧИСЛА",
        days: "ДНИ<br>НЕДЕЛИ",
        months: "МЕСЯЦЫ",
        dayParts: "ВРЕМЯ<br>СУТОК",
        date: "ДАТА",
        dateDayTitle: "Какой день?",
        dateMonthTitle: "Какой месяц?",
        dateYearTitle: "Какой год?",
        dateClear: "ОЧИСТИТЬ",
        dateValidate: "ПОДТВЕРДИТЬ",
        dateSpeak: "🔊 ПРОИЗНЕСТИ",
        numbersTitle: "Числа",
        daysTitle: "Дни недели",
        monthsTitle: "Месяцы",
        dayPartsTitle: "Время суток",
        deleteNumber: "⌫ УДАЛИТЬ",
        clearNumber: "🗑️ ОЧИСТИТЬ ВСЁ",
        speakNumber: "🔊 ПРОИЗНЕСТИ",
        back: "← НАЗАД",
        today: { label: "СЕГОДНЯ" },
        tomorrow: { label: "ЗАВТРА" },
        yesterday: { label: "ВЧЕРА" },
        morning: { label: "УТРО" },
        noon: { label: "ПОЛДЕНЬ" },
        afternoon: { label: "ПОСЛЕ ОБЕДА" },
        evening: { label: "ВЕЧЕР" }
    }

});

/* =========================================
   PLANNING / TEMPS — LANGUES 3.1
   ÉTAPE 2 : JOURS DE LA SEMAINE
   ========================================= */

Object.assign(PLANNING_TRANSLATIONS.sq, {
    monday:    { label: "E HËNË" },
    tuesday:   { label: "E MARTË" },
    wednesday: { label: "E MËRKURË" },
    thursday:  { label: "E ENJTE" },
    friday:    { label: "E PREMTE" },
    saturday:  { label: "E SHTUNË" },
    sunday:    { label: "E DIEL" }
});

Object.assign(PLANNING_TRANSLATIONS.ar, {
    monday:    { label: "الاثنين" },
    tuesday:   { label: "الثلاثاء" },
    wednesday: { label: "الأربعاء" },
    thursday:  { label: "الخميس" },
    friday:    { label: "الجمعة" },
    saturday:  { label: "السبت" },
    sunday:    { label: "الأحد" }
});

Object.assign(PLANNING_TRANSLATIONS.bs, {
    monday:    { label: "PONEDJELJAK" },
    tuesday:   { label: "UTORAK" },
    wednesday: { label: "SRIJEDA" },
    thursday:  { label: "ČETVRTAK" },
    friday:    { label: "PETAK" },
    saturday:  { label: "SUBOTA" },
    sunday:    { label: "NEDJELJA" }
});

Object.assign(PLANNING_TRANSLATIONS.tr, {
    monday:    { label: "PAZARTESİ" },
    tuesday:   { label: "SALI" },
    wednesday: { label: "ÇARŞAMBA" },
    thursday:  { label: "PERŞEMBE" },
    friday:    { label: "CUMA" },
    saturday:  { label: "CUMARTESİ" },
    sunday:    { label: "PAZAR" }
});

Object.assign(PLANNING_TRANSLATIONS.uk, {
    monday:    { label: "ПОНЕДІЛОК" },
    tuesday:   { label: "ВІВТОРОК" },
    wednesday: { label: "СЕРЕДА" },
    thursday:  { label: "ЧЕТВЕР" },
    friday:    { label: "П'ЯТНИЦЯ" },
    saturday:  { label: "СУБОТА" },
    sunday:    { label: "НЕДІЛЯ" }
});

Object.assign(PLANNING_TRANSLATIONS.ru, {
    monday:    { label: "ПОНЕДЕЛЬНИК" },
    tuesday:   { label: "ВТОРНИК" },
    wednesday: { label: "СРЕДА" },
    thursday:  { label: "ЧЕТВЕРГ" },
    friday:    { label: "ПЯТНИЦА" },
    saturday:  { label: "СУББОТА" },
    sunday:    { label: "ВОСКРЕСЕНЬЕ" }
});

/* =========================================
   PLANNING / TEMPS — LANGUES 3.1
   ÉTAPE 3 : MOIS DE L'ANNÉE
   ========================================= */

Object.assign(PLANNING_TRANSLATIONS.sq, {
    january:   { label: "JANAR" },
    february:  { label: "SHKURT" },
    march:     { label: "MARS" },
    april:     { label: "PRILL" },
    may:       { label: "MAJ" },
    june:      { label: "QERSHOR" },
    july:      { label: "KORRIK" },
    august:    { label: "GUSHT" },
    september: { label: "SHTATOR" },
    october:   { label: "TETOR" },
    november:  { label: "NËNTOR" },
    december:  { label: "DHJETOR" }
});

Object.assign(PLANNING_TRANSLATIONS.ar, {
    january:   { label: "يناير" },
    february:  { label: "فبراير" },
    march:     { label: "مارس" },
    april:     { label: "أبريل" },
    may:       { label: "مايو" },
    june:      { label: "يونيو" },
    july:      { label: "يوليو" },
    august:    { label: "أغسطس" },
    september: { label: "سبتمبر" },
    october:   { label: "أكتوبر" },
    november:  { label: "نوفمبر" },
    december:  { label: "ديسمبر" }
});

Object.assign(PLANNING_TRANSLATIONS.bs, {
    january:   { label: "JANUAR" },
    february:  { label: "FEBRUAR" },
    march:     { label: "MART" },
    april:     { label: "APRIL" },
    may:       { label: "MAJ" },
    june:      { label: "JUNI" },
    july:      { label: "JULI" },
    august:    { label: "AUGUST" },
    september: { label: "SEPTEMBAR" },
    october:   { label: "OKTOBAR" },
    november:  { label: "NOVEMBAR" },
    december:  { label: "DECEMBAR" }
});

Object.assign(PLANNING_TRANSLATIONS.tr, {
    january:   { label: "OCAK" },
    february:  { label: "ŞUBAT" },
    march:     { label: "MART" },
    april:     { label: "NİSAN" },
    may:       { label: "MAYIS" },
    june:      { label: "HAZİRAN" },
    july:      { label: "TEMMUZ" },
    august:    { label: "AĞUSTOS" },
    september: { label: "EYLÜL" },
    october:   { label: "EKİM" },
    november:  { label: "KASIM" },
    december:  { label: "ARALIK" }
});

Object.assign(PLANNING_TRANSLATIONS.uk, {
    january:   { label: "СІЧЕНЬ" },
    february:  { label: "ЛЮТИЙ" },
    march:     { label: "БЕРЕЗЕНЬ" },
    april:     { label: "КВІТЕНЬ" },
    may:       { label: "ТРАВЕНЬ" },
    june:      { label: "ЧЕРВЕНЬ" },
    july:      { label: "ЛИПЕНЬ" },
    august:    { label: "СЕРПЕНЬ" },
    september: { label: "ВЕРЕСЕНЬ" },
    october:   { label: "ЖОВТЕНЬ" },
    november:  { label: "ЛИСТОПАД" },
    december:  { label: "ГРУДЕНЬ" }
});

Object.assign(PLANNING_TRANSLATIONS.ru, {
    january:   { label: "ЯНВАРЬ" },
    february:  { label: "ФЕВРАЛЬ" },
    march:     { label: "МАРТ" },
    april:     { label: "АПРЕЛЬ" },
    may:       { label: "МАЙ" },
    june:      { label: "ИЮНЬ" },
    july:      { label: "ИЮЛЬ" },
    august:    { label: "АВГУСТ" },
    september: { label: "СЕНТЯБРЬ" },
    october:   { label: "ОКТЯБРЬ" },
    november:  { label: "НОЯБРЬ" },
    december:  { label: "ДЕКАБРЬ" }
});

	const HYGIENE_TRANSLATIONS = {

		fr: {

			title: "Besoins quotidiens",

			change: {
				label: "ÊTRE CHANGÉ",
				speech: "Besoin d’être changé"
			},

			urinate: {
				label: "URINER",
				speech: "Besoin d’uriner"
			},

			stool: {
				label: "ALLER À<br>LA SELLE",
				speech: "Besoin d’aller à la selle"
			},	

			hungry: {
				label: "J'AI FAIM",
				speech: "J’ai faim"
			},

			thirsty: {
				label: "J'AI SOIF",
				speech: "J’ai soif"
			},

			shower: {
				label: "LAVER MON<br>CORPS",
				speech: "Je voudrais laver mon corps"
			},

			teeth: {
				label: "BROSSER<br>MES DENTS",
				speech: "Je voudrais me brosser les dents"
			},

			face: {
				label: "ME LAVER<br>LE VISAGE",
				speech: "Je voudrais me laver le visage"
			},

			shave: {
				label: "ME RASER",
				speech: "Je voudrais me raser"
			},

			comb: {
				label: "ME COIFFER",
				speech: "Je voudrais me coiffer"
			},

			glasses: {
				label: "LUNETTES",
				speech: "Je voudrais mes lunettes"
			},

			hearingAid: {
				label: "APPAREIL<br>AUDITIF",
				speech: "Je voudrais mon appareil auditif"
			},

			dentures: {
				label: "DENTIER",
				speech: "Je voudrais mon dentier"
			},

			tshirt: {
				label: "T-SHIRT",
				speech: "Je voudrais mon t-shirt"
			},

			pants: {
				label: "PANTALON",
				speech: "Je voudrais mon pantalon"
			},

			sweater: {
				label: "PULL",
				speech: "Je voudrais mon pull"
			},

			shoes: {
				label: "CHAUSSURES",
				speech: "Je voudrais mes chaussures"
			}

		},


		en: {

			title: "Daily living",

			change: {
				label: "NEED TO<br>BE CHANGED",
				speech: "I need to be changed"
			},

			urinate: {
				label: "NEED TO<br>URINATE",
				speech: "I need to urinate"
			},

			stool: {
				label: "NEED A<br>BOWEL MOVEMENT",
				speech: "I need to have a bowel movement"
			},

			hungry: {
				label: "I'M HUNGRY",
				speech: "I'm hungry"
			},

			thirsty: {
				label: "I'M THIRSTY",
				speech: "I'm thirsty"
			},

			shower: {
				label: "WASH MY<br>BODY",
				speech: "I would like to wash my body"
			},

			teeth: {
				label: "BRUSH<br>MY TEETH",
				speech: "I would like to brush my teeth"
			},

			face: {
				label: "WASH<br>MY FACE",
				speech: "I would like to wash my face"
			},

			shave: {
				label: "SHAVE",
				speech: "I would like to shave"
			},

			comb: {
				label: "COMB<br>MY HAIR",
				speech: "I would like to comb my hair"
			},

			glasses: {
				label: "GLASSES",
				speech: "I would like my glasses"
			},

			hearingAid: {
				label: "HEARING<br>AID",
				speech: "I would like my hearing aid"
			},

			dentures: {
				label: "DENTURES",
				speech: "I would like my dentures"
			},

			tshirt: {
				label: "T-SHIRT",
				speech: "I would like my T-shirt"
			},

			pants: {
				label: "PANTS",
				speech: "I would like my pants"
			},

			sweater: {
				label: "SWEATER",
				speech: "I would like my sweater"
			},

			shoes: {
				label: "SHOES",
				speech: "I would like my shoes"
			}

		},


		de: {

			title: "Alltag",

			change: {
				label: "MUSS<br>GEWECHSELT WERDEN",
				speech: "Ich muss gewechselt werden"
			},

			urinate: {
				label: "MUSS<br>WASSER LASSEN",
				speech: "Ich muss Wasser lassen"
			},

			stool: {
				label: "MUSS ZUR<br>TOILETTE",
				speech: "Ich muss Stuhlgang haben"
			},

			hungry: {
				label: "ICH HABE HUNGER",
				speech: "Ich habe Hunger"
			},

			thirsty: {
				label: "ICH HABE DURST",
				speech: "Ich habe Durst"
			},

			shower: {
				label: "MEINEN KÖRPER<br>WASCHEN",
				speech: "Ich möchte meinen Körper waschen"
			},

			teeth: {
				label: "ZÄHNE<br>PUTZEN",
				speech: "Ich möchte meine Zähne putzen"
			},

			face: {
				label: "GESICHT<br>WASCHEN",
				speech: "Ich möchte mein Gesicht waschen"
			},

			shave: {
				label: "RASIEREN",
				speech: "Ich möchte mich rasieren"
			},

			comb: {
				label: "HAARE<br>KÄMMEN",
				speech: "Ich möchte meine Haare kämmen"
			},

			glasses: {
				label: "BRILLE",
				speech: "Ich möchte meine Brille"
			},

			hearingAid: {
				label: "HÖRGERÄT",
				speech: "Ich möchte mein Hörgerät"
			},

			dentures: {
				label: "ZAHNPROTHESE",
				speech: "Ich möchte meine Zahnprothese"
			},

			tshirt: {
				label: "T-SHIRT",
				speech: "Ich möchte mein T-Shirt"
			},

			pants: {
				label: "HOSE",
				speech: "Ich möchte meine Hose"
			},

			sweater: {
				label: "PULLOVER",
				speech: "Ich möchte meinen Pullover"
			},

			shoes: {
				label: "SCHUHE",
				speech: "Ich möchte meine Schuhe"
			}

		},


		it: {

			title: "Vita quotidiana",

			change: {
				label: "HO BISOGNO<br>DI ESSERE CAMBIATO",
				speech: "Ho bisogno di essere cambiato"
			},

			urinate: {
				label: "HO BISOGNO<br>DI URINARE",
				speech: "Ho bisogno di urinare"
			},

			stool: {
				label: "HO BISOGNO<br>DI ANDARE DI CORPO",
				speech: "Ho bisogno di andare di corpo"
			},

			hungry: {
				label: "HO FAME",
				speech: "Ho fame"
			},

			thirsty: {
				label: "HO SETE",
				speech: "Ho sete"
			},

			shower: {
				label: "LAVARE IL<br>MIO CORPO",
				speech: "Vorrei lavare il mio corpo"
			},

			teeth: {
				label: "LAVARMI<br>I DENTI",
				speech: "Vorrei lavarmi i denti"
			},

			face: {
				label: "LAVARMI<br>IL VISO",
				speech: "Vorrei lavarmi il viso"
			},

			shave: {
				label: "FARMI<br>LA BARBA",
				speech: "Vorrei farmi la barba"
			},

			comb: {
				label: "PETTINARMI",
				speech: "Vorrei pettinarmi"
			},

			glasses: {
				label: "OCCHIALI",
				speech: "Vorrei i miei occhiali"
			},

			hearingAid: {
				label: "APPARECCHIO<br>ACUSTICO",
				speech: "Vorrei il mio apparecchio acustico"
			},

			dentures: {
				label: "DENTIERA",
				speech: "Vorrei la mia dentiera"
			},

			tshirt: {
				label: "T-SHIRT",
				speech: "Vorrei la mia maglietta"
			},

			pants: {
				label: "PANTALONI",
				speech: "Vorrei i miei pantaloni"
			},

			sweater: {
				label: "MAGLIONE",
				speech: "Vorrei il mio maglione"
			},

			shoes: {
				label: "SCARPE",
				speech: "Vorrei le mie scarpe"
			}

		},


		es: {

			title: "Vida diaria",

			change: {
				label: "NECESITO<br>QUE ME CAMBIEN"
			},

			urinate: {
				label: "NECESITO<br>ORINAR"
			},

			stool: {
				label: "NECESITO<br>DEFECAR"
			},

			hungry: {
				label: "TENGO HAMBRE"
			},

			thirsty: {
				label: "TENGO SED"
			},

			shower: {
				label: "LAVARME<br>EL CUERPO"
			},

			teeth: {
				label: "CEPILLARME<br>LOS DIENTES"
			},

			face: {
				label: "LAVARME<br>LA CARA"
			},

			shave: {
				label: "AFEITARME"
			},

			comb: {
				label: "PEINARME"
			},

			glasses: {
				label: "GAFAS"
			},

			hearingAid: {
				label: "AUDÍFONO"
			},

			dentures: {
				label: "DENTADURA"
			},

			tshirt: {
				label: "CAMISETA"
			},

			pants: {
				label: "PANTALÓN"
			},

			sweater: {
				label: "JERSEY"
			},

			shoes: {
				label: "ZAPATOS"
			}

		},


		pt: {

			title: "Vida quotidiana",

			change: {
				label: "PRECISO<br>QUE ME MUDEM"
			},

			urinate: {
				label: "PRECISO<br>DE URINAR"
			},

			stool: {
				label: "PRECISO<br>DE EVACUAR"
			},

			hungry: {
				label: "TENHO FOME"
			},

			thirsty: {
				label: "TENHO SEDE"
			},

			shower: {
				label: "LAVAR O<br>MEU CORPO"
			},

			teeth: {
				label: "LAVAR<br>OS DENTES"
			},

			face: {
				label: "LAVAR<br>O ROSTO"
			},

			shave: {
				label: "FAZER<br>A BARBA"
			},

			comb: {
				label: "PENTEAR-ME"
			},

			glasses: {
				label: "ÓCULOS"
			},

			hearingAid: {
				label: "APARELHO<br>AUDITIVO"
			},

			dentures: {
				label: "DENTADURA"
			},

			tshirt: {
				label: "T-SHIRT"
			},

			pants: {
				label: "CALÇAS"
			},

			sweater: {
				label: "CAMISOLA"
			},

			shoes: {
				label: "SAPATOS"
			}

		}

	};

/* =========================================
   VIE QUOTIDIENNE — LANGUES 3.1
   ========================================= */

Object.assign(HYGIENE_TRANSLATIONS, {

    sq: {
        title: "Jeta e përditshme",
        change: { label: "KAM NEVOJË<br>TË MË NDËRRONI" },
        urinate: { label: "DUHET TË<br>URINOJ" },
        stool: { label: "DUHET TË<br>DEFEKOJ" },
        hungry: { label: "KAM URI" },
        thirsty: { label: "KAM ETJE" },
        shower: { label: "TË LAJ<br>TRUPIN" },
        teeth: { label: "DUA TË LAJ<br>DHËMBËT" },
        face: { label: "DUA TË LAJ<br>FYTYRËN" },
        shave: { label: "DUA TË RRUHEM" },
        comb: { label: "DUA TË<br>KRIH FLOKËT" },
        glasses: { label: "SYZET" },
        hearingAid: { label: "APARATI<br>I DËGJIMIT" },
        dentures: { label: "PROTEZA<br>E DHËMBËVE" },
        tshirt: { label: "BLUZË" },
        pants: { label: "PANTALLONA" },
        sweater: { label: "TRIKO" },
        shoes: { label: "KËPUCË" }
    },

    ar: {
        title: "الحياة اليومية",
        change: { label: "أحتاج إلى<br>تغيير الحفاض" },
        urinate: { label: "أحتاج إلى<br>التبول" },
        stool: { label: "أحتاج إلى<br>التبرز" },
        hungry: { label: "أنا جائع" },
        thirsty: { label: "أنا عطشان" },
        shower: { label: "غسل جسمي" },
        teeth: { label: "أريد تنظيف<br>أسناني" },
        face: { label: "أريد غسل<br>وجهي" },
        shave: { label: "أريد الحلاقة" },
        comb: { label: "أريد تمشيط<br>شعري" },
        glasses: { label: "نظارتي" },
        hearingAid: { label: "سماعتي الطبية" },
        dentures: { label: "طقم الأسنان" },
        tshirt: { label: "قميص" },
        pants: { label: "بنطال" },
        sweater: { label: "سترة صوفية" },
        shoes: { label: "حذائي" }
    },

    bs: {
        title: "Svakodnevne potrebe",
        change: { label: "TREBA MI<br>PROMJENA PELENE" },
        urinate: { label: "MORAM MOKRITI" },
        stool: { label: "MORAM NA<br>VELIKU NUŽDU" },
        hungry: { label: "GLADAN SAM" },
        thirsty: { label: "ŽEDAN SAM" },
        shower: { label: "OPRATI<br>TIJELO" },
        teeth: { label: "OPRATI ZUBE" },
        face: { label: "UMITI LICE" },
        shave: { label: "OBRIJATI SE" },
        comb: { label: "POČEŠLJATI SE" },
        glasses: { label: "NAOČALE" },
        hearingAid: { label: "SLUŠNI APARAT" },
        dentures: { label: "ZUBNA PROTEZA" },
        tshirt: { label: "MAJICA" },
        pants: { label: "HLAČE" },
        sweater: { label: "DŽEMPER" },
        shoes: { label: "CIPELE" }
    },

    tr: {
        title: "Günlük yaşam",
        change: { label: "ALTIMI<br>DEĞİŞTİRİN" },
        urinate: { label: "İDRAR YAPMAM<br>GEREKİYOR" },
        stool: { label: "BÜYÜK TUVALETE<br>ÇIKMAM GEREKİYOR" },
        hungry: { label: "ACIKTIM" },
        thirsty: { label: "SUSADIM" },
        shower: { label: "VÜCUDUMU<br>YIKAMAK" },
        teeth: { label: "DİŞLERİMİ<br>FIRÇALAMAK" },
        face: { label: "YÜZÜMÜ<br>YIKAMAK" },
        shave: { label: "TIRAŞ OLMAK" },
        comb: { label: "SAÇLARIMI<br>TARAMAK" },
        glasses: { label: "GÖZLÜĞÜM" },
        hearingAid: { label: "İŞİTME CİHAZIM" },
        dentures: { label: "TAKMA DİŞLERİM" },
        tshirt: { label: "TİŞÖRT" },
        pants: { label: "PANTOLON" },
        sweater: { label: "KAZAK" },
        shoes: { label: "AYAKKABI" }
    },

    uk: {
        title: "Повсякденне життя",
        change: { label: "МЕНІ ПОТРІБНО<br>ЗМІНИТИ ПІДГУЗОК" },
        urinate: { label: "МЕНІ ТРЕБА<br>ПОМОЧИТИСЯ" },
        stool: { label: "МЕНІ ТРЕБА<br>В ТУАЛЕТ ПО-ВЕЛИКОМУ" },
        hungry: { label: "Я ХОЧУ ЇСТИ" },
        thirsty: { label: "Я ХОЧУ ПИТИ" },
        shower: { label: "ПОМИТИ<br>ТІЛО" },
        teeth: { label: "ПОЧИСТИТИ<br>ЗУБИ" },
        face: { label: "ВМИТИ<br>ОБЛИЧЧЯ" },
        shave: { label: "ПОГОЛИТИСЯ" },
        comb: { label: "РОЗЧЕСАТИ<br>ВОЛОССЯ" },
        glasses: { label: "ОКУЛЯРИ" },
        hearingAid: { label: "СЛУХОВИЙ<br>АПАРАТ" },
        dentures: { label: "ЗУБНИЙ ПРОТЕЗ" },
        tshirt: { label: "ФУТБОЛКА" },
        pants: { label: "ШТАНИ" },
        sweater: { label: "СВЕТР" },
        shoes: { label: "ВЗУТТЯ" }
    },

    ru: {
        title: "Повседневная жизнь",
        change: { label: "МНЕ НУЖНО<br>СМЕНИТЬ ПОДГУЗНИК" },
        urinate: { label: "МНЕ НУЖНО<br>ПОМОЧИТЬСЯ" },
        stool: { label: "МНЕ НУЖНО<br>В ТУАЛЕТ ПО-БОЛЬШОМУ" },
        hungry: { label: "Я ХОЧУ ЕСТЬ" },
        thirsty: { label: "Я ХОЧУ ПИТЬ" },
        shower: { label: "ВЫМЫТЬ<br>ТЕЛО" },
        teeth: { label: "ПОЧИСТИТЬ<br>ЗУБЫ" },
        face: { label: "УМЫТЬ<br>ЛИЦО" },
        shave: { label: "ПОБРИТЬСЯ" },
        comb: { label: "ПРИЧЕСАТЬСЯ" },
        glasses: { label: "ОЧКИ" },
        hearingAid: { label: "СЛУХОВОЙ<br>АППАРАТ" },
        dentures: { label: "ЗУБНОЙ ПРОТЕЗ" },
        tshirt: { label: "ФУТБОЛКА" },
        pants: { label: "БРЮКИ" },
        sweater: { label: "СВИТЕР" },
        shoes: { label: "ОБУВЬ" }
    }


});

// =========================================
// MANTEAU — TRADUCTIONS
// =========================================

Object.entries({

	fr: {
		label: "MANTEAU",
		speech: "Je voudrais mon manteau"
	},

	en: {
		label: "COAT",
		speech: "I would like my coat"
	},

	de: {
		label: "MANTEL",
		speech: "Ich möchte meinen Mantel"
	},

	it: {
		label: "CAPPOTTO",
		speech: "Vorrei il mio cappotto"
	},

	es: {
		label: "ABRIGO"
	},

	pt: {
		label: "CASACO"
	},

	sq: {
		label: "PALLTO"
	},

	ar: {
		label: "معطف"
	},

	bs: {
		label: "KAPUT"
	},

	tr: {
		label: "PALTO"
	},

	uk: {
		label: "ПАЛЬТО"
	},

	ru: {
		label: "ПАЛЬТО"
	}

}).forEach(function(entry) {

	HYGIENE_TRANSLATIONS[entry[0]].coat = entry[1];

});

	const HYGIENE_PICTOGRAMS = {
		change: "pictogrammes/changezmoi.jpg",
		urinate: "pictogrammes/uriner.jpg",
		stool: "pictogrammes/selle.jpg",
		hungry: "pictogrammes/manger.jpg",
		thirsty: "pictogrammes/boire.jpg",
		shower: "pictogrammes/douche.jpg",
		teeth: "pictogrammes/brosserdents.jpg",
		face: "pictogrammes/laverface.jpg",
		shave: "pictogrammes/raser.jpg",
		comb: "pictogrammes/coiffer.jpg",
		glasses: "pictogrammes/lunettes.jpg",
		hearingAid: "pictogrammes/sonotone.jpg",
		dentures: "pictogrammes/dentier.jpg",
		tshirt: "pictogrammes/tshirt.jpg",
		pants: "pictogrammes/pantalons.jpg",
		sweater: "pictogrammes/pullover.jpg",
		shoes: "pictogrammes/chaussures.jpg"
	};

	/* =========================================
	   ÉMOTIONS — TRADUCTIONS
	   ========================================= */

	const EMOTION_TRANSLATIONS = {

		fr: {

			title: "Émotions",

			afraid: {
				label: "J'AI PEUR",
				speech: "J’ai peur"
			},

			sad: {
				label: "JE SUIS<br>TRISTE",
				speech: "Je suis triste"
			},

			angry: {
				label: "JE SUIS<br>EN COLÈRE",
				speech: "Je suis en colère"
			},

			fedUp: {
				label: "J'EN AI<br>MARRE",
				speech: "J’en ai marre"
			},

			discouraged: {
				label: "JE SUIS<br>DÉCOURAGÉ",
				speech: "Je suis découragé"
			},

			lonely: {
				label: "JE ME SENS<br>SEUL",
				speech: "Je me sens seul"
			},

			tired: {
				label: "JE SUIS<br>FATIGUÉ",
				speech: "Je suis fatigué"
			},

			bored: {
				label: "JE M'ENNUIE",
				speech: "Je m’ennuie"
			},

			happy: {
				label: "JE SUIS<br>CONTENT",
				speech: "Je suis content"
			},

			better: {
				label: "JE ME SENS<br>MIEUX",
				speech: "Je me sens mieux"
			},

			stay: {
				label: "RESTEZ<br>AVEC MOI",
				speech: "Restez un peu avec moi, s’il vous plaît"
			},

			alone: {
				label: "JE VEUX<br>ÊTRE SEUL",
				speech: "Je voudrais être seul un moment"
			},

			noTalk: {
				label: "PAS ENVIE<br>DE PARLER",
				speech: "Je n’ai pas envie de parler maintenant"
			}
		},


		en: {

			title: "Emotions",

			afraid: {
				label: "I'M AFRAID",
				speech: "I'm afraid"
			},

			sad: {
				label: "I'M<br>SAD",
				speech: "I'm sad"
			},

			angry: {
				label: "I'M<br>ANGRY",
				speech: "I'm angry"
			},

			fedUp: {
				label: "I'VE HAD<br>ENOUGH",
				speech: "I've had enough"
			},

			discouraged: {
				label: "I FEEL<br>DISCOURAGED",
				speech: "I feel discouraged"
			},

			lonely: {
				label: "I FEEL<br>LONELY",
				speech: "I feel lonely"
			},

			tired: {
				label: "I'M<br>TIRED",
				speech: "I'm tired"
			},

			bored: {
				label: "I'M BORED",
				speech: "I'm bored"
			},

			happy: {
				label: "I'M<br>HAPPY",
				speech: "I'm happy"
			},

			better: {
				label: "I FEEL<br>BETTER",
				speech: "I feel better"
			},

			stay: {
				label: "STAY<br>WITH ME",
				speech: "Please stay with me for a while"
			},

			alone: {
				label: "I WANT TO<br>BE ALONE",
				speech: "I would like to be alone for a while"
			},

			noTalk: {
				label: "I DON'T WANT<br>TO TALK",
				speech: "I don't want to talk right now"
			}
		},


		de: {

			title: "Gefühle",

			afraid: {
				label: "ICH HABE ANGST",
				speech: "Ich habe Angst"
			},

			sad: {
				label: "ICH BIN<br>TRAURIG",
				speech: "Ich bin traurig"
			},

			angry: {
				label: "ICH BIN<br>WÜTEND",
				speech: "Ich bin wütend"
			},

			fedUp: {
				label: "ICH HABE<br>GENUG",
				speech: "Ich habe genug"
			},

			discouraged: {
				label: "ICH BIN<br>ENTMUTIGT",
				speech: "Ich bin entmutigt"
			},

			lonely: {
				label: "ICH FÜHLE MICH<br>ALLEIN",
				speech: "Ich fühle mich allein"
			},

			tired: {
				label: "ICH BIN<br>MÜDE",
				speech: "Ich bin müde"
			},

			bored: {
				label: "MIR IST<br>LANGWEILIG",
				speech: "Mir ist langweilig"
			},

			happy: {
				label: "ICH BIN<br>FROH",
				speech: "Ich bin froh"
			},

			better: {
				label: "MIR GEHT ES<br>BESSER",
				speech: "Mir geht es besser"
			},

			stay: {
				label: "BLEIBEN SIE<br>BEI MIR",
				speech: "Bitte bleiben Sie noch etwas bei mir"
			},

			alone: {
				label: "ICH MÖCHTE<br>ALLEIN SEIN",
				speech: "Ich möchte eine Weile allein sein"
			},

			noTalk: {
				label: "ICH MÖCHTE<br>NICHT REDEN",
				speech: "Ich möchte jetzt nicht reden"
			}
		},


		it: {

			title: "Emozioni",

			afraid: {
				label: "HO PAURA",
				speech: "Ho paura"
			},

			sad: {
				label: "SONO<br>TRISTE",
				speech: "Sono triste"
			},

			angry: {
				label: "SONO<br>ARRABBIATO",
				speech: "Sono arrabbiato"
			},

			fedUp: {
				label: "NON NE POSSO<br>PIÙ",
				speech: "Non ne posso più"
			},

			discouraged: {
				label: "SONO<br>SCORAGGIATO",
				speech: "Sono scoraggiato"
			},

			lonely: {
				label: "MI SENTO<br>SOLO",
				speech: "Mi sento solo"
			},

			tired: {
				label: "SONO<br>STANCO",
				speech: "Sono stanco"
			},

			bored: {
				label: "MI ANNOIO",
				speech: "Mi annoio"
			},

			happy: {
				label: "SONO<br>CONTENTO",
				speech: "Sono contento"
			},

			better: {
				label: "MI SENTO<br>MEGLIO",
				speech: "Mi sento meglio"
			},

			stay: {
				label: "RESTI<br>CON ME",
				speech: "Rimanga un po’ con me, per favore"
			},

			alone: {
				label: "VOGLIO STARE<br>DA SOLO",
				speech: "Vorrei stare da solo per un po’"
			},

			noTalk: {
				label: "NON VOGLIO<br>PARLARE",
				speech: "Non voglio parlare adesso"
			}
		},


		es: {

			title: "Emociones",

			afraid: {
				label: "TENGO MIEDO"
			},

			sad: {
				label: "ESTOY<br>TRISTE"
			},

			angry: {
				label: "ESTOY<br>ENFADADO/A"
			},

			fedUp: {
				label: "ESTOY<br>HARTO/A"
			},

			discouraged: {
				label: "ESTOY<br>DESANIMADO/A"
			},

			lonely: {
				label: "ME SIENTO<br>SOLO/A"
			},

			tired: {
				label: "ESTOY<br>CANSADO/A"
			},

			bored: {
				label: "ME ABURRO"
			},

			happy: {
				label: "ESTOY<br>CONTENTO/A"
			},

			better: {
				label: "ME SIENTO<br>MEJOR"
			},

			stay: {
				label: "QUÉDESE<br>CONMIGO"
			},

			alone: {
				label: "QUIERO ESTAR<br>SOLO/A"
			},

			noTalk: {
				label: "NO QUIERO<br>HABLAR"
			}
		},


		pt: {

			title: "Emoções",

			afraid: {
				label: "TENHO MEDO"
			},

			sad: {
				label: "ESTOU<br>TRISTE"
			},

			angry: {
				label: "ESTOU<br>ZANGADO/A"
			},

			fedUp: {
				label: "ESTOU<br>FARTO/A"
			},

			discouraged: {
				label: "ESTOU<br>DESANIMADO/A"
			},

			lonely: {
				label: "SINTO-ME<br>SOZINHO/A"
			},

			tired: {
				label: "ESTOU<br>CANSADO/A"
			},

			bored: {
				label: "ESTOU<br>ABORRECIDO/A"
			},

			happy: {
				label: "ESTOU<br>CONTENTE"
			},

			better: {
				label: "SINTO-ME<br>MELHOR"
			},

			stay: {
				label: "FIQUE<br>COMIGO"
			},

			alone: {
				label: "QUERO FICAR<br>SOZINHO/A"
			},

			noTalk: {
				label: "NÃO QUERO<br>FALAR"
			}
		}

	};

/* =========================================
   ÉMOTIONS — NOUVELLES LANGUES 3.1
   ========================================= */

Object.assign(EMOTION_TRANSLATIONS, {

    sq: {
        title: "Emocionet",
        afraid: { label: "KAM FRIKË" },
        sad: { label: "JAM I/E<br>TRISHTUAR" },
        angry: { label: "JAM I/E<br>ZEMËRUAR" },
        fedUp: { label: "NUK DUROJ MË" },
        discouraged: { label: "JAM I/E<br>DEKURAJUAR" },
        lonely: { label: "NDIHEM VETËM" },
        tired: { label: "JAM I/E LODHUR" },
        bored: { label: "PO MËRZITEM" },
        happy: { label: "JAM I/E LUMTUR" },
        better: { label: "NDIHEM MË MIRË" },
        stay: { label: "QËNDRONI<br>ME MUA" },
        alone: { label: "DUA TË JEM<br>VETËM" },
        noTalk: { label: "NUK DUA<br>TË FLAS" }
    },

    ar: {
        title: "المشاعر",
        afraid: { label: "أشعر بالخوف" },
        sad: { label: "أشعر بالحزن" },
        angry: { label: "أشعر بالغضب" },
        fedUp: { label: "لقد سئمت" },
        discouraged: { label: "أشعر بالإحباط" },
        lonely: { label: "أشعر بالوحدة" },
        tired: { label: "أشعر بالتعب" },
        bored: { label: "أشعر بالملل" },
        happy: { label: "أشعر بالسعادة" },
        better: { label: "أشعر بتحسن" },
        stay: { label: "ابقوا معي" },
        alone: { label: "أريد أن أبقى<br>وحدي" },
        noTalk: { label: "لا أريد<br>التحدث" }
    },

    bs: {
        title: "Emocije",
        afraid: { label: "STRAH ME JE" },
        sad: { label: "TUŽAN/TUŽNA<br>SAM" },
        angry: { label: "LJUT/LJUTA<br>SAM" },
        fedUp: { label: "DOSTA MI JE" },
        discouraged: { label: "OBESHRABREN/A<br>SAM" },
        lonely: { label: "OSJEĆAM SE<br>USAMLJENO" },
        tired: { label: "UMORAN/UMORNA<br>SAM" },
        bored: { label: "DOSADNO MI JE" },
        happy: { label: "SRETAN/SRETNA<br>SAM" },
        better: { label: "BOLJE MI JE" },
        stay: { label: "OSTANITE<br>SA MNOM" },
        alone: { label: "ŽELIM BITI<br>SAM/SAMA" },
        noTalk: { label: "NE ŽELIM<br>RAZGOVARATI" }
    },

    tr: {
        title: "Duygular",
        afraid: { label: "KORKUYORUM" },
        sad: { label: "ÜZGÜNÜM" },
        angry: { label: "SİNİRLİYİM" },
        fedUp: { label: "ARTIK<br>DAYANAMIYORUM" },
        discouraged: { label: "MORALİM BOZUK" },
        lonely: { label: "YALNIZ<br>HİSSEDİYORUM" },
        tired: { label: "YORGUNUM" },
        bored: { label: "CANIM SIKILIYOR" },
        happy: { label: "MUTLUYUM" },
        better: { label: "DAHA İYİ<br>HİSSEDİYORUM" },
        stay: { label: "YANIMDA KALIN" },
        alone: { label: "YALNIZ KALMAK<br>İSTİYORUM" },
        noTalk: { label: "KONUŞMAK<br>İSTEMİYORUM" }
    },

    uk: {
        title: "Емоції",
        afraid: { label: "МЕНІ СТРАШНО" },
        sad: { label: "МЕНІ СУМНО" },
        angry: { label: "Я ЗЛЮСЯ" },
        fedUp: { label: "МЕНІ ВСЕ<br>НАБРИДЛО" },
        discouraged: { label: "Я ВІДЧУВАЮ<br>ЗНЕВІРУ" },
        lonely: { label: "МЕНІ САМОТНЬО" },
        tired: { label: "Я ВІДЧУВАЮ<br>ВТОМУ" },
        bored: { label: "МЕНІ НУДНО" },
        happy: { label: "Я РАДІЮ" },
        better: { label: "МЕНІ КРАЩЕ" },
        stay: { label: "ПОБУДЬТЕ<br>ЗІ МНОЮ" },
        alone: { label: "ХОЧУ ПОБУТИ<br>НА САМОТІ" },
        noTalk: { label: "НЕ ХОЧУ<br>РОЗМОВЛЯТИ" }
    },

    ru: {
        title: "Эмоции",
        afraid: { label: "МНЕ СТРАШНО" },
        sad: { label: "МНЕ ГРУСТНО" },
        angry: { label: "Я ЗЛЮСЬ" },
        fedUp: { label: "МНЕ ВСЁ НАДОЕЛО" },
        discouraged: { label: "Я ПРИУНЫЛ(А)" },
        lonely: { label: "МНЕ ОДИНОКО" },
        tired: { label: "Я УСТАЛ(А)" },
        bored: { label: "МНЕ СКУЧНО" },
        happy: { label: "Я РАДУЮСЬ" },
        better: { label: "МНЕ ЛУЧШЕ" },
        stay: { label: "ПОБУДЬТЕ<br>СО МНОЙ" },
        alone: { label: "ХОЧУ ПОБЫТЬ<br>ОДИН/ОДНА" },
        noTalk: { label: "НЕ ХОЧУ<br>РАЗГОВАРИВАТЬ" }
    }

});

	const EMOTION_PICTOGRAMS = {
		afraid: "pictogrammes/peur.jpg",
		sad: "pictogrammes/triste.jpg",
		angry: "pictogrammes/colère.jpg",
		fedUp: "pictogrammes/marre.jpg",
		discouraged: "pictogrammes/découragé.jpg",
		lonely: "pictogrammes/seul.jpg",
		tired: "pictogrammes/fatigué.jpg",
		bored: "pictogrammes/ennui.jpg",
		happy: "pictogrammes/content.jpg",
		better: "pictogrammes/mieux.jpg",
		stay: "pictogrammes/restez.jpg",
		alone: "pictogrammes/partez.jpg",
		noTalk: "pictogrammes/pasparler.jpg"
	};

	/* =========================================
	   QUESTIONS MÉDECIN — TRADUCTIONS
	   ========================================= */

	const QUESTIONS_TRANSLATIONS = {

		fr: {

			title: "Questions",

			whatHappened: {
				label: "QU'EST-CE QUI<br>M'EST ARRIVÉ ?",
				speech: "Qu’est-ce qui m’est arrivé ?"
			},

			injuries: {
				label: "QUELLES SONT<br>MES BLESSURES ?",
				speech: "Quelles sont exactement mes blessures ?"
			},

			improving: {
				label: "EST-CE QUE<br>JE VAIS MIEUX ?",
				speech: "Est-ce que mon état s’améliore ?"
			},

			concern: {
				label: "QU'EST-CE QUI<br>VOUS INQUIÈTE ?",
				speech: "Est-ce que quelque chose vous inquiète encore ?"
			},

			nextGoal: {
				label: "QUELS SONT<br>MES OBJECTIFS ?",
				speech: "Quels sont mes objectifs ?"
			},

			exams: {
				label: "QUELS EXAMENS<br>VAIS-JE AVOIR ?",
				speech: "Quels examens vais-je avoir ?"
			},

			resultsWhen: {
				label: "QUAND AURAI-JE<br>LES RÉSULTATS ?",
				speech: "Quand aurai-je les résultats ?"
			},

			resultsMeaning: {
				label: "QUE MONTRENT<br>LES RÉSULTATS ?",
				speech: "Que montrent les résultats ?"
			},

			speakWhen: {
				label: "QUAND POURRAI-JE<br>PARLER ?",
				speech: "Quand pourrai-je parler de nouveau ?"
			},

			speakNormally: {
				label: "POURRAI-JE PARLER<br>NORMALEMENT ?",
				speech: "Est-ce que je pourrai parler normalement ?"
			},

			tracheostomyHowLong: {
				label: "COMBIEN DE TEMPS<br>LA TRACHÉOTOMIE ?",
				speech: "Combien de temps vais-je garder la trachéotomie ?"
			},

			eatWhen: {
				label: "QUAND POURRAI-JE<br>MANGER ?",
				speech: "Quand pourrai-je manger normalement ?"
			},

			standWhen: {
				label: "QUAND POURRAI-JE<br>ME LEVER ?",
				speech: "Quand pourrai-je me lever ?"
			},

			walkWhen: {
				label: "QUAND POURRAI-JE<br>MARCHER ?",
				speech: "Quand pourrai-je marcher ?"
			},

			rehabilitation: {
				label: "AURAI-JE BESOIN<br>DE RÉÉDUCATION ?",
				speech: "Est-ce que je vais avoir besoin de rééducation ?"
			},

			leaveICU: {
				label: "QUAND QUITTERAI-JE<br>LES SOINS INTENSIFS ?",
				speech: "Quand pourrai-je quitter les soins intensifs ?"
			},

			leaveHospital: {
				label: "QUAND QUITTERAI-JE<br>L'HÔPITAL ?",
				speech: "Quand pourrai-je quitter l’hôpital ?"
			},

			goHome: {
				label: "QUAND POURRAI-JE<br>RENTRER CHEZ MOI ?",
				speech: "Quand pourrai-je rentrer chez moi ?"
			},

			improveBeforeHome: {
				label: "QUE FAUT-IL ENCORE<br>AMÉLIORER ?",
				speech: "Qu’est-ce qui doit encore s’améliorer avant que je puisse rentrer ?"
			},

			explainNext: {
				label: "EXPLIQUEZ-MOI<br>LA SUITE",
				speech: "Pouvez-vous m’expliquer la suite ?"
			}
		},


		en: {

			title: "Questions",

			whatHappened: {
				label: "WHAT HAPPENED<br>TO ME?",
				speech: "What happened to me?"
			},

			injuries: {
				label: "WHAT ARE<br>MY INJURIES?",
				speech: "What exactly are my injuries?"
			},

			improving: {
				label: "AM I<br>GETTING BETTER?",
				speech: "Is my condition improving?"
			},

			concern: {
				label: "WHAT ARE YOU<br>STILL CONCERNED ABOUT?",
				speech: "Is there anything you are still concerned about?"
			},

			nextGoal: {
				label: "WHAT ARE<br>MY GOALS?",
				speech: "What are my goals?"
			},

			exams: {
				label: "WHAT TESTS<br>WILL I HAVE?",
				speech: "What tests will I have?"
			},

			resultsWhen: {
				label: "WHEN WILL I GET<br>THE RESULTS?",
				speech: "When will I get the results?"
			},

			resultsMeaning: {
				label: "WHAT DO THE<br>RESULTS SHOW?",
				speech: "What do the results show?"
			},

			speakWhen: {
				label: "WHEN WILL I<br>SPEAK AGAIN?",
				speech: "When will I be able to speak again?"
			},

			speakNormally: {
				label: "WILL I SPEAK<br>NORMALLY?",
				speech: "Will I be able to speak normally?"
			},

			tracheostomyHowLong: {
				label: "HOW LONG WILL I<br>KEEP THE TRACHEOSTOMY?",
				speech: "How long will I need the tracheostomy?"
			},

			eatWhen: {
				label: "WHEN CAN I<br>EAT NORMALLY?",
				speech: "When will I be able to eat normally?"
			},

			standWhen: {
				label: "WHEN CAN I<br>GET UP?",
				speech: "When will I be able to get up?"
			},

			walkWhen: {
				label: "WHEN CAN I<br>WALK?",
				speech: "When will I be able to walk?"
			},

			rehabilitation: {
				label: "WILL I NEED<br>REHABILITATION?",
				speech: "Will I need rehabilitation?"
			},

			leaveICU: {
				label: "WHEN CAN I LEAVE<br>INTENSIVE CARE?",
				speech: "When will I be able to leave intensive care?"
			},

			leaveHospital: {
				label: "WHEN CAN I LEAVE<br>THE HOSPITAL?",
				speech: "When will I be able to leave the hospital?"
			},

			goHome: {
				label: "WHEN CAN I<br>GO HOME?",
				speech: "When will I be able to go home?"
			},

			improveBeforeHome: {
				label: "WHAT STILL NEEDS<br>TO IMPROVE?",
				speech: "What still needs to improve before I can go home?"
			},

			explainNext: {
				label: "EXPLAIN<br>WHAT COMES NEXT",
				speech: "Can you explain what happens next?"
			}
		},


		de: {

			title: "Fragen",

			whatHappened: {
				label: "WAS IST MIR<br>PASSIERT?",
				speech: "Was ist mir passiert?"
			},

			injuries: {
				label: "WELCHE VERLETZUNGEN<br>HABE ICH?",
				speech: "Welche Verletzungen habe ich genau?"
			},

			improving: {
				label: "WIRD MEIN ZUSTAND<br>BESSER?",
				speech: "Verbessert sich mein Zustand?"
			},

			concern: {
				label: "WAS MACHT IHNEN<br>NOCH SORGEN?",
				speech: "Gibt es noch etwas, das Ihnen Sorgen macht?"
			},

			nextGoal: {
				label: "WAS SIND<br>MEINE ZIELE?",
				speech: "Was sind meine Ziele?"
			},

			exams: {
				label: "WELCHE UNTERSUCHUNGEN<br>BEKOMME ICH?",
				speech: "Welche Untersuchungen werde ich bekommen?"
			},

			resultsWhen: {
				label: "WANN BEKOMME ICH<br>DIE ERGEBNISSE?",
				speech: "Wann bekomme ich die Ergebnisse?"
			},

			resultsMeaning: {
				label: "WAS ZEIGEN<br>DIE ERGEBNISSE?",
				speech: "Was zeigen die Ergebnisse?"
			},

			speakWhen: {
				label: "WANN KANN ICH<br>WIEDER SPRECHEN?",
				speech: "Wann kann ich wieder sprechen?"
			},

			speakNormally: {
				label: "WERDE ICH NORMAL<br>SPRECHEN KÖNNEN?",
				speech: "Werde ich wieder normal sprechen können?"
			},

			tracheostomyHowLong: {
				label: "WIE LANGE NOCH<br>DIE TRACHEOSTOMIE?",
				speech: "Wie lange werde ich die Tracheostomie noch brauchen?"
			},

			eatWhen: {
				label: "WANN KANN ICH<br>WIEDER NORMAL ESSEN?",
				speech: "Wann kann ich wieder normal essen?"
			},

			standWhen: {
				label: "WANN KANN ICH<br>AUFSTEHEN?",
				speech: "Wann kann ich wieder aufstehen?"
			},

			walkWhen: {
				label: "WANN KANN ICH<br>GEHEN?",
				speech: "Wann kann ich wieder gehen?"
			},

			rehabilitation: {
				label: "BRAUCHE ICH<br>REHABILITATION?",
				speech: "Werde ich eine Rehabilitation brauchen?"
			},

			leaveICU: {
				label: "WANN KANN ICH DIE<br>INTENSIVSTATION VERLASSEN?",
				speech: "Wann kann ich die Intensivstation verlassen?"
			},

			leaveHospital: {
				label: "WANN KANN ICH DAS<br>KRANKENHAUS VERLASSEN?",
				speech: "Wann kann ich das Krankenhaus verlassen?"
			},

			goHome: {
				label: "WANN KANN ICH<br>NACH HAUSE?",
				speech: "Wann kann ich nach Hause?"
			},

			improveBeforeHome: {
				label: "WAS MUSS SICH NOCH<br>VERBESSERN?",
				speech: "Was muss sich noch verbessern, bevor ich nach Hause kann?"
			},

			explainNext: {
				label: "ERKLÄREN SIE MIR<br>WIE ES WEITERGEHT",
				speech: "Können Sie mir erklären, wie es weitergeht?"
			}
		},


		it: {

			title: "Domande",

			whatHappened: {
				label: "COSA MI È<br>SUCCESSO?",
				speech: "Cosa mi è successo?"
			},

			injuries: {
				label: "QUALI SONO<br>LE MIE LESIONI?",
				speech: "Quali sono esattamente le mie lesioni?"
			},

			improving: {
				label: "STO<br>MIGLIORANDO?",
				speech: "Le mie condizioni stanno migliorando?"
			},

			concern: {
				label: "COSA LA PREOCCUPA<br>ANCORA?",
				speech: "C’è ancora qualcosa che la preoccupa?"
			},

			nextGoal: {
				label: "QUALI SONO<br>I MIEI OBIETTIVI?",
				speech: "Quali sono i miei obiettivi?"
			},

			exams: {
				label: "QUALI ESAMI<br>DOVRÒ FARE?",
				speech: "Quali esami dovrò fare?"
			},

			resultsWhen: {
				label: "QUANDO AVRÒ<br>I RISULTATI?",
				speech: "Quando avrò i risultati?"
			},

			resultsMeaning: {
				label: "COSA MOSTRANO<br>I RISULTATI?",
				speech: "Cosa mostrano i risultati?"
			},

			speakWhen: {
				label: "QUANDO POTRÒ<br>PARLARE?",
				speech: "Quando potrò parlare di nuovo?"
			},

			speakNormally: {
				label: "POTRÒ PARLARE<br>NORMALMENTE?",
				speech: "Potrò parlare normalmente?"
			},

			tracheostomyHowLong: {
				label: "PER QUANTO TEMPO<br>LA TRACHEOSTOMIA?",
				speech: "Per quanto tempo dovrò tenere la tracheostomia?"
			},

			eatWhen: {
				label: "QUANDO POTRÒ<br>MANGIARE?",
				speech: "Quando potrò mangiare normalmente?"
			},

			standWhen: {
				label: "QUANDO POTRÒ<br>ALZARMI?",
				speech: "Quando potrò alzarmi?"
			},

			walkWhen: {
				label: "QUANDO POTRÒ<br>CAMMINARE?",
				speech: "Quando potrò camminare?"
			},

			rehabilitation: {
				label: "AVRÒ BISOGNO<br>DI RIABILITAZIONE?",
				speech: "Avrò bisogno di riabilitazione?"
			},

			leaveICU: {
				label: "QUANDO POTRÒ LASCIARE<br>LA TERAPIA INTENSIVA?",
				speech: "Quando potrò lasciare la terapia intensiva?"
			},

			leaveHospital: {
				label: "QUANDO POTRÒ LASCIARE<br>L'OSPEDALE?",
				speech: "Quando potrò lasciare l’ospedale?"
			},

			goHome: {
				label: "QUANDO POTRÒ<br>TORNARE A CASA?",
				speech: "Quando potrò tornare a casa?"
			},

			improveBeforeHome: {
				label: "COSA DEVE ANCORA<br>MIGLIORARE?",
				speech: "Cosa deve ancora migliorare prima che io possa tornare a casa?"
			},

			explainNext: {
				label: "MI SPIEGHI<br>COSA SUCCEDE DOPO",
				speech: "Può spiegarmi cosa succederà dopo?"
			}
		},


		es: {

			title: "Preguntas",

			whatHappened: {
				label: "¿QUÉ ME<br>HA PASADO?"
			},

			injuries: {
				label: "¿CUÁLES SON<br>MIS LESIONES?"
			},

			improving: {
				label: "¿ESTOY<br>MEJORANDO?"
			},

			concern: {
				label: "¿QUÉ LE<br>PREOCUPA?"
			},

			nextGoal: {
				label: "¿CUÁLES SON<br>MIS OBJETIVOS?"
			},

			exams: {
				label: "¿QUÉ PRUEBAS<br>ME HARÁN?"
			},

			resultsWhen: {
				label: "¿CUÁNDO TENDRÉ<br>LOS RESULTADOS?"
			},

			resultsMeaning: {
				label: "¿QUÉ MUESTRAN<br>LOS RESULTADOS?"
			},

			speakWhen: {
				label: "¿CUÁNDO PODRÉ<br>VOLVER A HABLAR?"
			},

			speakNormally: {
				label: "¿PODRÉ HABLAR<br>NORMALMENTE?"
			},

			tracheostomyHowLong: {
				label: "¿CUÁNTO TIEMPO<br>LA TRAQUEOSTOMÍA?"
			},

			eatWhen: {
				label: "¿CUÁNDO PODRÉ<br>COMER?"
			},

			standWhen: {
				label: "¿CUÁNDO PODRÉ<br>LEVANTARME?"
			},

			walkWhen: {
				label: "¿CUÁNDO PODRÉ<br>CAMINAR?"
			},

			rehabilitation: {
				label: "¿NECESITARÉ<br>REHABILITACIÓN?"
			},

			leaveICU: {
				label: "¿CUÁNDO SALDRÉ DE<br>CUIDADOS INTENSIVOS?"
			},

			leaveHospital: {
				label: "¿CUÁNDO PODRÉ<br>SALIR DEL HOSPITAL?"
			},

			goHome: {
				label: "¿CUÁNDO PODRÉ<br>VOLVER A CASA?"
			},

			improveBeforeHome: {
				label: "¿QUÉ DEBE<br>MEJORAR TODAVÍA?"
			},

			explainNext: {
				label: "EXPLÍQUEME<br>QUÉ PASARÁ DESPUÉS"
			}
		},


		pt: {

			title: "Perguntas",

			whatHappened: {
				label: "O QUE ME<br>ACONTECEU?"
			},

			injuries: {
				label: "QUAIS SÃO<br>AS MINHAS LESÕES?"
			},

			improving: {
				label: "ESTOU A<br>MELHORAR?"
			},

			concern: {
				label: "O QUE AINDA<br>O PREOCUPA?"
			},

			nextGoal: {
				label: "QUAIS SÃO<br>OS MEUS OBJETIVOS?"
			},

			exams: {
				label: "QUE EXAMES<br>VOU FAZER?"
			},

			resultsWhen: {
				label: "QUANDO TEREI<br>OS RESULTADOS?"
			},

			resultsMeaning: {
				label: "O QUE MOSTRAM<br>OS RESULTADOS?"
			},

			speakWhen: {
				label: "QUANDO PODEREI<br>VOLTAR A FALAR?"
			},

			speakNormally: {
				label: "PODEREI FALAR<br>NORMALMENTE?"
			},

			tracheostomyHowLong: {
				label: "QUANTO TEMPO<br>COM A TRAQUEOSTOMIA?"
			},

			eatWhen: {
				label: "QUANDO PODEREI<br>COMER?"
			},

			standWhen: {
				label: "QUANDO PODEREI<br>LEVANTAR-ME?"
			},

			walkWhen: {
				label: "QUANDO PODEREI<br>CAMINHAR?"
			},

			rehabilitation: {
				label: "VOU PRECISAR<br>DE REABILITAÇÃO?"
			},

			leaveICU: {
				label: "QUANDO PODEREI SAIR<br>DOS CUIDADOS INTENSIVOS?"
			},

			leaveHospital: {
				label: "QUANDO PODEREI<br>SAIR DO HOSPITAL?"
			},

			goHome: {
				label: "QUANDO PODEREI<br>VOLTAR PARA CASA?"
			},

			improveBeforeHome: {
				label: "O QUE AINDA<br>PRECISA DE MELHORAR?"
			},

			explainNext: {
				label: "EXPLIQUE-ME<br>O QUE VAI ACONTECER"
			}
		}

	};

/* =========================================
   QUESTIONS MÉDECIN — LANGUES 3.1
   ========================================= */

Object.assign(QUESTIONS_TRANSLATIONS, {

    sq: {
        title: "Pyetje për mjekun",
        whatHappened: { label: "ÇFARË MË<br>KA NDODHUR?" },
        injuries: { label: "CILAT JANË<br>DËMTIMET E MIA?" },
        improving: { label: "A PO<br>PËRMIRËSOHEM?" },
        concern: { label: "ÇFARË JU<br>SHQETËSON ENDE?" },
        nextGoal: { label: "CILAT JANË<br>OBJEKTIVAT E MIA?" },
        exams: { label: "ÇFARË EKZAMINIMESH<br>DO TË KEM?" },
        resultsWhen: { label: "KUR DO T'I MARR<br>REZULTATET?" },
        resultsMeaning: { label: "ÇFARË TREGOJNË<br>REZULTATET?" },
        speakWhen: { label: "KUR DO TË MUND<br>TË FLAS PËRSËRI?" },
        speakNormally: { label: "A DO TË FLAS<br>NORMALISHT?" },
        tracheostomyHowLong: { label: "SA KOHË DO TA MBAJ<br>TRAKEOSTOMINË?" },
        eatWhen: { label: "KUR DO TË MUND<br>TË HA?" },
        standWhen: { label: "KUR DO TË MUND<br>TË NGIHEM?" },
        walkWhen: { label: "KUR DO TË MUND<br>TË EC?" },
        rehabilitation: { label: "A DO TË MË DUHET<br>REHABILITIM?" },
        leaveICU: { label: "KUR DO TË DAL NGA<br>KUJDESI INTENSIV?" },
        leaveHospital: { label: "KUR DO TË DAL<br>NGA SPITALI?" },
        goHome: { label: "KUR MUND TË<br>KTHEHEM NË SHTËPI?" },
        improveBeforeHome: { label: "ÇFARË DUHET ENDE<br>TË PËRMIRËSOHET?" },
        explainNext: { label: "MË SHPJEGONI<br>ÇFARË VIJON" }
    },

    ar: {
        title: "أسئلة للطبيب",
        whatHappened: { label: "ماذا حدث لي؟" },
        injuries: { label: "ما هي إصاباتي؟" },
        improving: { label: "هل تتحسن حالتي؟" },
        concern: { label: "ما الذي لا يزال<br>يقلقكم؟" },
        nextGoal: { label: "ما هي أهداف<br>علاجي؟" },
        exams: { label: "ما الفحوصات<br>التي سأخضع لها؟" },
        resultsWhen: { label: "متى سأحصل<br>على النتائج؟" },
        resultsMeaning: { label: "ماذا تظهر<br>النتائج؟" },
        speakWhen: { label: "متى سأتمكن<br>من الكلام مجددًا؟" },
        speakNormally: { label: "هل سأتمكن من<br>الكلام بشكل طبيعي؟" },
        tracheostomyHowLong: { label: "كم من الوقت سأحتاج<br>إلى فغر القصبة الهوائية؟" },
        eatWhen: { label: "متى سأتمكن<br>من الأكل؟" },
        standWhen: { label: "متى سأتمكن<br>من النهوض؟" },
        walkWhen: { label: "متى سأتمكن<br>من المشي؟" },
        rehabilitation: { label: "هل سأحتاج إلى<br>إعادة التأهيل؟" },
        leaveICU: { label: "متى سأغادر<br>العناية المركزة؟" },
        leaveHospital: { label: "متى سأغادر<br>المستشفى؟" },
        goHome: { label: "متى يمكنني<br>العودة إلى المنزل؟" },
        improveBeforeHome: { label: "ما الذي يجب<br>أن يتحسن بعد؟" },
        explainNext: { label: "اشرحوا لي<br>ما سيحدث لاحقًا" }
    },

    bs: {
        title: "Pitanja za doktora",
        whatHappened: { label: "ŠTA MI SE<br>DOGODILO?" },
        injuries: { label: "KOJE SU MOJE<br>POVREDE?" },
        improving: { label: "DA LI SE MOJE<br>STANJE POBOLJŠAVA?" },
        concern: { label: "ŠTA VAS JOŠ<br>BRINE?" },
        nextGoal: { label: "KOJI SU MOJI<br>CILJEVI?" },
        exams: { label: "KOJE PREGLEDE<br>ĆU IMATI?" },
        resultsWhen: { label: "KADA ĆU DOBITI<br>REZULTATE?" },
        resultsMeaning: { label: "ŠTA POKAZUJU<br>NALAZI?" },
        speakWhen: { label: "KADA ĆU OPET<br>MOĆI GOVORITI?" },
        speakNormally: { label: "HOĆU LI MOĆI<br>NORMALNO GOVORITI?" },
        tracheostomyHowLong: { label: "KOLIKO DUGO ĆU<br>IMATI TRAHEOSTOMU?" },
        eatWhen: { label: "KADA ĆU MOĆI<br>JESTI?" },
        standWhen: { label: "KADA ĆU MOĆI<br>USTATI?" },
        walkWhen: { label: "KADA ĆU MOĆI<br>HODATI?" },
        rehabilitation: { label: "TREBA LI MI<br>REHABILITACIJA?" },
        leaveICU: { label: "KADA ĆU IZAĆI<br>SA INTENZIVNE NJEGE?" },
        leaveHospital: { label: "KADA ĆU IZAĆI<br>IZ BOLNICE?" },
        goHome: { label: "KADA MOGU<br>KUĆI?" },
        improveBeforeHome: { label: "ŠTA SE JOŠ MORA<br>POBOLJŠATI?" },
        explainNext: { label: "OBJASNITE MI<br>ŠTA SLIJEDI" }
    },

    tr: {
        title: "Doktora sorular",
        whatHappened: { label: "BANA NE OLDU?" },
        injuries: { label: "YARALANMALARIM<br>NELER?" },
        improving: { label: "DURUMUM<br>İYİLEŞİYOR MU?" },
        concern: { label: "SİZİ HÂLÂ NE<br>ENDİŞELENDİRİYOR?" },
        nextGoal: { label: "HEDEFLERİM<br>NELER?" },
        exams: { label: "HANGİ TETKİKLER<br>YAPILACAK?" },
        resultsWhen: { label: "SONUÇLARI NE ZAMAN<br>ALACAĞIM?" },
        resultsMeaning: { label: "SONUÇLAR<br>NE GÖSTERİYOR?" },
        speakWhen: { label: "NE ZAMAN YENİDEN<br>KONUŞABİLİRİM?" },
        speakNormally: { label: "NORMAL<br>KONUŞABİLECEK MİYİM?" },
        tracheostomyHowLong: { label: "TRAKEOSTOMİ NE KADAR<br>SÜRE KALACAK?" },
        eatWhen: { label: "NE ZAMAN<br>YİYEBİLİRİM?" },
        standWhen: { label: "NE ZAMAN AYAĞA<br>KALKABİLİRİM?" },
        walkWhen: { label: "NE ZAMAN<br>YÜRÜYEBİLİRİM?" },
        rehabilitation: { label: "REHABİLİTASYON<br>GEREKECEK Mİ?" },
        leaveICU: { label: "YOĞUN BAKIMDAN<br>NE ZAMAN ÇIKACAĞIM?" },
        leaveHospital: { label: "HASTANEDEN NE ZAMAN<br>ÇIKACAĞIM?" },
        goHome: { label: "EVE NE ZAMAN<br>DÖNEBİLİRİM?" },
        improveBeforeHome: { label: "EVE DÖNMEDEN ÖNCE<br>NE DÜZELMELİ?" },
        explainNext: { label: "SONRA NE OLACAĞINI<br>AÇIKLAYIN" }
    },

    uk: {
        title: "Запитання лікарю",
        whatHappened: { label: "ЩО ЗІ МНОЮ<br>СТАЛОСЯ?" },
        injuries: { label: "ЯКІ У МЕНЕ<br>ТРАВМИ?" },
        improving: { label: "ЧИ ПОКРАЩУЄТЬСЯ<br>МІЙ СТАН?" },
        concern: { label: "ЩО ВАС ІЩЕ<br>НЕПОКОЇТЬ?" },
        nextGoal: { label: "ЯКІ МОЇ<br>ЦІЛІ?" },
        exams: { label: "ЯКІ ОБСТЕЖЕННЯ<br>МЕНІ ПРОВЕДУТЬ?" },
        resultsWhen: { label: "КОЛИ БУДУТЬ<br>РЕЗУЛЬТАТИ?" },
        resultsMeaning: { label: "ЩО ПОКАЗУЮТЬ<br>РЕЗУЛЬТАТИ?" },
        speakWhen: { label: "КОЛИ Я ЗМОЖУ<br>ЗНОВУ ГОВОРИТИ?" },
        speakNormally: { label: "ЧИ ЗМОЖУ Я<br>НОРМАЛЬНО ГОВОРИТИ?" },
        tracheostomyHowLong: { label: "ЯК ДОВГО МЕНІ БУДЕ<br>ПОТРІБНА ТРАХЕОСТОМА?" },
        eatWhen: { label: "КОЛИ Я ЗМОЖУ<br>ЇСТИ?" },
        standWhen: { label: "КОЛИ Я ЗМОЖУ<br>ВСТАТИ?" },
        walkWhen: { label: "КОЛИ Я ЗМОЖУ<br>ХОДИТИ?" },
        rehabilitation: { label: "ЧИ ПОТРІБНА МЕНІ<br>РЕАБІЛІТАЦІЯ?" },
        leaveICU: { label: "КОЛИ Я ЗМОЖУ ВИЙТИ<br>З РЕАНІМАЦІЇ?" },
        leaveHospital: { label: "КОЛИ МЕНЕ<br>ВИПИШУТЬ?" },
        goHome: { label: "КОЛИ Я ЗМОЖУ<br>ПОВЕРНУТИСЯ ДОДОМУ?" },
        improveBeforeHome: { label: "ЩО ЩЕ МАЄ<br>ПОКРАЩИТИСЯ?" },
        explainNext: { label: "ПОЯСНІТЬ, ЩО<br>БУДЕ ДАЛІ" }
    },

    ru: {
        title: "Вопросы врачу",
        whatHappened: { label: "ЧТО СО МНОЙ<br>СЛУЧИЛОСЬ?" },
        injuries: { label: "КАКИЕ У МЕНЯ<br>ТРАВМЫ?" },
        improving: { label: "УЛУЧШАЕТСЯ ЛИ<br>МОЁ СОСТОЯНИЕ?" },
        concern: { label: "ЧТО ВАС ЕЩЁ<br>БЕСПОКОИТ?" },
        nextGoal: { label: "КАКИЕ У МЕНЯ<br>ЦЕЛИ?" },
        exams: { label: "КАКИЕ ОБСЛЕДОВАНИЯ<br>МНЕ ПРЕДСТОЯТ?" },
        resultsWhen: { label: "КОГДА БУДУТ<br>РЕЗУЛЬТАТЫ?" },
        resultsMeaning: { label: "ЧТО ПОКАЗЫВАЮТ<br>РЕЗУЛЬТАТЫ?" },
        speakWhen: { label: "КОГДА Я СМОГУ<br>СНОВА ГОВОРИТЬ?" },
        speakNormally: { label: "СМОГУ ЛИ Я<br>НОРМАЛЬНО ГОВОРИТЬ?" },
        tracheostomyHowLong: { label: "КАК ДОЛГО МНЕ БУДЕТ<br>НУЖНА ТРАХЕОСТОМА?" },
        eatWhen: { label: "КОГДА Я СМОГУ<br>ЕСТЬ?" },
        standWhen: { label: "КОГДА Я СМОГУ<br>ВСТАТЬ?" },
        walkWhen: { label: "КОГДА Я СМОГУ<br>ХОДИТЬ?" },
        rehabilitation: { label: "НУЖНА ЛИ МНЕ<br>РЕАБИЛИТАЦИЯ?" },
        leaveICU: { label: "КОГДА Я СМОГУ ПОКИНУТЬ<br>РЕАНИМАЦИЮ?" },
        leaveHospital: { label: "КОГДА МЕНЯ<br>ВЫПИШУТ?" },
        goHome: { label: "КОГДА Я СМОГУ<br>ВЕРНУТЬСЯ ДОМОЙ?" },
        improveBeforeHome: { label: "ЧТО ЕЩЁ ДОЛЖНО<br>УЛУЧШИТЬСЯ?" },
        explainNext: { label: "ОБЪЯСНИТЕ, ЧТО<br>БУДЕТ ДАЛЬШЕ" }
    }

});

	/* =========================================
	   MA CHAMBRE / ENVIRONNEMENT — TRADUCTIONS
	   ========================================= */

	const ENVIRONMENT_TRANSLATIONS = {

		fr: {

			title: "Ma chambre",

			closeDoor: {
				label: "FERMEZ<br>LA PORTE",
				speech: "Fermez la porte, s’il vous plaît"
			},

			openDoor: {
				label: "OUVREZ<br>LA PORTE",
				speech: "Ouvrez la porte, s’il vous plaît"
			},

			closeCurtains: {
				label: "FERMEZ<br>LES RIDEAUX",
				speech: "Fermez les rideaux, s’il vous plaît"
			},

			openCurtains: {
				label: "OUVREZ<br>LES RIDEAUX",
				speech: "Ouvrez les rideaux, s’il vous plaît"
			},

			lightOn: {
				label: "ALLUMEZ<br>LA LUMIÈRE",
				speech: "Allumez la lumière, s’il vous plaît"
			},

			lightOff: {
				label: "ÉTEIGNEZ<br>LA LUMIÈRE",
				speech: "Éteignez la lumière, s’il vous plaît"
			},

			noise: {
				label: "TROP<br>DE BRUIT",
				speech: "Il y a trop de bruit"
			},

			openWindow: {
				label: "OUVREZ<br>LA FENÊTRE",
				speech: "Ouvrez la fenêtre, s’il vous plaît"
			},

			closeWindow: {
				label: "FERMEZ<br>LA FENÊTRE",
				speech: "Fermez la fenêtre, s’il vous plaît"
			},

			television: {
				label: "TÉLÉVISION",
				speech: "Je voudrais regarder la télévision"
			},

			music: {
				label: "MUSIQUE",
				speech: "Je voudrais écouter de la musique"
			},

			phone: {
				label: "AVOIR MON<br>TÉLÉPHONE",
				speech: "Je voudrais avoir mon téléphone"
			},

			rechargePhone: {
				label: "RECHARGER MON<br>TÉLÉPHONE",
				speech: "Rechargez mon téléphone, s’il vous plaît"
			},

			sleep: {
				label: "JE VEUX<br>DORMIR",
				speech: "Je voudrais dormir"
			}

		},

		en: {

			title: "My room",

			closeDoor: {
				label: "CLOSE<br>THE DOOR",
				speech: "Please close the door"
			},

			openDoor: {
				label: "OPEN<br>THE DOOR",
				speech: "Please open the door"
			},

			closeCurtains: {
				label: "CLOSE<br>THE CURTAINS",
				speech: "Please close the curtains"
			},

			openCurtains: {
				label: "OPEN<br>THE CURTAINS",
				speech: "Please open the curtains"
			},

			lightOn: {
				label: "TURN ON<br>THE LIGHT",
				speech: "Please turn on the light"
			},

			lightOff: {
				label: "TURN OFF<br>THE LIGHT",
				speech: "Please turn off the light"
			},

			noise: {
				label: "TOO MUCH<br>NOISE",
				speech: "There is too much noise"
			},

			openWindow: {
				label: "OPEN<br>THE WINDOW",
				speech: "Please open the window"
			},

			closeWindow: {
				label: "CLOSE<br>THE WINDOW",
				speech: "Please close the window"
			},

			television: {
				label: "TELEVISION",
				speech: "I would like to watch television"
			},

			music: {
				label: "MUSIC",
				speech: "I would like to listen to music"
			},

			phone: {
				label: "MY<br>PHONE",
				speech: "I would like to have my phone"
			},

			rechargePhone: {
				label: "CHARGE<br>MY PHONE",
				speech: "Please charge my phone"
			},

			sleep: {
				label: "I WANT<br>TO SLEEP",
				speech: "I would like to sleep"
			}

		},

		de: {

			title: "Mein Zimmer",

			closeDoor: {
				label: "TÜR<br>SCHLIESSEN",
				speech: "Bitte schließen Sie die Tür"
			},

			openDoor: {
				label: "TÜR<br>ÖFFNEN",
				speech: "Bitte öffnen Sie die Tür"
			},

			closeCurtains: {
				label: "VORHÄNGE<br>SCHLIESSEN",
				speech: "Bitte schließen Sie die Vorhänge"
			},

			openCurtains: {
				label: "VORHÄNGE<br>ÖFFNEN",
				speech: "Bitte öffnen Sie die Vorhänge"
			},

			lightOn: {
				label: "LICHT<br>AN",
				speech: "Bitte machen Sie das Licht an"
			},

			lightOff: {
				label: "LICHT<br>AUS",
				speech: "Bitte machen Sie das Licht aus"
			},

			noise: {
				label: "ZU VIEL<br>LÄRM",
				speech: "Es ist zu laut"
			},

			openWindow: {
				label: "FENSTER<br>ÖFFNEN",
				speech: "Bitte öffnen Sie das Fenster"
			},

			closeWindow: {
				label: "FENSTER<br>SCHLIESSEN",
				speech: "Bitte schließen Sie das Fenster"
			},

			television: {
				label: "FERNSEHEN",
				speech: "Ich möchte fernsehen"
			},

			music: {
				label: "MUSIK",
				speech: "Ich möchte Musik hören"
			},

			phone: {
				label: "MEIN<br>HANDY",
				speech: "Ich möchte mein Handy haben"
			},

			rechargePhone: {
				label: "HANDY<br>AUFLADEN",
				speech: "Bitte laden Sie mein Handy auf"
			},

			sleep: {
				label: "ICH MÖCHTE<br>SCHLAFEN",
				speech: "Ich möchte schlafen"
			}

		},

		it: {

			title: "La mia camera",

			closeDoor: {
				label: "CHIUDETE<br>LA PORTA",
				speech: "Chiudete la porta, per favore"
			},

			openDoor: {
				label: "APRITE<br>LA PORTA",
				speech: "Aprite la porta, per favore"
			},

			closeCurtains: {
				label: "CHIUDETE<br>LE TENDE",
				speech: "Chiudete le tende, per favore"
			},

			openCurtains: {
				label: "APRITE<br>LE TENDE",
				speech: "Aprite le tende, per favore"
			},

			lightOn: {
				label: "ACCENDETE<br>LA LUCE",
				speech: "Accendete la luce, per favore"
			},

			lightOff: {
				label: "SPEGNETE<br>LA LUCE",
				speech: "Spegnete la luce, per favore"
			},

			noise: {
				label: "TROPPO<br>RUMORE",
				speech: "C’è troppo rumore"
			},

			openWindow: {
				label: "APRITE<br>LA FINESTRA",
				speech: "Aprite la finestra, per favore"
			},

			closeWindow: {
				label: "CHIUDETE<br>LA FINESTRA",
				speech: "Chiudete la finestra, per favore"
			},

			television: {
				label: "TELEVISIONE",
				speech: "Vorrei guardare la televisione"
			},

			music: {
				label: "MUSICA",
				speech: "Vorrei ascoltare della musica"
			},

			phone: {
				label: "IL MIO<br>TELEFONO",
				speech: "Vorrei avere il mio telefono"
			},

			rechargePhone: {
				label: "RICARICARE<br>IL TELEFONO",
				speech: "Ricaricate il mio telefono, per favore"
			},

			sleep: {
				label: "VOGLIO<br>DORMIRE",
				speech: "Vorrei dormire"
			}

		},

		es: {

			title: "Mi habitación",

			closeDoor: {
				label: "CIERRE<br>LA PUERTA"
			},

			openDoor: {
				label: "ABRA<br>LA PUERTA"
			},

			closeCurtains: {
				label: "CIERRE<br>LAS CORTINAS"
			},

			openCurtains: {
				label: "ABRA<br>LAS CORTINAS"
			},

			lightOn: {
				label: "ENCIENDA<br>LA LUZ"
			},

			lightOff: {
				label: "APAGUE<br>LA LUZ"
			},

			noise: {
				label: "DEMASIADO<br>RUIDO"
			},

			openWindow: {
				label: "ABRA<br>LA VENTANA"
			},

			closeWindow: {
				label: "CIERRE<br>LA VENTANA"
			},

			television: {
				label: "TELEVISIÓN"
			},

			music: {
				label: "MÚSICA"
			},

			phone: {
				label: "MI<br>TELÉFONO"
			},

			rechargePhone: {
				label: "CARGAR<br>MI TELÉFONO"
			},

			sleep: {
				label: "QUIERO<br>DORMIR"
			}

		},

		pt: {

			title: "O meu quarto",

			closeDoor: {
				label: "FECHE<br>A PORTA"
			},

			openDoor: {
				label: "ABRA<br>A PORTA"
			},

			closeCurtains: {
				label: "FECHE<br>AS CORTINAS"
			},

			openCurtains: {
				label: "ABRA<br>AS CORTINAS"
			},

			lightOn: {
				label: "ACENDA<br>A LUZ"
			},

			lightOff: {
				label: "APAGUE<br>A LUZ"
			},

			noise: {
				label: "DEMASIADO<br>BARULHO"
			},

			openWindow: {
				label: "ABRA<br>A JANELA"
			},

			closeWindow: {
				label: "FECHE<br>A JANELA"
			},

			television: {
				label: "TELEVISÃO"
			},

			music: {
				label: "MÚSICA"
			},

			phone: {
				label: "O MEU<br>TELEFONE"
			},

			rechargePhone: {
				label: "CARREGAR<br>O MEU TELEFONE"
			},

			sleep: {
				label: "QUERO<br>DORMIR"
			}

		}

	};

/* =========================================
   ENVIRONNEMENT — LANGUES 3.1
   ========================================= */

Object.assign(ENVIRONMENT_TRANSLATIONS, {

    sq: {
        title: "Dhoma ime",
        closeDoor: { label: "MBYLLNI<br>DERËN" },
        openDoor: { label: "HAPNI<br>DERËN" },
        closeCurtains: { label: "MBYLLNI<br>PERDET" },
        openCurtains: { label: "HAPNI<br>PERDET" },
        lightOn: { label: "NDIZNI<br>DRITËN" },
        lightOff: { label: "FIKNI<br>DRITËN" },
        noise: { label: "SHUMË<br>ZHURMË" },
        openWindow: { label: "HAPNI<br>DRITAREN" },
        closeWindow: { label: "MBYLLNI<br>DRITAREN" },
        television: { label: "TELEVIZOR" },
        music: { label: "MUZIKË" },
        phone: { label: "DUA<br>TELEFONIN TIM" },
        rechargePhone: { label: "KARIKONI<br>TELEFONIN TIM" },
        sleep: { label: "DUA<br>TË FLE" }
    },

    ar: {
        title: "غرفتي",
        closeDoor: { label: "أغلقوا<br>الباب" },
        openDoor: { label: "افتحوا<br>الباب" },
        closeCurtains: { label: "أغلقوا<br>الستائر" },
        openCurtains: { label: "افتحوا<br>الستائر" },
        lightOn: { label: "شغّلوا<br>الضوء" },
        lightOff: { label: "أطفئوا<br>الضوء" },
        noise: { label: "هناك ضجيج<br>كثير" },
        openWindow: { label: "افتحوا<br>النافذة" },
        closeWindow: { label: "أغلقوا<br>النافذة" },
        television: { label: "التلفاز" },
        music: { label: "الموسيقى" },
        phone: { label: "أريد<br>هاتفي" },
        rechargePhone: { label: "اشحنوا<br>هاتفي" },
        sleep: { label: "أريد<br>النوم" }
    },

    bs: {
        title: "Moja soba",
        closeDoor: { label: "ZATVORITE<br>VRATA" },
        openDoor: { label: "OTVORITE<br>VRATA" },
        closeCurtains: { label: "ZATVORITE<br>ZAVJESE" },
        openCurtains: { label: "OTVORITE<br>ZAVJESE" },
        lightOn: { label: "UPALITE<br>SVJETLO" },
        lightOff: { label: "UGASITE<br>SVJETLO" },
        noise: { label: "PREVIŠE<br>BUKE" },
        openWindow: { label: "OTVORITE<br>PROZOR" },
        closeWindow: { label: "ZATVORITE<br>PROZOR" },
        television: { label: "TELEVIZIJA" },
        music: { label: "MUZIKA" },
        phone: { label: "ŽELIM SVOJ<br>TELEFON" },
        rechargePhone: { label: "NAPUNITE<br>MOJ TELEFON" },
        sleep: { label: "ŽELIM<br>SPAVATI" }
    },

    tr: {
        title: "Odam",
        closeDoor: { label: "KAPIYI<br>KAPATIN" },
        openDoor: { label: "KAPIYI<br>AÇIN" },
        closeCurtains: { label: "PERDELERİ<br>KAPATIN" },
        openCurtains: { label: "PERDELERİ<br>AÇIN" },
        lightOn: { label: "IŞIĞI<br>AÇIN" },
        lightOff: { label: "IŞIĞI<br>KAPATIN" },
        noise: { label: "ÇOK<br>GÜRÜLTÜ VAR" },
        openWindow: { label: "PENCEREYİ<br>AÇIN" },
        closeWindow: { label: "PENCEREYİ<br>KAPATIN" },
        television: { label: "TELEVİZYON" },
        music: { label: "MÜZİK" },
        phone: { label: "TELEFONUMU<br>İSTİYORUM" },
        rechargePhone: { label: "TELEFONUMU<br>ŞARJ EDİN" },
        sleep: { label: "UYUMAK<br>İSTİYORUM" }
    },

    uk: {
        title: "Моя палата",
        closeDoor: { label: "ЗАЧИНІТЬ<br>ДВЕРІ" },
        openDoor: { label: "ВІДЧИНІТЬ<br>ДВЕРІ" },
        closeCurtains: { label: "ЗАКРИЙТЕ<br>ШТОРИ" },
        openCurtains: { label: "ВІДКРИЙТЕ<br>ШТОРИ" },
        lightOn: { label: "УВІМКНІТЬ<br>СВІТЛО" },
        lightOff: { label: "ВИМКНІТЬ<br>СВІТЛО" },
        noise: { label: "ЗАНАДТО<br>ШУМНО" },
        openWindow: { label: "ВІДЧИНІТЬ<br>ВІКНО" },
        closeWindow: { label: "ЗАЧИНІТЬ<br>ВІКНО" },
        television: { label: "ТЕЛЕВІЗОР" },
        music: { label: "МУЗИКА" },
        phone: { label: "ХОЧУ СВІЙ<br>ТЕЛЕФОН" },
        rechargePhone: { label: "ЗАРЯДІТЬ<br>МІЙ ТЕЛЕФОН" },
        sleep: { label: "ХОЧУ<br>СПАТИ" }
    },

    ru: {
        title: "Моя палата",
        closeDoor: { label: "ЗАКРОЙТЕ<br>ДВЕРЬ" },
        openDoor: { label: "ОТКРОЙТЕ<br>ДВЕРЬ" },
        closeCurtains: { label: "ЗАКРОЙТЕ<br>ШТОРЫ" },
        openCurtains: { label: "ОТКРОЙТЕ<br>ШТОРЫ" },
        lightOn: { label: "ВКЛЮЧИТЕ<br>СВЕТ" },
        lightOff: { label: "ВЫКЛЮЧИТЕ<br>СВЕТ" },
        noise: { label: "СЛИШКОМ<br>ШУМНО" },
        openWindow: { label: "ОТКРОЙТЕ<br>ОКНО" },
        closeWindow: { label: "ЗАКРОЙТЕ<br>ОКНО" },
        television: { label: "ТЕЛЕВИЗОР" },
        music: { label: "МУЗЫКА" },
        phone: { label: "ХОЧУ СВОЙ<br>ТЕЛЕФОН" },
        rechargePhone: { label: "ЗАРЯДИТЕ<br>МОЙ ТЕЛЕФОН" },
        sleep: { label: "ХОЧУ<br>СПАТЬ" }
    }

});

	const ENVIRONMENT_PICTOGRAMS = {
		closeDoor: "pictogrammes/porte-fermer.jpg",
		openDoor: "pictogrammes/porte-ouvrir.jpg",
		closeCurtains: "pictogrammes/rideaux-fermer.jpg",
		openCurtains: "pictogrammes/rideaux-ouvrir.jpg",
		lightOn: "pictogrammes/lumiere-on.jpg",
		lightOff: "pictogrammes/lumiere-off.jpg",
		noise: "pictogrammes/bruit.jpg",
		openWindow: "pictogrammes/fenetre-ouvrir.jpg",
		closeWindow: "pictogrammes/fenetre-fermer.jpg",
		television: "pictogrammes/television.jpg",
		music: "pictogrammes/musique.jpg",
		phone: "pictogrammes/telephone.jpg",
		rechargePhone: "pictogrammes/chargez.jpg",
		sleep: "pictogrammes/dormir.jpg"
	};

	/* =========================================
	   FAMILLE / AMIS — TRADUCTIONS
	   ========================================= */

	const TALK_TRANSLATIONS = {

		fr: {

			title: "Famille / Amis",

			hello: {
				label: "BONJOUR",
				speech: "Bonjour"
			},

			seeYou: {
				label: "À BIENTÔT",
				speech: "À bientôt"
			},

			happyToSee: {
				label: "JE SUIS CONTENT<br>DE TE VOIR",
				speech: "Je suis content de te voir"
			},

			missedYou: {
				label: "TU M'AS MANQUÉ",
				speech: "Tu m’as manqué"
			},

			loveYou: {
				label: "JE T'AIME",
				speech: "Je t’aime"
			},

			thankYou: {
				label: "MERCI",
				speech: "Merci"
			},

			sorry: {
				label: "DÉSOLÉ",
				speech: "Désolé"
			},

			dontWorry: {
				label: "NE T'INQUIÈTE PAS",
				speech: "Ne t’inquiète pas"
			},

			stayLonger: {
				label: "RESTE ENCORE<br>UN PEU",
				speech: "Reste encore un peu avec moi"
			},

			tellMe: {
				label: "RACONTE-MOI",
				speech: "Raconte-moi"
			},

			gettingBetter: {
				label: "ÇA VA MIEUX",
				speech: "Ça va mieux"
			},

			doingWell: {
				label: "JE VAIS BIEN",
				speech: "Je vais bien"
			},

			tiredButOkay: {
				label: "JE SUIS FATIGUÉ,<br>MAIS ÇA VA",
				speech: "Je suis fatigué, mais ça va"
			},

			dontKnow: {
				label: "JE NE SAIS PAS",
				speech: "Je ne sais pas"
			},

			asYouWant: {
				label: "COMME TU VEUX",
				speech: "Comme tu veux"
			},

			maybe: {
				label: "PEUT-ÊTRE",
				speech: "Peut-être"
			},

			changeSubject: {
				label: "CHANGEONS<br>DE SUJET",
				speech: "Changeons de sujet"
			},

			continue: {
				label: "CONTINUE",
				speech: "Continue"
			}
		},


		en: {

			title: "Family / Friends",

			hello: {
				label: "HELLO",
				speech: "Hello"
			},

			seeYou: {
				label: "SEE YOU SOON",
				speech: "See you soon"
			},

			happyToSee: {
				label: "I'M HAPPY<br>TO SEE YOU",
				speech: "I'm happy to see you"
			},

			missedYou: {
				label: "I MISSED YOU",
				speech: "I missed you"
			},

			loveYou: {
				label: "I LOVE YOU",
				speech: "I love you"
			},

			thankYou: {
				label: "THANK YOU",
				speech: "Thank you"
			},

			sorry: {
				label: "I'M SORRY",
				speech: "I'm sorry"
			},

			dontWorry: {
				label: "DON'T WORRY",
				speech: "Don't worry"
			},

			stayLonger: {
				label: "STAY A LITTLE<br>LONGER",
				speech: "Stay with me a little longer"
			},

			tellMe: {
				label: "TELL ME",
				speech: "Tell me"
			},

			gettingBetter: {
				label: "I'M GETTING<br>BETTER",
				speech: "I'm getting better"
			},

			doingWell: {
				label: "I'M DOING WELL",
				speech: "I'm doing well"
			},

			tiredButOkay: {
				label: "I'M TIRED,<br>BUT I'M OKAY",
				speech: "I'm tired, but I'm okay"
			},

			dontKnow: {
				label: "I DON'T KNOW",
				speech: "I don't know"
			},

			asYouWant: {
				label: "AS YOU WISH",
				speech: "As you wish"
			},

			maybe: {
				label: "MAYBE",
				speech: "Maybe"
			},

			changeSubject: {
				label: "LET'S CHANGE<br>THE SUBJECT",
				speech: "Let's change the subject"
			},

			continue: {
				label: "CONTINUE",
				speech: "Continue"
			}
		},


		de: {

			title: "Familie / Freunde",

			hello: {
				label: "HALLO",
				speech: "Hallo"
			},

			seeYou: {
				label: "BIS BALD",
				speech: "Bis bald"
			},

			happyToSee: {
				label: "ICH FREUE MICH,<br>DICH ZU SEHEN",
				speech: "Ich freue mich, dich zu sehen"
			},

			missedYou: {
				label: "DU HAST MIR<br>GEFEHLT",
				speech: "Du hast mir gefehlt"
			},

			loveYou: {
				label: "ICH LIEBE DICH",
				speech: "Ich liebe dich"
			},

			thankYou: {
				label: "DANKE",
				speech: "Danke"
			},

			sorry: {
				label: "ES TUT MIR LEID",
				speech: "Es tut mir leid"
			},

			dontWorry: {
				label: "MACH DIR<br>KEINE SORGEN",
				speech: "Mach dir keine Sorgen"
			},

			stayLonger: {
				label: "BLEIB NOCH<br>EIN WENIG",
				speech: "Bleib noch ein wenig bei mir"
			},

			tellMe: {
				label: "ERZÄHL MIR",
				speech: "Erzähl mir"
			},

			gettingBetter: {
				label: "ES GEHT<br>BESSER",
				speech: "Es geht mir besser"
			},

			doingWell: {
				label: "MIR GEHT ES GUT",
				speech: "Mir geht es gut"
			},

			tiredButOkay: {
				label: "ICH BIN MÜDE,<br>ABER ES GEHT",
				speech: "Ich bin müde, aber es geht"
			},

			dontKnow: {
				label: "ICH WEISS ES NICHT",
				speech: "Ich weiß es nicht"
			},

			asYouWant: {
				label: "WIE DU WILLST",
				speech: "Wie du willst"
			},

			maybe: {
				label: "VIELLEICHT",
				speech: "Vielleicht"
			},

			changeSubject: {
				label: "WECHSELN WIR<br>DAS THEMA",
				speech: "Wechseln wir das Thema"
			},

			continue: {
				label: "WEITER",
				speech: "Weiter"
			}
		},


		it: {

			title: "Famiglia / Amici",

			hello: {
				label: "CIAO",
				speech: "Ciao"
			},

			seeYou: {
				label: "A PRESTO",
				speech: "A presto"
			},

			happyToSee: {
				label: "SONO CONTENTO<br>DI VEDERTI",
				speech: "Sono contento di vederti"
			},

			missedYou: {
				label: "MI SEI MANCATO",
				speech: "Mi sei mancato"
			},

			loveYou: {
				label: "TI VOGLIO BENE",
				speech: "Ti voglio bene"
			},

			thankYou: {
				label: "GRAZIE",
				speech: "Grazie"
			},

			sorry: {
				label: "MI DISPIACE",
				speech: "Mi dispiace"
			},

			dontWorry: {
				label: "NON PREOCCUPARTI",
				speech: "Non preoccuparti"
			},

			stayLonger: {
				label: "RESTA ANCORA<br>UN PO'",
				speech: "Resta ancora un po’ con me"
			},

			tellMe: {
				label: "RACCONTAMI",
				speech: "Raccontami"
			},

			gettingBetter: {
				label: "VA MEGLIO",
				speech: "Va meglio"
			},

			doingWell: {
				label: "STO BENE",
				speech: "Sto bene"
			},

			tiredButOkay: {
				label: "SONO STANCO,<br>MA VA BENE",
				speech: "Sono stanco, ma va bene"
			},

			dontKnow: {
				label: "NON LO SO",
				speech: "Non lo so"
			},

			asYouWant: {
				label: "COME VUOI",
				speech: "Come vuoi"
			},

			maybe: {
				label: "FORSE",
				speech: "Forse"
			},

			changeSubject: {
				label: "CAMBIAMO<br>ARGOMENTO",
				speech: "Cambiamo argomento"
			},

			continue: {
				label: "CONTINUA",
				speech: "Continua"
			}
		},


		es: {

			title: "Familia / Amigos",

			hello: {
				label: "HOLA"
			},

			seeYou: {
				label: "HASTA PRONTO"
			},

			happyToSee: {
				label: "ME ALEGRA<br>VERTE"
			},

			missedYou: {
				label: "TE HE<br>ECHADO DE MENOS"
			},

			loveYou: {
				label: "TE QUIERO"
			},

			thankYou: {
				label: "GRACIAS"
			},

			sorry: {
				label: "LO SIENTO"
			},

			dontWorry: {
				label: "NO TE<br>PREOCUPES"
			},

			stayLonger: {
				label: "QUÉDATE UN POCO<br>MÁS"
			},

			tellMe: {
				label: "CUÉNTAME"
			},

			gettingBetter: {
				label: "ESTOY<br>MEJORANDO"
			},

			doingWell: {
				label: "ESTOY BIEN"
			},

			tiredButOkay: {
				label: "ESTOY CANSADO/A,<br>PERO ESTOY BIEN"
			},

			dontKnow: {
				label: "NO LO SÉ"
			},

			asYouWant: {
				label: "COMO QUIERAS"
			},

			maybe: {
				label: "QUIZÁS"
			},

			changeSubject: {
				label: "CAMBIEMOS<br>DE TEMA"
			},

			continue: {
				label: "CONTINÚA"
			}
		},


		pt: {

			title: "Família / Amigos",

			hello: {
				label: "OLÁ"
			},

			seeYou: {
				label: "ATÉ BREVE"
			},

			happyToSee: {
				label: "ESTOU CONTENTE<br>POR TE VER"
			},

			missedYou: {
				label: "TIVE SAUDADES<br>TUAS"
			},

			loveYou: {
				label: "AMO-TE"
			},

			thankYou: {
				label: "OBRIGADO/A"
			},

			sorry: {
				label: "DESCULPA"
			},

			dontWorry: {
				label: "NÃO TE<br>PREOCUPES"
			},

			stayLonger: {
				label: "FICA MAIS<br>UM POUCO"
			},

			tellMe: {
				label: "CONTA-ME"
			},

			gettingBetter: {
				label: "ESTOU A<br>MELHORAR"
			},

			doingWell: {
				label: "ESTOU BEM"
			},

			tiredButOkay: {
				label: "ESTOU CANSADO/A,<br>MAS ESTOU BEM"
			},

			dontKnow: {
				label: "NÃO SEI"
			},

			asYouWant: {
				label: "COMO QUISERES"
			},

			maybe: {
				label: "TALVEZ"
			},

			changeSubject: {
				label: "MUDEMOS<br>DE ASSUNTO"
			},

			continue: {
				label: "CONTINUA"
			}
		}

	};

/* =========================================
   FAMILLE / AMIS — LANGUES 3.1
   ========================================= */

Object.assign(TALK_TRANSLATIONS, {

    sq: {
        title: "Familja / Miqtë",
        hello: { label: "PËRSHËNDETJE" },
        seeYou: { label: "SHIHEMI SË SHPEJTI" },
        happyToSee: { label: "GËZOHEM QË<br>TË SHOH" },
        missedYou: { label: "MË KE MUNGUAR" },
        loveYou: { label: "TË DUA" },
        thankYou: { label: "FALEMINDERIT" },
        sorry: { label: "MË FAL" },
        dontWorry: { label: "MOS U SHQETËSO" },
        stayLonger: { label: "RRI EDHE<br>PAK" },
        tellMe: { label: "MË TREGO" },
        gettingBetter: { label: "PO NDIHEM<br>MË MIRË" },
        doingWell: { label: "JAM MIRË" },
        tiredButOkay: { label: "JAM I/E LODHUR,<br>POR JAM MIRË" },
        dontKnow: { label: "NUK E DI" },
        asYouWant: { label: "SI TË DUASH" },
        maybe: { label: "NDOSHTA" },
        changeSubject: { label: "TA NDRYSHOJMË<br>TEMËN" },
        continue: { label: "VAZHDO" }
    },

    ar: {
        title: "العائلة / الأصدقاء",
        hello: { label: "مرحبًا" },
        seeYou: { label: "إلى اللقاء قريبًا" },
        happyToSee: { label: "يسعدني رؤيتك" },
        missedYou: { label: "اشتقت إليك" },
        loveYou: { label: "أحبك" },
        thankYou: { label: "شكرًا" },
        sorry: { label: "أعتذر" },
        dontWorry: { label: "لا داعي للقلق" },
        stayLonger: { label: "ابقَ معي<br>قليلًا" },
        tellMe: { label: "أخبرني" },
        gettingBetter: { label: "أشعر بتحسن" },
        doingWell: { label: "أنا بخير" },
        tiredButOkay: { label: "أشعر بالتعب<br>لكنني بخير" },
        dontKnow: { label: "لا أعرف" },
        asYouWant: { label: "كما تريد" },
        maybe: { label: "ربما" },
        changeSubject: { label: "لنغيّر الموضوع" },
        continue: { label: "تابع" }
    },

    bs: {
        title: "Porodica / Prijatelji",
        hello: { label: "ZDRAVO" },
        seeYou: { label: "VIDIMO SE USKORO" },
        happyToSee: { label: "DRAGO MI JE<br>ŠTO TE VIDIM" },
        missedYou: { label: "NEDOSTAJAO/LA<br>SI MI" },
        loveYou: { label: "VOLIM TE" },
        thankYou: { label: "HVALA" },
        sorry: { label: "ŽAO MI JE" },
        dontWorry: { label: "NE BRINI" },
        stayLonger: { label: "OSTANI JOŠ<br>MALO" },
        tellMe: { label: "PRIČAJ MI" },
        gettingBetter: { label: "BOLJE MI JE" },
        doingWell: { label: "DOBRO SAM" },
        tiredButOkay: { label: "UMORAN/UMORNA SAM,<br>ALI DOBRO SAM" },
        dontKnow: { label: "NE ZNAM" },
        asYouWant: { label: "KAKO ŽELIŠ" },
        maybe: { label: "MOŽDA" },
        changeSubject: { label: "PROMIJENIMO<br>TEMU" },
        continue: { label: "NASTAVI" }
    },

    tr: {
        title: "Aile / Arkadaşlar",
        hello: { label: "MERHABA" },
        seeYou: { label: "GÖRÜŞÜRÜZ" },
        happyToSee: { label: "SENİ GÖRDÜĞÜME<br>SEVİNDİM" },
        missedYou: { label: "SENİ ÖZLEDİM" },
        loveYou: { label: "SENİ SEVİYORUM" },
        thankYou: { label: "TEŞEKKÜR EDERİM" },
        sorry: { label: "ÖZÜR DİLERİM" },
        dontWorry: { label: "ENDİŞELENME" },
        stayLonger: { label: "BİRAZ DAHA<br>KAL" },
        tellMe: { label: "BANA ANLAT" },
        gettingBetter: { label: "DAHA İYİYİM" },
        doingWell: { label: "İYİYİM" },
        tiredButOkay: { label: "YORGUNUM AMA<br>İYİYİM" },
        dontKnow: { label: "BİLMİYORUM" },
        asYouWant: { label: "NASIL İSTERSEN" },
        maybe: { label: "BELKİ" },
        changeSubject: { label: "KONUYU<br>DEĞİŞTİRELİM" },
        continue: { label: "DEVAM ET" }
    },

    uk: {
        title: "Родина / Друзі",
        hello: { label: "ПРИВІТ" },
        seeYou: { label: "ДО СКОРОЇ ЗУСТРІЧІ" },
        happyToSee: { label: "РАДІЮ ТЕБЕ<br>БАЧИТИ" },
        missedYou: { label: "Я ЗА ТОБОЮ<br>СУМУВАВ/СУМУВАЛА" },
        loveYou: { label: "Я ТЕБЕ ЛЮБЛЮ" },
        thankYou: { label: "ДЯКУЮ" },
        sorry: { label: "ВИБАЧ" },
        dontWorry: { label: "НЕ ХВИЛЮЙСЯ" },
        stayLonger: { label: "ПОБУДЬ ЗІ МНОЮ<br>ЩЕ ТРОХИ" },
        tellMe: { label: "РОЗКАЖИ МЕНІ" },
        gettingBetter: { label: "МЕНІ КРАЩЕ" },
        doingWell: { label: "У МЕНЕ ВСЕ ДОБРЕ" },
        tiredButOkay: { label: "ВІДЧУВАЮ ВТОМУ,<br>АЛЕ ВСЕ ДОБРЕ" },
        dontKnow: { label: "НЕ ЗНАЮ" },
        asYouWant: { label: "ЯК ХОЧЕШ" },
        maybe: { label: "МОЖЛИВО" },
        changeSubject: { label: "ЗМІНІМО<br>ТЕМУ" },
        continue: { label: "ПРОДОВЖУЙ" }
    },

    ru: {
        title: "Семья / Друзья",
        hello: { label: "ПРИВЕТ" },
        seeYou: { label: "ДО СКОРОГО" },
        happyToSee: { label: "КАК ХОРОШО<br>ТЕБЯ ВИДЕТЬ" },
        missedYou: { label: "МНЕ ТЕБЯ<br>НЕ ХВАТАЛО" },
        loveYou: { label: "Я ТЕБЯ ЛЮБЛЮ" },
        thankYou: { label: "СПАСИБО" },
        sorry: { label: "ПРОСТИ" },
        dontWorry: { label: "НЕ ВОЛНУЙСЯ" },
        stayLonger: { label: "ПОБУДЬ СО МНОЙ<br>ЕЩЁ НЕМНОГО" },
        tellMe: { label: "РАССКАЖИ МНЕ" },
        gettingBetter: { label: "МНЕ ЛУЧШЕ" },
        doingWell: { label: "У МЕНЯ ВСЁ ХОРОШО" },
        tiredButOkay: { label: "ЧУВСТВУЮ УСТАЛОСТЬ,<br>НО ВСЁ ХОРОШО" },
        dontKnow: { label: "НЕ ЗНАЮ" },
        asYouWant: { label: "КАК ХОЧЕШЬ" },
        maybe: { label: "МОЖЕТ БЫТЬ" },
        changeSubject: { label: "ДАВАЙ СМЕНИМ<br>ТЕМУ" },
        continue: { label: "ПРОДОЛЖАЙ" }
    }

});

	/* =========================================
	   MES PHRASES — TRADUCTIONS
	   ========================================= */

	const WRITE_TRANSLATIONS = {

		fr: {

			title: "Mes phrases",

			starters: {
				wouldLike: {
					label: "JE VOUDRAIS…",
					text: "Je voudrais "
				},

				need: {
					label: "J'AI BESOIN DE…",
					text: "J’ai besoin de "
				},

				want: {
					label: "JE VEUX…",
					text: "Je veux "
				},

				dontWant: {
					label: "JE NE VEUX PAS…",
					text: "Je ne veux pas "
				},

				canYou: {
					label: "POUVEZ-VOUS…",
					text: "Pouvez-vous "
				},

				helpMe: {
					label: "AIDEZ-MOI À…",
					text: "Aidez-moi à "
				},

				when: {
					label: "QUAND… ?",
					text: "Quand est-ce que "
				},

				why: {
					label: "POURQUOI… ?",
					text: "Pourquoi "
				},

				isIt: {
					label: "EST-CE QUE… ?",
					text: "Est-ce que "
				},

				think: {
					label: "JE PENSE QUE…",
					text: "Je pense que "
				}
			},

			placeholder:
				"Écrivez ici ce que vous voulez dire...",

			clear:
				"🗑️ EFFACER",

			speak:
				"🔊 DIRE",

			save:
				"⭐ ENREGISTRER",

			personalTitle:
				"Mes phrases personnelles",

			noFavorites:
				"Aucune phrase personnelle pour le moment.",

			duplicateFavorite:
				"Cette phrase est déjà dans vos favoris.",

			favoriteAdded:
				"Phrase ajoutée.",

			deleteConfirm:
				"Supprimer cette phrase ?"
		},


		en: {

			title: "My phrases",

			starters: {
				wouldLike: {
					label: "I WOULD LIKE…",
					text: "I would like "
				},

				need: {
					label: "I NEED…",
					text: "I need "
				},

				want: {
					label: "I WANT…",
					text: "I want "
				},

				dontWant: {
					label: "I DON'T WANT…",
					text: "I don't want "
				},

				canYou: {
					label: "CAN YOU…",
					text: "Can you "
				},

				helpMe: {
					label: "HELP ME TO…",
					text: "Help me to "
				},

				when: {
					label: "WHEN… ?",
					text: "When "
				},

				why: {
					label: "WHY… ?",
					text: "Why "
				},

				isIt: {
					label: "IS IT… ?",
					text: "Is it "
				},

				think: {
					label: "I THINK…",
					text: "I think "
				}
			},

			placeholder:
				"Write here what you want to say...",

			clear:
				"🗑️ CLEAR",

			speak:
				"🔊 SAY",

			save:
				"⭐ SAVE",

			personalTitle:
				"My personal phrases",

			noFavorites:
				"No personal phrases yet.",

			duplicateFavorite:
				"This phrase is already in your favorites.",

			favoriteAdded:
				"Phrase saved.",

			deleteConfirm:
				"Delete this phrase?"
		},


		de: {

			title: "Meine Sätze",

			starters: {
				wouldLike: {
					label: "ICH MÖCHTE…",
					text: "Ich möchte "
				},

				need: {
					label: "ICH BRAUCHE…",
					text: "Ich brauche "
				},

				want: {
					label: "ICH WILL…",
					text: "Ich will "
				},

				dontWant: {
					label: "ICH WILL NICHT…",
					text: "Ich will nicht "
				},

				canYou: {
					label: "KÖNNEN SIE…",
					text: "Können Sie "
				},

				helpMe: {
					label: "HELFEN SIE MIR…",
					text: "Helfen Sie mir "
				},

				when: {
					label: "WANN… ?",
					text: "Wann "
				},

				why: {
					label: "WARUM… ?",
					text: "Warum "
				},

				isIt: {
					label: "IST ES… ?",
					text: "Ist es "
				},

				think: {
					label: "ICH DENKE…",
					text: "Ich denke, dass "
				}
			},

			placeholder:
				"Schreiben Sie hier, was Sie sagen möchten...",

			clear:
				"🗑️ LÖSCHEN",

			speak:
				"🔊 SAGEN",

			save:
				"⭐ SPEICHERN",

			personalTitle:
				"Meine persönlichen Sätze",

			noFavorites:
				"Noch keine persönlichen Sätze.",

			duplicateFavorite:
				"Dieser Satz ist bereits in Ihren Favoriten.",

			favoriteAdded:
				"Satz gespeichert.",

			deleteConfirm:
				"Diesen Satz löschen?"
		},


		it: {

			title: "Le mie frasi",

			starters: {
				wouldLike: {
					label: "VORREI…",
					text: "Vorrei "
				},

				need: {
					label: "HO BISOGNO DI…",
					text: "Ho bisogno di "
				},

				want: {
					label: "VOGLIO…",
					text: "Voglio "
				},

				dontWant: {
					label: "NON VOGLIO…",
					text: "Non voglio "
				},

				canYou: {
					label: "PUÒ…",
					text: "Può "
				},

				helpMe: {
					label: "MI AIUTI A…",
					text: "Mi aiuti a "
				},

				when: {
					label: "QUANDO… ?",
					text: "Quando "
				},

				why: {
					label: "PERCHÉ… ?",
					text: "Perché "
				},

				isIt: {
					label: "È… ?",
					text: "È "
				},

				think: {
					label: "PENSO CHE…",
					text: "Penso che "
				}
			},

			placeholder:
				"Scriva qui quello che vuole dire...",

			clear:
				"🗑️ CANCELLA",

			speak:
				"🔊 DI'",

			save:
				"⭐ SALVA",

			personalTitle:
				"Le mie frasi personali",

			noFavorites:
				"Nessuna frase personale per il momento.",

			duplicateFavorite:
				"Questa frase è già nei preferiti.",

			favoriteAdded:
				"Frase salvata.",

			deleteConfirm:
				"Eliminare questa frase?"
		},


		es: {

			title: "Mis frases",

			starters: {

				wouldLike: {
					label: "QUISIERA…",
					text: "Quisiera "
				},

				need: {
					label: "NECESITO…",
					text: "Necesito "
				},

				want: {
					label: "QUIERO…",
					text: "Quiero "
				},

				dontWant: {
					label: "NO QUIERO…",
					text: "No quiero "
				},

				canYou: {
					label: "¿PUEDE…?",
					text: "Puede "
				},

				helpMe: {
					label: "AYÚDEME A…",
					text: "Ayúdeme a "
				},

				when: {
					label: "¿CUÁNDO…?",
					text: "Cuándo "
				},

				why: {
					label: "¿POR QUÉ…?",
					text: "Por qué "
				},

				isIt: {
					label: "¿ES…?",
					text: "Es "
				},

				think: {
					label: "CREO QUE…",
					text: "Creo que "
				}
			},

			placeholder:
				"Escriba aquí lo que quiere decir...",

			clear:
				"🗑️ BORRAR",

			speak:
				"🔊 DECIR",

			save:
				"⭐ GUARDAR",

			personalTitle:
				"Mis frases personales",

			noFavorites:
				"Todavía no hay frases personales.",

			duplicateFavorite:
				"Esta frase ya está en sus favoritos.",

			favoriteAdded:
				"Frase guardada.",

			deleteConfirm:
				"¿Eliminar esta frase?"
		},


		pt: {

			title: "As minhas frases",

			starters: {

				wouldLike: {
					label: "GOSTARIA DE…",
					text: "Gostaria de "
				},

				need: {
					label: "PRECISO DE…",
					text: "Preciso de "
				},

				want: {
					label: "QUERO…",
					text: "Quero "
				},

				dontWant: {
					label: "NÃO QUERO…",
					text: "Não quero "
				},

				canYou: {
					label: "PODE…?",
					text: "Pode "
				},

				helpMe: {
					label: "AJUDE-ME A…",
					text: "Ajude-me a "
				},

				when: {
					label: "QUANDO…?",
					text: "Quando "
				},

				why: {
					label: "PORQUÊ…?",
					text: "Porquê "
				},

				isIt: {
					label: "É…?",
					text: "É "
				},

				think: {
					label: "PENSO QUE…",
					text: "Penso que "
				}
			},

			placeholder:
				"Escreva aqui o que quer dizer...",

			clear:
				"🗑️ APAGAR",

			speak:
				"🔊 DIZER",

			save:
				"⭐ GUARDAR",

			personalTitle:
				"As minhas frases pessoais",

			noFavorites:
				"Ainda não há frases pessoais.",

			duplicateFavorite:
				"Esta frase já está nos favoritos.",

			favoriteAdded:
				"Frase guardada.",

			deleteConfirm:
				"Eliminar esta frase?"
		}

	};

/* =========================================
   MES PHRASES — LANGUES 3.1
   ========================================= */

Object.assign(WRITE_TRANSLATIONS, {

    sq: {
        title: "Frazat e mia",
        starters: {
            wouldLike: {
                label: "DO TË DOJA…",
                text: "Do të doja "
            },
            need: {
                label: "KAM NEVOJË PËR…",
                text: "Kam nevojë për "
            },
            want: {
                label: "DUA…",
                text: "Dua "
            },
            dontWant: {
                label: "NUK DUA…",
                text: "Nuk dua "
            },
            canYou: {
                label: "A MUND TË…",
                text: "A mund të "
            },
            helpMe: {
                label: "MË NDIHMONI TË…",
                text: "Më ndihmoni të "
            },
            when: {
                label: "KUR…?",
                text: "Kur "
            },
            why: {
                label: "PSE…?",
                text: "Pse "
            },
            isIt: {
                label: "A ËSHTË…?",
                text: "A është "
            },
            think: {
                label: "MENDOJ SE…",
                text: "Mendoj se "
            }
        },
        placeholder: "Shkruani këtu atë që dëshironi të thoni...",
        clear: "🗑️ FSHI",
        speak: "🔊 THUAJ",
        save: "⭐ RUAJ",
        personalTitle: "Frazat e mia personale",
        noFavorites: "Ende nuk ka fraza personale.",
        duplicateFavorite: "Kjo frazë është ruajtur tashmë.",
        favoriteAdded: "Fraza u ruajt.",
        deleteConfirm: "Ta fshij këtë frazë?"
    },

    ar: {
        title: "عباراتي",
        starters: {
            wouldLike: {
                label: "أودّ…",
                text: "أودّ "
            },
            need: {
                label: "أحتاج إلى…",
                text: "أحتاج إلى "
            },
            want: {
                label: "أريد…",
                text: "أريد "
            },
            dontWant: {
                label: "لا أريد…",
                text: "لا أريد "
            },
            canYou: {
                label: "هل يمكنكم…؟",
                text: "هل يمكنكم "
            },
            helpMe: {
                label: "ساعدوني على…",
                text: "ساعدوني على "
            },
            when: {
                label: "متى…؟",
                text: "متى "
            },
            why: {
                label: "لماذا…؟",
                text: "لماذا "
            },
            isIt: {
                label: "هل…؟",
                text: "هل "
            },
            think: {
                label: "أعتقد أن…",
                text: "أعتقد أن "
            }
        },
        placeholder: "اكتب هنا ما تريد قوله...",
        clear: "🗑️ مسح",
        speak: "🔊 نطق",
        save: "⭐ حفظ",
        personalTitle: "عباراتي الشخصية",
        noFavorites: "لا توجد عبارات شخصية حتى الآن.",
        duplicateFavorite: "هذه العبارة محفوظة بالفعل.",
        favoriteAdded: "تم حفظ العبارة.",
        deleteConfirm: "هل تريد حذف هذه العبارة؟"
    },

    bs: {
        title: "Moje rečenice",
        starters: {
            wouldLike: {
                label: "ŽELIO/ŽELJELA BIH…",
                text: "Želio/željela bih "
            },
            need: {
                label: "TREBA MI…",
                text: "Treba mi "
            },
            want: {
                label: "ŽELIM…",
                text: "Želim "
            },
            dontWant: {
                label: "NE ŽELIM…",
                text: "Ne želim "
            },
            canYou: {
                label: "MOŽETE LI…",
                text: "Možete li "
            },
            helpMe: {
                label: "POMOZITE MI DA…",
                text: "Pomozite mi da "
            },
            when: {
                label: "KADA…?",
                text: "Kada "
            },
            why: {
                label: "ZAŠTO…?",
                text: "Zašto "
            },
            isIt: {
                label: "DA LI JE…?",
                text: "Da li je "
            },
            think: {
                label: "MISLIM DA…",
                text: "Mislim da "
            }
        },
        placeholder: "Ovdje napišite šta želite reći...",
        clear: "🗑️ OBRIŠI",
        speak: "🔊 IZGOVORI",
        save: "⭐ SAČUVAJ",
        personalTitle: "Moje lične rečenice",
        noFavorites: "Još nema ličnih rečenica.",
        duplicateFavorite: "Ova rečenica je već sačuvana.",
        favoriteAdded: "Rečenica je sačuvana.",
        deleteConfirm: "Obrisati ovu rečenicu?"
    },

    tr: {
        title: "Cümlelerim",
        starters: {
            wouldLike: {
                label: "RİCAM…",
                text: "Ricam: "
            },
            need: {
                label: "İHTİYACIM…",
                text: "İhtiyacım: "
            },
            want: {
                label: "İSTEDİĞİM…",
                text: "İstediğim: "
            },
            dontWant: {
                label: "İSTEMEDİĞİM…",
                text: "İstemediğim: "
            },
            canYou: {
                label: "YAPABİLİR MİSİNİZ…?",
                text: "Yapabilir misiniz? "
            },
            helpMe: {
                label: "BANA YARDIM EDİN…",
                text: "Bana yardım edin: "
            },
            when: {
                label: "NE ZAMAN…?",
                text: "Ne zaman "
            },
            why: {
                label: "NEDEN…?",
                text: "Neden "
            },
            isIt: {
                label: "ACABA…?",
                text: "Acaba "
            },
            think: {
                label: "BENCE…",
                text: "Bence "
            }
        },
        placeholder: "Söylemek istediğinizi buraya yazın...",
        clear: "🗑️ SİL",
        speak: "🔊 SÖYLE",
        save: "⭐ KAYDET",
        personalTitle: "Kişisel cümlelerim",
        noFavorites: "Henüz kişisel cümle yok.",
        duplicateFavorite: "Bu cümle zaten kaydedilmiş.",
        favoriteAdded: "Cümle kaydedildi.",
        deleteConfirm: "Bu cümle silinsin mi?"
    },

    uk: {
        title: "Мої фрази",
        starters: {
            wouldLike: {
                label: "Я ХОТІВ/ХОТІЛА Б…",
                text: "Я хотів/хотіла б "
            },
            need: {
                label: "МЕНІ ПОТРІБНО…",
                text: "Мені потрібно "
            },
            want: {
                label: "Я ХОЧУ…",
                text: "Я хочу "
            },
            dontWant: {
                label: "Я НЕ ХОЧУ…",
                text: "Я не хочу "
            },
            canYou: {
                label: "ЧИ МОЖЕТЕ ВИ…?",
                text: "Чи можете ви "
            },
            helpMe: {
                label: "ДОПОМОЖІТЬ МЕНІ…",
                text: "Допоможіть мені "
            },
            when: {
                label: "КОЛИ…?",
                text: "Коли "
            },
            why: {
                label: "ЧОМУ…?",
                text: "Чому "
            },
            isIt: {
                label: "ЧИ ЦЕ…?",
                text: "Чи це "
            },
            think: {
                label: "Я ДУМАЮ, ЩО…",
                text: "Я думаю, що "
            }
        },
        placeholder: "Напишіть тут те, що хочете сказати...",
        clear: "🗑️ ОЧИСТИТИ",
        speak: "🔊 СКАЗАТИ",
        save: "⭐ ЗБЕРЕГТИ",
        personalTitle: "Мої особисті фрази",
        noFavorites: "Поки що немає збережених фраз.",
        duplicateFavorite: "Цю фразу вже збережено.",
        favoriteAdded: "Фразу збережено.",
        deleteConfirm: "Видалити цю фразу?"
    },

    ru: {
        title: "Мои фразы",
        starters: {
            wouldLike: {
                label: "Я ХОТЕЛ/ХОТЕЛА БЫ…",
                text: "Я хотел/хотела бы "
            },
            need: {
                label: "МНЕ НУЖНО…",
                text: "Мне нужно "
            },
            want: {
                label: "Я ХОЧУ…",
                text: "Я хочу "
            },
            dontWant: {
                label: "Я НЕ ХОЧУ…",
                text: "Я не хочу "
            },
            canYou: {
                label: "МОЖЕТЕ ЛИ ВЫ…?",
                text: "Можете ли вы "
            },
            helpMe: {
                label: "ПОМОГИТЕ МНЕ…",
                text: "Помогите мне "
            },
            when: {
                label: "КОГДА…?",
                text: "Когда "
            },
            why: {
                label: "ПОЧЕМУ…?",
                text: "Почему "
            },
            isIt: {
                label: "ЭТО…?",
                text: "Это "
            },
            think: {
                label: "Я ДУМАЮ, ЧТО…",
                text: "Я думаю, что "
            }
        },
        placeholder: "Напишите здесь то, что хотите сказать...",
        clear: "🗑️ ОЧИСТИТЬ",
        speak: "🔊 ПРОИЗНЕСТИ",
        save: "⭐ СОХРАНИТЬ",
        personalTitle: "Мои личные фразы",
        noFavorites: "Пока нет сохранённых фраз.",
        duplicateFavorite: "Эта фраза уже сохранена.",
        favoriteAdded: "Фраза сохранена.",
        deleteConfirm: "Удалить эту фразу?"
    }

});

	function updateWriteLanguage() {

		const translation =
			WRITE_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"writeTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const starters = {

			writeWouldLikeButton:
				translation.starters.wouldLike.label,

			writeNeedButton:
				translation.starters.need.label,

			writeWantButton:
				translation.starters.want.label,

			writeDontWantButton:
				translation.starters.dontWant.label,

			writeCanYouButton:
				translation.starters.canYou.label,

			writeHelpMeButton:
				translation.starters.helpMe.label,

			writeWhenButton:
				translation.starters.when.label,

			writeWhyButton:
				translation.starters.why.label,

			writeIsItButton:
				translation.starters.isIt.label,

			writeThinkButton:
				translation.starters.think.label
		};

		Object.entries(starters).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.textContent =
						entry[1];
				}
			}
		);

		const textArea =
			document.getElementById(
				"customText"
			);

		if (textArea) {
			textArea.placeholder =
				translation.placeholder;
		}

		const clearButton =
			document.getElementById(
				"writeClearButton"
			);

		if (clearButton) {
			clearButton.textContent =
				translation.clear;
		}

		const speakButton =
			document.getElementById(
				"writeSpeakButton"
			);

		if (speakButton) {
			speakButton.textContent =
				translation.speak;
		}

		const saveButton =
			document.getElementById(
				"writeSaveButton"
			);

		if (saveButton) {
			saveButton.textContent =
				translation.save;
		}

		const personalTitle =
			document.getElementById(
				"writePersonalTitle"
			);

		if (personalTitle) {
			personalTitle.textContent =
				translation.personalTitle;
		}

		renderCustomFavorites();
	}


	function addQuickText(phraseKey) {

		const translation =
			WRITE_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation.starters[
				phraseKey
			];

		if (!phrase) {
			return;
		}

		addText(
			phrase.text
		);
	}

	function updateTalkLanguage() {

		const translation =
			TALK_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"talkTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			talkHelloButton:
				translation.hello.label,

			talkSeeYouButton:
				translation.seeYou.label,

			talkHappyToSeeButton:
				translation.happyToSee.label,

			talkMissedYouButton:
				translation.missedYou.label,

			talkLoveYouButton:
				translation.loveYou.label,

			talkThankYouButton:
				translation.thankYou.label,

			talkSorryButton:
				translation.sorry.label,

			talkDontWorryButton:
				translation.dontWorry.label,

			talkStayLongerButton:
				translation.stayLonger.label,

			talkTellMeButton:
				translation.tellMe.label,

			talkDoingWellButton:
				translation.doingWell.label,

			talkTiredButOkayButton:
				translation.tiredButOkay.label,

			talkDontKnowButton:
				translation.dontKnow.label,

			talkChangeSubjectButton:
				translation.changeSubject.label

		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);
	}


	function speakTalkPhrase(phraseKey) {

		const translation =
			TALK_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updateEnvironmentLanguage() {

		const translation =
			ENVIRONMENT_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"environmentTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			environmentCloseDoorButton:
				translation.closeDoor.label,

			environmentOpenDoorButton:
				translation.openDoor.label,

			environmentCloseCurtainsButton:
				translation.closeCurtains.label,

			environmentOpenCurtainsButton:
				translation.openCurtains.label,

			environmentLightOnButton:
				translation.lightOn.label,

			environmentLightOffButton:
				translation.lightOff.label,

			environmentNoiseButton:
				translation.noise.label,

			environmentOpenWindowButton:
				translation.openWindow.label,

			environmentCloseWindowButton:
				translation.closeWindow.label,

			environmentTelevisionButton:
				translation.television.label,

			environmentMusicButton:
				translation.music.label,

			environmentPhoneButton:
				translation.phone.label,

			environmentRechargePhoneButton:
				translation.rechargePhone.label,

			environmentSleepButton:
				translation.sleep.label
		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);
		
		if (buttonMode === "image") {

			const pictogramElements = {
				environmentCloseDoorButton:
					ENVIRONMENT_PICTOGRAMS.closeDoor,

				environmentOpenDoorButton:
					ENVIRONMENT_PICTOGRAMS.openDoor,

				environmentCloseCurtainsButton:
					ENVIRONMENT_PICTOGRAMS.closeCurtains,

				environmentOpenCurtainsButton:
					ENVIRONMENT_PICTOGRAMS.openCurtains,

				environmentLightOnButton:
					ENVIRONMENT_PICTOGRAMS.lightOn,

				environmentLightOffButton:
					ENVIRONMENT_PICTOGRAMS.lightOff,

				environmentNoiseButton:
					ENVIRONMENT_PICTOGRAMS.noise,

				environmentOpenWindowButton:
					ENVIRONMENT_PICTOGRAMS.openWindow,

				environmentCloseWindowButton:
					ENVIRONMENT_PICTOGRAMS.closeWindow,

				environmentTelevisionButton:
					ENVIRONMENT_PICTOGRAMS.television,

				environmentMusicButton:
					ENVIRONMENT_PICTOGRAMS.music,

				environmentPhoneButton:
					ENVIRONMENT_PICTOGRAMS.phone,

				environmentRechargePhoneButton:
					ENVIRONMENT_PICTOGRAMS.rechargePhone,

				environmentSleepButton:
					ENVIRONMENT_PICTOGRAMS.sleep
			};

			Object.entries(pictogramElements).forEach(
				function(entry) {

					const element =
						document.getElementById(
							entry[0]
						);

					if (element) {
						element.innerHTML =
							'<img class="button-pictogram" src="' +
							entry[1] +
							'" alt="">';
					}
				}
			);
		}		
		
	}


	function speakEnvironmentPhrase(phraseKey) {

		const translation =
			ENVIRONMENT_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updateQuestionsLanguage() {

		const translation =
			QUESTIONS_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"questionsTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			questionsWhatHappenedButton:
				translation.whatHappened.label,

			questionsImprovingButton:
				translation.improving.label,

			questionsNextGoalButton:
				translation.nextGoal.label,

			questionsExamsButton:
				translation.exams.label,

			questionsResultsWhenButton:
				translation.resultsWhen.label,

			questionsResultsMeaningButton:
				translation.resultsMeaning.label,

			questionsSpeakWhenButton:
				translation.speakWhen.label,

			questionsTracheostomyHowLongButton:
				translation.tracheostomyHowLong.label,

			questionsEatWhenButton:
				translation.eatWhen.label,

			questionsStandWhenButton:
				translation.standWhen.label,

			questionsWalkWhenButton:
				translation.walkWhen.label,

			questionsGoHomeButton:
				translation.goHome.label,

			questionsExplainNextButton:
				translation.explainNext.label
		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);
	}


	function speakQuestionsPhrase(phraseKey) {

		const translation =
			QUESTIONS_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updateEmotionLanguage() {

		const translation =
			EMOTION_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"emotionTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			emotionAfraidButton:
				translation.afraid.label,

			emotionSadButton:
				translation.sad.label,

			emotionAngryButton:
				translation.angry.label,

			emotionFedUpButton:
				translation.fedUp.label,

			emotionDiscouragedButton:
				translation.discouraged.label,

			emotionLonelyButton:
				translation.lonely.label,

			emotionTiredButton:
				translation.tired.label,

			emotionBoredButton:
				translation.bored.label,

			emotionHappyButton:
				translation.happy.label,

			emotionBetterButton:
				translation.better.label,

			emotionStayButton:
				translation.stay.label,

			emotionAloneButton:
				translation.alone.label,

			emotionNoTalkButton:
				translation.noTalk.label
		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);

		if (buttonMode === "image") {

			const pictogramElements = {
				emotionAfraidButton:
					EMOTION_PICTOGRAMS.afraid,

				emotionSadButton:
					EMOTION_PICTOGRAMS.sad,

				emotionAngryButton:
					EMOTION_PICTOGRAMS.angry,

				emotionFedUpButton:
					EMOTION_PICTOGRAMS.fedUp,

				emotionDiscouragedButton:
					EMOTION_PICTOGRAMS.discouraged,

				emotionLonelyButton:
					EMOTION_PICTOGRAMS.lonely,

				emotionTiredButton:
					EMOTION_PICTOGRAMS.tired,

				emotionBoredButton:
					EMOTION_PICTOGRAMS.bored,

				emotionHappyButton:
					EMOTION_PICTOGRAMS.happy,

				emotionBetterButton:
					EMOTION_PICTOGRAMS.better,

				emotionStayButton:
					EMOTION_PICTOGRAMS.stay,

				emotionAloneButton:
					EMOTION_PICTOGRAMS.alone,

				emotionNoTalkButton:
					EMOTION_PICTOGRAMS.noTalk
			};

			Object.entries(pictogramElements).forEach(
				function(entry) {

					const element =
						document.getElementById(
							entry[0]
						);

					if (element) {
						element.innerHTML =
							'<img class="button-pictogram" src="' +
							entry[1] +
							'" alt="">';
					}
				}
			);
		}

	}

	function speakEmotionPhrase(phraseKey) {

		const translation =
			EMOTION_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updateCareTeamLanguage() {

		const translation =
			CARE_TEAM_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"careTeamTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			careTeamNurseButton:
				translation.nurse.label,

			careTeamDoctorButton:
				translation.doctor.label,

			careTeamPhysioButton:
				translation.physio.label,

			careTeamErgoButton:
				translation.ergo.label,

			careTeamLogoButton:
				translation.logo.label,

			careTeamAssistantButton:
				translation.assistant.label,

			careTeamDietitianButton:
				translation.dietitian.label,

			careTeamNeuropsychologistButton:
				translation.neuropsychologist.label,

			careTeamPsychologistButton:
				translation.psychologist.label,

			careTeamSocialWorkerButton:
				translation.socialWorker.label,

			careTeamHospitalityButton:
				translation.hospitality.label
		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);
	}


	function speakCareTeamPhrase(phraseKey) {

		const translation =
			CARE_TEAM_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updateMovementLanguage() {

		const translation =
			MOVEMENT_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"movementTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			movementRoomButton:
				translation.room.label,

			movementLoggiaButton:
				translation.loggia.label,

			movementOutsideButton:
				translation.outside.label,

			movementHomeButton:
				translation.home.label
		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);

	if (buttonMode === "image") {

		const pictogramElements = {
			movementRoomButton:
				MOVEMENT_PICTOGRAMS.room,

			movementLoggiaButton:
				MOVEMENT_PICTOGRAMS.loggia,

			movementOutsideButton:
				MOVEMENT_PICTOGRAMS.outside,

			movementHomeButton:
				MOVEMENT_PICTOGRAMS.home
		};

		Object.entries(pictogramElements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						'<img class="button-pictogram" src="' +
						entry[1] +
						'" alt="">';
				}
			}
		);
	}

	}

	function speakMovementPhrase(phraseKey) {

		const translation =
			MOVEMENT_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	let planningNumber = "";


	function updatePlanningNumberDisplay() {

		const display =
			document.getElementById(
				"planningNumberDisplay"
			);

		if (!display) {
			return;
		}

		display.textContent =
			planningNumber !== ""
				? planningNumber
				: "—";
	}


	function appendPlanningDigit(digit) {

		planningNumber +=
			digit;

		updatePlanningNumberDisplay();
	}


	function deletePlanningDigit() {

		planningNumber =
			"";

		updatePlanningNumberDisplay();
	}


	function clearPlanningNumber() {

		planningNumber =
			"";

		updatePlanningNumberDisplay();
	}


	function speakPlanningNumber() {

		if (planningNumber === "") {
			return;
		}

		speak(
			planningNumber,
			caregiverLanguage
		);
	}

	let planningDateDay = "";
	let planningDateMonth = "";
	let planningDateYear = "";


	function openPlanningDate() {

		planningDateDay = "";
		planningDateMonth = "";
		planningDateYear = "";

		updatePlanningDateDisplays();

		showScreen(
			"planningDateDayScreen"
		);
	}


	function getPlanningDateActivePart() {

		const activeScreen =
			document.querySelector(
				".screen.active"
			);

		if (!activeScreen) {
			return "";
		}

		if (
			activeScreen.id ===
			"planningDateDayScreen"
		) {
			return "day";
		}

		if (
			activeScreen.id ===
			"planningDateMonthScreen"
		) {
			return "month";
		}

		if (
			activeScreen.id ===
			"planningDateYearScreen"
		) {
			return "year";
		}

		return "";
	}


	function formatPlanningDatePart(
		value,
		length
	) {

		return (
			value +
			"_".repeat(
				Math.max(
					0,
					length - value.length
				)
			)
		);
	}


	function getPlanningDateDisplay() {

		return (
			formatPlanningDatePart(
				planningDateDay,
				2
			) +
			" . " +
			formatPlanningDatePart(
				planningDateMonth,
				2
			) +
			" . " +
			formatPlanningDatePart(
				planningDateYear,
				4
			)
		);
	}


	function updatePlanningDateDisplays() {

		const value =
			getPlanningDateDisplay();

		[
			"planningDateDayDisplay",
			"planningDateMonthDisplay",
			"planningDateYearDisplay"
		].forEach(
			function(id) {

				const display =
					document.getElementById(
						id
					);

				if (display) {
					display.textContent =
						value;
				}
			}
		);
	}


	function appendPlanningDateDigit(digit) {

		const part =
			getPlanningDateActivePart();

		if (
			part === "day" &&
			planningDateDay.length < 2
		) {
			planningDateDay +=
				digit;
		}

		if (
			part === "month" &&
			planningDateMonth.length < 2
		) {
			planningDateMonth +=
				digit;
		}

		if (
			part === "year"
		) {

			if (
				planningDateYear.length === 4
			) {
				planningDateYear =
					"";
			}

			planningDateYear +=
				digit;

			if (
				planningDateYear.length === 2
			) {

				const shortYear =
					Number(
						planningDateYear
					);

				if (
					shortYear <= 29
				) {
					planningDateYear =
						"20" +
						planningDateYear;
				} else {
					planningDateYear =
						"19" +
						planningDateYear;
				}
			}
		}

		updatePlanningDateDisplays();
	}


	function clearPlanningDatePart() {

		const part =
			getPlanningDateActivePart();

		if (part === "day") {
			planningDateDay = "";
		}

		if (part === "month") {
			planningDateMonth = "";
		}

		if (part === "year") {
			planningDateYear = "";
		}

		updatePlanningDateDisplays();
	}


	function validatePlanningDateDay() {

		const day =
			Number(
				planningDateDay
			);

		if (
			!day ||
			day < 1 ||
			day > 31
		) {
			planningDateDay = "";
			updatePlanningDateDisplays();
			return;
		}

		planningDateDay =
			String(day).padStart(
				2,
				"0"
			);

		updatePlanningDateDisplays();

		showScreen(
			"planningDateMonthScreen"
		);
	}

	function selectPlanningDateMonth(month) {

		planningDateMonth =
			String(month).padStart(
				2,
				"0"
			);

		updatePlanningDateDisplays();
	}

	function validatePlanningDateMonth() {

		const month =
			Number(
				planningDateMonth
			);

		if (
			!month ||
			month < 1 ||
			month > 12
		) {
			planningDateMonth = "";
			updatePlanningDateDisplays();
			return;
		}

		planningDateMonth =
			String(month).padStart(
				2,
				"0"
			);

		updatePlanningDateDisplays();

		showScreen(
			"planningDateYearScreen"
		);
	}

	function speakPlanningDate() {

		if (
			planningDateDay.length !== 2 ||
			planningDateMonth.length !== 2 ||
			planningDateYear.length !== 4
		) {
			return;
		}

		const day =
			Number(
				planningDateDay
			);

		const month =
			Number(
				planningDateMonth
			);

		const year =
			Number(
				planningDateYear
			);

		if (
			day < 1 ||
			month < 1 ||
			month > 12 ||
			year < 1000
		) {
			return;
		}

		const leapYear =
			(
				year % 4 === 0 &&
				year % 100 !== 0
			) ||
			year % 400 === 0;

		const daysInMonth = [
			31,
			leapYear ? 29 : 28,
			31,
			30,
			31,
			30,
			31,
			31,
			30,
			31,
			30,
			31
		];

		if (
			day >
			daysInMonth[
				month - 1
			]
		) {
			return;
		}

		const monthKeys = [
			"january",
			"february",
			"march",
			"april",
			"may",
			"june",
			"july",
			"august",
			"september",
			"october",
			"november",
			"december"
		];

		const translation =
			PLANNING_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const monthTranslation =
			translation[
				monthKeys[
					month - 1
				]
			];

		if (
			!monthTranslation ||
			!monthTranslation.speech
		) {
			return;
		}

		const monthName =
			monthTranslation.speech;

		let spokenDate =
			day +
			" " +
			monthName +
			" " +
			year;

		if (
			caregiverLanguage === "de"
		) {
			spokenDate =
				day +
				". " +
				monthName +
				" " +
				year;
		}

		speak(
			spokenDate,
			caregiverLanguage
		);
	}

	function updatePlanningLanguage() {

		const translation =
			PLANNING_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"planningTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			planningNumbersButton:
				translation.numbers,

			planningDaysButton:
				translation.days,

			planningMonthsButton:
				translation.months,

			planningDayPartsButton:
				translation.dayParts,

			planningDateButton:
				translation.date,

			planningDateDayTitle:
				translation.dateDayTitle,

			planningDateMonthTitle:
				translation.dateMonthTitle,

			planningDateYearTitle:
				translation.dateYearTitle,

			planningDateDayClearButton:
				translation.dateClear,

			planningDateDayValidateButton:
				translation.dateValidate,

			planningDateMonthClearButton:
				translation.dateClear,

			planningDateMonthValidateButton:
				translation.dateValidate,

			planningDateYearClearButton:
				translation.dateClear,

			planningDateYearSpeakButton:
				translation.dateSpeak,

			planningMondayButton:
				translation.monday.label,

			planningTuesdayButton:
				translation.tuesday.label,

			planningWednesdayButton:
				translation.wednesday.label,

			planningThursdayButton:
				translation.thursday.label,

			planningFridayButton:
				translation.friday.label,

			planningSaturdayButton:
				translation.saturday.label,

			planningSundayButton:
				translation.sunday.label,

			planningJanuaryButton:
				translation.january.label,

			planningFebruaryButton:
				translation.february.label,

			planningMarchButton:
				translation.march.label,

			planningAprilButton:
				translation.april.label,

			planningMayButton:
				translation.may.label,

			planningJuneButton:
				translation.june.label,

			planningJulyButton:
				translation.july.label,

			planningAugustButton:
				translation.august.label,

			planningSeptemberButton:
				translation.september.label,

			planningOctoberButton:
				translation.october.label,

			planningNovemberButton:
				translation.november.label,

			planningDecemberButton:
				translation.december.label,

			planningMorningButton:
				translation.morning.label,

			planningNoonButton:
				translation.noon.label,

			planningAfternoonButton:
				translation.afternoon.label,

			planningEveningButton:
				translation.evening.label,

			planningDeleteNumberButton:
				translation.deleteNumber,

			planningClearNumberButton:
				translation.clearNumber,

			planningSpeakNumberButton:
				translation.speakNumber,

			planningNumbersBackButton:
				translation.back,

			planningDaysBackButton:
				translation.back,

			planningMonthsBackButton:
				translation.back,

			planningDayPartsBackButton:
				translation.back,

			planningDateDayBackButton:
				translation.back,

			planningDateMonthBackButton:
				translation.back,

			planningDateYearBackButton:
				translation.back,

			planningTodayButton:
				translation.today.label,

			planningTomorrowButton:
				translation.tomorrow.label,

			planningYesterdayButton:
				translation.yesterday.label
		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);

		const numbersTitle =
			document.getElementById(
				"planningNumbersTitle"
			);

		if (numbersTitle) {
			numbersTitle.textContent =
				translation.numbersTitle;
		}

		const daysTitle =
			document.getElementById(
				"planningDaysTitle"
			);

		if (daysTitle) {
			daysTitle.textContent =
				translation.daysTitle;
		}
		
		const monthsTitle =
			document.getElementById(
				"planningMonthsTitle"
			);

		if (monthsTitle) {
			monthsTitle.textContent =
				translation.monthsTitle;
		}
		
		const dayPartsTitle =
			document.getElementById(
				"planningDayPartsTitle"
			);

		if (dayPartsTitle) {
			dayPartsTitle.textContent =
				translation.dayPartsTitle;
		}
	}


	function speakPlanningDay(dayKey) {

		const translation =
			PLANNING_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const day =
			translation[dayKey];

		if (!day) {
			return;
		}

		speak(
			day.speech,
			caregiverLanguage
		);
	}

	function speakPlanningMonth(monthKey) {

		const translation =
			PLANNING_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const month =
			translation[monthKey];

		if (!month) {
			return;
		}

		speak(
			month.speech,
			caregiverLanguage
		);
	}

	function speakPlanningDayPart(dayPartKey) {

		const translation =
			PLANNING_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const dayPart =
			translation[dayPartKey];

		if (!dayPart) {
			return;
		}

		speak(
			dayPart.speech,
			caregiverLanguage
		);
	}

	function speakPlanningRelativeDay(dayKey) {

		const translation =
			PLANNING_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const day =
			translation[dayKey];

		if (!day) {
			return;
		}

		speak(
			day.speech,
			caregiverLanguage
		);
	}

	function updateHygieneLanguage() {

		const translation =
			HYGIENE_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"hygieneTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			hygieneChangeButton:
				translation.change.label,

			hygieneUrinateButton:
				translation.urinate.label,

			hygieneStoolButton:
				translation.stool.label,

			hygieneHungryButton:
				translation.hungry.label,

			hygieneThirstyButton:
				translation.thirsty.label,

			hygieneShowerButton:
				translation.shower.label,

			hygieneTeethButton:
				translation.teeth.label,

			hygieneFaceButton:
				translation.face.label,

			hygieneShaveButton:
				translation.shave.label,

			hygieneCombButton:
				translation.comb.label,

			hygieneGlassesButton:
				translation.glasses.label,

			hygieneHearingAidButton:
				translation.hearingAid.label,

			hygieneDenturesButton:
				translation.dentures.label,

			hygieneTshirtButton:
				translation.tshirt.label,

			hygienePantsButton:
				translation.pants.label,

			hygieneSweaterButton:
				translation.sweater.label,

			hygieneShoesButton:
				translation.shoes.label,

			hygieneCoatButton:
				translation.coat.label

		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);
		
		if (buttonMode === "image") {

			const pictogramElements = {
				hygieneChangeButton:
					HYGIENE_PICTOGRAMS.change,

				hygieneUrinateButton:
					HYGIENE_PICTOGRAMS.urinate,

				hygieneStoolButton:
					HYGIENE_PICTOGRAMS.stool,

				hygieneHungryButton:
					HYGIENE_PICTOGRAMS.hungry,

				hygieneThirstyButton:
					HYGIENE_PICTOGRAMS.thirsty,

				hygieneShowerButton:
					HYGIENE_PICTOGRAMS.shower,

				hygieneTeethButton:
					HYGIENE_PICTOGRAMS.teeth,

				hygieneFaceButton:
					HYGIENE_PICTOGRAMS.face,

				hygieneShaveButton:
					HYGIENE_PICTOGRAMS.shave,

				hygieneCombButton:
					HYGIENE_PICTOGRAMS.comb,

				hygieneGlassesButton:
					HYGIENE_PICTOGRAMS.glasses,

				hygieneHearingAidButton:
					HYGIENE_PICTOGRAMS.hearingAid,

				hygieneDenturesButton:
					HYGIENE_PICTOGRAMS.dentures,

				hygieneTshirtButton:
					HYGIENE_PICTOGRAMS.tshirt,

				hygienePantsButton:
					HYGIENE_PICTOGRAMS.pants,

				hygieneSweaterButton:
					HYGIENE_PICTOGRAMS.sweater,

				hygieneShoesButton:
					HYGIENE_PICTOGRAMS.shoes,

				hygieneCoatButton:
					"pictogrammes/manteau.jpg"

			};

			Object.entries(pictogramElements).forEach(
				function(entry) {

					const element =
						document.getElementById(
							entry[0]
						);

					if (element) {
						element.innerHTML =
							'<img class="button-pictogram" src="' +
							entry[1] +
							'" alt="">';
					}
				}
			);
		}		
		
	}


	function speakHygienePhrase(phraseKey) {

		const translation =
			HYGIENE_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updateCareLanguage() {

		const translation =
			CARE_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"careTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			careHelpButton:
				translation.help.label,

			careUnwellButton:
				translation.unwell.label,

			careBetterButton:
				translation.better.label,

			carePrivacyButton:
				translation.privacy.label,

			careConstipationButton:
				translation.constipation.label,

			careGasButton:
				translation.gas.label,

			careDiarrheaButton:
				translation.diarrhea.label,

			careNauseaButton:
				translation.nausea.label,

			careDizzinessButton:
				translation.dizziness.label,

			careWeaknessButton:
				translation.weakness.label,

			careChillsButton:
				translation.chills.label,

			careMedicationNotEnoughButton:
				translation.medicationNotEnough.label,

			careHotButton:
				translation.hot.label,

			careColdButton:
				translation.cold.label
		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);
		
	if (buttonMode === "image") {

		const pictogramElements = {
			careHelpButton:
				CARE_PICTOGRAMS.help,

			careUnwellButton:
				CARE_PICTOGRAMS.unwell,

			careBetterButton:
				CARE_PICTOGRAMS.better,

			carePrivacyButton:
				CARE_PICTOGRAMS.privacy,

			careConstipationButton:
				CARE_PICTOGRAMS.constipation,

			careGasButton:
				CARE_PICTOGRAMS.gas,

			careDiarrheaButton:
				CARE_PICTOGRAMS.diarrhea,

			careNauseaButton:
				CARE_PICTOGRAMS.nausea,

			careDizzinessButton:
				CARE_PICTOGRAMS.dizziness,

			careWeaknessButton:
				CARE_PICTOGRAMS.weakness,

			careChillsButton:
				CARE_PICTOGRAMS.chills,

			careMedicationNotEnoughButton:
				CARE_PICTOGRAMS.medicationNotEnough,

			careHotButton:
				CARE_PICTOGRAMS.hot,

			careColdButton:
				CARE_PICTOGRAMS.cold
		};

		Object.entries(pictogramElements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						'<img class="button-pictogram" src="' +
						entry[1] +
						'" alt="">';
					}
				}
			);
		}
	}

	function speakCarePhrase(phraseKey) {

		const translation =
			CARE_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updatePositionLanguage() {

		const translation =
			POSITION_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}

		const title =
			document.getElementById(
				"positionTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}

		const elements = {

			positionBedButton:
				translation.bed.label,

			positionChairButton:
				translation.chair.label,

			positionMoveUpButton:
				translation.moveUp.label,

			positionTurnRightButton:
				translation.turnRight.label,

			positionSitUpButton:
				translation.sitUp.label,

			positionHeadUpButton:
				translation.headUp.label,

			positionHeadDownButton:
				translation.headDown.label,

			positionLegsUpButton:
				translation.legsUp.label,

			positionLegsDownButton:
				translation.legsDown.label,

			positionPillowButton:
				translation.pillow.label,

			positionBlanketButton:
				translation.blanket.label,

			positionHurtsButton:
				translation.positionHurts.label,

			positionComfortableButton:
				translation.comfortable.label
		};

		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.innerHTML =
						entry[1];
				}
			}
		);
		
		if (buttonMode === "image") {

			const pictogramElements = {
				positionBedButton: POSITION_PICTOGRAMS.bed,
				positionChairButton: "pictogrammes/chaise.jpg",
				positionSitUpButton: POSITION_PICTOGRAMS.sitUp,
				positionMoveUpButton: POSITION_PICTOGRAMS.moveUp,
				positionTurnRightButton: POSITION_PICTOGRAMS.turnRight,
				positionHeadUpButton: POSITION_PICTOGRAMS.headUp,
				positionHeadDownButton: POSITION_PICTOGRAMS.headDown,
				positionLegsUpButton: POSITION_PICTOGRAMS.legsUp,
				positionLegsDownButton: POSITION_PICTOGRAMS.legsDown,
				positionPillowButton: POSITION_PICTOGRAMS.pillow,
				positionBlanketButton: POSITION_PICTOGRAMS.blanket,
				positionHurtsButton: POSITION_PICTOGRAMS.positionHurts,
				positionComfortableButton: POSITION_PICTOGRAMS.comfortable
			};

			Object.entries(pictogramElements).forEach(
				function(entry) {

					const element =
						document.getElementById(
							entry[0]
						);

					if (element) {
						element.innerHTML =
							'<img class="button-pictogram" src="' +
							entry[1] +
							'" alt="">';
					}
				}
			);
		}
		
	}

	function speakPositionPhrase(phraseKey) {

		const translation =
			POSITION_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}

		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}

		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updatePainLanguage() {

		const translation =
			PAIN_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}


		const title =
			document.getElementById(
				"painTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}


		const whereTitle =
			document.getElementById(
				"painWhereTitle"
			);

		if (whereTitle) {
			whereTitle.textContent =
				translation.where;
		}


		const changeButton =
			document.getElementById(
				"painChangeLocationButton"
			);

		if (changeButton) {
			changeButton.textContent =
				translation.changeLocation;
		}


		const locationElements = {

			painLocationHead:
				"head",

			painLocationNeck:
				"neck",

			painLocationChest:
				"chest",

			painLocationBack:
				"back",

			painLocationAbdomen:
				"abdomen",

			painLocationLeftShoulder:
				"leftShoulder",

			painLocationLeftArm:
				"leftArm",

			painLocationLeftHand:
				"leftHand",

			painLocationLeftHip:
				"leftHip",
		
			painLocationButtocks:
				"buttocks",

			painLocationLeftLeg:
				"leftLeg",

			painLocationLeftFoot:
				"leftFoot",

		};


		Object.entries(locationElements).forEach(
			function(entry) {

				const elementId =
					entry[0];

				const locationKey =
					entry[1];

				const element =
					document.getElementById(
						elementId
					);

				const location =
					PAIN_LOCATIONS[
						locationKey
					];

				let label = "";

				if (
					location &&
					location[patientLanguage]
				) {

					label =
						location[
							patientLanguage
						].label;
				}
				else if (
					PAIN_LOCATION_PATIENT_LABELS[
						patientLanguage
					]
				) {

					label =
						PAIN_LOCATION_PATIENT_LABELS[
							patientLanguage
						][
							locationKey
						] || "";
				}

				if (
					element &&
					label
				) {

					element.innerHTML =
						label;
				}

			}
		);

		if (buttonMode === "image") {

			const pictogramElements = {
				painLocationHead:
					PAIN_LOCATION_PICTOGRAMS.head,

				painLocationNeck:
					PAIN_LOCATION_PICTOGRAMS.neck,

				painLocationChest:
					PAIN_LOCATION_PICTOGRAMS.chest,

				painLocationBack:
					PAIN_LOCATION_PICTOGRAMS.back,

				painLocationAbdomen:
					PAIN_LOCATION_PICTOGRAMS.abdomen,

				painLocationLeftShoulder:
					PAIN_LOCATION_PICTOGRAMS.leftShoulder,

				painLocationLeftArm:
					PAIN_LOCATION_PICTOGRAMS.leftArm,

				painLocationLeftHand:
					PAIN_LOCATION_PICTOGRAMS.leftHand,

				painLocationLeftHip:
					PAIN_LOCATION_PICTOGRAMS.leftHip,

				painLocationButtocks:
					PAIN_LOCATION_PICTOGRAMS.buttocks,

				painLocationLeftLeg:
					PAIN_LOCATION_PICTOGRAMS.leftLeg,

				painLocationLeftFoot:
					PAIN_LOCATION_PICTOGRAMS.leftFoot
			};

			Object.entries(pictogramElements).forEach(
				function(entry) {

					const element =
						document.getElementById(
							entry[0]
						);

					if (element) {
						element.innerHTML =
							'<img class="button-pictogram" src="' +
							entry[1] +
							'" alt="">';
					}
				}
			);
		}

		const detailTitle =
			document.getElementById(
				"painDetailTitle"
			);

		if (detailTitle) {
			detailTitle.textContent =
				translation.detail;
		}


		const detailBackButton =
			document.getElementById(
				"painDetailBackButton"
			);

		if (detailBackButton) {
			detailBackButton.textContent =
				translation.changeLocation;
		}


		renderPainDetailButtons();

			updatePainIntensityTitle();
		}

	function updatePainIntensityTitle() {

		const title =
			document.getElementById(
				"painLocationTitle"
			);

		if (!title) {
			return;
		}


		const translation =
			PAIN_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}


		title.textContent =
			translation.intensity;
	}

	function updateRespirationLanguage() {

		const translation =
			RESPIRATION_TRANSLATIONS[
				patientLanguage
			];

		if (!translation) {
			return;
		}


		const title =
			document.getElementById(
				"respirationTitle"
			);

		if (title) {
			title.textContent =
				translation.title;
		}


		const elements = {

			respirationBreathingButton:
				translation.breathing.label,

			respirationSuctionButton:
				translation.suction.label,

			respirationSecretionsButton:
				translation.secretions.label,

			respirationBlockedButton:
				translation.blocked.label,

			respirationTracheostomyPainButton:
				translation.tracheostomyPain.label,

			respirationDryMouthButton:
				translation.dryMouth.label,

			respirationBetterButton:
				translation.better.label,

			respirationNotBetterButton:
				translation.notBetter.label

		};


		Object.entries(elements).forEach(
			function(entry) {

				const elementId =
					entry[0];

				const html =
					entry[1];

				const element =
					document.getElementById(
						elementId
					);

				if (element) {
					element.innerHTML =
						html;
				}

			}
		);
		
if (buttonMode === "image") {

    const pictogramElements = {
        respirationBreathingButton:
            RESPIRATION_PICTOGRAMS.breathing,

        respirationSuctionButton:
            RESPIRATION_PICTOGRAMS.suction,

        respirationSecretionsButton:
            RESPIRATION_PICTOGRAMS.secretions,

        respirationTracheostomyPainButton:
            RESPIRATION_PICTOGRAMS.tracheostomyPain,

        respirationDryMouthButton:
            RESPIRATION_PICTOGRAMS.dryMouth,

        respirationBetterButton:
            RESPIRATION_PICTOGRAMS.better
    };

    Object.entries(pictogramElements).forEach(
        function(entry) {

            const element =
                document.getElementById(
                    entry[0]
                );

            if (element) {
                element.innerHTML =
                    '<img class="button-pictogram" src="' +
                    entry[1] +
                    '" alt="">';
            }
        }
    );
}		
		
	}

	function speakRespirationPhrase(phraseKey) {

		const translation =
			RESPIRATION_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}


		const phrase =
			translation[phraseKey];

		if (!phrase) {
			return;
		}


		speak(
			phrase.speech,
			caregiverLanguage
		);
	}

	function updateHomeLanguage() {

		const translation =
			HOME_TRANSLATIONS[patientLanguage];

		if (!translation) {
			return;
		}


		const title =
			document.getElementById("homeTitleText");

		if (title) {
			title.textContent =
				translation.title;
		}


		const elements = {

			homeRespirationButton:
				translation.respiration,

			homePainButton:
				translation.pain,

			homePositionButton:
				translation.position,

			homeCareButton:
				translation.care,

			homeHygieneButton:
				translation.hygiene,

			homeFoodButton:
				FOOD_LEISURE_MENU_TRANSLATIONS[patientLanguage].food.toLocaleUpperCase(LANGUAGE_LOCALES[patientLanguage]),

			homeLeisureButton:
				FOOD_LEISURE_MENU_TRANSLATIONS[patientLanguage].leisure.toLocaleUpperCase(LANGUAGE_LOCALES[patientLanguage]),

			homeEnvironmentButton:
				translation.environment,

			homeQuestionsButton:
				translation.questions,

			homeCareTeamButton:
				translation.careTeam,

			homeMovementButton:
				translation.movement,

			homePlanningButton:
				translation.planning,

			homeTalkButton:
				translation.talk,

			homeEmotionButton:
				translation.emotions,

			homeRechargeButton:
				translation.recharge,

			homePhrasesButton:
				translation.phrases,

			homeVoiceButton:
				translation.voice,

			homeAboutButton:
				translation.about
		};


		Object.entries(elements).forEach(
			function(entry) {

				const elementId =
					entry[0];

				const html =
					entry[1];

				const element =
					document.getElementById(
						elementId
					);

				if (element) {
					element.innerHTML =
						html;
				}

			}
		);
	}


	function speakHomePhrase(phraseKey) {

		const translation =
			HOME_TRANSLATIONS[
				caregiverLanguage
			];

		if (!translation) {
			return;
		}


		const speechKey =
			phraseKey + "Speech";


		const text =
			translation[speechKey];

		if (!text) {
			return;
		}


		speak(
			text,
			caregiverLanguage
		);
	}

	function readLocalSetting(key, fallbackValue = "") {

		try {
			const value = localStorage.getItem(key);
			return value !== null ? value : fallbackValue;
		}
		catch (error) {
			return fallbackValue;
		}
	}


	function writeLocalSetting(key, value) {

		try {
			localStorage.setItem(key, value);
		}
		catch (error) {
			console.warn(
				"Impossible d’enregistrer le réglage local :",
				key,
				error
			);
		}
	}


	let availableVoices = [];

	let patientLanguage = readLocalSetting(
		LANGUAGE_STORAGE_KEYS.patient,
		"fr"
	);

	let caregiverLanguage = readLocalSetting(
		LANGUAGE_STORAGE_KEYS.caregiver,
		"fr"
	);

	let buttonMode = readLocalSetting(
		BUTTON_MODE_STORAGE_KEY,
		"text"
	);

	if (!PATIENT_LANGUAGES.includes(patientLanguage)) {
		patientLanguage = "fr";
	}

	if (!SUPPORTED_LANGUAGES.includes(caregiverLanguage)) {
		caregiverLanguage = "fr";
	}

	if (!["text", "image"].includes(buttonMode)) {
		buttonMode = "text";
	}

	function getLanguagePairLabel() {

		return (
			patientLanguage.toUpperCase() +
			"→" +
			caregiverLanguage.toUpperCase()
		);
	}

	function getVoicesForLanguage(language) {

		return availableVoices.filter(
			function(voice) {

				return voice.lang
					.toLowerCase()
					.startsWith(
						language.toLowerCase()
					);
			}
		);
	}

	const SPEECH_LANGUAGE_NAMES = {
		fr: "Français",
		en: "English",
		de: "Deutsch",
		it: "Italiano",
		es: "Español",
		pt: "Português",
		sq: "Albanais",
		ar: "Arabe",
		bs: "Balkan",
		tr: "Turc",
		uk: "Ukrainien",
		ru: "Russe"
	};

	const MISSING_VOICE_TRANSLATIONS = {

		fr: {
			title:
				"Voix de synthèse indisponible",

			message:
				"Aucune voix de synthèse {language} n'est installée ou accessible sur cet appareil.",

			instructions:
				"Pour utiliser cette langue, installez la voix de synthèse correspondante dans les paramètres de l'appareil ou demandez à votre service informatique de l'installer.",

			installButton:
				"COMMENT INSTALLER UNE VOIX",

			chooseButton:
				"CHOISIR UNE AUTRE LANGUE",

			closeButton:
				"✕ FERMER",

			availableTitle:
				"Choisissez une langue de vocalisation disponible :",

			noVoice:
				"Aucune voix compatible avec VoxHelp n'est actuellement disponible sur cet appareil.",

			helpTitle:
				"Pour installer une voix :",

			android:
				"ANDROID",

			androidInstructions:
				"Paramètres → Synthèse vocale / Texte par synthèse vocale → langues ou données vocales → télécharger la langue souhaitée.",

			ios:
				"IPHONE / IPAD",

			iosInstructions:
				"Réglages → Accessibilité → Contenu énoncé → Voix → choisir la langue puis télécharger une voix.",

			hospital:
				"Si l'appareil est géré par votre hôpital et que cette modification est bloquée, demandez au service informatique d'installer la voix de synthèse pour vous."
		},


		en: {
			title:
				"Text-to-speech voice unavailable",

			message:
				"No {language} text-to-speech voice is installed or accessible on this device.",

			instructions:
				"To use this language, install the corresponding text-to-speech voice in the device settings or ask your IT department to install it.",

			installButton:
				"HOW TO INSTALL A VOICE",

			chooseButton:
				"CHOOSE ANOTHER LANGUAGE",

			closeButton:
				"✕ CLOSE",

			availableTitle:
				"Choose an available speech language:",

			noVoice:
				"No voice compatible with VoxHelp is currently available on this device.",

			helpTitle:
				"To install a voice:",

			android:
				"ANDROID",

			androidInstructions:
				"Settings → Text-to-speech / Text-to-speech output → languages or voice data → download the required language.",

			ios:
				"IPHONE / IPAD",

			iosInstructions:
				"Settings → Accessibility → Spoken Content → Voices → choose the language, then download a voice.",

			hospital:
				"If this device is managed by your hospital and this setting is blocked, ask your IT department to install the text-to-speech voice for you."
		},


		de: {
			title:
				"Sprachausgabe nicht verfügbar",

			message:
				"Auf diesem Gerät ist keine {language} Sprachausgabe installiert oder verfügbar.",

			instructions:
				"Um diese Sprache zu verwenden, installieren Sie die entsprechende Sprachausgabe in den Geräteeinstellungen oder bitten Sie Ihre IT-Abteilung, sie zu installieren.",

			installButton:
				"SPRACHE INSTALLIEREN",

			chooseButton:
				"ANDERE SPRACHE WÄHLEN",

			closeButton:
				"✕ SCHLIESSEN",

			availableTitle:
				"Wählen Sie eine verfügbare Sprache für die Sprachausgabe:",

			noVoice:
				"Auf diesem Gerät ist derzeit keine mit VoxHelp kompatible Sprachausgabe verfügbar.",

			helpTitle:
				"So installieren Sie eine Stimme:",

			android:
				"ANDROID",

			androidInstructions:
				"Einstellungen → Text-in-Sprache / Sprachausgabe → Sprachen oder Sprachdaten → gewünschte Sprache herunterladen.",

			ios:
				"IPHONE / IPAD",

			iosInstructions:
				"Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Sprache auswählen und eine Stimme herunterladen.",

			hospital:
				"Wenn dieses Gerät von Ihrem Krankenhaus verwaltet wird und diese Änderung gesperrt ist, bitten Sie die IT-Abteilung, die Sprachausgabe für Sie zu installieren."
		},


		it: {
			title:
				"Voce di sintesi non disponibile",

			message:
				"Nessuna voce di sintesi {language} è installata o accessibile su questo dispositivo.",

			instructions:
				"Per utilizzare questa lingua, installi la voce di sintesi corrispondente nelle impostazioni del dispositivo oppure chieda al servizio informatico di installarla.",

			installButton:
				"COME INSTALLARE UNA VOCE",

			chooseButton:
				"SCEGLIERE UN'ALTRA LINGUA",

			closeButton:
				"✕ CHIUDI",

			availableTitle:
				"Scelga una lingua di vocalizzazione disponibile:",

			noVoice:
				"Nessuna voce compatibile con VoxHelp è attualmente disponibile su questo dispositivo.",

			helpTitle:
				"Per installare una voce:",

			android:
				"ANDROID",

			androidInstructions:
				"Impostazioni → Sintesi vocale / Output sintesi vocale → lingue o dati vocali → scaricare la lingua desiderata.",

			ios:
				"IPHONE / IPAD",

			iosInstructions:
				"Impostazioni → Accessibilità → Contenuto letto ad alta voce → Voci → scegliere la lingua e scaricare una voce.",

			hospital:
				"Se il dispositivo è gestito dall'ospedale e questa modifica è bloccata, chieda al servizio informatico di installare la voce di sintesi."
		}

	};

	const VOICE_SCREEN_TRANSLATIONS = {

		fr: {
			title: "Langues / Voix",
			back: "← RETOUR",
			patientTitle: "Langue du patient",
			patientHelp: "pour les boutons des écrans.",
			caregiverTitle: "Langue du soignant",
			caregiverHelp: "pour la prononciation des phrases.",
			test: "🔊 TESTER LA VOIX",
			voiceAvailable: "✓ Voix {language} disponible hors connexion.",
			voiceOnline: "⚠️ Voix {language} détectée, mais son fonctionnement hors connexion n'est pas garanti.",
			voiceMissing: "⚠️ Aucune voix {language} détectée sur cet appareil."
		},

		en: {
			title: "Languages / Voice",
			back: "← BACK",
			patientTitle: "Patient language",
			patientHelp: "for the buttons on the screens.",
			caregiverTitle: "Caregiver language",
			caregiverHelp: "for spoken phrases.",
			test: "🔊 TEST VOICE",
			voiceAvailable: "✓ {language} voice available offline.",
			voiceOnline: "⚠️ {language} voice detected, but offline operation is not guaranteed.",
			voiceMissing: "⚠️ No {language} voice detected on this device."
		},

		de: {
			title: "Sprachen / Stimme",
			back: "← ZURÜCK",
			patientTitle: "Sprache des Patienten",
			patientHelp: "für die Schaltflächen auf den Bildschirmen.",
			caregiverTitle: "Sprache der Pflegeperson",
			caregiverHelp: "für die Aussprache der Sätze.",
			test: "🔊 STIMME TESTEN",
			voiceAvailable: "✓ {language} Stimme ist offline verfügbar.",
			voiceOnline: "⚠️ {language} Stimme erkannt, aber die Offline-Nutzung ist nicht garantiert.",
			voiceMissing: "⚠️ Keine {language} Stimme auf diesem Gerät erkannt."
		},

		it: {
			title: "Lingue / Voce",
			back: "← INDIETRO",
			patientTitle: "Lingua del paziente",
			patientHelp: "per i pulsanti delle schermate.",
			caregiverTitle: "Lingua del personale curante",
			caregiverHelp: "per la pronuncia delle frasi.",
			test: "🔊 PROVA LA VOCE",
			voiceAvailable: "✓ Voce {language} disponibile offline.",
			voiceOnline: "⚠️ Voce {language} rilevata, ma il funzionamento offline non è garantito.",
			voiceMissing: "⚠️ Nessuna voce {language} rilevata su questo dispositivo."
		}

	};

	const ABOUT_SCREEN_TRANSLATIONS = {

		fr: {
			back: "← RETOUR",
			title: "À propos",

			intro:
				"Cette application a pour but d'aider des patients hospitalisés " +
				"avec trachéotomie ou aphones à exprimer leurs besoins et leurs émotions " +
				"auprès du personnel soignant, de leur famille et de leurs proches aidants, " +
				"par la simple pression de boutons très lisibles sur une tablette " +
				"ou un smartphone.",

			free:
				"Cette application est et restera gratuite.",

			contact:
				"Pour toute demande d'amélioration, contacter " +
				"Winfried Windegger par email :",

			shareTitle:
				"Partager VoxHelp",

			shareIntro:
				"Vous souhaitez faire connaître cette application à un collègue " +
				"soignant ou à un proche aidant ?",

			shareInstructions:
				"Activez une connexion Internet, saisissez simplement son adresse " +
				"email puis cliquez sur <strong>PARTAGER</strong>. " +
				"Un message contenant le lien vers l'application et les instructions " +
				"pour l'installer hors connexion sera préparé.",

			emailLabel:
				"Email du destinataire",
				
			recipientLanguage:
				"Langue du destinataire :",

			emailPlaceholder:
				"adresse@email.com",

			shareButton:
				"✉️ PARTAGER",

			previewTitle:
				"Message prêt à envoyer",

			recipient:
				"DESTINATAIRE",

			subject:
				"OBJET",

			message:
				"MESSAGE",

			openButton:
				"📋 COPIER ET OUVRIR<br>MA MESSAGERIE",

			copyHelp:
				"Si votre messagerie n'insère pas automatiquement le texte, " +
				"celui-ci aura déjà été copié : il suffira de le coller."
		},


		en: {
			back: "← BACK",
			title: "About",

			intro:
				"This application is designed to help hospitalized patients " +
				"with a tracheostomy or who are unable to speak express their needs " +
				"and emotions to healthcare staff, their family and caregivers, " +
				"simply by pressing highly readable buttons on a tablet or smartphone.",

			free:
				"This application is and will remain free.",

			contact:
				"For any suggestion for improvement, contact " +
				"Winfried Windegger by email:",

			shareTitle:
				"Share VoxHelp",

			shareIntro:
				"Would you like to tell a healthcare colleague or caregiver " +
				"about this application?",

			shareInstructions:
				"Connect to the Internet, simply enter their email address " +
				"and tap <strong>SHARE</strong>. " +
				"A message containing the link to the application and instructions " +
				"for installing it for offline use will be prepared.",

			emailLabel:
				"Recipient's email",
				
			recipientLanguage:
				"Recipient language:",

			emailPlaceholder:
				"email@address.com",

			shareButton:
				"✉️ SHARE",

			previewTitle:
				"Message ready to send",

			recipient:
				"RECIPIENT",

			subject:
				"SUBJECT",

			message:
				"MESSAGE",

			openButton:
				"📋 COPY AND OPEN<br>MY EMAIL APP",

			copyHelp:
				"If your email app does not insert the text automatically, " +
				"it will already have been copied: just paste it."
		},


		de: {
			back: "← ZURÜCK",
			title: "Über VoxHelp",

			intro:
				"Diese Anwendung hilft hospitalisierten Patientinnen und Patienten " +
				"mit Tracheotomie oder Personen, die nicht sprechen können, " +
				"ihre Bedürfnisse und Gefühle gegenüber dem Pflegepersonal, " +
				"ihrer Familie und ihren betreuenden Angehörigen auszudrücken – " +
				"durch einfaches Antippen gut lesbarer Schaltflächen auf einem Tablet " +
				"oder Smartphone.",

			free:
				"Diese Anwendung ist und bleibt kostenlos.",

			contact:
				"Für Verbesserungsvorschläge kontaktieren Sie " +
				"Winfried Windegger per E-Mail:",

			shareTitle:
				"VoxHelp teilen",

			shareIntro:
				"Möchten Sie diese Anwendung einer Pflegefachperson, " +
				"einem Kollegen oder einer betreuenden Person empfehlen?",

			shareInstructions:
				"Stellen Sie eine Internetverbindung her, geben Sie einfach die " +
				"E-Mail-Adresse der Person ein und klicken Sie auf <strong>TEILEN</strong>. " +
				"Eine Nachricht mit dem Link zur Anwendung und den Anweisungen " +
				"zur Offline-Installation wird vorbereitet.",

			emailLabel:
				"E-Mail des Empfängers",
				
			recipientLanguage:
				"Sprache des Empfängers:",

			emailPlaceholder:
				"adresse@email.com",

			shareButton:
				"✉️ TEILEN",

			previewTitle:
				"Nachricht zum Senden bereit",

			recipient:
				"EMPFÄNGER",

			subject:
				"BETREFF",

			message:
				"NACHRICHT",

			openButton:
				"📋 KOPIEREN UND<br>E-MAIL ÖFFNEN",

			copyHelp:
				"Wenn Ihr E-Mail-Programm den Text nicht automatisch einfügt, " +
				"wurde er bereits kopiert: Sie müssen ihn nur noch einfügen."
		},


		it: {
			back: "← INDIETRO",
			title: "Informazioni",

			intro:
				"Questa applicazione ha lo scopo di aiutare i pazienti ricoverati " +
				"con tracheostomia o impossibilitati a parlare a esprimere i propri " +
				"bisogni e le proprie emozioni al personale sanitario, alla famiglia " +
				"e alle persone che li assistono, semplicemente premendo pulsanti " +
				"molto leggibili su un tablet o uno smartphone.",

			free:
				"Questa applicazione è e rimarrà gratuita.",

			contact:
				"Per qualsiasi suggerimento di miglioramento, contattare " +
				"Winfried Windegger via email:",

			shareTitle:
				"Condividi VoxHelp",

			shareIntro:
				"Vuoi far conoscere questa applicazione a un collega del personale " +
				"sanitario o a una persona che presta assistenza?",

			shareInstructions:
				"Attiva una connessione Internet, inserisci semplicemente il suo " +
				"indirizzo email e premi <strong>CONDIVIDI</strong>. " +
				"Verrà preparato un messaggio con il link all'applicazione e le " +
				"istruzioni per installarla e usarla offline.",

			emailLabel:
				"Email del destinatario",
				
			recipientLanguage:
				"Lingua del destinatario:",

			emailPlaceholder:
				"indirizzo@email.com",

			shareButton:
				"✉️ CONDIVIDI",

			previewTitle:
				"Messaggio pronto per l'invio",

			recipient:
				"DESTINATARIO",

			subject:
				"OGGETTO",

			message:
				"MESSAGGIO",

			openButton:
				"📋 COPIA E APRI<br>L'APP EMAIL",

			copyHelp:
				"Se l'app email non inserisce automaticamente il testo, " +
				"questo sarà già stato copiato: basterà incollarlo."
		}

	};

	function hasVoiceForLanguage(language) {

		return (
			getVoicesForLanguage(language)
				.length > 0
		);
	}


	function getAvailableSpeechLanguages() {

		return SUPPORTED_LANGUAGES.filter(
			function(language) {

				return hasVoiceForLanguage(
					language
				);
			}
		);
	}

	let missingVoiceLanguage = null;


	function openMissingVoiceModal(language) {

		const modal =
			document.getElementById(
				"missingVoiceModal"
			);

		if (!modal) {
			return;
		}


		missingVoiceLanguage =
			language;


		/*
		   Le popup est affiché dans la langue
		   de vocalisation demandée par le soignant.
		   L'anglais sert uniquement de secours.
		*/

		const popupLanguage =
			SUPPORTED_LANGUAGES.includes(language)
				? language
				: caregiverLanguage;

		const translation =
			MISSING_VOICE_TRANSLATIONS[
				popupLanguage
			] ||
			MISSING_VOICE_TRANSLATIONS.en;


		const languageName =
			SPEECH_LANGUAGE_NAMES[
				language
			] ||
			language;


		const title =
			document.getElementById(
				"missingVoiceTitle"
			);

		if (title) {
			title.textContent =
				translation.title +
				" : " +
				languageName;
		}


		const message =
			document.getElementById(
				"missingVoiceMessage"
			);

		if (message) {
			message.textContent =
				translation.message.replace(
					"{language}",
					languageName
				);
		}


		const instructions =
			document.getElementById(
				"missingVoiceInstructions"
			);

		if (instructions) {
			instructions.textContent =
				translation.instructions;
		}


		const helpButton =
			document.getElementById(
				"missingVoiceHelpButton"
			);

		if (helpButton) {
			helpButton.textContent =
				translation.installButton;
		}


		const chooseButton =
			document.getElementById(
				"missingVoiceChooseButton"
			);

		if (chooseButton) {

			chooseButton.textContent =
				translation.chooseButton;

			chooseButton.hidden =
				!SUPPORTED_LANGUAGES.includes(
					language
				);
		}


		const closeButton =
			document.getElementById(
				"missingVoiceCloseButton"
			);

		if (closeButton) {
			closeButton.textContent =
				translation.closeButton;
		}


		updateMissingVoiceStatus();


		const availableContainer =
			document.getElementById(
				"availableVoiceLanguages"
			);

		if (availableContainer) {
			availableContainer.hidden = true;
			availableContainer.innerHTML = "";
		}


		const help =
			document.getElementById(
				"voiceInstallationHelp"
			);

		if (help) {
			help.hidden = true;
			help.innerHTML = "";
		}


		modal.hidden = false;

		document.body.style.overflow =
			"hidden";
	}

	function closeMissingVoiceModal() {

		const modal =
			document.getElementById(
				"missingVoiceModal"
			);

		if (!modal) {
			return;
		}


		modal.hidden = true;

		document.body.style.overflow =
			"";


		/*
		   Si la langue actuelle du soignant
		   n'est pas vocalisable, on revient
		   automatiquement à une langue
		   réellement disponible.
		*/

		if (
			!hasVoiceForLanguage(
				caregiverLanguage
			)
		) {

			const availableLanguages =
				getAvailableSpeechLanguages();


			let fallbackLanguage = null;


			/*
			   Priorité :
			   utiliser la langue du patient
			   si une voix correspondante existe.
			*/

			if (
				availableLanguages.includes(
					patientLanguage
				)
			) {

				fallbackLanguage =
					patientLanguage;
			}


			/*
			   Sinon :
			   première langue réellement disponible.
			*/

			else if (
				availableLanguages.length > 0
			) {

				fallbackLanguage =
					availableLanguages[0];
			}


			if (fallbackLanguage) {

				caregiverLanguage =
					fallbackLanguage;


				writeLocalSetting(
					LANGUAGE_STORAGE_KEYS.caregiver,
					caregiverLanguage
				);


				updateLanguageButtons();

				updateCaregiverVoiceStatus();

				updateTopRightButton(
					"voiceScreen"
				);
			}
		}


		missingVoiceLanguage = null;
	}

	function updateMissingVoiceStatus() {

		const container =
			document.getElementById(
				"missingVoiceStatus"
			);

		if (!container) {
			return;
		}


		container.innerHTML = "";


		SUPPORTED_LANGUAGES.forEach(
			function(language) {

				const line =
					document.createElement("div");


				const available =
					hasVoiceForLanguage(
						language
					);


				line.textContent =
					(
						available
							? "✓ "
							: "✗ "
					) +
					SPEECH_LANGUAGE_NAMES[
						language
					];


				container.appendChild(
					line
				);
			}
		);
	}


	function showAvailableVoiceLanguages() {

		const container =
			document.getElementById(
				"availableVoiceLanguages"
			);

		if (!container) {
			return;
		}


		const popupLanguage =
			SUPPORTED_LANGUAGES.includes(
				missingVoiceLanguage
			)
				? missingVoiceLanguage
				: caregiverLanguage;

		const translation =
			MISSING_VOICE_TRANSLATIONS[
				popupLanguage
			] ||
			MISSING_VOICE_TRANSLATIONS.en;


		const help =
			document.getElementById(
				"voiceInstallationHelp"
			);

		if (help) {
			help.hidden = true;
		}


		container.innerHTML = "";


		const languages =
			getAvailableSpeechLanguages();


		if (languages.length === 0) {

			const message =
				document.createElement("p");

			message.textContent =
				translation.noVoice;

			container.appendChild(
				message
			);

			container.hidden = false;

			return;
		}


		const title =
			document.createElement("p");

		title.textContent =
			translation.availableTitle;

		container.appendChild(
			title
		);


		languages.forEach(
			function(language) {

				const button =
					document.createElement(
						"button"
					);


				button.type =
					"button";


				button.textContent =
					SPEECH_LANGUAGE_NAMES[
						language
					];


				button.onclick =
					function() {

						selectAvailableVoiceLanguage(
							language
						);
					};


				container.appendChild(
					button
				);
			}
		);


		container.hidden = false;
	}


	function selectAvailableVoiceLanguage(language) {

		if (
			!SUPPORTED_LANGUAGES.includes(
				language
			)
		) {
			return;
		}


		if (
			!hasVoiceForLanguage(
				language
			)
		) {
			return;
		}


		closeMissingVoiceModal();


		chooseCaregiverLanguage(
			language
		);
	}


	function showVoiceInstallationHelp() {

		const help =
			document.getElementById(
				"voiceInstallationHelp"
			);

		if (!help) {
			return;
		}


		const popupLanguage =
			SUPPORTED_LANGUAGES.includes(
				missingVoiceLanguage
			)
				? missingVoiceLanguage
				: caregiverLanguage;

		const translation =
			MISSING_VOICE_TRANSLATIONS[
				popupLanguage
			] ||
			MISSING_VOICE_TRANSLATIONS.en;


		const availableContainer =
			document.getElementById(
				"availableVoiceLanguages"
			);

		if (availableContainer) {
			availableContainer.hidden = true;
		}


		help.innerHTML =
			"<strong>" +
			translation.helpTitle +
			"</strong>" +

			"<br><br>" +

			"<strong>" +
			translation.android +
			"</strong><br>" +

			translation.androidInstructions +

			"<br><br>" +

			"<strong>" +
			translation.ios +
			"</strong><br>" +

			translation.iosInstructions +

			"<br><br>" +

			translation.hospital;


		help.hidden = false;
	}

	function checkCaregiverVoiceAvailability() {

		/*
		   Certaines plateformes chargent
		   les voix avec un léger retard.
		   Tant que la liste est vide,
		   on ne conclut pas qu'une voix manque.
		*/

		if (availableVoices.length === 0) {
			return;
		}


		updateCaregiverVoiceStatus();


		if (
			!hasVoiceForLanguage(
				caregiverLanguage
			)
		) {

			openMissingVoiceModal(
				caregiverLanguage
			);
		}
	}

	function getAutomaticVoice(language) {

		const voices =
			getVoicesForLanguage(language);

		if (voices.length === 0) {
			return null;
		}


		const expectedLocale =
			(
				LANGUAGE_LOCALES[language] ||
				language
			).toLowerCase();


		/*
		   Priorité 1 :
		   bonne langue + bon pays + voix locale
		*/

		const exactLocalVoice =
			voices.find(
				function(voice) {

					return (
						voice.localService === true &&
						voice.lang.toLowerCase() ===
							expectedLocale
					);
				}
			);

		if (exactLocalVoice) {
			return exactLocalVoice;
		}


		/*
		   Priorité 2 :
		   n'importe quelle voix locale
		   dans la bonne langue
		*/

		const localVoice =
			voices.find(
				function(voice) {
					return voice.localService === true;
				}
			);

		if (localVoice) {
			return localVoice;
		}


		/*
		   Priorité 3 :
		   bonne langue + bon pays
		*/

		const exactVoice =
			voices.find(
				function(voice) {

					return (
						voice.lang.toLowerCase() ===
						expectedLocale
					);
				}
			);

		if (exactVoice) {
			return exactVoice;
		}


		/*
		   Dernier recours :
		   première voix trouvée dans la langue
		*/

		return voices[0];
	}

	function updateQuickBarLanguage() {

		const yesButton =
			document.getElementById(
				"quickYesButton"
			);

		const noButton =
			document.getElementById(
				"quickNoButton"
			);

		const stopButton =
			document.getElementById(
				"quickStopButton"
			);


		if (yesButton) {
			yesButton.textContent =
				QUICK_PHRASES.yes[
					patientLanguage
				].label;
		}


		if (noButton) {
			noButton.textContent =
				QUICK_PHRASES.no[
					patientLanguage
				].label;
		}


		if (stopButton) {
			stopButton.textContent =
				QUICK_PHRASES.stop[
					patientLanguage
				].label;
		}
	}


	function speakQuickPhrase(phraseKey) {

		const phrase =
			QUICK_PHRASES[phraseKey];

		if (!phrase) {
			return;
		}


		const translation =
			phrase[caregiverLanguage];

		if (!translation) {
			return;
		}


		speak(
			translation.speech,
			caregiverLanguage
		);
	}

	function speak(text, language = "fr") {

		if (!text) {
			return;
		}


		window.speechSynthesis.cancel();


		const message =
			new SpeechSynthesisUtterance(text);


		const selectedVoice =
			getAutomaticVoice(language);


		/*
		   SÉCURITÉ :
		   aucune voix d'une autre langue
		   ne doit être utilisée par défaut.
		*/

		if (!selectedVoice) {

			openMissingVoiceModal(
				language
			);

			return;
		}


		message.voice =
			selectedVoice;

		message.lang =
			selectedVoice.lang;

		message.rate =
			0.9;


		window.speechSynthesis.speak(
			message
		);
	}

	function handleTopRightButton() {

		const activeScreen =
			document.querySelector(".screen.active");

		if (
			!activeScreen ||
			activeScreen.id === "homeScreen"
		) {
			openVoiceScreen();
			return;
		}

		const backButton =
			activeScreen.querySelector(".back-button");

		if (backButton) {
			backButton.click();
		}
		else {
			showScreen("homeScreen");
		}
	}

	function updateTopRightButton(screenId) {

		const button =
			document.getElementById("topRightButton");

		if (!button) {
			return;
		}


		if (screenId === "homeScreen") {

			button.textContent =
				getLanguagePairLabel();

			button.classList.remove(
				"emergency"
			);

			button.classList.remove(
				"return-mode"
			);

		}
		else {

			button.textContent =
				"↶";

			button.classList.remove(
				"emergency"
			);

			button.classList.add(
				"return-mode"
			);

		}
	}

	/* =========================================
	   ALIMENTATION / LOISIRS — NAVIGATION
	   ========================================= */

	let selectedFoodLeisureGroup = "food";
	let selectedFoodLeisureCategory = null;

	function createFoodLeisureButton(label, pictogram, action) {

		const button = document.createElement("button");

		button.type = "button";
		button.setAttribute("aria-label", label);

		if (buttonMode === "image") {

			const image = document.createElement("img");

			image.className = "button-pictogram";
			image.src = pictogram;
			image.alt = label;

			button.appendChild(image);
		}
		else {
			button.textContent = label.toLocaleUpperCase(
				LANGUAGE_LOCALES[patientLanguage]
			);
		}

		button.addEventListener("click", action);

		return button;
	}

	function renderFoodLeisureCategories(group) {

		const translation = FOOD_LEISURE_MENU_TRANSLATIONS[patientLanguage];
		const container = document.getElementById(group + "CategoryButtons");

		document.getElementById(group + "Title").textContent = translation[group];

		container.innerHTML = "";

		Object.keys(FOOD_LEISURE_CATEGORIES[group]).forEach(function(category) {

			const button = createFoodLeisureButton(
				translation[category],
				FOOD_LEISURE_PICTOGRAM_BASE + category + ".jpg",
				function() {
					selectedFoodLeisureGroup = group;
					selectedFoodLeisureCategory = category;
					showScreen("foodLeisureDetailScreen");
				}
			);

			container.appendChild(button);
		});
	}

	function renderFoodLeisureDetail() {

		const group = selectedFoodLeisureGroup;
		const category = selectedFoodLeisureCategory;
		const items = FOOD_LEISURE_CATEGORIES[group][category];

		if (!items) {
			return;
		}

		const translation = FOOD_LEISURE_MENU_TRANSLATIONS[patientLanguage];
		const dictionary = group === "food"
			? FOOD_ITEM_TRANSLATIONS
			: LEISURE_ITEM_TRANSLATIONS;

		const container = document.getElementById("foodLeisureDetailButtons");

		document.getElementById("foodLeisureDetailTitle").textContent = translation[category];

		container.innerHTML = "";

		items.forEach(function(item) {

			const entry = dictionary[category][item];

			const button = createFoodLeisureButton(
				entry.label[patientLanguage],
				FOOD_LEISURE_PICTOGRAM_BASE + category + "/" + item + ".jpg",
				function() {
					speak(entry.speech[caregiverLanguage], caregiverLanguage);
				}
			);

			container.appendChild(button);
		});
	}

	function backFromFoodLeisureDetail() {

		showScreen(selectedFoodLeisureGroup + "Screen");
	}

	function showScreen(screenId) {

		if (screenId === "foodScreen") {
			renderFoodLeisureCategories("food");
		}
		else if (screenId === "leisureScreen") {
			renderFoodLeisureCategories("leisure");
		}
		else if (screenId === "foodLeisureDetailScreen") {
			renderFoodLeisureDetail();
		}

		const selectedScreen = document.getElementById(screenId);

		if (!selectedScreen) {
			console.error("Écran introuvable :", screenId);
			return;
		}

		const screens = document.querySelectorAll(".screen");

		screens.forEach(function(screen) {
			screen.classList.remove("active");
		});

		selectedScreen.classList.add("active");

		updateTopRightButton(screenId);

		window.scrollTo(0, 0);
	}

	function openWriteScreen() {

		renderCustomFavorites();

		showScreen("writeScreen");
	}

	function loadAvailableVoices() {

		availableVoices =
			window.speechSynthesis.getVoices();
	}

	function openVoiceScreen() {

		loadAvailableVoices();

		showScreen("voiceScreen");

		updateLanguageButtons();
		
		updateVoiceScreenLanguage();
		
		updateCaregiverVoiceStatus();
		
	}

	function choosePatientLanguage(language) {

		if (!PATIENT_LANGUAGES.includes(language)) {
			return;
		}

		patientLanguage =
			language;

		writeLocalSetting(
			LANGUAGE_STORAGE_KEYS.patient,
			patientLanguage
		);

		updateLanguageButtons();
		
		updateQuickBarLanguage();
		
		updateHomeLanguage();
		
		updateRespirationLanguage();
		
		updatePainLanguage();
		
		updatePositionLanguage();
		
		updateCareLanguage();
		
		updateCareTeamLanguage();
		
		updateMovementLanguage();
		
		updatePlanningLanguage();
			
		updateHygieneLanguage();
		
		updateEmotionLanguage();
		
		updateQuestionsLanguage();
		
		updateEnvironmentLanguage();
		
		updateTalkLanguage();
		
		updateWriteLanguage();
		
		updateVoiceScreenLanguage();
		
		updateAboutScreenLanguage();
		
		updateCaregiverVoiceStatus();

		updateTopRightButton("voiceScreen");
	}


	function chooseCaregiverLanguage(language) {

		if (
			!SUPPORTED_LANGUAGES.includes(
				language
			)
		) {
			return;
		}


		/*
		   Recharge la liste réelle des voix
		   disponibles sur l'appareil.
		*/

		loadAvailableVoices();


		/*
		   Si aucune voix correspondant à la
		   langue choisie n'existe, on refuse
		   la sélection et on affiche l'aide.
		*/

		if (
			!hasVoiceForLanguage(
				language
			)
		) {

			openMissingVoiceModal(
				language
			);

			return;
		}


		caregiverLanguage =
			language;


		writeLocalSetting(
			LANGUAGE_STORAGE_KEYS.caregiver,
			caregiverLanguage
		);


		updateLanguageButtons();
		
		updateVoiceScreenLanguage();
		
		updateAboutScreenLanguage();

		updateCaregiverVoiceStatus();

		updateTopRightButton(
			"voiceScreen"
		);
	}

	function chooseButtonMode(mode) {

		if (!["text", "image"].includes(mode)) {
			return;
		}

		buttonMode = mode;

		writeLocalSetting(
			BUTTON_MODE_STORAGE_KEY,
			buttonMode
		);

		updateLanguageButtons();
		updatePositionLanguage();
		updateRespirationLanguage();
		updateMovementLanguage();
		updateCareLanguage();
		updateHygieneLanguage();
		updateEnvironmentLanguage();
		updateEmotionLanguage();
		updatePainLanguage();
	}

	function updateLanguageButtons() {

		const patientButtons =
			document.querySelectorAll(
				"[data-patient-language]"
			);

		const caregiverButtons =
			document.querySelectorAll(
				"[data-caregiver-language]"
			);


		patientButtons.forEach(
			function(button) {

				button.classList.toggle(
					"language-active",
					button.dataset.patientLanguage ===
						patientLanguage
				);
			}
		);

		const patientLanguageSelect =
			document.getElementById(
				"patientLanguageSelect"
			);

		if (patientLanguageSelect) {
			patientLanguageSelect.value =
				patientLanguage;
		}

		caregiverButtons.forEach(
			function(button) {

				button.classList.toggle(
					"language-active",
					button.dataset.caregiverLanguage ===
						caregiverLanguage
				);
			}
		);
		
		const textModeButton =
			document.getElementById(
				"buttonModeTextButton"
			);

		const imageModeButton =
			document.getElementById(
				"buttonModeImageButton"
			);

		if (textModeButton) {
			textModeButton.classList.toggle(
				"language-active",
				buttonMode === "text"
			);
		}

		if (imageModeButton) {
			imageModeButton.classList.toggle(
				"language-active",
				buttonMode === "image"
			);
		}
	}

	function updateVoiceScreenLanguage() {

		const translation =
			VOICE_SCREEN_TRANSLATIONS[
				caregiverLanguage
			] ||
			VOICE_SCREEN_TRANSLATIONS.fr;


		const elements = {
			voiceBackButton:
				translation.back,

			voiceTitle:
				translation.title,

			voicePatientTitle:
				translation.patientTitle,

			voicePatientHelp:
				translation.patientHelp,

			voiceCaregiverTitle:
				translation.caregiverTitle,

			voiceCaregiverHelp:
				translation.caregiverHelp,

			voiceTestButton:
				translation.test
		};


		Object.entries(elements).forEach(
			function(entry) {

				const element =
					document.getElementById(
						entry[0]
					);

				if (element) {
					element.textContent =
						entry[1];
				}
			}
		);
	}

	function updateAboutScreenLanguage() {

		const translation =
			ABOUT_SCREEN_TRANSLATIONS[
				caregiverLanguage
			] ||
			ABOUT_SCREEN_TRANSLATIONS.fr;

		const acknowledgmentsTranslations = {

			fr: {
				mission: "Briser la prison du silence",
				title: "Remerciements",
				text: "Je remercie chaleureusement les quatre professionnelles des Hôpitaux universitaires de Genève (HUG) qui ont contribué au développement de VoxHelp par leur expertise, leur disponibilité et leur connaissance des besoins des patients :",
				speechTherapist: "logopédiste",
				occupationalTherapist: "ergothérapeute"
			},

			en: {
				mission: "Breaking the prison of silence",
				title: "Acknowledgements",
				text: "I warmly thank the four healthcare professionals at Geneva University Hospitals (HUG) who contributed to the development of VoxHelp through their expertise, availability and understanding of patients’ needs:",
				speechTherapist: "speech and language therapist",
				occupationalTherapist: "occupational therapist"
			},

			de: {
				mission: "Das Gefängnis des Schweigens durchbrechen",
				title: "Danksagung",
				text: "Mein herzlicher Dank gilt den vier Fachpersonen der Genfer Universitätsspitäler (HUG), die mit ihrer Fachkompetenz, ihrer Verfügbarkeit und ihrem Verständnis für die Bedürfnisse der Patienten zur Entwicklung von VoxHelp beigetragen haben:",
				speechTherapist: "Logopädin",
				occupationalTherapist: "Ergotherapeutin"
			},

			it: {
				mission: "Spezzare la prigione del silenzio",
				title: "Ringraziamenti",
				text: "Ringrazio di cuore le quattro professioniste degli Ospedali universitari di Ginevra (HUG) che hanno contribuito allo sviluppo di VoxHelp con la loro competenza, disponibilità e conoscenza delle esigenze dei pazienti:",
				speechTherapist: "logopedista",
				occupationalTherapist: "ergoterapista"
			}

		};

		const acknowledgments =
			acknowledgmentsTranslations[caregiverLanguage] ||
			acknowledgmentsTranslations.fr;

		const textElements = {

			aboutBackButton:
				translation.back,

			aboutTitle:
				translation.title,

			aboutMissionTitle:
				acknowledgments.mission,

			aboutIntroText:
				translation.intro,

			aboutAcknowledgmentsTitle:
				acknowledgments.title,

			aboutAcknowledgmentsText:
				acknowledgments.text,

			aboutRole1:
				acknowledgments.speechTherapist,

			aboutRole2:
				acknowledgments.speechTherapist,

			aboutRole3:
				acknowledgments.occupationalTherapist,

			aboutRole4:
				acknowledgments.speechTherapist,

				aboutFreeText:
					translation.free,

				aboutContactText:
					translation.contact,

				shareTitle:
					translation.shareTitle,

				shareIntroText:
					translation.shareIntro,

				shareEmailLabel:
					translation.emailLabel,
					
				shareRecipientLanguageLabel:
					translation.recipientLanguage,

				shareButton:
					translation.shareButton,

				sharePreviewTitle:
					translation.previewTitle,

				sharePreviewRecipientLabel:
					translation.recipient,

				sharePreviewSubjectLabel:
					translation.subject,

				sharePreviewMessageLabel:
					translation.message,

				shareCopyHelp:
					translation.copyHelp
			};


			Object.entries(
				textElements
			).forEach(
				function(entry) {

					const element =
						document.getElementById(
							entry[0]
						);

					if (element) {
						element.textContent =
							entry[1];
					}
				}
			);


			const instructions =
				document.getElementById(
					"shareInstructionsText"
				);

			if (instructions) {
				instructions.innerHTML =
					translation.shareInstructions;
			}


			const openButton =
				document.getElementById(
					"shareOpenButtonText"
				);

			if (openButton) {
				openButton.innerHTML =
					translation.openButton;
			}


			const emailInput =
				document.getElementById(
					"shareEmail"
				);

			if (emailInput) {
				emailInput.placeholder =
					translation.emailPlaceholder;
			}
		}

	function updateCaregiverVoiceStatus() {

		const status =
			document.getElementById(
				"caregiverVoiceStatus"
			);

		if (!status) {
			return;
		}


		const voices =
			getVoicesForLanguage(
				caregiverLanguage
			);


		const localVoices =
			voices.filter(
				function(voice) {

					return voice.localService === true;

				}
			);


		const translation =
			VOICE_SCREEN_TRANSLATIONS[
				caregiverLanguage
			] ||
			VOICE_SCREEN_TRANSLATIONS.fr;


		const languageNames = {

			fr: {
				fr: "française",
				en: "anglaise",
				de: "allemande",
				it: "italienne"
			},

			en: {
				fr: "French",
				en: "English",
				de: "German",
				it: "Italian"
			},

			de: {
				fr: "Französische",
				en: "Englische",
				de: "Deutsche",
				it: "Italienische"
			},

			it: {
				fr: "francese",
				en: "inglese",
				de: "tedesca",
				it: "italiana"
			}

		};


		const languageName =
			(
				languageNames[
					caregiverLanguage
				] &&
				languageNames[
					caregiverLanguage
				][
					caregiverLanguage
				]
			) ||
			caregiverLanguage;


		status.classList.remove(
			"voice-status-ok",
			"voice-status-warning"
		);


		if (localVoices.length > 0) {

			status.textContent =
				translation.voiceAvailable.replace(
					"{language}",
					languageName
				);

			status.classList.add(
				"voice-status-ok"
			);

			return;
		}


		if (voices.length > 0) {

			status.textContent =
				translation.voiceOnline.replace(
					"{language}",
					languageName
				);

			status.classList.add(
				"voice-status-warning"
			);

			return;
		}


		status.textContent =
			translation.voiceMissing.replace(
				"{language}",
				languageName
			);

		status.classList.add(
			"voice-status-warning"
		);
	}

	function testCaregiverVoice() {

		const testPhrases = {
			fr: "Bonjour. Voici la voix utilisée par VoxHelp.",
			en: "Hello. This is the voice used by VoxHelp.",
			de: "Hallo. Dies ist die von VoxHelp verwendete Stimme.",
			it: "Buongiorno. Questa è la voce utilizzata da VoxHelp."
		};


		const text =
			testPhrases[caregiverLanguage];

		if (!text) {
			return;
		}


		speak(
			text,
			caregiverLanguage
		);
	}

	/* Compatibilité voix Android / iPhone */

	if (
		"speechSynthesis" in window &&
		typeof window.speechSynthesis.addEventListener === "function"
	) {

		window.speechSynthesis.addEventListener(
			"voiceschanged",
			function() {

				loadAvailableVoices();

				checkCaregiverVoiceAvailability();
			}
		);

	}


	/* Douleur */

	let selectedPainLocation = "";
	let selectedPainSubLocation = "";


	function renderPainDetailButtons() {

		const container =
			document.getElementById(
				"painDetailButtons"
			);

		if (!container) {
			return;
		}


		container.innerHTML = "";


		const details =
			PAIN_SUBLOCATIONS[
				selectedPainLocation
			];

		if (!details) {
			return;
		}


		Object.entries(details).forEach(
			function(entry) {

				const detailKey =
					entry[0];

				const detail =
					entry[1];

				let label = "";

				if (
					detail.label[
						patientLanguage
					]
				) {

					label =
						detail.label[
							patientLanguage
						];
				}
				else if (
					PAIN_SUBLOCATION_PATIENT_LABELS[
						patientLanguage
					] &&
					PAIN_SUBLOCATION_PATIENT_LABELS[
						patientLanguage
					][
						selectedPainLocation
					]
				) {

					label =
						PAIN_SUBLOCATION_PATIENT_LABELS[
							patientLanguage
						][
							selectedPainLocation
						][
							detailKey
						] || "";
				}

				if (label === "") {
					label =
						detail.label.fr;
				}


				const button =
					document.createElement(
						"button"
					);

				button.type =
					"button";

				const pictogram =
					PAIN_SUBLOCATION_PICTOGRAMS[
						selectedPainLocation
					] &&
					PAIN_SUBLOCATION_PICTOGRAMS[
						selectedPainLocation
					][detailKey];

				if (
					buttonMode === "image" &&
					pictogram
				) {

					button.innerHTML =
						'<img class="button-pictogram" src="' +
						pictogram +
						'" alt="">';
				}
				else {

					button.innerHTML =
						label;
				}

				button.onclick =
					function() {
						selectPainSubLocation(
							detailKey
						);
					};


				container.appendChild(
					button
				);
			}
		);
	}


	function selectPainLocation(locationKey) {

		if (!PAIN_LOCATIONS[locationKey]) {
			return;
		}


		selectedPainLocation =
			locationKey;

		selectedPainSubLocation =
			"";


		document
			.getElementById("painStep1")
			.classList.add("hidden");


		if (PAIN_SUBLOCATIONS[locationKey]) {

			document
				.getElementById("painStep2")
				.classList.add("hidden");

			document
				.getElementById("painStepDetail")
				.classList.remove("hidden");

			renderPainDetailButtons();

			return;
		}


		document
			.getElementById("painStepDetail")
			.classList.add("hidden");

		document
			.getElementById("painStep2")
			.classList.remove("hidden");

		updatePainIntensityTitle();
	}


	function selectPainSubLocation(detailKey) {

		const details =
			PAIN_SUBLOCATIONS[
				selectedPainLocation
			];

		if (
			!details ||
			!details[detailKey]
		) {
			return;
		}


		selectedPainSubLocation =
			detailKey;


		document
			.getElementById("painStepDetail")
			.classList.add("hidden");

		document
			.getElementById("painStep2")
			.classList.remove("hidden");

		updatePainIntensityTitle();
	}


	function selectPainLevel(level) {

		if (
			selectedPainLocation === "" ||
			!PAIN_LOCATIONS[
				selectedPainLocation
			]
		) {
			return;
		}


		let caregiverSpeech = "";


		if (selectedPainSubLocation !== "") {

			const details =
				PAIN_SUBLOCATIONS[
					selectedPainLocation
				];

			if (
				details &&
				details[
					selectedPainSubLocation
				]
			) {

				const detail =
					details[
						selectedPainSubLocation
					];

				caregiverSpeech =
					detail.speech[
						caregiverLanguage
					] ||
					detail.speech.fr;
			}
		}


		if (caregiverSpeech === "") {

			const location =
				PAIN_LOCATIONS[
					selectedPainLocation
				];

			const caregiverLocation =
				location[
					caregiverLanguage
				] ||
				location.fr;

			if (!caregiverLocation) {
				return;
			}

			caregiverSpeech =
				caregiverLocation.speech;
		}


		let sentence = "";


		if (caregiverLanguage === "fr") {

			sentence =
				caregiverSpeech +
				". Douleur " +
				level +
				" sur 10.";
		}

		else if (caregiverLanguage === "en") {

			sentence =
				caregiverSpeech +
				". Pain level " +
				level +
				" out of 10.";
		}

		else if (caregiverLanguage === "de") {

			sentence =
				caregiverSpeech +
				". Schmerzstärke " +
				level +
				" von 10.";
		}

		else if (caregiverLanguage === "it") {

			sentence =
				caregiverSpeech +
				". Dolore " +
				level +
				" su 10.";
		}


		speak(
			sentence,
			caregiverLanguage
		);
	}


	function changePainLocation() {

		selectedPainLocation = "";
		selectedPainSubLocation = "";

		document
			.getElementById("painStepDetail")
			.classList.add("hidden");

		document
			.getElementById("painStep2")
			.classList.add("hidden");

		document
			.getElementById("painStep1")
			.classList.remove("hidden");
	}


	function resetPain() {

		selectedPainLocation = "";
		selectedPainSubLocation = "";

		document
			.getElementById("painStepDetail")
			.classList.add("hidden");

		document
			.getElementById("painStep2")
			.classList.add("hidden");

		document
			.getElementById("painStep1")
			.classList.remove("hidden");
	}


	function speakCustomText() {

		const text =
			document
				.getElementById("customText")
				.value
				.trim();

		if (text === "") {
			return;
		}

		speak(
			text,
			patientLanguage
		);
	}


	function clearCustomText() {

		const textArea =
			document.getElementById("customText");

		textArea.value = "";

		textArea.focus();
	}


	function addText(text) {

		const textArea =
			document.getElementById("customText");

		const currentText = textArea.value;

		if (
			currentText !== "" &&
			!currentText.endsWith(" ")
		) {
			textArea.value += " ";
		}

		textArea.value += text;

		textArea.focus();

		textArea.setSelectionRange(
			textArea.value.length,
			textArea.value.length
		);
	}

	/* =========================================
	   PARTAGER VoxHelp PAR EMAIL
	   ========================================= */

	let shareEmailAddress = "";
	let shareEmailSubject = "";
	let shareEmailBody = "";


	const SHARE_EMAIL_TRANSLATIONS = {

		fr: {

			invalidEmail:
				"Veuillez saisir une adresse email valide.",

			ready:
				"Vérifiez le message ci-dessous avant de l'envoyer.",

			copied:
				"Message copié. Ouverture de votre messagerie…",

			opening:
				"Ouverture de votre messagerie… Le message reste affiché ci-dessous.",

			subject:
				"Une app pour faire parler un patient aphone",

			body:
	`Vous êtes invité-e à découvrir « VoxHelp », une application gratuite et simple, développée à partir des besoins rencontrés auprès de patients et de soignants en milieu hospitalier à Genève, pour aider les patients avec trachéotomie ou aphones à sortir de leur prison du silence.

	Le principe de l'application est très simple :

	Le patient dispose de gros boutons correspondant à ce qu'il peut vouloir dire — par exemple Oui, Non, Stop, J'ai mal, Difficulté à respirer, Changez-moi de position, Besoin de soins, Toilettes, Famille / Amis, Émotions, Questions, etc.

	Il lui suffit d'appuyer sur un bouton et le téléphone ou la tablette prononce la phrase à sa place, dans l'une des quatre principales langues utilisées dans les hôpitaux suisses : français, allemand, italien et anglais.


	SIMPLICITÉ, LÉGÈRETÉ ET CONFIDENTIALITÉ

	• L'application ne nécessite aucun compte ; 0 impact sur la confidentialité des données.

	• Elle fonctionne sur Android et iPhone, smartphone et tablette, avec un affichage adaptatif à la taille de l'écran.

	• Une connexion Internet est nécessaire uniquement pour la première installation et pour les éventuelles mises à jour ultérieures.

	• L'application est peu gourmande en stockage.

	• Après son installation, l'application peut fonctionner sans connexion Internet.


	VOIX ET LANGUES

	VoxHelp utilise les voix de synthèse disponibles sur le téléphone ou la tablette. Pour qu'une langue soit prononcée correctement, la voix de synthèse correspondante doit être installée sur l'appareil.

	Sur une tablette personnelle, ces voix peuvent généralement être ajoutées dans les paramètres de langue ou de synthèse vocale de l'appareil.

	Mais sur une tablette professionnelle gérée par un hôpital, certaines installations peuvent être bloquées. Dans ce cas, s'il manque une voix de synthèse dans votre langue sur votre tablette, demandez au service informatique de l'établissement de l'installer pour vous.

	Pour installer une voix de synthèse dans votre langue :

	Sur ANDROID

	Paramètres → Synthèse vocale / Texte par synthèse vocale → langues ou données vocales → télécharger la langue souhaitée.

	Le chemin exact peut varier selon la marque et la version d'Android.

	Sur IPHONE / IPAD

	Réglages → Accessibilité → Contenu énoncé → Voix → choisir la langue puis télécharger une voix.


	INSTALLATION DE L'APP SUR VOTRE SMARTPHONE / TABLETTE

	Accéder à l'application ici :

	https://wrelax1.github.io/voxhelp-v33/

	Sur IPHONE / IPAD

	1. Ouvrir l'adresse ci-dessus avec Safari.
	2. Appuyer sur le bouton Partager.
	3. Choisir « Ajouter à l'écran d'accueil ».
	4. Vérifier que le nom est « VoxHelp », puis appuyer sur « Ajouter ».
	5. VoxHelp apparaîtra comme une application normale avec son icône « VoxHelp ».

	Sur ANDROID

	1. Ouvrir l'adresse ci-dessus avec un navigateur.
	2. Appuyer sur les trois points ⋮.
	3. Choisir « Installer l'application » ou « Ajouter à l'écran d'accueil ».
	4. Valider « VoxHelp ».
	5. VoxHelp apparaîtra comme une application normale avec son icône « VoxHelp ».

	Redonnons une voix à ceux qui en sont privés.`
		},


		en: {

			invalidEmail:
				"Please enter a valid email address.",

			ready:
				"Please check the message below before sending it.",

			copied:
				"Message copied. Opening your email app…",

			opening:
				"Opening your email app… The message remains displayed below.",

			subject:
				"An app that gives a voice to patients who cannot speak",

			body:
	`You are invited to discover VoxHelp, a simple and free application developed from needs identified among patients and healthcare professionals in hospitals in Geneva. It is designed to help patients with a tracheostomy or who are unable to speak communicate and escape the isolation of silence.

	The principle is very simple:

	The patient has large buttons corresponding to what they may want to say — for example Yes, No, Stop, I am in pain, Difficulty breathing, Change my position, I need care, Toilet, Family / Friends, Emotions, Questions, and more.

	The patient simply presses a button and the phone or tablet speaks the phrase for them in one of the four main languages used in Swiss hospitals: French, German, Italian and English.


	SIMPLE, LIGHTWEIGHT AND PRIVATE

	• The application requires no account and does not collect personal data.

	• It works on Android and iPhone, smartphones and tablets, with a display that adapts to the screen size.

	• An Internet connection is required only for the initial installation and for future updates.

	• The application uses very little storage.

	• Once installed, the application can work without an Internet connection.


	VOICES AND LANGUAGES

	VoxHelp uses the text-to-speech voices available on the phone or tablet. For a language to be spoken correctly, the corresponding text-to-speech voice must be installed on the device.

	On a personal tablet or smartphone, these voices can usually be added in the device's language or text-to-speech settings.

	On a professional device managed by a hospital, however, some installations may be restricted. If a voice for your language is missing, ask the hospital's IT department to install the appropriate text-to-speech voice.

	To install a text-to-speech voice:

	On ANDROID

	Settings → Text-to-speech / Text-to-speech output → languages or voice data → download the required language.

	The exact path may vary depending on the Android version and device manufacturer.

	On IPHONE / IPAD

	Settings → Accessibility → Spoken Content → Voices → select the language and download a voice.


	INSTALLING VOXHELP ON YOUR SMARTPHONE / TABLET

	Open the application here:

	https://wrelax1.github.io/voxhelp-v33/

	On IPHONE / IPAD

	1. Open the address above in Safari.
	2. Tap the Share button.
	3. Select “Add to Home Screen”.
	4. Make sure the name is “VoxHelp”, then tap “Add”.
	5. VoxHelp will appear like a normal application with its VoxHelp icon.

	On ANDROID

	1. Open the address above in a browser.
	2. Tap the three-dot menu ⋮.
	3. Select “Install app” or “Add to Home screen”.
	4. Confirm “VoxHelp”.
	5. VoxHelp will appear like a normal application with its VoxHelp icon.

	Giving a voice back to those who have lost theirs.`
		},


		de: {

			invalidEmail:
				"Bitte geben Sie eine gültige E-Mail-Adresse ein.",

			ready:
				"Bitte überprüfen Sie die Nachricht vor dem Senden.",

			copied:
				"Nachricht kopiert. E-Mail-Programm wird geöffnet…",

			opening:
				"E-Mail-Programm wird geöffnet… Die Nachricht bleibt unten sichtbar.",

			subject:
				"Eine App, die Patienten ohne Stimme das Sprechen ermöglicht",

			body:
	`Wir möchten Ihnen VoxHelp vorstellen, eine einfache und kostenlose Anwendung, die aus den Erfahrungen und Bedürfnissen von Patienten und Pflegefachpersonen in Genfer Krankenhäusern entstanden ist. Sie hilft Patienten mit Tracheotomie oder Personen, die nicht sprechen können, ihre Bedürfnisse mitzuteilen und die Isolation des Schweigens zu überwinden.

	Das Prinzip der Anwendung ist sehr einfach:

	Dem Patienten stehen große, gut lesbare Schaltflächen für typische Aussagen zur Verfügung — zum Beispiel Ja, Nein, Stopp, Ich habe Schmerzen, Atemnot, Bitte ändern Sie meine Position, Ich brauche Pflege, Toilette, Familie / Freunde, Gefühle, Fragen usw.

	Der Patient muss lediglich eine Schaltfläche berühren. Das Smartphone oder Tablet spricht den entsprechenden Satz in einer der vier wichtigsten Sprachen der Schweizer Spitäler aus: Französisch, Deutsch, Italienisch oder Englisch.


	EINFACH, LEICHT UND DATENSCHUTZFREUNDLICH

	• Die Anwendung benötigt kein Benutzerkonto und sammelt keine persönlichen Daten.

	• Sie funktioniert auf Android und iPhone sowie auf Smartphones und Tablets und passt die Anzeige automatisch an die Bildschirmgröße an.

	• Eine Internetverbindung ist nur für die erste Installation und für spätere Aktualisierungen erforderlich.

	• Die Anwendung benötigt sehr wenig Speicherplatz.

	• Nach der Installation kann die Anwendung ohne Internetverbindung verwendet werden.


	STIMMEN UND SPRACHEN

	VoxHelp verwendet die auf dem Smartphone oder Tablet verfügbaren Sprachausgabestimmen. Damit eine Sprache korrekt ausgesprochen wird, muss die entsprechende Text-to-Speech-Stimme auf dem Gerät installiert sein.

	Auf einem privaten Smartphone oder Tablet können diese Stimmen normalerweise über die Sprach- oder Sprachausgabe-Einstellungen des Geräts hinzugefügt werden.

	Bei professionellen Geräten, die von einem Krankenhaus verwaltet werden, können solche Installationen gesperrt sein. Falls die gewünschte Stimme fehlt, bitten Sie die IT-Abteilung des Krankenhauses, die entsprechende Sprachausgabe zu installieren.

	So installieren Sie eine Stimme:

	Auf ANDROID

	Einstellungen → Text-in-Sprache / Sprachausgabe → Sprachen oder Sprachdaten → gewünschte Sprache herunterladen.

	Der genaue Menüpfad kann je nach Android-Version und Hersteller abweichen.

	Auf IPHONE / IPAD

	Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Sprache auswählen und eine Stimme herunterladen.


	VOXHELP AUF SMARTPHONE / TABLET INSTALLIEREN

	Öffnen Sie die Anwendung hier:

	https://wrelax1.github.io/voxhelp-v33/

	Auf IPHONE / IPAD

	1. Öffnen Sie die oben angegebene Adresse mit Safari.
	2. Tippen Sie auf die Schaltfläche „Teilen“.
	3. Wählen Sie „Zum Home-Bildschirm“.
	4. Überprüfen Sie, dass der Name „VoxHelp“ lautet, und tippen Sie auf „Hinzufügen“.
	5. VoxHelp erscheint anschließend wie eine normale App mit dem VoxHelp-Symbol.

	Auf ANDROID

	1. Öffnen Sie die oben angegebene Adresse in einem Browser.
	2. Tippen Sie auf das Drei-Punkte-Menü ⋮.
	3. Wählen Sie „App installieren“ oder „Zum Startbildschirm hinzufügen“.
	4. Bestätigen Sie „VoxHelp“.
	5. VoxHelp erscheint anschließend wie eine normale App mit dem VoxHelp-Symbol.

	Geben wir denjenigen eine Stimme zurück, die ihre Stimme verloren haben.`
		},


		it: {

			invalidEmail:
				"Inserisca un indirizzo email valido.",

			ready:
				"Controlli il messaggio qui sotto prima di inviarlo.",

			copied:
				"Messaggio copiato. Apertura dell'app email…",

			opening:
				"Apertura dell'app email… Il messaggio rimane visualizzato qui sotto.",

			subject:
				"Un'app che dà voce ai pazienti che non possono parlare",

			body:
	`La invitiamo a scoprire VoxHelp, un'applicazione semplice e gratuita sviluppata a partire dai bisogni riscontrati tra pazienti e personale sanitario negli ospedali di Ginevra. È stata creata per aiutare i pazienti con tracheostomia o impossibilitati a parlare a comunicare e a uscire dall'isolamento del silenzio.

	Il principio dell'applicazione è molto semplice:

	Il paziente dispone di grandi pulsanti corrispondenti a ciò che potrebbe voler dire — per esempio Sì, No, Stop, Ho dolore, Difficoltà a respirare, Cambiatemi posizione, Ho bisogno di cure, Toilette, Famiglia / Amici, Emozioni, Domande e altro ancora.

	È sufficiente premere un pulsante e il telefono o il tablet pronuncia la frase al posto del paziente in una delle quattro principali lingue utilizzate negli ospedali svizzeri: francese, tedesco, italiano e inglese.


	SEMPLICE, LEGGERA E RISPETTOSA DELLA PRIVACY

	• L'applicazione non richiede alcun account e non raccoglie dati personali.

	• Funziona su Android e iPhone, smartphone e tablet, con una visualizzazione che si adatta alle dimensioni dello schermo.

	• Una connessione Internet è necessaria solo per la prima installazione e per gli eventuali aggiornamenti futuri.

	• L'applicazione occupa pochissimo spazio.

	• Dopo l'installazione, l'applicazione può funzionare senza connessione Internet.


	VOCI E LINGUE

	VoxHelp utilizza le voci di sintesi disponibili sul telefono o sul tablet. Perché una lingua venga pronunciata correttamente, la relativa voce di sintesi deve essere installata sul dispositivo.

	Su uno smartphone o tablet personale, queste voci possono generalmente essere aggiunte nelle impostazioni della lingua o della sintesi vocale.

	Su un dispositivo professionale gestito da un ospedale, alcune installazioni possono invece essere bloccate. Se manca la voce della lingua desiderata, chieda al servizio informatico dell'ospedale di installare la voce di sintesi corrispondente.

	Per installare una voce di sintesi:

	Su ANDROID

	Impostazioni → Sintesi vocale / Output sintesi vocale → lingue o dati vocali → scaricare la lingua desiderata.

	Il percorso esatto può variare a seconda della versione di Android e del produttore del dispositivo.

	Su IPHONE / IPAD

	Impostazioni → Accessibilità → Contenuto letto ad alta voce → Voci → scegliere la lingua e scaricare una voce.


	INSTALLAZIONE DI VOXHELP SU SMARTPHONE / TABLET

	Acceda all'applicazione qui:

	https://wrelax1.github.io/voxhelp-v33/

	Su IPHONE / IPAD

	1. Apra l'indirizzo qui sopra con Safari.
	2. Tocchi il pulsante Condividi.
	3. Scelga “Aggiungi alla schermata Home”.
	4. Verifichi che il nome sia “VoxHelp”, quindi tocchi “Aggiungi”.
	5. VoxHelp apparirà come una normale applicazione con la sua icona VoxHelp.

	Su ANDROID

	1. Apra l'indirizzo qui sopra con un browser.
	2. Tocchi il menu con i tre puntini ⋮.
	3. Scelga “Installa app” oppure “Aggiungi alla schermata Home”.
	4. Confermi “VoxHelp”.
	5. VoxHelp apparirà come una normale applicazione con la sua icona VoxHelp.

	Ridiamo una voce a chi ne è stato privato.`
		}

	};


	function shareAppByEmail() {

		const emailInput =
			document.getElementById(
				"shareEmail"
			);

		const messageElement =
			document.getElementById(
				"shareMessage"
			);

		const preview =
			document.getElementById(
				"sharePreview"
			);


		if (
			!emailInput ||
			!messageElement ||
			!preview
		) {
			return;
		}


		const uiTranslation =
			SHARE_EMAIL_TRANSLATIONS[
				caregiverLanguage
			] ||
			SHARE_EMAIL_TRANSLATIONS.fr;


		const selectedLanguage =
			document.querySelector(
				'input[name="shareRecipientLanguage"]:checked'
			);


		const recipientLanguage =
			selectedLanguage
				? selectedLanguage.value
				: "fr";


		const emailTranslation =
			SHARE_EMAIL_TRANSLATIONS[
				recipientLanguage
			] ||
			SHARE_EMAIL_TRANSLATIONS.fr;


		const email =
			emailInput.value.trim();


		messageElement.textContent = "";


		if (
			email === "" ||
			!emailInput.checkValidity()
		) {

			preview.classList.add(
				"hidden"
			);

			messageElement.textContent =
				uiTranslation.invalidEmail;

			emailInput.focus();

			return;
		}


		shareEmailAddress =
			email;

		shareEmailSubject =
			emailTranslation.subject;

		shareEmailBody =
					emailTranslation.body
						.replace(/^[\t ]+/gm, "")
						.trim()
						.replace(
							/\r?\n\r?\n/,
							"\n\nhttps://wrelax1.github.io/voxhelp-v33/\n\n"
						);


		document.getElementById(
			"sharePreviewEmail"
		).textContent =
			shareEmailAddress;


		document.getElementById(
			"sharePreviewSubject"
		).textContent =
			shareEmailSubject;


const previewBody =
			document.getElementById("sharePreviewBody");

		previewBody.replaceChildren();

		const lines = shareEmailBody.split(/\r?\n/);

		lines.forEach(function(line, index) {

			const isHeading =
				line === line.toUpperCase() &&
				line !== line.toLowerCase();

			const isPlatform =
				/^(Sur|On|Auf|Su) (ANDROID|IPHONE \/ IPAD)$/.test(line);

			const isClosing =
				index === lines.length - 1 &&
				line.trim() !== "";

			if (line === "https://wrelax1.github.io/voxhelp-v33/") {

				const link = document.createElement("a");

				link.href = line;
				link.textContent = line;
				link.target = "_blank";
				link.rel = "noopener noreferrer";
				link.style.color = "#1565c0";
				link.style.textDecoration = "underline";
				link.style.fontWeight = "bold";

				previewBody.appendChild(link);

			} else if (
				isHeading ||
				isPlatform ||
				isClosing
			) {

				const strong =
					document.createElement("strong");

				strong.textContent = line;

				previewBody.appendChild(strong);

			} else {

				previewBody.appendChild(
					document.createTextNode(line)
				);

			}

			if (index < lines.length - 1) {

				previewBody.appendChild(
					document.createTextNode("\n")
				);

			}

		});


		preview.classList.remove(
			"hidden"
		);


		messageElement.textContent =
			uiTranslation.ready;


		preview.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}


	async function copyAndOpenMail() {

		if (
			!shareEmailAddress ||
			!shareEmailSubject ||
			!shareEmailBody
		) {
			return;
		}


		const messageElement =
			document.getElementById(
				"shareMessage"
			);


		const translation =
			SHARE_EMAIL_TRANSLATIONS[
				caregiverLanguage
			] ||
			SHARE_EMAIL_TRANSLATIONS.fr;


		try {

			await navigator.clipboard.writeText(
				shareEmailBody
			);

			if (messageElement) {
				messageElement.textContent =
					translation.copied;
			}

		}
		catch (error) {

			if (messageElement) {
				messageElement.textContent =
					translation.opening;
			}

		}


		const mailtoUrl =
			"mailto:" +
			shareEmailAddress +
			"?subject=" +
			encodeURIComponent(
				shareEmailSubject
			) +
			"&body=" +
			encodeURIComponent(
				shareEmailBody
			);


		window.location.href =
			mailtoUrl;
	}

	const FAVORITES_STORAGE_KEY = "maVoixCustomFavorites";


	function getCustomFavorites() {

		const savedFavorites =
			localStorage.getItem(FAVORITES_STORAGE_KEY);

		if (!savedFavorites) {
			return [];
		}

		try {
			return JSON.parse(savedFavorites);
		}
		catch (error) {
			return [];
		}
	}

	function openFavoritesScreen() {

		renderCustomFavorites();

		showScreen("favoritesScreen");
	}


	function saveFavoriteText(textAreaId) {

		const textArea =
			document.getElementById(textAreaId);

		if (!textArea) {
			return;
		}

		const phrase =
			textArea.value.trim();

		if (phrase === "") {
			return;
		}


		const translation =
			WRITE_TRANSLATIONS[
				patientLanguage
			] ||
			WRITE_TRANSLATIONS.fr;


		const favorites =
			getCustomFavorites();


		if (favorites.includes(phrase)) {

			speak(
				translation.duplicateFavorite,
				patientLanguage
			);

			return;
		}


		favorites.push(phrase);

		localStorage.setItem(
			FAVORITES_STORAGE_KEY,
			JSON.stringify(favorites)
		);

		textArea.value = "";

		renderCustomFavorites();

		speak(
			translation.favoriteAdded,
			patientLanguage
		);
	}


	function saveFavorite() {

		saveFavoriteText("favoriteText");
	}


	function saveFavoriteFromWrite() {

		saveFavoriteText("customText");
	}

	function renderCustomFavorites() {

		const container =
			document.getElementById("customFavorites");

		if (!container) {
			return;
		}

		const favorites =
			getCustomFavorites();

		container.innerHTML = "";

		if (favorites.length === 0) {

			const message =
				document.createElement("p");

			message.className = "no-favorites";

			const translation =
				WRITE_TRANSLATIONS[
					patientLanguage
				];

			message.textContent =
				translation
					? translation.noFavorites
					: "Aucune phrase personnelle pour le moment.";

			container.appendChild(message);

			return;
		}


		favorites.forEach(function(phrase, index) {

			const item =
				document.createElement("div");

			item.className = "favorite-item";


			const speakButton =
				document.createElement("button");

			speakButton.className =
				"favorite-speak-button";

			speakButton.textContent =
				phrase;

			speakButton.onclick =
				function() {

					speak(
						phrase,
						patientLanguage
					);
				};

			const deleteButton =
				document.createElement("button");

			deleteButton.className =
				"favorite-delete-button";

			deleteButton.textContent =
				"🗑️";

			const translation =
				WRITE_TRANSLATIONS[
					patientLanguage
				] ||
				WRITE_TRANSLATIONS.fr;

			deleteButton.setAttribute(
				"aria-label",
				translation.deleteConfirm
			);

			deleteButton.onclick =
				function(event) {

					event.stopPropagation();

					deleteFavorite(index);
				};

			item.appendChild(speakButton);

			item.appendChild(deleteButton);

			container.appendChild(item);
		});
	}


	function deleteFavorite(index) {

		const favorites =
			getCustomFavorites();

		const phrase =
			favorites[index];


		const translation =
			WRITE_TRANSLATIONS[
				patientLanguage
			] ||
			WRITE_TRANSLATIONS.fr;


		const confirmed =
			confirm(
				translation.deleteConfirm +
				"\n\n" +
				phrase
			);


		if (!confirmed) {
			return;
		}


		favorites.splice(index, 1);

		localStorage.setItem(
			FAVORITES_STORAGE_KEY,
			JSON.stringify(favorites)
		);

		renderCustomFavorites();
	}

async function updateAppVersion() {

    const versionElement =
        document.getElementById("appVersion");

    if (!versionElement) {
        return;
    }

    versionElement.textContent =
        "(v" + APP_VERSION + ")";

    try {

        const cacheNames =
            await caches.keys();

        const prefix =
            "legacy-voxhelp" +
            APP_VERSION.replace(/\./g, "") +
            "-c";

        const cacheName =
            cacheNames.find(function(name) {
                return name.startsWith(prefix);
            });

        if (cacheName) {

            versionElement.textContent =
                "(v" + APP_VERSION +
                "/c" +
                cacheName.slice(prefix.length).split("-")[0] +
                ")";
        }

    }
    catch (error) {

        versionElement.textContent =
            "(v" + APP_VERSION + ")";
    }
}

	document.addEventListener(
		"DOMContentLoaded",
		function() {

			renderCustomFavorites();

			loadAvailableVoices();
			
			checkCaregiverVoiceAvailability();

			updateLanguageButtons();
			
			updateVoiceScreenLanguage();
			
			updateAboutScreenLanguage();
			
			updateQuickBarLanguage();
			
			updateHomeLanguage();
			
			updateRespirationLanguage();
			
			updatePainLanguage();
			
			updatePositionLanguage();
			
			updateCareLanguage();
			
			updateCareTeamLanguage();
			
			updateMovementLanguage();
			
			updatePlanningLanguage();	
				
			updateHygieneLanguage();
			
			updateEmotionLanguage();
			
			updateQuestionsLanguage();
			
			updateEnvironmentLanguage();
			
			updateTalkLanguage();
			
			updateWriteLanguage();

			updateTopRightButton("homeScreen");
			
			updateAppVersion();

		}
	);


	if ("serviceWorker" in navigator) {

		let serviceWorkerRefreshing = false;

		const hadController =
			navigator.serviceWorker.controller !== null;


		window.addEventListener(
			"load",
			function() {

				navigator.serviceWorker
					.register("./sw.js")
					.then(function(registration) {

						return registration.update();

					})
					.catch(function(error) {

						console.error(
							"Erreur Service Worker :",
							error
						);

					});

			}
		);


		navigator.serviceWorker.addEventListener(
			"controllerchange",
			function() {

				if (
					!hadController ||
					serviceWorkerRefreshing
				) {
					return;
				}

				serviceWorkerRefreshing = true;

				window.location.reload();

			}
		);

	}