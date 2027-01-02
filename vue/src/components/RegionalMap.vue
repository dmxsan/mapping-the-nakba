<template>
  <div class="regional-map">
    <p role="status">WebGL is unavailable. Showing a simplified map without interactive layers.</p>
    <svg role="img" aria-label="Regional map of Palestine" viewBox="-1 -33.4 2 4">
      <path :d="outline('mandatory-palestine')" fill="white" stroke="#8B6914" stroke-width=".009" />
      <path v-for="id in highlighted" :key="id" :d="outline(id)"
        fill="#1976D2" fill-opacity=".16" stroke="#1976D2" stroke-width=".005" />
      <circle v-for="site in sites" :key="site.id" :cx="x(site.coordinates[1])" :cy="-site.coordinates[0]"
        r=".009" :fill="site.siteType === 'evacuated-settlement' ? '#607D8B' : '#D32F2F'">
        <title>{{ site.name }}</title>
      </circle>
      <circle v-if="point" :cx="x(point[1])" :cy="-point[0]" r=".035" fill="#FF6D00" stroke="white" stroke-width=".01" />
    </svg>
  </div>
</template>

<script setup lang="ts">
import type { Village } from '@/types'

const props = defineProps<{
  regions: Record<string, GeoJSON.Feature>
  highlighted: string[]
  point?: [number, number]
  sites: Village[]
}>()

// Equirectangular projection centered on 35° E, with true scale at 32° N.
const x = (longitude: number) => (longitude - 35) * Math.cos(32 * Math.PI / 180)

const outline = (id: string) => {
  const geometry = props.regions[id]?.geometry
  if (geometry?.type !== 'Polygon' && geometry?.type !== 'MultiPolygon') return ''
  const rings = geometry.type === 'Polygon' ? geometry.coordinates : geometry.coordinates.flat()
  return rings.map(ring => 'M' + ring.map(([lng, lat]) => x(lng) + ',' + -lat).join('L') + 'Z').join('')
}
</script>

<style scoped>
.regional-map {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  background: #eef3f6;
  text-align: center;
  font-size: 0.85rem;
  padding: 12px;
}

svg {
  width: 100%;
  height: 100%;
  fill-rule: evenodd;
}
</style>
