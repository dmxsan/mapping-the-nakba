<template>
  <div class="webgis-container">
    <header class="webgis-header">
      <div class="header-flag">
        <span class="flag-black"></span>
        <span class="flag-white"></span>
        <span class="flag-green"></span>
        <span class="flag-red"></span>
      </div>
      <div class="header-content">
        <a
          class="header-repo-link"
          href="https://github.com/dmxsan/mapping-the-nakba"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View source and contribute on GitHub"
          title="View source &amp; contribute on GitHub"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.57 7.18 9.96.52.1.72-.23.72-.5 0-.25-.01-.91-.01-1.78-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.26-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.05 10.05 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.78.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.32.72.97.72 1.95 0 1.41-.01 2.55-.01 2.9 0 .28.19.61.73.5A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
          </svg>
          <span class="repo-link-label">GitHub</span>
        </a>
        <h1 class="header-title-ar">توثيق النّكبة المُستمرّة</h1>
        <h1 class="header-title-en">Documenting the Ongoing Nakba</h1>
        <div class="header-divider"></div>
        <p class="header-subtitle">A Cartographic Archive of Dispossession, Occupation &amp; Erasure &middot; 1947–Present</p>
      </div>
      <div class="header-rule"></div>
    </header>

    <div class="webgis-content">
      <aside class="webgis-sidebar">
        <TimelineSlider 
          ref="timelineSliderRef"
          :events="timelineEvents" 
          :active-event-id="selectedEvent?.event_id"
          @change="onTimelineChange"
          class="timeline-section"
        >
          <template #event-actions="{ event }">
            <div class="event-summary-actions">
            <button ref="detailsButton" type="button" class="event-details-trigger" :aria-expanded="showEventDetails"
              aria-controls="event-view" @click="showEventDetails ? closeEventDetails() : openEventDetails(event)">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M9 8h6m-6 4h6m-6 4h4" />
              </svg>
              Event details
            </button>
              <button type="button" class="event-details-trigger" @click="toggleEventVisibility(event)">{{ mappedEvent ? 'Hide from map' : 'Show on map' }}</button>
            </div>
          </template>
        </TimelineSlider>
        <LayerControl
          v-if="!webglUnavailable"
          :layers="mapLayers" 
          @toggle="onLayerToggle"
          @opacity="onOpacityChange"
          @yearchange="onYearChange"
          class="layers-section"
        />
      </aside>

      <main class="webgis-workspace" :class="{ 'show-event-details': showEventDetails }">
        <div id="map-view" class="webgis-map-area">
          <div
            v-if="!webglUnavailable"
            ref="mapContainer"
            class="map-container"
            role="application"
            aria-label="Interactive map of Palestine"
          ></div>

          <RegionalMap v-else
            :regions="regionFeatures"
            :highlighted="mappedEvent ? EVENT_REGIONS[mappedEvent.event_id] : []"
            :point="mappedEvent?.coordinates"
            :sites="selectedSites"
          />

          <details class="legend" open>
            <summary><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="6" r="2" /><path d="m2 13 3-2 3 2m4-7h9m-9 6h9m-9 6h9" /><rect x="3" y="16" width="4" height="4" rx=".5" /></svg>Legend</summary>
            <div class="legend-items">
              <div v-if="selectedSites.some(site => site.siteType !== 'evacuated-settlement')" class="legend-item">
                <span class="legend-marker village"></span>
                <span>Affected Sites</span>
              </div>
              <div v-if="selectedSites.some(site => site.siteType === 'evacuated-settlement')" class="legend-item">
                <span class="legend-marker settlement"></span>
                <span>Evacuated Settlements</span>
              </div>
              <div v-if="mappedEvent?.coordinates" class="legend-item">
                <span class="legend-marker event selected-event"></span>
                <span>Event Reference Point</span>
              </div>
              <div v-if="mappedEvent && EVENT_REGIONS[mappedEvent.event_id]?.some(id => regionFeatures[id])" class="legend-item">
                <span class="legend-marker region"></span>
                <span>Highlighted Region</span>
              </div>
              <div class="legend-item">
                <span class="legend-marker border"></span>
                <span>Former Mandate Boundary</span>
              </div>
              <template v-for="layer in visibleLegendLayers" :key="layer.id">
                <div v-for="[label, shape, color] in overlaySymbols[layer.id] || [[layer.name, '', '']]" :key="label" class="legend-item">
                  <span v-if="shape" class="overlay-symbol" :class="shape" :style="{ color, opacity: layer.opacity / 100 }"></span>
                  <span>{{ label }}{{ layer.selectedYear ? ' · ' + layer.selectedYear : '' }}</span>
                </div>
              </template>
            </div>
          </details>
        </div>

        <aside v-if="selectedEvent && showEventDetails" id="event-view" class="event-info-panel"
          :class="{ 'reader-expanded': readerExpanded }" aria-labelledby="event-panel-title"
          @keydown.esc.stop="closeEventDetails">
          <div class="event-panel-actions">
            <button type="button" class="expand-reader summary-action" :aria-pressed="readerExpanded"
              @click="readerExpanded = !readerExpanded">{{ readerExpanded ? 'Show more map' : 'Expand details' }}</button>
            <button ref="detailsCloseButton" type="button" class="close-btn" @click="closeEventDetails" aria-label="Close event details">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div :key="selectedEvent.event_id" class="event-content" role="region" aria-label="Event description and sources" tabindex="0">
          <header class="event-header">
            <div>
              <h3 id="event-panel-title">{{ selectedEvent.title }}</h3>
              <span v-if="selectedEvent.title_ar" class="arabic-title" lang="ar" dir="rtl">{{ selectedEvent.title_ar }}</span>
              <p class="event-date">{{ formatEventDate(selectedEvent) }}</p>
            </div>
          </header>
            <p class="event-description">{{ selectedEvent.description }}</p>
            <div class="event-meta" v-if="selectedEvent.casualties || selectedEvent.refugees_created || selectedEvent.villages_destroyed">
              <span v-if="selectedEvent.casualties" class="meta-badge danger">
                {{ selectedEvent.casualties }}
              </span>
              <span v-if="selectedEvent.refugees_created" class="meta-badge warning">
                {{ selectedEvent.refugees_created }}
              </span>
              <span v-if="selectedEvent.villages_destroyed" class="meta-badge warning">
                {{ selectedEvent.villages_destroyed }}
              </span>
            </div>
            <div class="event-sources" v-if="selectedEvent.sources?.length">
              <strong>Sources</strong>
              <ul>
                <li v-for="source in selectedEvent.sources" :key="source.url">
                  <a :href="source.url" target="_blank" rel="noopener" class="source-link">
                    {{ source.name }}
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15,3 21,3 21,9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, onMounted, onUnmounted } from 'vue'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import TimelineSlider from './TimelineSlider.vue'
import RegionalMap from './RegionalMap.vue'
import LayerControl from './LayerControl.vue'
import { cities } from '@/data/cities'
import { events } from '@/data/events'
import { EVENT_REGIONS } from '@/data/regions'
import { useMapStore } from '@/stores/mapStore'

interface Source {
  name: string
  url: string
}

interface TimelineEvent {
  event_id: string
  title: string
  title_ar?: string
  date_type: 'period' | 'specific'
  start_date: string
  end_date?: string
  description: string
  coordinates?: [number, number]
  casualties?: string
  refugees_created?: string
  villages_destroyed?: string
  location?: string
  sources: Source[]
}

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
  initialCenter?: [number, number]
  initialZoom?: number
}

const props = withDefaults(defineProps<Props>(), {
  initialCenter: () => [35.2332, 31.9522],
  initialZoom: 8
})

const store = useMapStore()

const regionFeatures = ref<Record<string, GeoJSON.Feature>>({})
const regionsLoaded = ref(false)

async function loadAllRegions() {
  if (regionsLoaded.value) return
  const regionIds = Object.keys(EVENT_REGIONS).flatMap(k => EVENT_REGIONS[k])
  const uniqueIds = [...new Set(regionIds)]
  try {
    const entries = await Promise.all(
      uniqueIds.map(async (id) => {
        const res = await fetch(`/data/regions/${id}.geojson`)
        const geojson: GeoJSON.FeatureCollection = await res.json()
        return [id, geojson.features[0]] as [string, GeoJSON.Feature]
      })
    )
    for (const [id, feature] of entries) {
      regionFeatures.value[id] = feature
    }
    regionsLoaded.value = true
  } catch (e) {
    console.error('Failed to load regions:', e)
  }
}

