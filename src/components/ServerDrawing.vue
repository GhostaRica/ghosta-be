<script setup lang="ts">
import { useI18n } from '../i18n'

const { m } = useI18n()
</script>

<template>
  <svg viewBox="0 0 620 400" role="img" :aria-label="m.server.drawing">
    <!-- Raspberry Pi -->
    <ellipse cx="132" cy="336" rx="128" ry="16" fill="#4d22ab" />
    <path d="M16 300 60 214H250L214 300Z" fill="#3f9a63" />
    <path d="M16 300H214V318H16Z" fill="#24633d" />
    <path d="M214 300 250 214V232L214 318Z" fill="#2f7d4e" />
    <path d="M78 222H204L200 232H73Z" fill="#1a1225" />
    <path d="M104 250H148L136 280H90Z" fill="#1a1225" />
    <path d="M190 236H238V256L230 274H174Z" fill="#ddd2ea" />
    <path d="M174 274H230V296H174Z" fill="#b9abca" />
    <path d="M36 286H70V306H36Z" fill="#b9abca" />
    <circle cx="66" cy="248" r="5" fill="#ff5f6d" />

    <!-- Arrow -->
    <path d="M262 190Q300 140 344 166" fill="none" stroke="#f0dcb4" stroke-width="7" stroke-linecap="round" />
    <path d="M328 144 350 170 317 176" fill="none" stroke="#f0dcb4" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Mini PC -->
    <ellipse cx="470" cy="342" rx="146" ry="18" fill="#4d22ab" />
    <path d="M344 194 374 148H574L604 194Z" fill="#4b3867" />
    <path d="M344 194H604V322a12 12 0 0 1-12 12H356a12 12 0 0 1-12-12Z" fill="#1a1225" />
    <path d="M344 194H604V206H344Z" fill="#37284d" />
    <path d="M382.4 292.3A10 10 0 1 1 369.6 292.3" fill="none" stroke="#f0dcb4" stroke-width="4" stroke-linecap="round" />
    <path d="M376 287V299" stroke="#f0dcb4" stroke-width="4" stroke-linecap="round" />
    <rect x="404" y="290" width="36" height="18" rx="3" fill="#5d4a7c" />
    <rect x="450" y="290" width="36" height="18" rx="3" fill="#5d4a7c" />
    <circle cx="574" cy="300" r="6" fill="#7be0a0" />
    <g stroke="#37284d" stroke-width="6" stroke-linecap="round">
      <path d="M372 230H576M372 248H576M372 266H576" />
    </g>
  </svg>
</template>
