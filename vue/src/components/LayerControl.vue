<template>
  <div class="layer-control-container">
    <div class="layer-header">
      <h3>Map Layers</h3>
      <span class="layer-count">{{ visibleLayers }} of {{ layers.length }} active</span>
    </div>

    <section v-for="group in layerGroups" :key="group.name" class="layer-group">
      <h4>{{ group.name }}</h4>
      <div v-for="layer in group.layers" :key="layer.id" class="layer-item">
        <div class="layer-row" :class="{ active: layer.visible }">
          <label class="layer-toggle">
            <input type="checkbox" :checked="layer.visible" @change="toggleLayer(layer)" />
            <span>{{ layer.name }}<small v-if="layer.selectedYear"> · {{ layer.selectedYear }}</small></span>
          </label>
          <button
            type="button"
            class="layer-options"
            :aria-label="`${layer.name} options`"
            :aria-expanded="expandedLayerId === layer.id"
            :aria-controls="`layer-options-${layer.id}`"
            @click="expandedLayerId = expandedLayerId === layer.id ? null : layer.id"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
        </div>

        <div v-show="expandedLayerId === layer.id" :id="`layer-options-${layer.id}`" class="layer-controls">
          <p v-if="!layer.years || layerSources[layer.id]" class="layer-meta">
            <span v-if="!layer.years">{{ layer.year }}</span>
            <span v-if="!layer.years && layerSources[layer.id]"> · </span>
            <a v-if="layerSources[layer.id]" :href="layerSources[layer.id]?.url" target="_blank" rel="noopener">{{ layerSources[layer.id]?.name }}</a>
          </p>
          <label v-if="layer.years" class="layer-setting">
            <span>Map year</span>
            <select class="year-picker" :value="layer.selectedYear"
              @change="selectYear(layer, Number(($event.target as HTMLSelectElement).value))">
              <option v-for="year in layer.years" :key="year" :value="year">{{ year }}</option>
            </select>
          </label>
          <label class="layer-setting">
            <span>Opacity <output>{{ layer.opacity }}%</output></span>
            <input v-model.number="layer.opacity" type="range" min="0" max="100" @input="updateOpacity(layer)" />
          </label>
        </div>
      </div>
    </section>

    <div class="layer-actions">
      <button type="button" @click="showAllLayers">Show all</button>
      <button type="button" @click="hideAllLayers">Hide all</button>
      <button type="button" @click="resetLayers">Reset</button>
    </div>

    <details class="source-info">
      <summary><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14" /></svg>Layer sources</summary>
      <ul>
        <li><a href="https://palopenmaps.org" target="_blank" rel="noopener">Palestine Open Maps</a></li>
        <li><a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap Positron</a></li>
        <li><a href="https://www.esri.com" target="_blank" rel="noopener">Esri World Imagery</a></li>
        <li><a :href="ochaReference.url" target="_blank" rel="noopener">OCHA reference map (Oslo, Jerusalem &amp; barrier)</a></li>
        <li><a :href="boundaryEvidenceUrl" target="_blank" rel="noopener">Boundary and map pin evidence</a></li>
      </ul>
    </details>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface MapLayer {
  id: string
  name: string
  year: number | string
  url: string
  visible: boolean
  opacity: number
  years?: number[]
  selectedYear?: number
}

interface Props {
  layers: MapLayer[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'toggle', layer: MapLayer): void
  (e: 'opacity', layer: MapLayer): void
  (e: 'yearchange', layerId: string, year: number): void
}>()

const defaultLayers = ref<MapLayer[]>(JSON.parse(JSON.stringify(props.layers)))
const expandedLayerId = ref<string | null>(null)

const layerGroups = computed(() => {
  const byId = new Map(props.layers.map(layer => [layer.id, layer]))
  const groups = [
    { name: 'Events & places', ids: ['historical-events', 'major-cities', 'refugee-camps'] },
    { name: 'Boundaries', ids: ['un-partition-1947', 'green-line', 'east-jerusalem-boundary', 'oslo-areas', 'separation-wall'] },
    { name: 'Imagery', ids: ['pom-historical', 'esri-satellite'] }
  ]
  return groups.map(group => ({
    name: group.name,
    layers: group.ids.map(id => byId.get(id)).filter((layer): layer is MapLayer => layer !== undefined)
  }))
})

const visibleLayers = computed(() => {
  return props.layers.filter(l => l.visible).length
})