const webglUnavailable = ref(false)
const mapContainer = ref<HTMLDivElement | null>(null)
const timelineSliderRef = ref<InstanceType<typeof TimelineSlider>>()
let map: maplibregl.Map | null = null

const timelineEvents = ref<TimelineEvent[]>(events.map(e => ({
  event_id: e.id,
  title: e.title,
  title_ar: e.titleAr,
  date_type: e.dateType,
  start_date: e.startDate,
  end_date: e.endDate,
  description: e.description,
  coordinates: e.coordinates,
  casualties: e.casualties,
  refugees_created: e.refugeesCreated,
  villages_destroyed: e.villagesDestroyed,
  location: e.location,
  sources: e.sources
})))

const selectedEvent = ref<TimelineEvent | null>(timelineEvents.value[0] ?? null)
const eventVisibility = ref(true)
const mappedEvent = computed(() => eventVisibility.value ? selectedEvent.value : null)
const showEventDetails = ref(false)
const readerExpanded = ref(false)
const detailsButton = ref<HTMLButtonElement | null>(null)
const detailsCloseButton = ref<HTMLButtonElement | null>(null)

const openEventDetails = async (event: TimelineEvent) => {
  selectedEvent.value = event
  showEventDetails.value = true
  await nextTick()
  detailsCloseButton.value?.focus()
}

const closeEventDetails = async () => {
  showEventDetails.value = false
  readerExpanded.value = false
  await nextTick()
  detailsButton.value?.focus()
}

interface HistoricalLayerMeta {
  url: string
  maxzoom: number
  attribution: string
}

const POM_LAYERS: Record<number, HistoricalLayerMeta> = {
  1880: {
    url: 'https://palopenmaps.org/tiles/pal63k-1880/{z}/{x}/{y}@2x.jpg',
    maxzoom: 15,
    attribution: 'Palestine Exploration Fund, 1871–77 (pub. 1880) | Palestine Open Maps'
  },
  1944: {
    url: 'https://cdn.jsdelivr.net/gh/bothness/pom-tiles@2d154a81c81c2647f74dd4ceee4b1bee66119e79/aerial1940s/{z}/{x}/{y}.png',
    maxzoom: 16,
    attribution: 'Royal Air Force, 1944–48 | Palestine Open Maps'
  },
  1945: {
    url: 'https://palopenmaps.org/tiles/pal-1940s/{z}/{x}/{y}.jpg',
    maxzoom: 18,
    attribution: 'Survey of Palestine, 1929–48 | Palestine Open Maps'
  },
  1946: {
    url: 'https://palopenmaps.org/tiles/pal250k-1946/{z}/{x}/{y}.jpg',
    maxzoom: 14,
    attribution: 'Survey of Palestine, 1946 | Palestine Open Maps'
  },
  1950: {
    url: 'https://palopenmaps.org/tiles/pal100k-1950s/{z}/{x}/{y}.jpg',
    maxzoom: 15,
    attribution: 'Survey of Palestine, 1942–58 | Palestine Open Maps'
  },
  1951: {
    url: 'https://palopenmaps.org/tiles/isr250k-1951/{z}/{x}/{y}@2x.jpg',
    maxzoom: 14,
    attribution: 'Survey of Israel, 1951 | Palestine Open Maps'
  }
}

const POM_YEARS = Object.keys(POM_LAYERS).map(Number).sort((a, b) => a - b)
const DEFAULT_POM_YEAR = 1945
const HISTORICAL_EVENTS_LAYER = 'historical-events'
const MAJOR_CITIES_LAYER = 'major-cities'

const mapLayers = ref<MapLayer[]>([
  {
    id: 'pom-historical',
    name: 'Historical Map',
    year: 1945,
    url: POM_LAYERS[DEFAULT_POM_YEAR].url,
    visible: false,
    opacity: 80,
    years: POM_YEARS,
    selectedYear: DEFAULT_POM_YEAR
  },
  {
    id: 'esri-satellite',
    name: 'Satellite Imagery',
    year: 'Current',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    visible: false,
    opacity: 100
  },
  {
    id: 'oslo-areas',
    name: 'Oslo Areas (A / B / C)',
    year: 1995,
    url: '/data/layers/oslo-areas.geojson',
    visible: false,
    opacity: 45
  },
  {
    id: 'east-jerusalem-boundary',
    name: 'Israeli-declared Jerusalem Municipal Boundary',
    year: 1967,
    url: '/data/layers/oslo-areas.geojson',
    visible: false,
    opacity: 90
  },
  {
    id: 'separation-wall',
    name: 'Separation Wall',
    year: '2002–Present',
    url: '/data/layers/separation-wall.geojson',
    visible: false,
    opacity: 90
  },
  {
    id: 'green-line',
    name: '1949 Armistice (Green Line)',
    year: 1949,
    url: '/data/layers/green-line.geojson',
    visible: false,
    opacity: 85
  },
  {
    id: 'un-partition-1947',
    name: '1947 UN Partition Plan',
    year: 1947,
    url: '/data/layers/un-partition-1947.geojson',
    visible: false,
    opacity: 40
  },
  {
    id: 'refugee-camps',
    name: 'UNRWA Refugee Camps',
    year: '1948–Present',
    url: '/data/layers/refugee-camps.geojson',
    visible: false,
    opacity: 95
  },
  {
    id: HISTORICAL_EVENTS_LAYER,
    name: 'Historical Events',
    year: '1947–Present',
    url: '',
    visible: false,
    opacity: 100
  },
  {
    id: MAJOR_CITIES_LAYER,
    name: 'Major Cities',
    year: '1948–Present',
    url: '',
    visible: false,
    opacity: 100
  }
])

const visibleLegendLayers = computed(() => mapLayers.value.filter(layer => layer.visible && layer.opacity > 0))
const selectedSites = computed(() => mappedEvent.value
  ? store.allVillages.filter(site => site.eventId === mappedEvent.value!.event_id)
  : [])
const overlaySymbols: Record<string, [string, string, string][]> = {
  [HISTORICAL_EVENTS_LAYER]: [['Historical Events', 'point', '#1976D2']],
  [MAJOR_CITIES_LAYER]: [['Major Cities', 'point', '#2E7D32']],
  'refugee-camps': [['UNRWA Refugee Camps', 'point', '#7B1FA2']],
  'green-line': [['1949 Armistice (Green Line)', 'dashed', '#2E7D32']],
  'east-jerusalem-boundary': [['Israeli-declared Jerusalem Municipal Boundary', 'dashed', '#6A1B9A']],
  'separation-wall': [['Separation Wall', 'line', '#B71C1C']],
  'un-partition-1947': [
    ['1947 · Arab State', 'area', '#E65100'], ['1947 · Jewish State', 'area', '#1565C0'],
    ['1947 · International State', 'area', '#43A047']
  ],
  'oslo-areas': [
    ['Oslo Area A', 'area', '#2E7D32'], ['Oslo Area B', 'area', '#F9A825'], ['Oslo Area C', 'area', '#C62828'],
    ['Oslo · East Jerusalem', 'area', '#6A1B9A'], ['Oslo · H1', 'area', '#00838F'],
    ['Oslo · H2', 'area', '#D84315'], ['Oslo · Nature Reserve', 'area', '#558B2F']
  ]
}

const historicalEventsLayer = computed(() => mapLayers.value.find(layer => layer.id === HISTORICAL_EVENTS_LAYER))
const majorCitiesLayer = computed(() => mapLayers.value.find(layer => layer.id === MAJOR_CITIES_LAYER))

const MARKER_SIZES = {
  city: { w: 12, h: 12 },
  village: { w: 10, h: 10 },
  event: { w: 14, h: 14 },
  eventHighlight: { w: 20, h: 20 }
}

let currentZoom = 8

function getMarkerScale(zoom: number): number {
  if (zoom <= 5) return 0.5
  if (zoom <= 7) return 0.7
  if (zoom <= 9) return 0.85
  return 1
}

const formatEventDate = (event: TimelineEvent): string => {
  if (event.date_type === 'period' && event.end_date) {
    return `${event.start_date} → ${event.end_date}`
  }
  return event.start_date
}

const updateCityMarkers = () => {
  const layer = majorCitiesLayer.value
  const opacity = layer?.visible ? layer.opacity / 100 : 0

  markersRef.cities.forEach(marker => {
    const el = marker.getElement()
    if (!el) return
    el.style.display = opacity > 0 ? '' : 'none'
    el.style.opacity = String(opacity)
  })
}

