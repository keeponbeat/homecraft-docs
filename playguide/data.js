// ゲームの決まり（2026-11-02 に Studio の EconomyRules・CombatRules・Gather・Smelting から書き出した）。名前は言語ごとの i18n にある
window.WC_DATA = {
	updated: "2026-11-13",
	// 道具のパワー（木 1・石 2・青銅 3・鉄 4）。1 つ採る秒 ＝ 資源の秒 ÷ パワー。資源のちょうどよいパワーに足りないと、差 d だけ秒が (1 ＋ d) 倍、耐久は 2^d 減る（決定 0067）
	powers: [1, 2, 3, 4],
	startingMoney: 1000,
	startingItems: { stick: 1 },
	basicTools: ["stick", "stone_knife", "stone_axe", "stone_pickaxe", "compass", "shovel", "roller", "damper", "scroll_fix_land", "floodlight", "genno_map"],
	inventorySlots: 24,
	gridSize: { hand: 2, workbench: 4 },
	smeltSeconds: 10,
	inSlots: 4,
	outSlots: 4,
	landBasePrice: 10000,
	seizeAfterMisses: 3,
	taxTiers: [
		{ from: 1, to: 3, rate: 1 },
		{ from: 4, to: 9, rate: 2 },
		{ from: 10, to: null, rate: 3 },
	],
	fist: { damage: 4, cooldown: 0.5, reach: 5 },
	slime: { hp: 30, damage: 5, attackCooldown: 2, respawnSeconds: 60, drops: [{ item: "gel", min: 1, max: 2 }, { item: "stone", min: 1, max: 1, chance: 0.2 }] },
	death: { dropChance: 0.25, ownerSeconds: 60, lifeSeconds: 300 },
	// 物（色はサイトのマスの色）
	items: [
		{ id: "wood", category: "material", fuel: 2, color: "#9b6a3c" },
		{ id: "stone", category: "material", color: "#8d8d93" },
		{ id: "gel", category: "material", color: "#6fcf7a" },
		{ id: "grass", category: "material", fuel: 0.5, color: "#5fa845" },
		{ id: "vine", category: "material", fuel: 0.5, color: "#3f7d3a" },
		{ id: "copper_ore", category: "material", color: "#c8783c" },
		{ id: "tin_ore", category: "material", color: "#b9c3cc" },
		{ id: "iron_ore", category: "material", color: "#965040" },
		{ id: "silver_ore", category: "material", color: "#e1ebff" }, // 決定 0167
		{ id: "gold_ore", category: "material", color: "#f5c83c" },
		{ id: "copper", category: "material", color: "#d9824a" },
		{ id: "tin", category: "material", color: "#d4dce3" },
		{ id: "bronze", category: "material", color: "#cd8c46" },
		{ id: "iron_ingot", category: "material", color: "#a5aab4" },
		{ id: "silver", category: "material", color: "#e1ebff" },
		{ id: "gold", category: "material", color: "#f5c83c" },
		{ id: "charcoal", category: "material", fuel: 8, color: "#3a3a3e" },
		{ id: "coal", category: "material", fuel: 8, color: "#1c1c1e" }, // 鉱山の石炭の鉱床（2026-11-05）
		// 楢の床・壁・柱（floor・wall・pillar）は木の建材（woods × woodShapes。app.js が物の表に足す。決定 0130）
		{ id: "roof", category: "building", color: "#8c8c91" }, // 石の屋根材（決定 0133）
		{ id: "stone_block", category: "building", color: "#8c8c91" },
		// 石と漆喰の建材・紙・染料・壁紙（決定 0130）。壁紙を壁に貼るのは 8 段目
		{ id: "stone_wall", category: "building", color: "#96948e" },
		{ id: "plaster_wall", category: "building", color: "#f0ece2" },
		{ id: "cobblestone", category: "building", color: "#878480" },
		{ id: "retaining_wall", category: "building", color: "#767470" },
		{ id: "lime", category: "material", color: "#ebebe4" },
		{ id: "paper", category: "material", fuel: 0.5, color: "#f5f2e8" },
		{ id: "dye_yellow", category: "material", color: "#ebc832" },
		{ id: "dye_pink", category: "material", color: "#f0a0b9" },
		{ id: "dye_purple", category: "material", color: "#96285a" },
		{ id: "dye_red", category: "material", color: "#c81e23" },
		{ id: "dye_blue", category: "material", color: "#3c64c8" }, // タデアイの葉（決定 0133）
		{ id: "dye_beige", category: "material", color: "#d2bea0" }, // チョウセンアザミの花
		{ id: "wallpaper", category: "building", color: "#f5f2e8" },
		{ id: "wallpaper_yellow", category: "building", color: "#f0dc8c" },
		{ id: "wallpaper_pink", category: "building", color: "#f5c8d2" },
		{ id: "wallpaper_purple", category: "building", color: "#be78a0" },
		{ id: "wallpaper_red", category: "building", color: "#d76e69" },
		{ id: "wallpaper_blue", category: "building", color: "#96afe1" },
		{ id: "wallpaper_beige", category: "building", color: "#e6d7be" },
		// 布と皮（物だけ。まだ手に入らない）
		{ id: "cotton", category: "material", color: "#fafaf8" },
		{ id: "thread", category: "material", color: "#f0eee6" },
		{ id: "cloth", category: "material", color: "#e1dccd" },
		// 束・石油・プラスチック（決定 0161）。作り方は並べ方を問わないので文（背中の欄の段）に書く
		{ id: "bamboo_strip", category: "material", color: "#c8b478" },
		{ id: "bamboo_strip_bundle", category: "material", color: "#b4a064" },
		{ id: "thread_bundle", category: "material", color: "#ebe6d7" },
		{ id: "cloth_bundle", category: "material", color: "#d7d0bc" },
		{ id: "crude_oil", category: "material", color: "#1e1a16" },
		{ id: "plastic", category: "material", color: "#e6eef5" },
		{ id: "hide", category: "material", color: "#966946" },
		// 粘土・タイル・煉瓦（決定 0130 の 4 段目。窯は作らず炉で焼く）
		{ id: "clay", category: "material", color: "#a08064" },
		{ id: "bamboo", category: "material", color: "#96a555" }, // 竹林の竹を斧で切る（2026-11-23）
		{ id: "tile", category: "material", color: "#c86e4b" },
		{ id: "brick", category: "material", color: "#af5037" },
		{ id: "tile_wall", category: "building", color: "#c86e4b" },
		{ id: "tile_wall_yellow", category: "building", color: "#e6c85a" },
		{ id: "tile_wall_pink", category: "building", color: "#ebaab9" },
		{ id: "tile_wall_purple", category: "building", color: "#96466e" },
		{ id: "tile_wall_red", category: "building", color: "#be2d2d" },
		{ id: "tile_wall_blue", category: "building", color: "#466ec8" },
		{ id: "tile_wall_beige", category: "building", color: "#cdb996" },
		{ id: "brick_wall", category: "building", color: "#af5037" },
		// 石と煉瓦の新しい建材（決定 0133。置き方は 8 段目）
		{ id: "brick_wall_curved", category: "building", color: "#af5037" },
		{ id: "stone_wall_curved", category: "building", color: "#96948e" },
		{ id: "stone_pillar", category: "building", color: "#8c8c91" }, // 床・屋根を 1〜4 マス張り出せる（2026-12-24。決定 0163）
		{ id: "iron_pillar", category: "building", color: "#c4462d" }, // 決定 0163：重量鉄骨の赤い柱。床・屋根を 6〜9 マス張り出せる
		{ id: "stone_stairs_straight", category: "building", color: "#8c8c91" },
		{ id: "stone_stairs_curve", category: "building", color: "#8c8c91" },
		// かばん（#54）：背中の欄（マントと同じ欄）。extraSlots だけ持ち物の枠が増える
		{ id: "bag_medium", category: "armor", slot: "back", defense: 0, extraSlots: 24, color: "#8c643c" },
		{ id: "bag_large", category: "armor", slot: "back", defense: 0, extraSlots: 48, color: "#3c3c41" },
		{ id: "house_small", category: "house", color: "#ebe1cd" },
		{ id: "workbench", category: "station", fuel: 1, color: "#aa7d50" },
		{ id: "furnace", category: "station", color: "#6e6964" },
		{ id: "mortar", category: "station", color: "#96969b" },
		{ id: "sap", category: "material", color: "#efe9d6" },
		{ id: "rubber_log", category: "material", fuel: 2, color: "#c8bea0" },
		// 木の種類（決定 0130）：楢（wood）とゴムのほかの丸太。どれも作り方の「丸太」に使える（1 回の作り方に違う木は混ぜない）
		{ id: "cedar_log", category: "material", fuel: 2, color: "#784632" },
		{ id: "pine_log", category: "material", fuel: 3, color: "#5f4b3c" },
		{ id: "birch_log", category: "material", fuel: 2, color: "#e1ded2" },
		{ id: "cherry_log", category: "material", fuel: 2, color: "#5f3c37" },
		{ id: "walnut_log", category: "material", fuel: 3, color: "#463223" },
		// ニンジン（2026-11-09。馬のえさ）
		{ id: "carrot", category: "material", color: "#e8892a" },
		// 稲と米（2026-11-27）：籾を植えて稲、刈ると稲束、すり鉢で米、炉で炊くとご飯（食べ物）
		{ id: "rice_sheaf", category: "material", color: "#d6b252" },
		{ id: "rice", category: "material", color: "#f0eee4" },
		{ id: "cooked_rice", category: "material", color: "#fcfcf8" },
		// 卵（決定 0148）：鶏が産む生卵（投げる・ご飯にかける・炉で焼く）、ゆで卵、卵かけご飯
		{ id: "raw_egg", category: "material", color: "#d9a27a" },
		{ id: "boiled_egg", category: "material", color: "#f6f4ee" },
		{ id: "egg_rice", category: "material", color: "#f2cf5a" },
		// トマト（決定 0149）：畑の株から摘む（株は残って何度も実る）。生で食べる・投げる・オムライス
		{ id: "tomato", category: "material", color: "#d7231e" },
		{ id: "omurice", category: "material", color: "#f0c84a" },
		// 季節に採れる物（決定 0130。どんぐりとくるみは種）
		{ id: "dandelion", category: "material", color: "#f5d728" }, // 花は染料の色ごと（決定 0133）
		{ id: "safflower", category: "material", color: "#f08c28" },
		{ id: "dayflower", category: "material", color: "#3c6ee6" },
		{ id: "indigo_leaf", category: "material", color: "#326e3c" }, // タデアイの葉（青の染料。2026-12-21 に藍の葉から改名）
		{ id: "artichoke", category: "material", color: "#82a564" }, // チョウセンアザミ（多年草。決定 0133）
		{ id: "cardoon", category: "material", color: "#965adc" },
		{ id: "cardoon_seed", category: "seed", color: "#967850" },
		{ id: "cherry_petal", category: "material", color: "#fac3d2" },
		{ id: "berry", category: "material", color: "#aa1e46" },
		{ id: "beetle", category: "material", color: "#2d1e14" },
		{ id: "honey", category: "material", color: "#e6aa28" },
		{ id: "honeycomb", category: "material", color: "#c8963c" }, // 蜂の巣（すり鉢ではちみつ 5。決定 0137）
		{ id: "aroma_mushroom", category: "material", color: "#78502d" },
		{ id: "fallen_leaves", category: "material", fuel: 0.5, color: "#be7832" },
		{ id: "pine_cone", category: "material", fuel: 2, color: "#6e4b2d" },
		{ id: "snowball", category: "material", color: "#f5f8fc" },
		{ id: "snowman", category: "material", color: "#f8faff" }, // 雪玉 3 つ（決定 0130）
		// 空き瓶とホタルの瓶（決定 0130）：浜の砂 → 炉でガラス → 作業台で空き瓶 3 本 → 夏の夜の水辺でホタルを捕まえる
		{ id: "ice", category: "material", color: "#bee1f5" }, // 冬の池と湖の薄い氷を割る（決定 0130）
		{ id: "sand", category: "material", color: "#e2cd96" },
		{ id: "glass", category: "material", color: "#c8e6eb" },
		{ id: "empty_bottle", category: "material", color: "#cde8ee" },
		{ id: "seawater_bottle", category: "material", color: "#d6e6ee" }, // 「海水」。海でくむ（決定 0164）。「水」と同じ見た目（すき通った液体の瓶。名前で見分ける）
		{ id: "water_bottle", category: "material", color: "#d6e6ee" }, // 「水」。川・湖・池でくむ（決定 0164） // ホタルの瓶の材料（ホタルは虫取り網で捕まえる。2026-11-18）
		{ id: "firefly", category: "material", color: "#c8e65a" }, // 虫取り網で捕まえる（2026-11-18）
		{ id: "firefly_jar", category: "material", color: "#d7ff78" }, // 空き瓶 1・ホタル 1 を手で（2026-11-18）
		{ id: "wire", category: "material", color: "#aaaaaf" }, // 作業台で金属の延べ棒 1 つ → 5 本（2026-11-18）
		{ id: "rubber", category: "material", color: "#2e2e32" },
		{ id: "cable", category: "cable", color: "#232326" },
		{ id: "gel_tank", category: "machine", color: "#c87d46" },
		{ id: "power_generator", category: "machine", color: "#787d87" },
		{ id: "power_hub", category: "machine", color: "#5a5f69" },
		{ id: "auto_lumber", category: "machine", color: "#8a7a5a" },
		{ id: "auto_miner", category: "machine", color: "#8a8a8f" },
		{ id: "chest", category: "machine", color: "#96693c" },
		{ id: "large_chest", category: "machine", color: "#8a5f34" },
		{ id: "warehouse", category: "machine", color: "#6e737d" },
		{ id: "distiller", category: "station", color: "#c87846" },
		{ id: "herb", category: "material", fuel: 0.5, color: "#5aa060" },
		{ id: "mushroom", category: "material", color: "#c8322d" },
		// 虫と魚は種類ごと（決定 0133）
		{ id: "red_longhorn", category: "material", color: "#be2823" },
		{ id: "stag_beetle", category: "material", color: "#321e14" },
		{ id: "grasshopper", category: "material", color: "#6e963c" },
		{ id: "blister_beetle", category: "material", color: "#28325f" },
		{ id: "crucian_carp", category: "material", color: "#968c64" },
		{ id: "carp", category: "material", color: "#c8783c" },
		{ id: "catfish", category: "material", color: "#505046" },
		{ id: "smelt", category: "material", color: "#becdd7" },
		{ id: "horse_mackerel", category: "material", color: "#7896a5" },
		// 秘薬（決定 0169）：植物 5 種は摘む、ナマズのヒゲはすり鉢で
		{ id: "chili", category: "material", color: "#e12d19" },
		{ id: "poison_mushroom", category: "material", color: "#7d3caa" },
		{ id: "dandelion_fluff", category: "material", color: "#f5f5f0" },
		{ id: "night_cereus", category: "material", color: "#faf5e1" },
		{ id: "catfish_whisker", category: "material", color: "#46443e" },
		{ id: "sansho_berry", category: "material", color: "#6e9632" },
		// 木の斧・木のつるはしはなくした（2026-11-11 村上。木の刃で木は伐れず、岩も掘れない）
		// 弓矢（決定 0132）：木の弓は引いて射る（手に持った攻撃は弱い）。矢は持ち物から使う
		{ id: "wooden_bow", category: "weapon", slot: "hand", durability: 120, attack: { damage: 2, cooldown: 0.8, reach: 4 }, fuel: 1, color: "#8c5f37" },
		{ id: "wooden_arrow", category: "weapon", color: "#966e46" },
		{ id: "feather", category: "material", color: "#f5f2eb" }, // 鶏が落とす
		// 鶏肉（決定 0141）：鶏の死体を刃物でさばくと生の鶏肉。炉で焼くと焼き鶏肉。食べると回復（生は 3 割でお腹をこわす）
		{ id: "raw_chicken", category: "material", color: "#f0b4a0" },
		{ id: "cooked_chicken", category: "material", color: "#b4783c" },
		{ id: "wooden_sword", category: "weapon", slot: "hand", durability: 30, gather: ["blade"], power: 1, attack: { damage: 10, cooldown: 0.6, reach: 7 }, fuel: 1, color: "#9b6a3c" },
		{ id: "potion_heal", category: "potion", color: "#e05a6e" },
		{ id: "potion_regen", category: "potion", color: "#e89ab4" },
		{ id: "potion_swift", category: "potion", color: "#7cc8e8" },
		{ id: "potion_poison", category: "potion", color: "#7a4aa0" },
		{ id: "potion_nightvision", category: "potion", color: "#5a6eeb" },
		{ id: "potion_honey", category: "potion", color: "#e6aa28" }, // はちみつの薬（決定 0130）
		{ id: "leaf_mold", category: "material", color: "#5a4128" }, // 腐葉土（落ち葉 4 つ）
		{ id: "fishing_rod", category: "tool", slot: "hand", durability: 80, gather: ["rod"], attack: { damage: 3, cooldown: 0.6, reach: 12 }, color: "#a07850" },
		// 鍬と種（決定 0070）
		{ id: "wooden_hoe", category: "tool", slot: "hand", durability: 30, gather: ["till"], attack: { damage: 4, cooldown: 0.7, reach: 6 }, fuel: 1, color: "#9b6a3c" },
		{ id: "stone_hoe", category: "tool", slot: "hand", durability: 60, achievement: "stone", gather: ["till"], attack: { damage: 5, cooldown: 0.7, reach: 6 }, color: "#8d8d93" },
		{ id: "bronze_hoe", category: "tool", slot: "hand", durability: 150, achievement: "bronze", gather: ["till"], attack: { damage: 7, cooldown: 0.65, reach: 6 }, color: "#b0793c" },
		{ id: "iron_hoe", category: "tool", slot: "hand", durability: 300, achievement: "iron", gather: ["till"], attack: { damage: 9, cooldown: 0.6, reach: 6 }, color: "#b4b9c3" },
		{ id: "uproot_shears", category: "tool", slot: "hand", durability: 100, achievement: "iron", attack: { damage: 2, cooldown: 0.8, reach: 6 }, color: "#b4b9c3" },
		{ id: "sapling", category: "seed", color: "#4f8a3c" },
		{ id: "rubber_sapling", category: "seed", color: "#2f6e3c" },
		{ id: "cedar_sapling", category: "seed", color: "#3a6a46" },
		{ id: "pine_sapling", category: "seed", color: "#3f6e50" },
		{ id: "birch_sapling", category: "seed", color: "#7aa85a" },
		{ id: "cherry_sapling", category: "seed", color: "#c98aa0" },
		{ id: "walnut_sapling", category: "seed", color: "#4a6e3a" },
		{ id: "carrot_seed", category: "seed", color: "#c9a06a" },
		{ id: "rice_seed", category: "seed", color: "#be9b50" }, // 籾（2026-11-27）
		{ id: "tomato_seed", category: "seed", color: "#c8aa82" }, // トマトの種（決定 0149）
		{ id: "cotton_seed", category: "seed", color: "#8c7a64" }, // 綿の種（決定 0161）
		{ id: "acorn", category: "seed", color: "#825528" },
		{ id: "walnut_nut", category: "seed", color: "#967346" },
		{ id: "herb_seed", category: "seed", color: "#7ab450" },
		{ id: "grass_seed", category: "seed", color: "#9cc85a" },
		{ id: "seeder", category: "machine", color: "#6e825f" },
		// ベルトコンベア（決定 0071）
		{ id: "conveyor_in", category: "machine", color: "#c87d46" },
		{ id: "conveyor_out", category: "machine", color: "#c87d46" },
		{ id: "conveyor_belt", category: "machine", color: "#2a2a2e" },
		{ id: "sorter2", category: "machine", color: "#5aa05a" },
		{ id: "sorter3", category: "machine", color: "#5aa05a" },
		// 組立機（決定 0073）
		{ id: "assembler", category: "machine", color: "#5f6e8c" },
		{ id: "electric_furnace", category: "machine", color: "#46484e" }, // 電気炉（アルミを作る。2026-11-11）
		{ id: "bauxite", category: "material", color: "#b45a3c" }, // まだ手に入らない（ほかの山・ダンジョン）
		{ id: "alumina", category: "material", color: "#f0f0f5" },
		{ id: "aluminum", category: "material", color: "#cdd2da" },
		{ id: "aluminum_door", category: "building", color: "#bec4cd" },
		{ id: "sash_push_window", category: "building", color: "#bec4cd" },
		{ id: "sash_window", category: "building", color: "#bec4cd" },
		// 水晶とクリスタル、ダンプカー（決定 0074）
		{ id: "quartz", category: "material", color: "#bea0ff" },
		{ id: "crystal", category: "crystal", color: "#c8b4ff" },
		{ id: "crystal_book", category: "crystal", color: "#5a3c78" },
		{ id: "dump_truck", category: "machine", color: "#e6aa28" },
		// ジェネレーター付き投光器（2026-11-07）
		{ id: "floodlight", category: "machine", color: "#cd372d" },
		// 整地（決定 0094〜0096）：自分の土地だけ
		{ id: "shovel", category: "tool", slot: "hand", durability: 300, gather: ["clay"], attack: { damage: 6, cooldown: 0.7, reach: 6 }, color: "#8a8a90" },
		{ id: "roller", category: "tool", slot: "hand", durability: 300, attack: { damage: 5, cooldown: 0.8, reach: 6 }, color: "#8d8d93" },
		{ id: "damper", category: "tool", slot: "hand", durability: 300, attack: { damage: 5, cooldown: 0.8, reach: 6 }, color: "#8d8d93" },
		{ id: "scroll_fix_land", category: "scroll", color: "#d8c89a" }, // 手に持つが、攻撃がないので武器の表には出さない
		{ id: "genno_map", category: "scroll", color: "#d8c49a" }, // ゲンノウ国の地図（決定 0145。運営の店で 300 リベット。ダブルクリック・M で全画面の地図）
		// 乗り物（2026-11-09。いまはまだ手に入らない）
		{ id: "horse", category: "mount", color: "#8a5a32" },
		{ id: "hover_bike", category: "mount", color: "#3c8cd2" },
		{ id: "stick", category: "weapon", slot: "hand", fuel: 0.5, attack: { damage: 8, cooldown: 0.6, reach: 7 }, color: "#826040" },
		{ id: "bug_net", category: "tool", slot: "hand", durability: 60, gather: ["net"], attack: { damage: 1, cooldown: 0.6, reach: 6 }, color: "#ebebe1" }, // 虫取り網（作業台で木の棒 1・ワイヤー 1・糸 4。2026-11-18）
		{ id: "stone_knife", category: "tool", slot: "hand", durability: 60, achievement: "stone", gather: ["blade", "knife"], power: 2, attack: { damage: 7, cooldown: 0.5, reach: 5 }, color: "#8d8d93" },
		{ id: "stone_axe", category: "tool", slot: "hand", durability: 60, achievement: "stone", gather: ["axe", "blade"], power: 2, attack: { damage: 14, cooldown: 0.7, reach: 6 }, color: "#8d8d93" },
		{ id: "stone_pickaxe", category: "tool", slot: "hand", durability: 60, achievement: "stone", gather: ["pickaxe"], power: 2, attack: { damage: 7, cooldown: 0.7, reach: 6 }, color: "#8d8d93" },
		{ id: "stone_spear", category: "weapon", slot: "hand", durability: 60, achievement: "stone", attack: { damage: 14, cooldown: 0.8, reach: 9 }, color: "#8d8d93" },
		{ id: "bronze_axe", category: "tool", slot: "hand", durability: 150, achievement: "bronze", gather: ["axe", "blade"], power: 3, attack: { damage: 20, cooldown: 0.65, reach: 6 }, color: "#cd8c46" },
		{ id: "bronze_pickaxe", category: "tool", slot: "hand", durability: 150, achievement: "bronze", gather: ["pickaxe"], power: 3, attack: { damage: 10, cooldown: 0.65, reach: 6 }, color: "#cd8c46" },
		{ id: "bronze_sword", category: "weapon", slot: "hand", durability: 150, achievement: "bronze", gather: ["blade"], power: 3, attack: { damage: 22, cooldown: 0.6, reach: 7 }, color: "#cd8c46" },
		{ id: "axe", category: "tool", slot: "hand", durability: 300, achievement: "iron", gather: ["axe", "blade"], power: 4, attack: { damage: 24, cooldown: 0.6, reach: 6 }, color: "#a5aab4" },
		{ id: "pickaxe", category: "tool", slot: "hand", durability: 300, achievement: "iron", gather: ["pickaxe"], power: 4, attack: { damage: 12, cooldown: 0.6, reach: 6 }, color: "#a5aab4" },
		{ id: "knife", category: "tool", slot: "hand", durability: 300, achievement: "iron", gather: ["blade", "knife"], power: 4, attack: { damage: 12, cooldown: 0.45, reach: 5 }, color: "#a5aab4" },
		{ id: "iron_sword", category: "weapon", slot: "hand", durability: 300, achievement: "iron", gather: ["blade"], power: 4, attack: { damage: 30, cooldown: 0.55, reach: 7 }, color: "#a5aab4" },
		{ id: "wooden_shield", category: "armor", slot: "shield", defense: 2, durability: 40, fuel: 1, color: "#96704a" },
		{ id: "bronze_helmet", category: "armor", slot: "helmet", defense: 2, durability: 150, achievement: "bronze", color: "#cd8c46" },
		{ id: "bronze_shield", category: "armor", slot: "shield", defense: 4, durability: 150, achievement: "bronze", color: "#cd8c46" },
		{ id: "iron_helmet", category: "armor", slot: "helmet", defense: 3, durability: 300, achievement: "iron", color: "#a5aab4" },
		{ id: "iron_shield", category: "armor", slot: "shield", defense: 6, durability: 300, achievement: "iron", color: "#a5aab4" },
		{ id: "large_iron_shield", category: "armor", slot: "shield", defense: 9, durability: 450, achievement: "iron", color: "#9aa0aa" },
		{ id: "iron_armor_top", category: "armor", slot: "armor_top", defense: 5, durability: 300, achievement: "iron", color: "#a5aab4" },
		{ id: "iron_armor_bottom", category: "armor", slot: "armor_bottom", defense: 4, durability: 300, achievement: "iron", color: "#a5aab4" },
		{ id: "iron_boots", category: "armor", slot: "boots", defense: 2, durability: 300, achievement: "iron", color: "#a5aab4" },
		{ id: "iron_gauntlets", category: "armor", slot: "armor_arm", defense: 2, durability: 300, achievement: "iron", color: "#a5aab4" }, // 決定 0168
		{ id: "land_glasses", category: "armor", slot: "helmet", defense: 0, color: "#5aff8c" },
		{ id: "compass", category: "armor", slot: "wrist", defense: 0, color: "#c4a052" },
		// 腕時計・スマートウォッチ・明かり（決定 0143）。スマートウォッチ・懐中電灯・ヘッドライトはまだ手に入らない（作っている）
		{ id: "watch", category: "armor", slot: "wrist", defense: 0, color: "#d6ac50" },
		{ id: "smartwatch", category: "armor", slot: "wrist", defense: 0, color: "#3c3c46" },
		{ id: "flashlight", category: "tool", slot: "hand", color: "#46464e" },
		{ id: "headlight", category: "armor", slot: "helmet", defense: 0, color: "#46464e" },
		{ id: "cpu", category: "material", color: "#2f6b45" },
		{ id: "mini_generator", category: "material", color: "#c8aa82" },
	],
	// 作り方：pattern は上の行から 1 文字が枠 1 つ（"." は空き）。形はどこに置いてもよく、左右の裏返しもよい
	key: { D: "thread", F: "feather", U: "aluminum", O: "clay", J: "brick", M: "lime", Z: "glass", W: "wood", S: "stone", T: "stick", V: "vine", G: "grass", B: "bronze", I: "iron_ingot", C: "copper", R: "rubber", Q: "quartz", Y: "crystal", H: "chest", L: "large_chest", A: "gold", N: "gel_tank", E: "power_generator", X: "wire", P: "mini_generator", K: "bamboo", p: "plastic" },
	recipes: [
		{ output: "stick", amount: 1, station: "hand", pattern: ["W"] },
		{ output: "vine", amount: 1, station: "hand", pattern: ["GG", "G."] },
		{ output: "workbench", amount: 1, station: "hand", pattern: ["WW", "WW"] },
		{ output: "roof", amount: 1, station: "hand", pattern: ["S", "W"] },
		{ output: "stone_block", amount: 1, station: "hand", pattern: ["SS"] },
		{ output: "stone_wall", amount: 1, station: "hand", pattern: ["S", "S"] },
		{ output: "plaster_wall", amount: 1, station: "hand", pattern: ["M", "S"] },
		{ output: "cobblestone", amount: 4, station: "hand", pattern: ["SS", "SS"] },
		{ output: "brick_wall", amount: 1, station: "hand", pattern: ["JJ", "JJ"] },
		{ output: "brick_wall_curved", amount: 1, station: "hand", pattern: ["J.", ".J"] }, // 曲がり壁（決定 0133）
		{ output: "stone_wall_curved", amount: 1, station: "hand", pattern: ["S.", ".S"] },
		{ output: "stone_pillar", amount: 2, station: "workbench", pattern: ["S", "S", "S"] },
		{ output: "iron_pillar", amount: 1, station: "workbench", pattern: ["IIII", "IIII", "IIII", "IIII"] }, // 鉄の延べ棒 16 で 1 本（2026-12-17 村上）
		{ output: "stone_stairs_straight", amount: 1, station: "workbench", pattern: ["S..", "SS.", "SSS"] },
		{ output: "stone_stairs_curve", amount: 1, station: "workbench", pattern: ["S...", "SS..", ".SS.", "..SS"] },
		{ output: "retaining_wall", amount: 2, station: "workbench", pattern: ["SS", "SS", "SS"] },
		{ output: "furnace", amount: 1, station: "workbench", pattern: ["SSS", "S.S", "SSS"] },
		{ output: "wooden_sword", amount: 1, station: "workbench", pattern: ["W", "W", "T"] },
		{ output: "wooden_bow", amount: 1, station: "workbench", pattern: [".TV", "T.V", ".TV"] },
		{ output: "wooden_bow", amount: 1, station: "workbench", pattern: [".TD", "T.D", ".TD"] },
		{ output: "wooden_arrow", amount: 4, station: "workbench", pattern: ["I", "T", "F"] },
		{ output: "fishing_rod", amount: 1, station: "workbench", pattern: ["..K", ".KV", "K.V", "..I"] }, // 竹の延べ竿（竹 3 本・つる 2 本・釣り針の鉄 1 つ。2026-12-24）
		{ output: "wooden_hoe", amount: 1, station: "workbench", pattern: ["WW", ".T", ".T"] },
		{ output: "stone_hoe", amount: 1, station: "workbench", pattern: ["SS", ".T", ".T"] },
		{ output: "bronze_hoe", amount: 1, station: "workbench", pattern: ["BB", ".T", ".T"] },
		{ output: "iron_hoe", amount: 1, station: "workbench", pattern: ["II", ".T", ".T"] },
		{ output: "shovel", amount: 1, station: "workbench", pattern: ["I", "T", "T"] },
		{ output: "roller", amount: 1, station: "workbench", pattern: ["SSS", ".T."] },
		{ output: "damper", amount: 1, station: "workbench", pattern: [".T.", "III"] },
		{ output: "seeder", amount: 1, station: "workbench", pattern: ["GGG", "ICI", "III"] },
		{ output: "conveyor_belt", amount: 6, station: "workbench", pattern: ["RRR", "III"] },
		{ output: "conveyor_in", amount: 1, station: "workbench", pattern: ["RRR", "ICI", "I.I"] },
		{ output: "conveyor_out", amount: 1, station: "workbench", pattern: ["I.I", "ICI", "RRR"] },
		{ output: "sorter2", amount: 1, station: "workbench", pattern: ["RCR", "III"] },
		{ output: "sorter3", amount: 1, station: "workbench", pattern: ["RCR", "ICI", "III"] },
		{ output: "assembler", amount: 1, station: "workbench", pattern: ["III", "IWI", "ICI"] },
		{ output: "electric_furnace", amount: 1, station: "workbench", pattern: ["ICI", "I.I", "III"] },
		{ output: "aluminum_door", amount: 1, station: "workbench", pattern: ["UU", "UU", "UU"] },
		{ output: "sash_push_window", amount: 1, station: "workbench", pattern: ["UUU", "UZU", "UUU"] },
		{ output: "sash_window", amount: 1, station: "workbench", pattern: ["UZUZ", "UZUZ", "UZUZ"] },
		{ output: "crystal", amount: 1, station: "workbench", pattern: ["Q", "S"] },
		{ output: "crystal_book", amount: 1, station: "workbench", pattern: ["WWW", "WYW", "WWW"] },
		{ output: "dump_truck", amount: 1, station: "workbench", pattern: ["I.II", "IIII", "IC.I", "R..R"] },
		{ output: "floodlight", amount: 1, station: "workbench", pattern: ["QQQQ", ".II.", ".II.", "RNER"] },
		{ output: "mortar", amount: 1, station: "workbench", pattern: ["S.S", ".S."] },
		{ output: "distiller", amount: 1, station: "workbench", pattern: [".C.", "C.C", "CCC"] },
		{ output: "cable", amount: 4, station: "workbench", pattern: ["R", "C", "R"] },
		{ output: "gel_tank", amount: 1, station: "workbench", pattern: ["C.C", "C.C", "CCC"] },
		{ output: "power_generator", amount: 1, station: "workbench", pattern: ["III", "ICI", "III"] },
		{ output: "power_hub", amount: 1, station: "workbench", pattern: [".C.", "CIC", ".C."] },
		{ output: "auto_lumber", amount: 1, station: "workbench", pattern: ["WWW", "ICI", "III"] },
		{ output: "auto_miner", amount: 1, station: "workbench", pattern: ["SSS", "ICI", "III"] },
		{ output: "chest", amount: 1, station: "workbench", pattern: ["WWW", "WIW", "WWW"] },
		{ output: "large_chest", amount: 1, station: "workbench", pattern: ["HH"] },
		{ output: "warehouse", amount: 1, station: "workbench", pattern: ["LLLL", "L..L", "LLLL"] },
		{ output: "stone_knife", amount: 1, station: "workbench", pattern: ["S", "T"] },
		{ output: "stone_axe", amount: 1, station: "workbench", pattern: ["SS", "VT"] },
		{ output: "stone_pickaxe", amount: 1, station: "workbench", pattern: ["SSS", ".V.", ".T.", ".T."] },
		{ output: "stone_spear", amount: 1, station: "workbench", pattern: ["S", "V", "T", "T"] },
		{ output: "wooden_shield", amount: 1, station: "workbench", pattern: ["WWW", ".I."] },
		{ output: "bronze_axe", amount: 1, station: "workbench", pattern: ["BB", ".T"] },
		{ output: "bronze_pickaxe", amount: 1, station: "workbench", pattern: ["BBB", ".T.", ".T."] },
		{ output: "bronze_sword", amount: 1, station: "workbench", pattern: ["B", "B", "B", "T"] },
		{ output: "bronze_helmet", amount: 1, station: "workbench", pattern: ["BBB", "B.B"] },
		{ output: "bronze_shield", amount: 1, station: "workbench", pattern: ["BWB", "BWB"] },
		{ output: "axe", amount: 1, station: "workbench", pattern: ["II", ".T"] },
		{ output: "pickaxe", amount: 1, station: "workbench", pattern: ["III", ".T.", ".T."] },
		{ output: "knife", amount: 1, station: "workbench", pattern: ["I", "T"] },
		{ output: "uproot_shears", amount: 1, station: "workbench", pattern: ["I.I", "T.T"] },
		{ output: "iron_sword", amount: 1, station: "workbench", pattern: ["I", "I", "I", "T"] },
		{ output: "iron_helmet", amount: 1, station: "workbench", pattern: ["III", "I.I"] },
		{ output: "iron_shield", amount: 1, station: "workbench", pattern: ["II", "II"] },
		{ output: "large_iron_shield", amount: 1, station: "workbench", pattern: ["III", "III", ".I."] },
		{ output: "land_glasses", amount: 1, station: "workbench", pattern: ["pXXp", "ZPXZ"] },
		{ output: "compass", amount: 1, station: "workbench", pattern: [".I.", "ICI", ".I."] },
		{ output: "watch", amount: 1, station: "workbench", pattern: [".A.", "RZR", ".I."] },
		// CPU（["QAQ", ".X."]）はスマートウォッチとともに保留（2026-11-21 村上）
		{ output: "mini_generator", amount: 1, station: "workbench", pattern: ["CIC", ".X."] },
		{ output: "flashlight", amount: 1, station: "workbench", pattern: ["ZPII"] },
		{ output: "headlight", amount: 1, station: "workbench", pattern: ["RIZ", ".P."] },
		{ output: "iron_armor_top", amount: 1, station: "workbench", pattern: ["I.I", "III", "III"] },
		{ output: "iron_armor_bottom", amount: 1, station: "workbench", pattern: ["III", "I.I", "I.I"] },
		{ output: "iron_boots", amount: 1, station: "workbench", pattern: ["I.I", "I.I"] },
		{ output: "iron_gauntlets", amount: 1, station: "workbench", pattern: ["I..I", "I..I"] }, // 決定 0168（並べ方は仮）
		{ output: "empty_bottle", amount: 3, station: "workbench", pattern: ["Z.Z", ".Z."] }, // ガラス 3 つで空き瓶 3 本（決定 0130）
	],
	// 炉で焼く物（合わせ焼きは材料がそろっていれば先に焼く）
	smelt: [
		{ output: "lime", amount: 1, inputs: { stone: 1 } }, // 漆喰の壁のもと（決定 0130）
		{ output: "alumina", amount: 1, inputs: { bauxite: 1 } }, // バイヤー法を縮めた物
		{ output: "tile", amount: 4, inputs: { clay: 2, sand: 1 } }, // 粘土と砂の合わせ焼き（生地はなくした。決定 0133）
		{ output: "brick", amount: 1, inputs: { clay: 1 } },
		{ output: "iron_ingot", amount: 1, inputs: { iron_ore: 1 } },
		{ output: "gold", amount: 1, inputs: { gold_ore: 1 } },
		{ output: "silver", amount: 1, inputs: { silver_ore: 1 } }, // 決定 0167
		{ output: "copper", amount: 1, inputs: { copper_ore: 1 } },
		{ output: "tin", amount: 1, inputs: { tin_ore: 1 } },
		{ output: "charcoal", amount: 1, inputs: { wood: 1 } },
		{ output: "charcoal", amount: 1, inputs: { cedar_log: 1 } },
		{ output: "charcoal", amount: 1, inputs: { pine_log: 1 } },
		{ output: "charcoal", amount: 1, inputs: { birch_log: 1 } },
		{ output: "charcoal", amount: 1, inputs: { cherry_log: 1 } },
		{ output: "charcoal", amount: 1, inputs: { walnut_log: 1 } },
		{ output: "charcoal", amount: 1, inputs: { rubber_log: 1 } },
		{ output: "rubber", amount: 1, inputs: { sap: 1 } },
		{ output: "glass", amount: 1, inputs: { sand: 1 } }, // 浜の砂（決定 0130）
		{ output: "cooked_chicken", amount: 1, inputs: { raw_chicken: 1 } }, // 決定 0141
		{ output: "cooked_rice", amount: 1, inputs: { rice: 1 } }, // 米を炊くとご飯（2026-11-27）
		{ output: "boiled_egg", amount: 1, inputs: { raw_egg: 1 } }, // 生卵を焼くとゆで卵（決定 0148）
		{ output: "bronze", amount: 1, inputs: { copper_ore: 3, tin_ore: 1 } },
		{ output: "bronze", amount: 1, inputs: { copper: 3, tin: 1 } },
	],
	// 採集できる資源
	resources: [
		{ id: "tree", item: "wood", tool: "axe", amount: 1, yield: [1, 3], effort: 2, regrowSeconds: 300, best: 2, bare: true }, // 楢。倒すと丸太 1〜3 個（決定 0081・0130）
		{ id: "cedar_tree", item: "cedar_log", tool: "axe", amount: 1, yield: [2, 4], effort: 2, regrowSeconds: 300, best: 2, bare: true }, // 木の種類（決定 0130）
		{ id: "pine_tree", item: "pine_log", tool: "axe", amount: 1, yield: [1, 3], effort: 2, regrowSeconds: 300, best: 2, bare: true },
		{ id: "birch_tree", item: "birch_log", tool: "axe", amount: 1, yield: [1, 3], effort: 2, regrowSeconds: 300, best: 2, bare: true },
		{ id: "cherry_tree", item: "cherry_log", tool: "axe", amount: 1, yield: [1, 2], effort: 3, regrowSeconds: 450, best: 3, bare: true },
		{ id: "walnut_tree", item: "walnut_log", tool: "axe", amount: 1, yield: [1, 2], effort: 4, regrowSeconds: 600, best: 4, bare: true },
		{ id: "bamboo", item: "bamboo", tool: "axe", amount: 1, regrowSeconds: 240, best: 2 }, // 竹林の竹（1 本ずつ。切ると切り株、4 分で生え直す。2026-11-23）
		{ id: "rubber_tree", item: "sap", tool: "knifeBottle", amount: 10, amountRange: [8, 12], regrowSeconds: 400, best: 1, fell: { tool: "axe", item: "rubber_log", effort: 2, yield: [1, 3] } }, // 決定 0082
		{ id: "rock", item: "stone", tool: "pickaxe", amount: 5, regrowSeconds: 300, best: 3 }, // 岩・石炭・銅・錫は青銅（2026-11-11 村上「石対石は適正ではない」）
		{ id: "coal", item: "coal", tool: "pickaxe", amount: 4, regrowSeconds: 600, best: 3 }, // 2026-11-05
		{ id: "copper", item: "copper_ore", tool: "pickaxe", amount: 3, regrowSeconds: 600, best: 3 },
		{ id: "tin", item: "tin_ore", tool: "pickaxe", amount: 3, regrowSeconds: 600, best: 3 },
		{ id: "iron", item: "iron_ore", tool: "pickaxe", amount: 3, regrowSeconds: 900, best: 4 },
		{ id: "quartz", item: "quartz", tool: "pickaxe", amount: 3, regrowSeconds: 900, best: 3 },
		{ id: "silver", item: "silver_ore", tool: "pickaxe", amount: 2, regrowSeconds: 1500, best: 4 }, // 決定 0167
		{ id: "gold", item: "gold_ore", tool: "pickaxe", amount: 2, regrowSeconds: 1800, best: 4 },
		{ id: "grass", item: "grass", tool: "blade", amount: 1, regrowSeconds: 300, best: 1, oneSwing: true }, // 草原（決定 0080）：1 マスで 1 つ、目の前の横 3 マス
		{ id: "herb", item: "herb", tool: "hand", amount: 2, regrowSeconds: 180, oneSwing: true },
		{ id: "mushroom", item: "mushroom", tool: "hand", amount: 2, regrowSeconds: 180, oneSwing: true },
		{ id: "chili", item: "chili", tool: "hand", amount: 2, regrowSeconds: 180, oneSwing: true }, // 秘薬の植物（決定 0169）。薬草・キノコの近く
		{ id: "poison_mushroom", item: "poison_mushroom", tool: "hand", amount: 2, regrowSeconds: 180, oneSwing: true },
		{ id: "dandelion_fluff", item: "dandelion_fluff", tool: "hand", amount: 3, regrowSeconds: 180, oneSwing: true },
		{ id: "night_cereus", item: "night_cereus", tool: "hand", amount: 1, regrowSeconds: 300, oneSwing: true }, // 夜（19〜5 時）だけ
		{ id: "sansho_berry", item: "sansho_berry", tool: "hand", amount: 2, regrowSeconds: 180, oneSwing: true }, // 2026-12-24
		{ id: "deadwood", item: "red_longhorn", items: ["red_longhorn", "stag_beetle", "beetle"], tool: "net", amount: 2, amountRange: [1, 2], regrowSeconds: 240, oneSwing: true }, // 春〜夏だけ（決定 0133）。1 本には 1 種類だけが 1〜2 匹。カブトムシは 6〜8 月。網以外で叩くと逃げる（2026-11-19）
		{ id: "pond", item: "crucian_carp", items: ["crucian_carp", "carp", "catfish"], tool: "rod", amount: 10, regrowSeconds: 300 }, // ナマズは夜
		{ id: "sea", item: "horse_mackerel", tool: "rod", amount: 8, regrowSeconds: 400 }, // 海の釣り場（南の浜の沖。決定 0133）
		{ id: "carrot", item: "carrot", tool: "hand", amount: 3, regrowSeconds: 240, oneSwing: true }, // 畑で育てたニンジン（2026-11-09）
		{ id: "rice_plant", item: "rice_sheaf", tool: "blade", amount: 2, regrowSeconds: 300, oneSwing: true, best: 1 }, // 畑で籾から育てた稲（2026-11-27）
		{ id: "tomato_plant", item: "tomato", tool: "hand", amount: 3, regrowSeconds: 300, oneSwing: true, perennial: true }, // 畑のトマトの株（決定 0149）。E キーで摘む・株は残る
		{ id: "cotton_plant", item: "cotton", tool: "hand", amount: 3, regrowSeconds: 300, oneSwing: true }, // 畑の綿の株（決定 0161）。E キーで摘む
		{ id: "oil_seep", item: "crude_oil", tool: "bottle", amount: 5, regrowSeconds: 300 }, // 石油の湧き出し（決定 0161。谷あいの自然油田）。空き瓶が持ち物にあれば E キー（瓶が 1 つ減る。決定 0164）
		// 海水・水・砂（決定 0164）：資源の置き場所はなく、地形の材質で見分ける。1 回で 1 つ、尽きない
		{ id: "seawater", item: "seawater_bottle", tool: "bottleHand", amount: 1, endless: true },
		{ id: "fresh_water", item: "water_bottle", tool: "bottleHand", amount: 1, endless: true },
		{ id: "beach_sand", item: "sand", tool: "digSand", amount: 1, endless: true },
		// 季節に採れる物（決定 0130）：その季節の間だけ生える
		{ id: "dandelion", item: "dandelion", tool: "hand", amount: 2, regrowSeconds: 300, oneSwing: true },
		{ id: "blister_beetle", item: "blister_beetle", tool: "net", amount: 1, regrowSeconds: 600, oneSwing: true }, // マメハンミョウ（7〜9 月の草原。2026-11-19 ツチハンミョウから変えた）
		{ id: "cherry_petals", item: "cherry_petal", tool: "hand", amount: 3, regrowSeconds: 300, oneSwing: true },
		{ id: "berry_bush", item: "berry", tool: "hand", amount: 3, regrowSeconds: 300, oneSwing: true },
		{ id: "safflower", item: "safflower", tool: "hand", amount: 2, regrowSeconds: 300, oneSwing: true },
		{ id: "dayflower", item: "dayflower", tool: "hand", amount: 2, regrowSeconds: 300, oneSwing: true },
		{ id: "indigo", item: "indigo_leaf", tool: "hand", amount: 2, regrowSeconds: 300, oneSwing: true }, // 藍の茂み（6〜9 月の草原）
		{ id: "grasshopper", item: "grasshopper", tool: "net", amount: 1, regrowSeconds: 300, oneSwing: true },
		{ id: "beetle", item: "beetle", items: ["beetle", "stag_beetle"], tool: "net", amount: 1, regrowSeconds: 1200, oneSwing: true }, // 楢の木の虫（6〜8 月の 19〜6 時。カブトムシかクワガタが 1 匹。網以外で叩く・木を倒すと逃げる。2026-11-19）
		{ id: "beehive", item: "honeycomb", tool: "blade", amount: 1, regrowSeconds: 900, best: 1 },
		{ id: "aroma_mushroom", item: "aroma_mushroom", tool: "hand", amount: 1, regrowSeconds: 1200, oneSwing: true },
		{ id: "acorns", item: "acorn", tool: "hand", amount: 3, regrowSeconds: 600, oneSwing: true },
		{ id: "walnuts", item: "walnut_nut", tool: "hand", amount: 2, regrowSeconds: 900, oneSwing: true },
		{ id: "leaf_pile", item: "fallen_leaves", tool: "hand", amount: 4, regrowSeconds: 300, oneSwing: true },
		{ id: "pine_cones", item: "pine_cone", tool: "hand", amount: 3, regrowSeconds: 600, oneSwing: true },
		{ id: "snow_drift", item: "snowball", tool: "hand", amount: 5, regrowSeconds: 120, oneSwing: true },
		{ id: "fireflies", item: "firefly", tool: "net", amount: 2, regrowSeconds: 600, oneSwing: true }, // 夏の夜の池と湖の岸。虫取り網で（2026-11-18）
		{ id: "pebbles", item: "stone", tool: "hand", amount: 2, regrowSeconds: 300, oneSwing: true }, // 川岸の小石（1 年中。決定 0133）
		{ id: "cardoon", item: "artichoke", items: ["artichoke", "cardoon", "cardoon_seed"], tool: "hand", amount: 2, regrowSeconds: 900, oneSwing: true }, // 野生のチョウセンアザミの株（5〜10 月）
		{ id: "clay", item: "clay", tool: "clay", amount: 5, regrowSeconds: 600 }, // 粘土の採れる所（東の町のまわり・川岸・池の岸。シャベル）
		{ id: "pond_ice", item: "ice", tool: "pickaxe", amount: 1, regrowSeconds: 600, best: 2 }, // 冬の池と湖の薄い氷。割ると穴があく
		{ id: "ice_hole", item: "smelt", tool: "rod", amount: 3, regrowSeconds: 600 }, // 氷の穴（10 分で凍り直す）
	],
	// 魔法（決定 0065）。どの秘薬をいくつ使うかはスクロールに書いてあるので、ここには載せない
	spells: [
		{ id: "heal", range: 30, cooldown: 1.5 },
		{ id: "fire", range: 40, cooldown: 1.5 },
		{ id: "thunder", range: 40, cooldown: 2.5 },
		{ id: "wind", range: 30, cooldown: 0.8 },
		{ id: "poison", range: 30, cooldown: 2 },
		{ id: "paralyze", range: 30, cooldown: 5 },
		{ id: "mark", range: 0, cooldown: 2 },
		{ id: "nightvision", range: 0, cooldown: 5 },
	],
	// ポーション（決定 0107）：どれも、持ち物でダブルクリックすると自分で飲み、手に持って左クリックするとマウスの場所に投げつける
	potions: [
		{ id: "potion_heal", use: "both" },
		{ id: "potion_regen", use: "both" },
		{ id: "potion_swift", use: "both" },
		{ id: "potion_poison", use: "both" },
		{ id: "potion_nightvision", use: "both" },
		{ id: "potion_honey", use: "both" },
	],
	// 実績（決定 0066。「時代」の考え方はやめ、ただの実績）
	achievements: ["stone", "bronze", "iron", "magic", "automation"],
	// 種（決定 0070）：育つ物（resources の ID）、育つまでの秒、採ると落ちる見込み
	seeds: [
		{ id: "sapling", grows: "tree", seconds: 600, chance: 0.15 },
		{ id: "rubber_sapling", grows: "rubber_tree", seconds: 900, chance: 0.15 },
		{ id: "cedar_sapling", grows: "cedar_tree", seconds: 600, chance: 0.15 },
		{ id: "pine_sapling", grows: "pine_tree", seconds: 600, chance: 0.15 },
		{ id: "birch_sapling", grows: "birch_tree", seconds: 600, chance: 0.15 },
		{ id: "cherry_sapling", grows: "cherry_tree", seconds: 900, chance: 0.15 },
		{ id: "walnut_sapling", grows: "walnut_tree", seconds: 1200, chance: 0.15 },
		{ id: "herb_seed", grows: "herb", seconds: 180, chance: 0.25 },
		{ id: "grass_seed", grows: "grass", seconds: 120, chance: 0.3 },
		{ id: "carrot_seed", grows: "carrot", seconds: 240, chance: 0.5 },
		{ id: "rice_seed", grows: "rice_plant", seconds: 300, chance: 0.6 }, // 籾 → 稲（2026-11-27）。籾は 6 割で 1〜3 粒
		{ id: "tomato_seed", grows: "tomato_plant", seconds: 300, chance: 0 }, // トマトの種 → 株（決定 0149）
		{ id: "cotton_seed", grows: "cotton_plant", seconds: 300, chance: 0.5 }, // 綿の種 → 綿の株（決定 0161）
		{ id: "cardoon_seed", grows: "cardoon_farm", seconds: 2592000, chance: 0 }, // 多年草：12 か月で株になり、毎年採れる（決定 0133）
		{ id: "acorn", grows: "tree", seconds: 600, chance: 0 }, // どんぐりは楢の種（決定 0130）。秋に楢の木の下で拾う
		{ id: "walnut_nut", grows: "walnut_tree", seconds: 1200, chance: 0 }, // くるみは胡桃の種
	],
	// 自動生産（決定 0068・0069）
	machine: { tankCapacity: 500, bigTankCapacity: 4000, gelEnergy: 100, generatorPower: 10, maxCableMeters: 40, lumberPower: 4, minerPower: 6, reachCells: 4, machineSlots: 9, boxSlots: 27 },
	slots: ["hand", "shield", "helmet", "armor_top", "armor_bottom", "boots", "back", "earring", "ring", "wrist", "armor_arm"],
	// 木の建材（決定 0130）：木 7 種類 × 形 16。物の ID は「<木>_<形>」（楢の床・壁・柱だけ floor・wall・pillar）。作り方の P はその木の丸太
	woods: [
		{ id: "oak", log: "wood", color: "#c4a06e" },
		{ id: "cedar", log: "cedar_log", color: "#cd966e" },
		{ id: "pine", log: "pine_log", color: "#e1c38c" },
		{ id: "birch", log: "birch_log", color: "#e8d7b4" },
		{ id: "cherry", log: "cherry_log", color: "#b46950" },
		{ id: "walnut", log: "walnut_log", color: "#6e4b32" },
		{ id: "rubber", log: "rubber_log", color: "#c8af87" },
	],
	woodShapes: [
		{ key: "floor", legacy: "floor", amount: 2, station: "hand", pattern: ["PP"], placeable: true },
		{ key: "wall", legacy: "wall", amount: 1, station: "hand", pattern: ["P", "P"], placeable: true, diagonal: true },
		{ key: "pillar", legacy: "pillar", amount: 4, station: "workbench", pattern: ["P", "P", "P"], placeable: true },
		{ key: "roofboard", amount: 4, station: "workbench", pattern: [".P.", "P.P"] },
		{ key: "rail_plain", amount: 2, station: "workbench", pattern: ["PPP", "T.T"], diagonal: true },
		{ key: "rail_lattice", amount: 2, station: "workbench", pattern: ["PPP", "TTT"], diagonal: true },
		{ key: "rail_carved", amount: 2, station: "workbench", pattern: ["PPP", "TPT"], diagonal: true },
		{ key: "window_lattice", amount: 1, station: "workbench", pattern: ["PPP", "PZP", "PPP"], diagonal: true },
		{ key: "window_sash", amount: 1, station: "workbench", pattern: ["PZP", "PZP"], diagonal: true },
		{ key: "window_round", amount: 1, station: "workbench", pattern: [".P.", "PZP", ".P."], diagonal: true },
		{ key: "window_plain", amount: 1, station: "workbench", pattern: ["PPP", "PZP"], diagonal: true }, // 格子のない窓（決定 0133）
		{ key: "door", amount: 1, station: "workbench", pattern: ["PP", "PP", "PP"], diagonal: true },
		{ key: "stairs_straight", amount: 1, station: "workbench", pattern: ["P..", "PP.", "PPP"] },
		{ key: "stairs_curve", amount: 1, station: "workbench", pattern: ["P...", "PP..", ".PP.", "..PP"] }, // 90° の部品（決定 0133）
		{ key: "landing", amount: 1, station: "workbench", pattern: ["PPP", "PPP", "T.T"] },
		{ key: "stairs_spiral", amount: 1, station: "workbench", pattern: ["PPPP", "P...", "P.PP", "PPPP"] },
		{ key: "wall_curved", amount: 1, station: "hand", pattern: ["P.", ".P"] }, // 曲がり壁（30° 分）
	],
	controls: ["click", "I", "keys", "drag", "shift", "ctrl", "rclick", "C", "E", "R", "F", "L", "P", "Q"],
};
