# 사망토론

React + Vite + Tailwind 기반 모바일 우선 토론 앱입니다.

## 실행

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## 로그인과 주제 작성

현재는 백엔드가 없는 로컬 데모입니다.

- 닉네임 로그인: `localStorage`
- 투표/댓글/내 선택: `localStorage`
- 사용자가 작성한 토론 주제: `localStorage`

나중에 Firebase/Supabase를 붙일 때는 `src/utils/storage.js`의 함수들을 실제 인증/API 호출로 교체하면 됩니다.

## Android / iPhone 배포 방향

현재 앱은 PWA로 설치 가능합니다.

- Android: Chrome에서 설치 프롬프트 또는 홈 화면 추가
- iPhone: Safari 공유 버튼에서 “홈 화면에 추가”

네이티브 앱 패키징은 Capacitor 기준으로 준비했습니다.

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

iOS는 macOS와 Xcode, Apple 개발자 계정이 필요합니다.

```bash
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios
```