const updateEventMarkers = () => {
  const activeEventId = mappedEvent.value?.event_id
  const layer = historicalEventsLayer.value
  const opacity = layer?.visible ? layer.opacity / 100 : 0

  markersRef.events.forEach((marker, eventId) => {
    const el = marker.getElement()
    if (!el) return
    const svg = el.querySelector('svg')
    const circle = el.querySelector('circle') as SVGElement | null
    if (!svg) return

    const isSelected = eventId === activeEventId
    el.style.display = isSelected || opacity > 0 ? '' : 'none'
    el.style.opacity = isSelected ? '1' : String(opacity)
    const scale = getMarkerScale(currentZoom)

    if (isSelected) {
      const { w, h } = MARKER_SIZES.eventHighlight
      const sw = Math.round(w * scale)
      const sh = Math.round(h * scale)

      svg.setAttribute('width', `${sw}`)
      svg.setAttribute('height', `${sh}`)
      el.style.zIndex = '10'
      el.classList.add('pulse-active')

      if (circle) {
        circle.setAttribute('fill', '#FF6D00')
      }
    } else {
      const { w, h } = MARKER_SIZES.event
      const sw = Math.round(w * scale)
      const sh = Math.round(h * scale)

      svg.setAttribute('width', `${sw}`)
      svg.setAttribute('height', `${sh}`)
      el.style.zIndex = '1'
      el.classList.remove('pulse-active')

      if (circle) {
        circle.setAttribute('fill', '#1976D2')
      }
    }
  })
}

const updateAllMarkerSizes = () => {
  const scale = getMarkerScale(currentZoom)

  const updateSvg = (el: HTMLDivElement | null, size: { w: number; h: number }) => {
    if (!el) return
    const sw = Math.round(size.w * scale)
    const sh = Math.round(size.h * scale)
    const svg = el.querySelector('svg')
    if (svg) {
      svg.setAttribute('width', `${sw}`)
      svg.setAttribute('height', `${sh}`)
    }
  }

  markersRef.cities.forEach(marker => {
    updateSvg(marker.getElement() as HTMLDivElement, MARKER_SIZES.city)
  })

  updateCityMarkers()
  updateEventMarkers()
}

const markersRef = {
  cities: new Map<string, maplibregl.Marker>(),
  events: new Map<string, maplibregl.Marker>()
}

const regionLabelMarkers = ref<any[]>([])
const regionPointMarkers = ref<any[]>([])

const ringCentroid = (ring: number[][]): { area2: number; centroid: [number, number] } => {
  let area2 = 0
  let cx = 0
  let cy = 0
  for (let i = 0; i < ring.length - 1; i++) {
    const [x0, y0] = ring[i]
    const [x1, y1] = ring[i + 1]
    const cross = x0 * y1 - x1 * y0
    area2 += cross
    cx += (x0 + x1) * cross
    cy += (y0 + y1) * cross
  }
  if (Math.abs(area2) < 1e-12) {
    let sx = 0, sy = 0
    for (const pt of ring) {
      sx += pt[0]
      sy += pt[1]
    }
    return { area2: 0, centroid: [sx / ring.length, sy / ring.length] }
  }
  return { area2, centroid: [cx / (3 * area2), cy / (3 * area2)] }
}

const calculateCentroid = (geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon): [number, number] => {
  if (geometry.type === 'MultiPolygon') {
    let best = ringCentroid(geometry.coordinates[0][0])
    for (let i = 1; i < geometry.coordinates.length; i++) {
      const candidate = ringCentroid(geometry.coordinates[i][0])
      if (Math.abs(candidate.area2) > Math.abs(best.area2)) {
        best = candidate
      }
    }
    return best.centroid
  }
  return ringCentroid(geometry.coordinates[0]).centroid
}

const clearEventRegion = () => {
  const source = map?.getSource('event-region') as maplibregl.GeoJSONSource | undefined
  if (source) {
    source.setData({ type: 'FeatureCollection', features: [] })
  }
  regionLabelMarkers.value.forEach(m => m.remove())
  regionLabelMarkers.value = []
  regionPointMarkers.value.forEach(m => m.remove())
  regionPointMarkers.value = []
  clearVillages()
}

const SITE_TYPE_LABELS: Record<string, string> = {
  village: 'Village',
  city: 'City',
  camp: 'Refugee Camp',
  neighborhood: 'Neighborhood',
  infrastructure: 'Infrastructure',
  'evacuated-settlement': 'Evacuated Israeli Settlement'
}

const addVillageLayers = () => {
  if (!map || map.getSource('village-clusters')) return
  
  map.addSource('village-clusters', {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: [] },
    cluster: true,
    clusterMaxZoom: 12,
    clusterRadius: 50
  })

  map.addLayer({
    id: 'village-cluster-circle',
    type: 'circle',
    source: 'village-clusters',
    filter: ['has', 'point_count'],
    paint: {
      'circle-color': '#C62828',
      'circle-opacity': 0.85,
      'circle-radius': ['step', ['get', 'point_count'], 16, 10, 21, 30, 27, 100, 34],
      'circle-stroke-color': '#ffffff',
      'circle-stroke-width': 2
    }
  })

  map.addLayer({
    id: 'village-cluster-count',
    type: 'symbol',
    source: 'village-clusters',
    filter: ['has', 'point_count'],
    layout: {
      'text-field': ['get', 'point_count_abbreviated'],
      'text-size': 14,
      'text-font': ['Noto Sans Bold'],
      'text-allow-overlap': true,
      'text-ignore-placement': true
    },
    paint: {
      'text-color': '#ffffff',
      'text-halo-color': '#C62828',
      'text-halo-width': 2
    }
  })

  map.addLayer({
    id: 'village-point',
    type: 'circle',
    source: 'village-clusters',
    filter: ['!', ['has', 'point_count']],
    paint: {
      'circle-color': '#D32F2F',
      'circle-radius': 5,
      'circle-stroke-width': 2,
      'circle-stroke-color': '#ffffff'
    }
  })

  map.addSource('evacuated-settlements', {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: [] }
  })

  map.addLayer({
    id: 'evacuated-settlement-point',
    type: 'circle',
    source: 'evacuated-settlements',
    paint: {
      'circle-color': '#607D8B',
      'circle-radius': 6,
      'circle-stroke-width': 2,
      'circle-stroke-color': '#ffffff'
    }
  })
}

const showVillages = (eventId: string) => {
  if (!map) return
  
  const linked = store.allVillages.filter(v => v.eventId === eventId)
  const palestinianSites = linked.filter(v => v.siteType !== 'evacuated-settlement')
  const settlementSites = linked.filter(v => v.siteType === 'evacuated-settlement')

  const toFeature = (v: typeof linked[number]): GeoJSON.Feature => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [v.coordinates[1], v.coordinates[0]] },
    properties: {
      name: v.name,
      nameAr: v.nameAr || '',
      fate: v.fate,
      year: v.year,
      dateLabel: v.mandateDistrict
        ? v.gazetteerEndDate ? `Gazetteer date ${v.gazetteerEndDate}` : 'Gazetteer date unavailable'
        : String(v.year),
      mandateDistrict: v.mandateDistrict ?? '',
      mandateSubdistrict: v.mandateSubdistrict ?? '',
      siteType: v.siteType
    }
  })

  const villageSource = map.getSource('village-clusters') as maplibregl.GeoJSONSource | undefined
  if (villageSource) {
    villageSource.setData({ type: 'FeatureCollection', features: palestinianSites.map(toFeature) })
  }
  const villageVis = palestinianSites.length > 0 ? 'visible' : 'none'
  ;['village-cluster-circle', 'village-cluster-count', 'village-point'].forEach(id => {
    if (map!.getLayer(id)) map!.setLayoutProperty(id, 'visibility', villageVis)
  })

  const settlementSource = map.getSource('evacuated-settlements') as maplibregl.GeoJSONSource | undefined
  if (settlementSource) {
    settlementSource.setData({ type: 'FeatureCollection', features: settlementSites.map(toFeature) })
  }
  if (map.getLayer('evacuated-settlement-point')) {
    map.setLayoutProperty('evacuated-settlement-point', 'visibility', settlementSites.length > 0 ? 'visible' : 'none')
  }
}

