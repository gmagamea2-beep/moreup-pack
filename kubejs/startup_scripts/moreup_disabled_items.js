// priority: 100
// ============================================================
// More Up: 제작 불가 아이템 목록 (단일 원본)
// 경로: kubejs/startup_scripts/moreup_disabled_items.js
//
// 여기 적은 아이템은
//   - server_scripts/recipes/disabled_items.js 가 레시피를 제거하고
//   - client_scripts/jei_hide.js 가 JEI 목록에서 숨긴다.
//
// items     : 출력 기준으로 레시피를 지울 아이템 ID
// recipeIds : 위 아이템을 만드는 레시피 ID (모드 jar에서 확인한 값).
//             KubeJS가 출력물을 못 읽는 레시피 타입(Create 기계 조합, IF 용해 챔버 등)도 확실히 지우려고 함께 적는다.
//
// 목록을 바꾼 뒤에는 게임/서버를 재시작해야 한다 (startup 스크립트는 /reload 대상이 아님).
// 이미 만들어져 월드에 있는 아이템은 사라지지 않는다.
// ============================================================

global.MOREUP_DISABLED_ITEMS = [
    {
        group: 'Mekanism',
        reason: '테크 모드 무기 (무기는 판타지 모드에서 얻는다)',
        items: ['mekanism:meka_tool', 'mekanism:electric_bow', 'mekanism:flamethrower', 'mekanismadditions:obsidian_tnt'],
        recipeIds: ['mekanism:meka_tool', 'mekanism:electric_bow', 'mekanism:flamethrower', 'mekanismadditions:obsidian_tnt']
    },
    {
        group: 'Applied Energistics 2',
        reason: '테크 모드 무기',
        items: [
            'ae2:matter_cannon', 'ae2:charged_staff', 'ae2:entropy_manipulator', 'ae2:tiny_tnt',
            'ae2:certus_quartz_sword', 'ae2:nether_quartz_sword', 'ae2:fluix_sword'
        ],
        recipeIds: [
            'ae2:tools/matter_cannon', 'ae2:tools/misctools_charged_staff', 'ae2:tools/misctools_entropy_manipulator', 'ae2:misc/tiny_tnt',
            'ae2:tools/certus_quartz_sword', 'ae2:tools/nether_quartz_sword', 'ae2:tools/fluix_sword'
        ]
    },
    {
        group: 'Create',
        reason: '테크 모드 무기',
        items: ['create:potato_cannon', 'create:cardboard_sword'],
        recipeIds: ['create:mechanical_crafting/potato_cannon', 'create:crafting/appliances/cardboard_sword']
    },
    {
        group: 'Create Stuff & Additions',
        reason: '테크 모드 무기',
        items: [
            'create_sa:copper_sword', 'create_sa:zinc_sword', 'create_sa:brass_sword', 'create_sa:rose_quartz_sword',
            'create_sa:experience_sword', 'create_sa:blazing_cleaver', 'create_sa:flamethrower'
            // flamethrower_pr / flamethrower_pr_2 는 언어 파일에만 있고 실제 아이템으로 등록되지 않아 제외
        ],
        recipeIds: [
            'create_sa:copper_sword_recipe', 'create_sa:zinc_sword_recipe', 'create_sa:brass_sword_recipe', 'create_sa:rose_quartz_sword_recipe',
            'create_sa:experience_sword_recipe', 'create_sa:blazing_sword_recipe', 'create_sa:flamethrower_recipe'
        ]
    },
    {
        group: 'Industrial Foregoing',
        reason: '테크 모드 무기',
        items: [
            'industrialforegoing:infinity_hammer', 'industrialforegoing:infinity_trident',
            'industrialforegoing:infinity_launcher', 'industrialforegoing:infinity_nuke'
        ],
        recipeIds: [
            'industrialforegoing:dissolution_chamber/infinity_hammer', 'industrialforegoing:dissolution_chamber/infinity_trident',
            'industrialforegoing:dissolution_chamber/infinity_launcher', 'industrialforegoing:dissolution_chamber/infinity_nuke'
        ]
    },
    {
        group: 'Powah',
        reason: '테크 모드 무기 (맞으면 번개가 떨어지는 투척물)',
        items: ['powah:charged_snowball'],
        recipeIds: ['powah:energizing/charged_snowball']
    },
    {
        group: 'Immersive Aircraft',
        reason: '테크 모드 무기 (비행체 장착 무기)',
        items: ['immersive_aircraft:rotary_cannon', 'immersive_aircraft:heavy_crossbow', 'immersive_aircraft:bomb_bay'],
        recipeIds: ['immersive_aircraft:rotary_cannon', 'immersive_aircraft:heavy_crossbow', 'immersive_aircraft:bomb_bay']
    },
    {
        // 2026-11-21 Thermal Extra 추가 때 같은 규칙 적용 (사용자 요청 "커스텀 조합법에 맞게"). 도끼·곡괭이·망치·칼·낫 같은 도구는 그대로 둔다
        // 검은 다른 조합법의 재료로 쓰이지 않는다 (jar 확인: 유도 제련기 재활용 태그 forge:tools/* 에만 들어 있음)
        group: 'Thermal Extra',
        reason: '테크 모드 무기 (검)',
        items: [
            'thermal_extra:signalum_sword', 'thermal_extra:lumium_sword', 'thermal_extra:enderium_sword', 'thermal_extra:soul_infused_sword',
            'thermal_extra:twinite_sword', 'thermal_extra:shellite_sword', 'thermal_extra:dragonsteel_sword', 'thermal_extra:abyssal_sword'
        ],
        recipeIds: [
            'thermal_extra:signalum_sword', 'thermal_extra:lumium_sword', 'thermal_extra:enderium_sword', 'thermal_extra:soul_infused_sword',
            'thermal_extra:twinite_sword', 'thermal_extra:shellite_sword', 'thermal_extra:dragonsteel_sword', 'thermal_extra:abyssal_sword'
        ]
    },
    {
        group: 'Create: Creative',
        reason: '사기 루트: 무한 아이템(상자), 무한 유체(유체 탱크), 무한 회전력(모터)',
        items: ['create:creative_crate', 'create:creative_fluid_tank', 'create:creative_motor'],
        recipeIds: ['create_creative:crate', 'create_creative:tank', 'create_creative:motor']
    },
    // ---------- 2026-12-05 테크 모드 전투용 갑옷 (사용자 요청 "메카슈트 AE2 갑옷같은게 풀려있는데 이것도 다막아", 범위 "전투용 갑옷 전부") ----------
    // 갑옷은 판타지 모드에서 얻는다. 제트팩(일반)·프리러너(일반)·잠수 장비·백탱크·하즈맷·스쿠버·고글·판지 갑옷·프로펠러·패러데이 갑옷 같은 도구성 장비는 그대로 둔다
    // 다른 조합법의 재료로 쓰이는 곳: IE 강철 갑옷을 녹이는 재활용(강철 조각)뿐이라 그대로 둔다 (2026-12-05 서버 mods jar 전체 조합법 확인)
    {
        group: 'Mekanism (갑옷)',
        reason: '테크 모드 갑옷 (메카슈트, 장갑 제트팩, 장갑 프리러너)',
        items: [
            'mekanism:mekasuit_helmet', 'mekanism:mekasuit_bodyarmor', 'mekanism:mekasuit_pants', 'mekanism:mekasuit_boots',
            'mekanism:jetpack_armored', 'mekanism:free_runners_armored'
        ],
        recipeIds: [
            'mekanism:mekasuit_helmet', 'mekanism:mekasuit_bodyarmor', 'mekanism:mekasuit_pants', 'mekanism:mekasuit_boots',
            'mekanism:jetpack_armored', 'mekanism:free_runners_armored'
        ]
    },
    {
        // *_item_reset 는 이미 가진 퀀텀 갑옷의 설정을 지우는 조합법인데, 결과물 기준으로 지우므로 같이 사라진다
        group: 'Advanced AE (갑옷)',
        reason: '테크 모드 갑옷 (AE2 퀀텀 갑옷)',
        items: ['advanced_ae:quantum_helmet', 'advanced_ae:quantum_chestplate', 'advanced_ae:quantum_leggings', 'advanced_ae:quantum_boots'],
        recipeIds: [
            'advanced_ae:quantum_helmet', 'advanced_ae:quantum_chest', 'advanced_ae:quantum_leggings', 'advanced_ae:quantum_boots',
            'advanced_ae:quantum_helmet_item_reset', 'advanced_ae:quantum_chestplate_item_reset',
            'advanced_ae:quantum_leggings_item_reset', 'advanced_ae:quantum_boots_item_reset'
        ]
    },
    {
        group: 'Thermal Extra (갑옷)',
        reason: '테크 모드 갑옷 (금속 갑옷 8종)',
        items: [
            'thermal_extra:signalum_helmet', 'thermal_extra:signalum_chestplate', 'thermal_extra:signalum_leggings', 'thermal_extra:signalum_boots',
            'thermal_extra:lumium_helmet', 'thermal_extra:lumium_chestplate', 'thermal_extra:lumium_leggings', 'thermal_extra:lumium_boots',
            'thermal_extra:enderium_helmet', 'thermal_extra:enderium_chestplate', 'thermal_extra:enderium_leggings', 'thermal_extra:enderium_boots',
            'thermal_extra:soul_infused_helmet', 'thermal_extra:soul_infused_chestplate', 'thermal_extra:soul_infused_leggings', 'thermal_extra:soul_infused_boots',
            'thermal_extra:twinite_helmet', 'thermal_extra:twinite_chestplate', 'thermal_extra:twinite_leggings', 'thermal_extra:twinite_boots',
            'thermal_extra:shellite_helmet', 'thermal_extra:shellite_chestplate', 'thermal_extra:shellite_leggings', 'thermal_extra:shellite_boots',
            'thermal_extra:dragonsteel_helmet', 'thermal_extra:dragonsteel_chestplate', 'thermal_extra:dragonsteel_leggings', 'thermal_extra:dragonsteel_boots',
            'thermal_extra:abyssal_helmet', 'thermal_extra:abyssal_chestplate', 'thermal_extra:abyssal_leggings', 'thermal_extra:abyssal_boots'
        ],
        recipeIds: [
            'thermal_extra:signalum_helmet', 'thermal_extra:signalum_chestplate', 'thermal_extra:signalum_leggings', 'thermal_extra:signalum_boots',
            'thermal_extra:lumium_helmet', 'thermal_extra:lumium_chestplate', 'thermal_extra:lumium_leggings', 'thermal_extra:lumium_boots',
            'thermal_extra:enderium_helmet', 'thermal_extra:enderium_chestplate', 'thermal_extra:enderium_leggings', 'thermal_extra:enderium_boots',
            'thermal_extra:soul_infused_helmet', 'thermal_extra:soul_infused_chestplate', 'thermal_extra:soul_infused_leggings', 'thermal_extra:soul_infused_boots',
            'thermal_extra:twinite_helmet', 'thermal_extra:twinite_chestplate', 'thermal_extra:twinite_leggings', 'thermal_extra:twinite_boots',
            'thermal_extra:shellite_helmet', 'thermal_extra:shellite_chestplate', 'thermal_extra:shellite_leggings', 'thermal_extra:shellite_boots',
            'thermal_extra:dragonsteel_helmet', 'thermal_extra:dragonsteel_chestplate', 'thermal_extra:dragonsteel_leggings', 'thermal_extra:dragonsteel_boots',
            'thermal_extra:abyssal_helmet', 'thermal_extra:abyssal_chestplate', 'thermal_extra:abyssal_leggings', 'thermal_extra:abyssal_boots'
        ]
    },
    {
        group: 'Immersive Engineering (갑옷)',
        reason: '테크 모드 갑옷 (강철 갑옷)',
        items: [
            'immersiveengineering:armor_steel_helmet', 'immersiveengineering:armor_steel_chestplate',
            'immersiveengineering:armor_steel_leggings', 'immersiveengineering:armor_steel_boots'
        ],
        recipeIds: [
            'immersiveengineering:crafting/armor_steel_helmet', 'immersiveengineering:crafting/armor_steel_chestplate',
            'immersiveengineering:crafting/armor_steel_leggings', 'immersiveengineering:crafting/armor_steel_boots'
        ]
    },
    {
        group: 'PneumaticCraft (갑옷)',
        reason: '테크 모드 갑옷 (공압 방어구, 압축 철 갑옷)',
        items: [
            'pneumaticcraft:pneumatic_helmet', 'pneumaticcraft:pneumatic_chestplate', 'pneumaticcraft:pneumatic_leggings', 'pneumaticcraft:pneumatic_boots',
            'pneumaticcraft:compressed_iron_helmet', 'pneumaticcraft:compressed_iron_chestplate',
            'pneumaticcraft:compressed_iron_leggings', 'pneumaticcraft:compressed_iron_boots'
        ],
        recipeIds: [
            'pneumaticcraft:pneumatic_helmet', 'pneumaticcraft:pneumatic_chestplate', 'pneumaticcraft:pneumatic_leggings', 'pneumaticcraft:pneumatic_boots',
            'pneumaticcraft:compressed_iron_helmet', 'pneumaticcraft:compressed_iron_chestplate',
            'pneumaticcraft:compressed_iron_leggings', 'pneumaticcraft:compressed_iron_boots'
        ]
    },
    {
        group: 'Create Stuff & Additions (갑옷)',
        reason: '테크 모드 갑옷 (구리·아연·황동 갑옷, 외골격)',
        items: [
            'create_sa:copper_helmet', 'create_sa:copper_chestplate', 'create_sa:copper_leggings', 'create_sa:copper_boots',
            'create_sa:zinc_helmet', 'create_sa:zinc_chestplate', 'create_sa:zinc_leggings', 'create_sa:zinc_boots',
            'create_sa:brass_helmet', 'create_sa:brass_chestplate', 'create_sa:brass_leggings', 'create_sa:brass_boots',
            'create_sa:andesite_exoskeleton_chestplate', 'create_sa:copper_exoskeleton_chestplate', 'create_sa:brass_exoskeleton_chestplate'
        ],
        recipeIds: [
            'create_sa:copper_helmet_recipe', 'create_sa:copper_chestplate_recipe', 'create_sa:copper_leggings_recipe', 'create_sa:copper_boots_recipe',
            'create_sa:zinc_helmet_recipe', 'create_sa:zinc_chestplate_recipe', 'create_sa:zinc_leggings_recipe', 'create_sa:zinc_boots_recipe',
            'create_sa:brass_helmet_recipe', 'create_sa:brass_chestplate_recipe', 'create_sa:brass_leggings_recipe', 'create_sa:brass_boots_recipe',
            'create_sa:andesite_exoskeleton_recipe', 'create_sa:copper_exoskeleton_recipe', 'create_sa:brass_exoskeleton_recipe'
        ]
    }
]

console.info(`[MoreUp] 제작 불가 아이템 그룹 ${global.MOREUP_DISABLED_ITEMS.length}개 등록`)