const ochaReference = {
  name: 'OCHA reference map',
  url: 'https://www.ochaopt.org/sites/default/files/ocha_opt_restricted_areas_in_west_bank_oslo_june_2010.pdf#page=1'
}
const boundaryEvidenceUrl = 'https://github.com/dmxsan/mapping-the-nakba/blob/main/docs/event-evidence.md#how-to-read-the-boundaries'
const layerSources: Partial<Record<string, { name: string; url: string }>> = {
  'pom-historical': { name: 'POM', url: 'https://palopenmaps.org' },
  'esri-satellite': { name: 'Esri', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer' },
  'oslo-areas': ochaReference,
  'east-jerusalem-boundary': ochaReference,
  'separation-wall': ochaReference,
  'green-line': { name: '1949 Armistice', url: 'https://treaties.un.org/Pages/showDetails.aspx?clang=_en&objid=080000028015c471' },
  'un-partition-1947': { name: 'UN Res. 181', url: 'https://www.un.org/unispal/en/document/auto-insert-185393' },
  'refugee-camps': { name: 'POM / UNRWA', url: boundaryEvidenceUrl }
}

const toggleLayer = (layer: MapLayer) => {
  layer.visible = !layer.visible
  emit('toggle', layer)
}

const updateOpacity = (layer: MapLayer) => {
  emit('opacity', layer)
}

const selectYear = (layer: MapLayer, year: number) => {
  layer.selectedYear = year
  emit('yearchange', layer.id, year)
}

const showAllLayers = () => {
  props.layers.forEach(layer => {
    if (!layer.visible) {
      layer.visible = true
      emit('toggle', layer)
    }
  })
}

const hideAllLayers = () => {
  props.layers.forEach(layer => {
    if (layer.visible) {
      layer.visible = false
      emit('toggle', layer)
    }
  })
}

const resetLayers = () => {
  props.layers.forEach((layer, index) => {
    if (defaultLayers.value[index]) {
      layer.visible = defaultLayers.value[index].visible
      layer.opacity = defaultLayers.value[index].opacity
      layer.selectedYear = defaultLayers.value[index].selectedYear
      emit('toggle', layer)
      emit('opacity', layer)
      if (layer.selectedYear !== undefined) {
        emit('yearchange', layer.id, layer.selectedYear)
      }
    }
  })
}
</script>

<style scoped>
.layer-control-container {
  background: white;
  padding: 12px 16px;
  font-family: system-ui, -apple-system, sans-serif;
  color: #262626;
}

.layer-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.layer-header h3 {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
}

.layer-count,
.layer-meta,
.layer-toggle small {
  color: #57616c;
  font-size: 0.72rem;
}

.layer-toggle small {
  white-space: nowrap;
}

.layer-group {
  margin-top: 10px;
}

.layer-group h4 {
  margin: 0 0 2px;
  color: #57616c;
  font-size: 0.72rem;
  font-weight: 600;
}

.layer-row {
  display: flex;
  align-items: stretch;
  min-height: 34px;
  border-radius: 5px;
}

.layer-row:hover,
.layer-row.active {
  background: #f1f6fb;
}

.layer-toggle {
  display: flex;
  align-items: center;
  flex: 1;
  gap: 8px;
  min-width: 0;
  padding: 3px 6px;
  font-size: 0.8rem;
  line-height: 1.25;
  cursor: pointer;
}

.layer-toggle input {
  flex-shrink: 0;
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: #1976d2;
}

.layer-options,
.layer-actions button {
  color: #374151;
  background: white;
  cursor: pointer;
}

.layer-options {
  display: grid;
  place-items: center;
  flex: 0 0 34px;
  padding: 0;
  background: transparent;
  border: 0;
  border-radius: 5px;
}

.layer-options:hover,
.layer-options[aria-expanded='true'] {
  background: #e2edf8;
}

.layer-options[aria-expanded='true'] svg {
  transform: rotate(180deg);
}

.layer-controls {
  margin: 2px 0 4px 28px;
  padding: 5px 8px;
  border-left: 2px solid #d7e4f1;
}

.layer-meta {
  margin: 0 0 3px;
}

.layer-setting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 27px;
  font-size: 0.75rem;
}

.layer-setting > span {
  white-space: nowrap;
}

.layer-setting input {
  width: 45%;
  accent-color: #1976d2;
}

.year-picker {
  min-height: 30px;
  padding: 3px 8px;
  border: 1px solid #c9d4df;
  border-radius: 6px;
  background-color: white;
  color: #374151;
  font: inherit;
  cursor: pointer;
}

.layer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.layer-actions button {
  border: 1px solid #d7dce2;
  border-radius: 5px;
  padding: 4px 8px;
  font-size: 0.75rem;
}

.layer-actions button:hover {
  background: #f1f6fb;
}

.source-info {
  margin-top: 8px;
  color: #57616c;
  font-size: 0.75rem;
}

.source-info summary::-webkit-details-marker { display: none; }

.source-info summary {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.source-info ul {
  margin: 4px 0 0;
  padding-left: 16px;
}

.layer-meta a,
.source-info a {
  color: #1565c0;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .layer-control-container {
    padding: 8px 12px;
  }
}
</style>