const clearVillages = () => {
  if (!map) return
  
  const source = map.getSource('village-clusters') as maplibregl.GeoJSONSource | undefined
  if (source) {
    source.setData({ type: 'FeatureCollection', features: [] })
  }
  const settlementSource = map.getSource('evacuated-settlements') as maplibregl.GeoJSONSource | undefined
  if (settlementSource) {
    settlementSource.setData({ type: 'FeatureCollection', features: [] })
  }
  
  // Hide layers
  ;['village-cluster-circle', 'village-cluster-count', 'village-point', 'evacuated-settlement-point'].forEach(id => {
    if (map!.getLayer(id)) map!.setLayoutProperty(id, 'visibility', 'none')
  })
}

const showEventRegion = (eventId: string) => {
  const regionIds = EVENT_REGIONS[eventId] || []
  const features = regionIds.map(id => {
    const feature = regionFeatures.value[id]
    return feature ? {
      type: 'Feature' as const,
      properties: { name: feature.properties?.name || id },
      geometry: feature.geometry
    } : null
  }).filter(Boolean) as GeoJSON.Feature[]

  const source = map?.getSource('event-region') as maplibregl.GeoJSONSource | undefined
  if (source) {
    source.setData({
      type: 'FeatureCollection',
      features
    })
  }

  regionLabelMarkers.value.forEach(m => m.remove())
  regionLabelMarkers.value = []
  regionPointMarkers.value.forEach(m => m.remove())
  regionPointMarkers.value = []

  if (!map) return

  const REGION_TO_CITY: Record<string, string> = {
    'gaza': 'Gaza City',
    'gaza-city': 'Gaza City',
    'ramallah-area': 'Ramallah',
    'jericho-area': 'Jericho',
    'jenin-area': 'Jenin',
    'nablus-area': 'Nablus',
    'jerusalem-area': 'Jerusalem',
    'bethlehem-area': 'Bethlehem',
    'hebron-area': 'Hebron',
    'tulkarm-area': 'Tulkarm',
    'qalqilya-area': 'Qalqilya',
    'tubas-area': 'Tubas'
  }

  const hasMultiple = regionIds.length > 1

  regionIds.forEach((id, index) => {
    const feature = regionFeatures.value[id]
    if (!feature) return
    const geometry = feature.geometry as GeoJSON.Polygon | GeoJSON.MultiPolygon
    const center = calculateCentroid(geometry)

    const cityName = REGION_TO_CITY[id]

    const el = document.createElement('div')
    el.className = 'region-label'
    el.style.cssText = `
      font-size: 11px;
      font-weight: 600;
      color: #0D47A1;
      background: rgba(255,255,255,0.85);
      padding: 3px 8px;
      line-height: 1;
      border-radius: 4px;
      white-space: nowrap;
      pointer-events: none;
      box-shadow: 0 1px 4px rgba(0,0,0,0.15);
    `
    el.textContent = feature.properties?.name || id
    const marker = new maplibregl.Marker({ element: el, anchor: 'center', offset: [0, -24] })
      .setLngLat(center)
      .addTo(map!)
    regionLabelMarkers.value.push(marker)

    if (hasMultiple && index > 0 && !cityName) {
      const dot = document.createElement('div')
      dot.style.cssText = `
        width: 8px;
        height: 8px;
        background: #1976D2;
        border: 2px solid #fff;
        border-radius: 50%;
        box-shadow: 0 1px 3px rgba(0,0,0,0.25);
        cursor: pointer;
      `
      const pointMarker = new maplibregl.Marker({ element: dot, anchor: 'center' })
        .setLngLat(center)
        .setPopup(
          new maplibregl.Popup({ offset: 14 }).setHTML(`
            <div style="font-size: 12px;">
              <strong style="color: #1976D2;">${feature.properties?.name || id}</strong>
            </div>
          `)
        )
        .addTo(map!)
      regionPointMarkers.value.push(pointMarker)
    }
  })
  showVillages(eventId)
}

const getMapPadding = () => {
  const { clientWidth = 0, clientHeight = 0 } = mapContainer.value ?? {}
  return Math.min(48, Math.round(Math.min(clientWidth, clientHeight) * 0.12))
}

const fitMapToRegions = (eventId: string) => {
  const regionIds = EVENT_REGIONS[eventId] || []
  if (regionIds.length === 0 || !map) return

  let minLng = Infinity, minLat = Infinity, maxLng = -Infinity, maxLat = -Infinity

  regionIds.forEach(id => {
    const feature = regionFeatures.value[id]
    if (!feature) return
    const geometry = feature.geometry as GeoJSON.Polygon | GeoJSON.MultiPolygon
    const rings = geometry.type === 'MultiPolygon'
      ? geometry.coordinates.map(poly => poly[0])
      : [geometry.coordinates[0]]
    rings.forEach(ring => {
      ring.forEach(pt => {
        if (pt[0] < minLng) minLng = pt[0]
        if (pt[0] > maxLng) maxLng = pt[0]
        if (pt[1] < minLat) minLat = pt[1]
        if (pt[1] > maxLat) maxLat = pt[1]
      })
    })
  })

  if (!Number.isFinite(minLng) || !Number.isFinite(minLat) || !Number.isFinite(maxLng) || !Number.isFinite(maxLat)) return

  map.fitBounds([[minLng, minLat], [maxLng, maxLat]], {
    padding: getMapPadding(),
    duration: 1500,
    essential: true
  })
}

const renderMappedEvent = () => {
  updateEventMarkers()
  if (!map?.getSource('event-region')) return
  const event = mappedEvent.value
  if (event?.coordinates) {
    fitMapToRegions(event.event_id)
    showEventRegion(event.event_id)
  } else {
    clearEventRegion()
  }
}

const onTimelineChange = (event: TimelineEvent) => {
  selectedEvent.value = event
  timelineSliderRef.value?.syncIndex(event.event_id)
  renderMappedEvent()
}

const toggleEventVisibility = (event: TimelineEvent) => {
  eventVisibility.value = !mappedEvent.value
  selectedEvent.value = event
  renderMappedEvent()
}

const EAST_JERUSALEM_ZONE = 'Israeli Declared East Jerusalem'

const VECTOR_OVERLAY_LAYERS: Record<string, Array<{ id: string; prop: 'fill-opacity' | 'line-opacity' | 'circle-opacity' | 'text-opacity'; scale?: number }>> = {
  'oslo-areas': [
    { id: 'oslo-areas-fill', prop: 'fill-opacity' },
    { id: 'oslo-areas-outline', prop: 'line-opacity', scale: 0.7 },
    { id: 'oslo-areas-label', prop: 'text-opacity' }
  ],
  'east-jerusalem-boundary': [
    { id: 'east-jerusalem-boundary-line', prop: 'line-opacity' },
    { id: 'east-jerusalem-boundary-label', prop: 'text-opacity' }
  ],
  'separation-wall': [
    { id: 'separation-wall-line', prop: 'line-opacity' },
    { id: 'separation-wall-label', prop: 'text-opacity' }
  ],
  'green-line': [
    { id: 'green-line-line', prop: 'line-opacity' },
    { id: 'green-line-label', prop: 'text-opacity' }
  ],
  'un-partition-1947': [
    { id: 'un-partition-1947-fill', prop: 'fill-opacity' },
    { id: 'un-partition-1947-outline', prop: 'line-opacity', scale: 0.8 },
    { id: 'un-partition-1947-label', prop: 'text-opacity' }
  ],
  'refugee-camps': [
    { id: 'refugee-camps-circle', prop: 'circle-opacity' },
    { id: 'refugee-camps-label', prop: 'text-opacity' }
  ]
}

const onLayerToggle = (layer: MapLayer) => {
  const layerIndex = mapLayers.value.findIndex(l => l.id === layer.id)
  if (layerIndex !== -1) {
    mapLayers.value[layerIndex].visible = layer.visible
    if (layer.id === HISTORICAL_EVENTS_LAYER) {
      updateEventMarkers()
      return
    }
    if (layer.id === MAJOR_CITIES_LAYER) {
      updateCityMarkers()
      return
    }
    if (map) {
      const visibility = layer.visible ? 'visible' : 'none'
      const subLayers = VECTOR_OVERLAY_LAYERS[layer.id]?.map(s => s.id) ?? [layer.id]
      for (const subId of subLayers) {
        try {
          if (map.getLayer(subId)) {
            map.setLayoutProperty(subId, 'visibility', visibility)
          }
        } catch (e) {
          // Layer not yet added
        }
      }
    }
  }
}

