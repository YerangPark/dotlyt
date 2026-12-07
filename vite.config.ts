import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    // 홈 화면에 추가하면 앱처럼: 인터넷이 없어도 열리고, 새 버전이 나오면 다음에 열 때 저절로 바뀐다
    VitePWA({
      registerType: 'autoUpdate',
      // 매니페스트는 public/manifest.webmanifest를 그대로 쓴다 (index.html에서 연결)
      manifest: false,
      workbox: {
        // 앱 본체(js·css·html·작은 아이콘)는 미리 받아 둔다. 글씨체(12MB)는 쓸 때 받아서 저장
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        globIgnores: ['**/fonts/**', 'docs/**'],
        navigateFallback: '/index.html',
        // 소개·개인정보처리방침·서치콘솔 인증 파일은 앱으로 바꿔치지 않는다
        navigateFallbackDenylist: [/^\/intro/, /^\/privacy/, /^\/google[0-9a-f]+\.html$/],
        runtimeCaching: [
          {
            // 직접 넣은 글씨체 파일
            urlPattern: ({ url }) => url.origin === self.location.origin && url.pathname.startsWith('/fonts/'),
            handler: 'CacheFirst',
            options: { cacheName: 'dotlyt-fonts', expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
          {
            // 구글 글씨체·프리텐다드 (CSS와 글꼴 파일)
            urlPattern: ({ url }) => ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'].includes(url.hostname),
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'dotlyt-web-fonts', expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
        ],
      },
    }),
  ],
  server: { port: 5180 },
})
