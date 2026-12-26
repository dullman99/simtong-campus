# Wee클래스 힐링캠퍼스 · 심통(心通)

학생·학부모·교사가 잠시 들러 쉬어 가는 웹 3D 공간입니다.

- 화면: `index.html` (Three.js, 한 파일) + `tex/` `img/` `media/` `game/`
- 여러 명 동시 접속: `server/worker.js` (Cloudflare Worker + Durable Object, 주소 `simtong-room.qwer992090.workers.dev`)
- 이름·글·위치 기록은 저장하지 않습니다.