const addOverlayLabels = (map: maplibregl.Map) => {
  map.addSource('overlay-labels', { type: 'geojson', data: '/data/layers/overlay-labels.geojson' })

  for (const layer of mapLayers.value) {
    const label = VECTOR_OVERLAY_LAYERS[layer.id]?.find(config => config.prop === 'text-opacity')
    if (!label) continue

    const isCamp = layer.id === 'refugee-camps'
    map.addLayer({
      id: label.id,
      type: 'symbol',
      source: isCamp ? 'refugee-camps' : 'overlay-labels',
      filter: isCamp ? undefined : ['==', ['get', 'layer'], layer.id],
      minzoom: isCamp ? 10 : 0,
      layout: {
        visibility: layer.visible ? 'visible' : 'none',
        'text-field': ['get', 'name'],
        'text-font': ['Noto Sans Bold'],
        'text-size': 13,
        'text-anchor': isCamp ? 'top' : 'center',
        'text-offset': [0, isCamp ? 0.8 : 0]
      },
      paint: {
        'text-color': '#262626',
        'text-halo-color': '#ffffff',
        'text-halo-width': 1.5,
        'text-opacity': layer.opacity / 100
      }
    })
  }
}

const onOpacityChange = (layer: MapLayer) => {
  const layerIndex = mapLayers.value.findIndex(l => l.id === layer.id)
  if (layerIndex !== -1) {
    mapLayers.value[layerIndex].opacity = layer.opacity
    if (layer.id === HISTORICAL_EVENTS_LAYER) {
      updateEventMarkers()
      return
    }
    if (layer.id === MAJOR_CITIES_LAYER) {
      updateCityMarkers()
      return
    }
    if (map) {
      const subConfigs = VECTOR_OVERLAY_LAYERS[layer.id]
      if (subConfigs) {
        for (const cfg of subConfigs) {
          try {
            if (map.getLayer(cfg.id)) {
              const alpha = (layer.opacity / 100) * (cfg.scale ?? 1)
              map.setPaintProperty(cfg.id, cfg.prop, alpha)
            }
          } catch (e) {
            // Layer not yet added
          }
        }
      } else {
        try {
          map.setPaintProperty(layer.id, 'raster-opacity', layer.opacity / 100)
        } catch (e) {
          // Layer not yet added
        }
      }
    }
  }
}

const onYearChange = (layerId: string, year: number) => {
  if (layerId === 'pom-historical') {
    swapHistoricalTiles(year)
  }
}

const createCityMarker = (_city: { name: string; coordinates: [number, number] }) => {
  const { w, h } = MARKER_SIZES.city
  const scale = getMarkerScale(currentZoom)
  const sw = Math.round(w * scale)
  const sh = Math.round(h * scale)
  const el = document.createElement('div')
  el.className = 'marker-icon marker-city'
  el.dataset.type = 'city'
  el.style.cssText = `
    cursor: pointer;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.25));
    line-height: 0;
  `
  el.innerHTML = `
    <svg viewBox="0 0 24 24" width="${sw}" height="${sh}">
      <circle cx="12" cy="12" r="10" fill="#2E7D32" stroke="#fff" stroke-width="2"/>
    </svg>
  `
  return el
}

const createEventMarker = (event: TimelineEvent, isSelected: boolean = false) => {
  const sizeKey = isSelected ? 'eventHighlight' : 'event'
  const { w, h } = MARKER_SIZES[sizeKey]
  const scale = getMarkerScale(currentZoom)
  const sw = Math.round(w * scale)
  const sh = Math.round(h * scale)
  const color = isSelected ? '#FF6D00' : '#1976D2'

  const el = document.createElement('button')
  el.type = 'button'
  el.setAttribute('aria-label', event.title)
  el.className = `marker-icon marker-event${isSelected ? ' pulse-active' : ''}`
  el.dataset.type = 'event'
  el.dataset.eventId = event.event_id
  el.style.cssText = `
    cursor: pointer;
    background: transparent;
    border: 0;
    padding: 0;
    filter: drop-shadow(0 2px 6px rgba(0,0,0,0.3));
    z-index: ${isSelected ? 10 : 1};
    line-height: 0;
  `
  el.innerHTML = `
    <svg viewBox="0 0 24 24" width="${sw}" height="${sh}">
      <circle cx="12" cy="12" r="10" fill="${color}" stroke="#fff" stroke-width="2"/>
      <circle cx="12" cy="12" r="4" fill="#fff"/>
    </svg>
  `
  return el
}

const addMarkers = () => {
  if (!map) return

  markersRef.cities.forEach(m => m.remove())
  markersRef.events.forEach(m => m.remove())
  markersRef.cities.clear()
  markersRef.events.clear()

  const CITY_REGION_LABELS: Record<string, string> = {
    'historic-1948': 'Historic Palestinian City (1948)',
    'west-bank': 'West Bank City',
    gaza: 'Gaza Strip City'
  }

  cities.forEach(city => {
    const el = createCityMarker(city)
    const arHtml = city.nameAr ? ` <span style="color:#666; font-weight:normal;">(${city.nameAr})</span>` : ''
    const regionLabel = (city.region && CITY_REGION_LABELS[city.region]) || 'Major City'
    const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
      .setLngLat([city.coordinates[1], city.coordinates[0]])
      .setPopup(
        new maplibregl.Popup({ offset: 25 }).setHTML(`
          <div>
            <strong style="color: #1B5E20; font-size: 14px;">${city.name}</strong>${arHtml}<br/>
            <span style="font-size: 12px; color: #666;">${regionLabel}</span>
          </div>
        `)
      )
      .addTo(map!)
    markersRef.cities.set(city.name, marker)
  })

  timelineEvents.value.forEach(event => {
    if (event.coordinates) {
      const isSelected = mappedEvent.value?.event_id === event.event_id
      const el = createEventMarker(event, isSelected)
      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat([event.coordinates[1], event.coordinates[0]])
        .addTo(map!)
      el.addEventListener('click', () => {
        eventVisibility.value = true
        onTimelineChange(event)
      })
      markersRef.events.set(event.event_id, marker)
    }
  })
  updateCityMarkers()
  updateEventMarkers()
}

const addRasterLayers = () => {
  if (!map) return

  // Reverse iteration: first sidebar item renders on top
  for (let i = mapLayers.value.length - 1; i >= 0; i--) {
    const layer = mapLayers.value[i]
    if (!layer.url || VECTOR_OVERLAY_LAYERS[layer.id] || map!.getSource(layer.id)) continue

    let maxzoom = 18
    let attribution = layer.name

    if (layer.id === 'pom-historical') {
      const meta = POM_LAYERS[layer.selectedYear ?? DEFAULT_POM_YEAR]
      if (meta) {
        maxzoom = meta.maxzoom
        attribution = meta.attribution
      }
    } else if (layer.id === 'esri-satellite') {
      attribution = 'Esri, Maxar, Earthstar Geographics, GIS User Community'
    }

    map!.addSource(layer.id, {
      type: 'raster',
      tiles: [layer.url],
      tileSize: 256,
      maxzoom,
      attribution
    })

    map!.addLayer({
      id: layer.id,
      type: 'raster',
      source: layer.id,
      layout: {
        visibility: layer.visible ? 'visible' : 'none'
      },
      paint: {
        'raster-opacity': layer.opacity / 100
      }
    })
  }
}

const swapHistoricalTiles = (year: number) => {
  const meta = POM_LAYERS[year]
  if (!meta) return

  const layer = mapLayers.value.find(l => l.id === 'pom-historical')
  if (layer) {
    layer.url = meta.url
    layer.selectedYear = year
  }

  // Before map load, addRasterLayers will use the selected year.
  if (!map?.getLayer('pom-historical')) return
  const styleLayers = map.getStyle()?.layers ?? []
  const idx = styleLayers.findIndex(l => l.id === 'pom-historical')
  const beforeId = idx !== -1 && idx + 1 < styleLayers.length ? styleLayers[idx + 1].id : undefined
  const visibility = layer?.visible ? 'visible' : 'none'
  const opacity = (layer?.opacity ?? 80) / 100

  if (map.getLayer('pom-historical')) map.removeLayer('pom-historical')
  if (map.getSource('pom-historical')) map.removeSource('pom-historical')

  map.addSource('pom-historical', {
    type: 'raster',
    tiles: [meta.url],
    tileSize: 256,
    maxzoom: meta.maxzoom,
    attribution: meta.attribution
  })

  map.addLayer({
    id: 'pom-historical',
    type: 'raster',
    source: 'pom-historical',
    layout: { visibility },
    paint: { 'raster-opacity': opacity }
  }, beforeId)
}

