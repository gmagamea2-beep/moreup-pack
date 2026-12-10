// More Up: 엔더 드래곤이 싸우다 갑자기 사라지는 문제 (2026-12-07 사용자 보고 "지금 자꾸 엔더 드래곤이 사라져")
// 원인 (실서버 로그 + jar 데이터팩 확인):
//  - True Ending(tru.e-ending) 은 모든 엔더 드래곤에 보스 패턴을 입히는데, "3연속 급강하"(boss/dive/phase) 때
//    가짜 드래곤(거울 드래곤, 태그 trueEnding_mirrordragon)을 소환한다 (boss/dive/decoy_enderdragon_summon)
//  - Stellarity 는 자기 표시(fe.boss/fe.ender_dragon/fe.init/fe.mob)가 없는 드래곤이 엔드 중앙(±225)에 보이면
//    "바닐라가 잘못 만든 드래곤"으로 보고 다음 틱에 kill @e[type=ender_dragon] 을 한다 (stellarity:main → mobs/dragon/butcher)
//  - 그래서 가짜 드래곤이 나오는 순간 진짜 드래곤까지 같이 지워졌다 (사망 연출·보상 없음)
//    로그 흔적: 드래곤 단계 "Hover → SittingFlaming" 두 줄(가짜 드래곤 생성 + DragonPhase 5) 뒤로 드래곤 기록이 끊김
//    (12-05 15:01, 12-07 17:04·17:08·17:13 모두 같음)
// 고침: 가짜 드래곤이 월드에 들어올 때 fe.init 태그를 붙여 Stellarity 가 건너뛰게 한다.
//  - fe.init 은 Stellarity 에서 이 건너뛰기 조건에만 쓰인다 (다른 함수에서 안 씀 → 부작용 없음)
//  - 소환 명령은 태그를 먼저 읽고 월드에 넣으므로 spawned 시점에 trueEnding_mirrordragon 이 이미 있다
//  - 가짜 드래곤은 True Ending 이 스스로 지운다 (decoy_enderdragon: 땅에 닿거나 1000틱)
const MOREUP_TED_DECOY_TAG = 'trueEnding_mirrordragon'
const MOREUP_TED_SKIP_TAG = 'fe.init'

EntityEvents.spawned('minecraft:ender_dragon', event => {
    try {
        let dragon = event.entity
        if (!dragon.tags.contains(MOREUP_TED_DECOY_TAG)) return
        if (dragon.tags.contains(MOREUP_TED_SKIP_TAG)) return
        try {
            dragon.addTag(MOREUP_TED_SKIP_TAG)
        } catch (e) {
            // addTag 를 못 부르면 명령으로 (같은 틱 안에 처리됨)
            dragon.server.runCommandSilent(`tag ${dragon.stringUuid} add ${MOREUP_TED_SKIP_TAG}`)
        }
    } catch (e) {
        console.error(`[MoreUp] True Ending 가짜 드래곤 표시 실패: ${e}`)
    }
})