const configurePalestineLabels = () => {
  if (!map) return

  const excludedNames = ['Israel', 'Palestine', 'Palestinian Territories', 'State of Palestine']
  const excludeExpr: maplibregl.ExpressionSpecification = [
    'all',
    ['!', ['in', ['coalesce', ['get', 'name_en'], ''], ['literal', excludedNames]]],
    ['!', ['in', ['coalesce', ['get', 'name:latin'], ''], ['literal', excludedNames]]],
    ['!', ['in', ['coalesce', ['get', 'name'], ''], ['literal', excludedNames]]]
  ]

  for (const layerId of ['label_country_1', 'label_country_2', 'label_country_3']) {
    if (!map.getLayer(layerId)) continue
    const existing = map.getFilter(layerId) as maplibregl.ExpressionSpecification | undefined
    map.setFilter(layerId, (existing ? ['all', existing, excludeExpr] : excludeExpr) as maplibregl.FilterSpecification)
  }

  const excludedCities = ['Jerusalem']
  const excludeCityExpr: maplibregl.ExpressionSpecification = [
    'all',
    ['!', ['in', ['coalesce', ['get', 'name_en'], ''], ['literal', excludedCities]]],
    ['!', ['in', ['coalesce', ['get', 'name:latin'], ''], ['literal', excludedCities]]],
    ['!', ['in', ['coalesce', ['get', 'name'], ''], ['literal', excludedCities]]]
  ]

  for (const cityLayerId of ['label_city_capital', 'label_city']) {
    if (!map.getLayer(cityLayerId)) continue
    const existing = map.getFilter(cityLayerId) as maplibregl.ExpressionSpecification | undefined
    map.setFilter(cityLayerId, (existing ? ['all', existing, excludeCityExpr] : excludeCityExpr) as maplibregl.FilterSpecification)
  }

  for (const boundaryLayerId of ['boundary_2', 'boundary_3', 'boundary_disputed']) {
    if (map.getLayer(boundaryLayerId)) {
      map.setLayoutProperty(boundaryLayerId, 'visibility', 'none')
    }
  }

  if (!map.getSource('palestine-country-label')) {
    map.addSource('palestine-country-label', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: [34.95, 31.6]
            },
            properties: {
              label: 'Palestine\nفلسطين'
            }
          }
        ]
      }
    })

    map.addLayer({
      id: 'palestine-country-label',
      type: 'symbol',
      source: 'palestine-country-label',
      minzoom: 2,
      maxzoom: 9,
      layout: {
        'text-field': ['get', 'label'],
        'text-font': ['Noto Sans Bold'],
        'text-size': ['interpolate', ['linear'], ['zoom'], 3, 10, 7, 17],
        'text-allow-overlap': true
      },
      paint: {
        'text-color': '#000000',
        'text-halo-blur': 1,
        'text-halo-color': '#ffffff',
        'text-halo-width': 1.5
      }
    })
  }
}

let mapResizeObserver: ResizeObserver | null = null

onMounted(() => {
  // Load async data
  const dataReady = Promise.all([store.loadVillages(), loadAllRegions()])
  
  if (!mapContainer.value) return

  try {
    map = new maplibregl.Map({
      container: mapContainer.value,
      style: 'https://tiles.openfreemap.org/styles/positron',
      center: props.initialCenter,
      zoom: props.initialZoom
    })
  } catch (error) {
    if (!(error instanceof Error) || !error.message.includes('Failed to initialize WebGL')) throw error
    webglUnavailable.value = true
    return
  }

  if (typeof ResizeObserver !== 'undefined') {
    mapResizeObserver = new ResizeObserver(() => {
      map?.resize()
    })
    mapResizeObserver.observe(mapContainer.value)
  }
  requestAnimationFrame(() => map?.resize())

  map.addControl(new maplibregl.NavigationControl(), 'top-right')
  map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left')

  map.on('load', async () => {
    try { configurePalestineLabels() } catch (e) { console.warn('Palestine label setup failed:', e) }
    try { addRasterLayers() } catch (e) { console.warn('Raster layer setup failed:', e) }

    map!.addSource('palestine-border', {
      type: 'geojson',
      data: '/data/regions/mandatory-palestine.geojson'
    })

    map!.addLayer({
      id: 'palestine-border-line',
      type: 'line',
      source: 'palestine-border',
      layout: {},
      paint: {
        'line-color': '#8B6914',
        'line-width': 3,
        'line-opacity': 0.7
      }
    })

    map!.addSource('event-region', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] }
    })

    map!.addLayer({
      id: 'event-region-fill',
      type: 'fill',
      source: 'event-region',
      layout: {},
      paint: {
        'fill-color': '#1565C0',
        'fill-opacity': 0.25,
        'fill-outline-color': '#0D47A1'
      }
    })

    // Toggleable historical boundary & camp overlays (hidden by default)
    const getLayerCfg = (id: string) => mapLayers.value.find(l => l.id === id)

    const osloCfg = getLayerCfg('oslo-areas')
    map!.addSource('oslo-areas', { type: 'geojson', data: '/data/layers/oslo-areas.geojson' })
    map!.addLayer({
      id: 'oslo-areas-fill',
      type: 'fill',
      source: 'oslo-areas',
      layout: { visibility: osloCfg?.visible ? 'visible' : 'none' },
      paint: {
        'fill-color': [
          'match',
          ['get', 'zone'],
          'A', '#2E7D32',
          'B', '#F9A825',
          'C', '#C62828',
          EAST_JERUSALEM_ZONE, '#6A1B9A',
          'H1', '#00838F',
          'H2', '#D84315',
          'Nature Reserve', '#558B2F',
          '#757575'
        ],
        'fill-opacity': (osloCfg?.opacity ?? 45) / 100
      }
    })
    map!.addLayer({
      id: 'oslo-areas-outline',
      type: 'line',
      source: 'oslo-areas',
      layout: { visibility: osloCfg?.visible ? 'visible' : 'none' },
      paint: {
        'line-color': '#37474F',
        'line-width': 0.8,
        'line-opacity': ((osloCfg?.opacity ?? 45) / 100) * 0.7
      }
    })
    map!.on('click', 'oslo-areas-fill', (e) => {
      const zone = e.features?.[0]?.properties?.zone
      if (!zone) return
      const label = zone.length === 1 ? `Oslo Area ${zone}` : zone
      new maplibregl.Popup({ offset: 12 })
        .setLngLat(e.lngLat)
        .setHTML(`<strong style="color:#1A237E">${label}</strong><br/><span style="color:#666">${zone === EAST_JERUSALEM_ZONE ? 'Municipal boundary declared by Israel in 1967' : 'Oslo II Classification'}</span>`)
        .addTo(map!)
    })
    map!.on('mouseenter', 'oslo-areas-fill', () => { if (map) map.getCanvas().style.cursor = 'pointer' })
    map!.on('mouseleave', 'oslo-areas-fill', () => { if (map) map.getCanvas().style.cursor = '' })

    const greenCfg = getLayerCfg('green-line')
    map!.addSource('green-line', { type: 'geojson', data: '/data/layers/green-line.geojson' })
    map!.addLayer({
      id: 'green-line-line',
      type: 'line',
      source: 'green-line',
      layout: { visibility: greenCfg?.visible ? 'visible' : 'none' },
      paint: {
        'line-color': '#2E7D32',
        'line-width': 2.5,
        'line-dasharray': [4, 2],
        'line-opacity': (greenCfg?.opacity ?? 85) / 100
      }
    })

    const partCfg = getLayerCfg('un-partition-1947')
    map!.addSource('un-partition-1947', { type: 'geojson', data: '/data/layers/un-partition-1947.geojson' })
    map!.addLayer({
      id: 'un-partition-1947-fill',
      type: 'fill',
      source: 'un-partition-1947',
      layout: { visibility: partCfg?.visible ? 'visible' : 'none' },
      paint: {
        'fill-color': [
          'match',
          ['get', 'name'],
          'Arab State', '#E65100',
          'Jewish State', '#1565C0',
          'International State', '#43A047',
          '#757575'
        ],
        'fill-opacity': (partCfg?.opacity ?? 40) / 100
      }
    })
    map!.addLayer({
      id: 'un-partition-1947-outline',
      type: 'line',
      source: 'un-partition-1947',
      layout: { visibility: partCfg?.visible ? 'visible' : 'none' },
      paint: {
        'line-color': '#37474F',
        'line-width': 1,
        'line-opacity': ((partCfg?.opacity ?? 40) / 100) * 0.8
      }
    })
    map!.on('click', 'un-partition-1947-fill', (e) => {
      const name = e.features?.[0]?.properties?.name
      if (!name) return
      new maplibregl.Popup({ offset: 12 })
        .setLngLat(e.lngLat)
        .setHTML(`<strong style="color:#E65100">${name}</strong><br/><span style="color:#666">UN Resolution 181 (1947)</span>`)
        .addTo(map!)
    })
    map!.on('mouseenter', 'un-partition-1947-fill', () => { if (map) map.getCanvas().style.cursor = 'pointer' })
    map!.on('mouseleave', 'un-partition-1947-fill', () => { if (map) map.getCanvas().style.cursor = '' })

    const wallCfg = getLayerCfg('separation-wall')
    map!.addSource('separation-wall', { type: 'geojson', data: '/data/layers/separation-wall.geojson' })
    map!.addLayer({
      id: 'separation-wall-line',
      type: 'line',
      source: 'separation-wall',
      layout: { visibility: wallCfg?.visible ? 'visible' : 'none' },
      paint: {
        'line-color': '#B71C1C',
        'line-width': 2.5,
        'line-opacity': (wallCfg?.opacity ?? 90) / 100
      }
    })

    const eastJerusalemCfg = getLayerCfg('east-jerusalem-boundary')
    map!.addLayer({
      id: 'east-jerusalem-boundary-line',
      type: 'line',
      source: 'oslo-areas',
      filter: ['==', ['get', 'zone'], EAST_JERUSALEM_ZONE],
      layout: { visibility: eastJerusalemCfg?.visible ? 'visible' : 'none' },
      paint: {
        'line-color': '#6A1B9A',
        'line-width': 2.5,
        'line-dasharray': [2, 1],
        'line-opacity': (eastJerusalemCfg?.opacity ?? 90) / 100
      }
    })

    const campsCfg = getLayerCfg('refugee-camps')
    map!.addSource('refugee-camps', { type: 'geojson', data: '/data/layers/refugee-camps.geojson' })
    map!.addLayer({
      id: 'refugee-camps-circle',
      type: 'circle',
      source: 'refugee-camps',
      layout: { visibility: campsCfg?.visible ? 'visible' : 'none' },
      paint: {
        'circle-color': '#7B1FA2',
        'circle-radius': 5.5,
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff',
        'circle-opacity': (campsCfg?.opacity ?? 95) / 100
      }
    })
    map!.on('click', 'refugee-camps-circle', (e) => {
      const props = e.features?.[0]?.properties
      if (!props) return
      const coords = (e.features![0].geometry as any).coordinates.slice()
      const arHtml = props.nameAr ? ` <span style="color:#666; font-weight:normal;">(${props.nameAr})</span>` : ''
      new maplibregl.Popup({ offset: 18 })
        .setLngLat(coords)
        .setHTML(`<strong style="color:#7B1FA2">${props.name}</strong>${arHtml}<br/><span style="color:#666">Palestinian Refugee Camp</span>`)
        .addTo(map!)
    })
    map!.on('mouseenter', 'refugee-camps-circle', () => { if (map) map.getCanvas().style.cursor = 'pointer' })
    map!.on('mouseleave', 'refugee-camps-circle', () => { if (map) map.getCanvas().style.cursor = '' })

    addVillageLayers()
    addOverlayLabels(map!)

    map!.on('click', 'village-cluster-circle', async (e) => {
      const feature = e.features?.[0]
      const clusterId = feature?.properties?.cluster_id
      if (!feature || clusterId === undefined) return
      const source = map!.getSource('village-clusters') as maplibregl.GeoJSONSource | undefined
      if (!source) return
      try {
        const zoom = await source.getClusterExpansionZoom(clusterId)
        const coords = (feature.geometry as GeoJSON.Point).coordinates as [number, number]
        map!.easeTo({ center: coords, zoom })
      } catch (err) {
        console.warn('Cluster zoom failed:', err)
      }
    })
    map!.on('mouseenter', 'village-cluster-circle', () => { if (map) map.getCanvas().style.cursor = 'pointer' })
    map!.on('mouseleave', 'village-cluster-circle', () => { if (map) map.getCanvas().style.cursor = '' })

    map!.on('click', 'village-point', (e) => {
      const props = e.features?.[0]?.properties
      if (!props) return
      const coords = (e.features![0].geometry as any).coordinates.slice()
      const arHtml = props.nameAr ? ` <span style="color:#666; font-weight:normal;">(${props.nameAr})</span>` : ''
      const typeLabel = SITE_TYPE_LABELS[props.siteType] || 'Site'
      const districtLabel = props.mandateDistrict
        ? `<br/>1945 district / subdistrict: ${props.mandateDistrict} / ${props.mandateSubdistrict}`
        : ''
      new maplibregl.Popup({ offset: 25 })
        .setLngLat(coords)
        .setHTML(`<strong style="color:#D32F2F">${props.name}</strong>${arHtml}<br/><span style="color:#666">${typeLabel} · ${props.fate} · ${props.dateLabel}${districtLabel}</span>`)
        .addTo(map!)
    })
    map!.on('mouseenter', 'village-point', () => { if (map) map.getCanvas().style.cursor = 'pointer' })
    map!.on('mouseleave', 'village-point', () => { if (map) map.getCanvas().style.cursor = '' })

    map!.on('click', 'evacuated-settlement-point', (e) => {
      const props = e.features?.[0]?.properties
      if (!props) return
      const coords = (e.features![0].geometry as any).coordinates.slice()
      const arHtml = props.nameAr ? ` <span style="color:#666; font-weight:normal;">(${props.nameAr})</span>` : ''
      new maplibregl.Popup({ offset: 25 })
        .setLngLat(coords)
        .setHTML(`<strong style="color:#455A64">${props.name}</strong>${arHtml}<br/><span style="color:#666">Evacuated Israeli Settlement · ${props.fate} · ${props.year}</span>`)
        .addTo(map!)
    })
    map!.on('mouseenter', 'evacuated-settlement-point', () => { if (map) map.getCanvas().style.cursor = 'pointer' })
    map!.on('mouseleave', 'evacuated-settlement-point', () => { if (map) map.getCanvas().style.cursor = '' })

    addMarkers()

    await dataReady

    map!.resize()
    renderMappedEvent()
  })

  map.on('zoomend', () => {
    currentZoom = map!.getZoom()
    updateAllMarkerSizes()
  })
})

onUnmounted(() => {
  mapResizeObserver?.disconnect()
  mapResizeObserver = null
  map?.remove()
})
</script>

<style scoped>
.webgis-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  background: #f8f9fa;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.webgis-header {
  background: linear-gradient(
    180deg,
    #f5efe0 0%,
    #faf6ed 15%,
    #fdfaf4 40%,
    #faf6ed 85%,
    #f5efe0 100%
  );
  color: #2c1810;
  padding: 0;
  text-align: center;
  box-shadow: 0 1px 6px rgba(0,0,0,0.08);
}

.header-flag {
  display: flex;
  height: 3px;
}

.flag-black {
  flex: 1;
  background: #000000;
}

.flag-white {
  flex: 1;
  background: #ffffff;
}

.flag-green {
  flex: 1;
  background: #007a3d;
}

.flag-red {
  flex: 1;
  background: #ce1126;
}

.header-rule {
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, #c4a44a 20%, #d4b84a 50%, #c4a44a 80%, transparent 100%);
}

.header-content {
  position: relative;
  padding: 0.75rem 2rem 0.6rem 2rem;
}

.header-repo-link {
  position: absolute;
  top: 10px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border: 1px solid rgba(196, 164, 74, 0.45);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.55);
  color: #6b5b4f;
  font-size: 0.75rem;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.header-repo-link:hover {
  background: rgba(255, 255, 255, 0.92);
  border-color: #c4a44a;
  color: #2c1810;
}

@media (max-width: 640px) {
  .header-repo-link {
    top: 6px;
    right: 8px;
    padding: 5px;
  }

  .header-repo-link .repo-link-label {
    display: none;
  }
}

.header-title-ar {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  color: #5a7247;
  margin: 0 0 3px 0;
  letter-spacing: 0.02em;
  direction: rtl;
}

.header-title-en {
  font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  font-size: 1.35rem;
  font-weight: 600;
  color: #2c1810;
  margin: 0;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.header-divider {
  width: 120px;
  height: 1px;
  background: #c4a44a;
  margin: 6px auto;
}

.header-subtitle {
  font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  font-size: 0.8rem;
  font-weight: 400;
  font-style: italic;
  color: #6b5b4f;
  margin: 0;
  letter-spacing: 0.03em;
}

.webgis-content {
  display: grid;
  grid-template-columns: clamp(270px, 26vw, 320px) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  flex: 1;
  min-height: 0;
}

.webgis-sidebar {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: white;
  border-right: 1px solid #e8e8e8;
}

.timeline-section {
  flex: none;
  border-bottom: 1px solid #e8e8e8;
}

.layers-section {
  min-height: 0;
  flex: 1;
  overflow-y: auto;
}

.webgis-workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  min-width: 0;
  min-height: 0;
}

.webgis-workspace.show-event-details {
  grid-template-columns: minmax(0, 1fr) clamp(270px, 29vw, 380px);
}

.webgis-map-area {
  position: relative;
  min-width: 0;
  min-height: 0;
  background: #e8e8e8;
}

.map-container {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.event-info-panel {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: white;
  border-inline-start: 1px solid #e8e8e8;
  overflow: hidden;
}

.event-summary-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  justify-self: stretch;
  gap: 6px;
  margin-top: 6px;
}

.event-details-trigger {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  min-width: 0;
  min-height: 32px;
  padding: 4px 6px;
  border: 1px solid #cbd3dc;
  border-radius: 6px;
  background: white;
  color: #374151;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}

.event-details-trigger:hover:enabled,
.event-details-trigger[aria-expanded='true'] {
  background: #edf4fb;
}

.summary-action {
  flex: none;
  border: 1px solid #d7dce2;
  border-radius: 5px;
  background: white;
  padding: 4px 8px;
  color: #374151;
  font-size: 0.75rem;
  cursor: pointer;
}

.summary-action[aria-expanded='true'],
.summary-action:hover {
  background: #edf4fb;
}

.event-panel-actions .close-btn { margin-inline-start: auto; }

.event-panel-actions {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 5px 16px;
  border-bottom: 1px solid #eee;
}

.expand-reader {
  display: none;
}

.event-info-panel .close-btn {
  flex: none;
  background: #f5f5f5;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  cursor: pointer;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.event-info-panel .close-btn:hover {
  background: #e0e0e0;
  color: #333;
}

.event-content {
  min-height: 0;
  padding: 12px 16px 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
}

.event-header {
  display: flex;
  flex-shrink: 0;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  padding: 14px 16px 10px;
  border-bottom: 1px solid #eee;
  overflow-wrap: anywhere;
}

.event-info-panel h3 {
  margin: 0;
  color: #1a1a1a;
  font-size: 1.1rem;
  font-weight: 600;
}

.arabic-title {
  font-size: 0.95rem;
  color: #666;
  margin-top: 2px;
}

.event-date {
  color: #888;
  font-size: 0.85rem;
  margin: 4px 0 0;
}

.event-description {
  color: #444;
  line-height: 1.6;
  margin: 0 0 16px;
  font-size: 0.9rem;
}

.event-meta {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.meta-badge {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 500;
}

.meta-badge.danger {
  background: #fef2f2;
  color: #dc2626;
}

.meta-badge.warning {
  background: #fffbeb;
  color: #d97706;
}

.event-sources {
  border-top: 1px solid #eee;
  padding-top: 12px;
}

.event-sources strong {
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #888;
  margin-bottom: 8px;
}

.event-sources ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.event-sources li {
  margin-bottom: 6px;
}

.source-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #1976D2;
  text-decoration: none;
  font-size: 0.85rem;
  transition: color 0.2s ease;
}

.source-link:hover {
  color: #1565C0;
  text-decoration: underline;
}

.source-link svg {
  flex: none;
}

.legend {
  position: absolute;
  bottom: 36px;
  left: 10px;
  max-height: calc(100% - 46px);
  overflow-y: auto;
  background: white;
  border-radius: 8px;
  padding: 7px 10px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
  z-index: 10;
}

.legend summary::-webkit-details-marker { display: none; }

.legend summary {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #374151;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.legend[open] summary {
  margin-bottom: 8px;
}

.legend-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.85rem;
  color: #555;
}

.legend-marker {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
}

.overlay-symbol { width: 14px; flex: none; }
.overlay-symbol.point { width: 10px; height: 10px; border-radius: 50%; background: currentColor; }
.overlay-symbol.area { height: 10px; border-radius: 2px; background: currentColor; }
.overlay-symbol.line { border-top: 2px solid; }
.overlay-symbol.dashed { border-top: 2px dashed; }

.legend-marker.city {
  background: #2E7D32;
}

.legend-marker.village {
  background: #D32F2F;
  border-radius: 50%;
  border: 2px solid white;
}

.legend-marker.settlement {
  background: #607D8B;
  border-radius: 3px;
  border: 2px solid white;
}

.legend-marker.event {
  background: #1976D2;
}

.legend-marker.event.selected-event {
  background: #FF6D00;
}

.legend-marker.region {
  width: 14px;
  height: 10px;
  border-radius: 2px;
  background: #1565C0;
  opacity: 0.6;
  border: 1px solid #0D47A1;
}

.legend-marker.border {
  width: 14px;
  height: 10px;
  border-radius: 2px;
  background: transparent;
  border: 2px solid #8B6914;
  opacity: 0.7;
}

:deep(.marker-icon) {
  display: inline-block;
}

:deep(.marker-icon svg) {
  display: block;
}

:deep(.marker-icon.pulse-active) {
  animation: eventPulse 2s ease-in-out infinite;
}

@keyframes eventPulse {
  0%, 100% {
    filter: drop-shadow(0 0 6px rgba(255, 109, 0, 0.5));
  }
  50% {
    filter: drop-shadow(0 0 14px rgba(255, 109, 0, 0.95));
  }
}

:deep(.maplibregl-popup-content) {
  border-radius: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  padding: 10px 36px 10px 12px;
  font-family: system-ui, sans-serif;
  line-height: 1.35;
}

:deep(.maplibregl-popup-close-button) {
  top: 6px;
  right: 6px;
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  line-height: 1;
  color: #666;
}

:deep(.maplibregl-popup-close-button:hover) {
  background: #f0f2f4;
  color: #222;
}

:deep(.maplibregl-popup-anchor-bottom) {
  padding-bottom: 10px;
}

@media (max-width: 1199px), (max-height: 500px) {
  .webgis-workspace.show-event-details {
    grid-template-columns: minmax(0, 1fr);
  }

  .webgis-map-area,
  .event-info-panel {
    grid-area: 1 / 1;
  }

  .event-info-panel {
    align-self: end;
    z-index: 20;
    max-height: 60%;
    width: min(100%, 38rem);
    justify-self: center;
    border: 1px solid #e8e8e8;
    border-radius: 10px 10px 0 0;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.12);
  }

  .event-info-panel.reader-expanded {
    max-height: 100%;
    height: 100%;
  }

  .expand-reader {
    display: inline-flex;
    justify-content: center;
    min-width: 8.25rem;
    white-space: nowrap;
  }
}

@media (max-width: 768px), (max-height: 500px) and (max-width: 1000px) {
  .webgis-content {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
  }

  .webgis-workspace {
    grid-area: 1 / 1;
  }

  .webgis-sidebar {
    grid-area: 2 / 1;
    max-height: 50vh;
    max-height: 50dvh;
    border-right: none;
    border-top: 1px solid #e8e8e8;
  }

  .event-header {
    padding: 6px 10px 5px;
  }

  .event-info-panel h3 {
    font-size: 0.94rem;
  }

  .event-date,
  .arabic-title {
    font-size: 0.75rem;
  }

  .event-panel-actions {
    padding: 4px 10px;
  }

  .event-content {
    padding: 8px 10px 10px;
  }
}

@media (max-width: 768px), (max-height: 560px) {
  .header-content {
    padding: 5px 12px;
  }

  .header-title-en {
    font-size: clamp(0.85rem, 2.8vw, 1.15rem);
  }

  .header-title-ar {
    font-size: 0.8rem;
  }

  .header-subtitle {
    font-size: 0.7rem;
  }
}
@media (orientation: landscape) and (max-height: 500px) and (min-width: 560px) {
  .webgis-content {
    grid-template-columns: clamp(230px, 34vw, 285px) minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
  }

  .webgis-sidebar {
    grid-area: 1 / 1;
    max-height: none;
    overflow-y: auto;
  }

  .layers-section {
    flex: 1 0 8rem;
  }

  .webgis-workspace {
    grid-area: 1 / 2;
  }
}
</style>
