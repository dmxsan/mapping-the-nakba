<template>
  <div class="timeline-slider-container">
    <div class="timeline-header">
      <h3>Historical Timeline</h3>
      <span class="timeline-period">1947 - Present</span>
    </div>

    <div v-if="selectedEvent" class="current-event">
      <div class="summary-stack">
        <div v-for="(event, index) in events" :key="event.event_id" class="event-summary"
          :class="{ 'summary-active': index === selectedIndex }" :aria-hidden="index !== selectedIndex">
          <div class="event-title">{{ event.title }}</div>
          <div class="event-location">{{ event.location }}</div>
          <div class="event-date">{{ formatDate(event) }}</div>
        </div>
      </div>
      <slot name="event-actions" :event="selectedEvent" />
    </div>

    <div class="timeline-controls">
      <button 
        class="control-btn"
        @click="previousEvent"
        :disabled="selectedIndex === 0"
        aria-label="Previous event"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="15,18 9,12 15,6"></polyline>
        </svg>
        <span class="btn-label">Previous</span>
      </button>
      
      <button 
        ref="playButton"
        class="control-btn play-btn"
        @click="handlePlayClick"
        :disabled="events.length < 2"
        :aria-label="playButtonLabel"
      >
        <svg v-if="playButtonIcon === 'play'" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <polygon points="5,3 19,12 5,21"></polygon>
        </svg>
        <svg v-else-if="playButtonIcon === 'pause'" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <rect x="6" y="4" width="4" height="16"></rect>
          <rect x="14" y="4" width="4" height="16"></rect>
        </svg>
        <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>
        </svg>
        <span class="btn-label">{{ playButtonLabel }}</span>
      </button>
      
      <button 
        class="control-btn"
        @click="nextEvent"
        :disabled="selectedIndex >= events.length - 1"
        aria-label="Next event"
      >
        <span class="btn-label">Next</span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="9,18 15,12 9,6"></polyline>
        </svg>
      </button>
    </div>

    <div class="timeline-disclosures">
      <button type="button" class="track-toggle" aria-controls="full-timeline" :aria-expanded="trackOpen" @click="toggleTrack">Timeline</button>
    </div>

    <div id="full-timeline" ref="scrollRef" class="timeline-track" :class="{ 'track-open': trackOpen }">
      <div
        ref="trackRef"
        class="timeline-range"
        @click="onTrackClick"
      >
        <div
          v-for="(event, index) in events"
          :key="event.event_id"
          class="event-marker"
          :class="{
            active: selectedIndex === index,
            above: index % 2 === 0
          }"
          :style="{ left: `${getEventPosition(index)}%` }"
          @click.stop="clickEvent(index)"
          role="button"
          :aria-label="`${event.title}, ${formatYear(event.start_date)}`"
          :aria-current="selectedIndex === index ? 'step' : undefined"
          :title="`${event.title} · ${formatDate(event)}`"
          tabindex="0"
          @keydown.enter="clickEvent(index)"
          @keydown.space.prevent="clickEvent(index)"
        >
          <div class="event-point"></div>
          <div class="event-label">{{ formatYear(event.start_date) }}</div>
        </div>

        <div
          class="progress-line"
          :style="{ width: `${getEventPosition(selectedIndex)}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, watch, onUnmounted } from 'vue'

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
  location?: string
  sources: Source[]
}

interface Props {
  events: TimelineEvent[]
  initialIndex?: number
  activeEventId?: string
}

const props = withDefaults(defineProps<Props>(), {
  initialIndex: 0
})

const emit = defineEmits<{
  (e: 'change', event: TimelineEvent): void
}>()

const selectedIndex = ref(props.initialIndex)
const trackOpen = ref(false)
const scrollRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const playButton = ref<HTMLButtonElement | null>(null)
const isPlaying = ref(false)
const playInterval = ref<number | null>(null)

const selectedEvent = computed(() => props.events[selectedIndex.value])
const atEnd = computed(() => selectedIndex.value >= props.events.length - 1)

const playButtonIcon = computed(() => {
  if (isPlaying.value) return 'pause'
  if (atEnd.value) return 'replay'
  return 'play'
})

const playButtonLabel = computed(() => {
  if (isPlaying.value) return 'Pause'
  if (atEnd.value) return 'Replay'
  return 'Play'
})

const getEventPosition = (index: number): number => {
  if (props.events.length <= 1) return 0
  return (index / (props.events.length - 1)) * 100
}

const revealMarker = (index: number) => {
  const scroller = scrollRef.value
  const track = trackRef.value
  if (!scroller || !track) return

  if (!scroller.clientWidth) return
  const viewport = scroller.getBoundingClientRect()
  const range = track.getBoundingClientRect()
  const markerX = range.left - viewport.left + range.width * getEventPosition(index) / 100
  if (markerX < 20 || markerX > scroller.clientWidth - 20) {
    scroller.scrollLeft += markerX - scroller.clientWidth / 2
  }
}

watch(selectedIndex, revealMarker, { flush: 'post' })

const toggleTrack = async () => {
  trackOpen.value = !trackOpen.value
  if (trackOpen.value) {
    await nextTick()
    revealMarker(selectedIndex.value)
  }
}

const formatYear = (dateString: string): string => {
  return dateString.split('-')[0]
}

const formatDate = (event: TimelineEvent): string => {
  if (event.date_type === 'period' && event.end_date) {
    return `${event.start_date} → ${event.end_date}`
  }
  return event.start_date
}

const selectEvent = (index: number) => {
  selectedIndex.value = index
  emit('change', props.events[index])
}

const clickEvent = (index: number) => {
  if (isPlaying.value) {
    pauseTimeline()
  }
  selectEvent(index)
}

const onTrackClick = (event: MouseEvent) => {
  const track = event.currentTarget as HTMLElement
  const rect = track.getBoundingClientRect()
  const clickPosition = (event.clientX - rect.left) / rect.width
  const newIndex = Math.round(clickPosition * (props.events.length - 1))
  clickEvent(Math.max(0, Math.min(newIndex, props.events.length - 1)))
}

const previousEvent = () => {
  if (selectedIndex.value > 0) {
    clickEvent(selectedIndex.value - 1)
  }
}

const nextEvent = () => {
  if (!atEnd.value) {
    clickEvent(selectedIndex.value + 1)
  }
}

const handlePlayClick = () => {
  if (isPlaying.value) {
    pauseTimeline()
  } else {
    if (props.events.length < 2) return
    if (atEnd.value) selectEvent(0)
    else if (!props.activeEventId) selectEvent(selectedIndex.value)
    playTimeline()
  }
}

const playTimeline = () => {
  isPlaying.value = true
  playInterval.value = window.setInterval(() => {
    selectEvent(selectedIndex.value + 1)
    if (atEnd.value) pauseTimeline()
  }, 4000)
}

const pauseTimeline = () => {
  isPlaying.value = false
  if (playInterval.value !== null) {
    clearInterval(playInterval.value)
    playInterval.value = null
  }
}

onUnmounted(() => {
  pauseTimeline()
})

defineExpose({
  pauseTimeline,
  focusPlayback: () => playButton.value?.focus(),
  syncIndex(eventId: string) {
    const idx = props.events.findIndex(e => e.event_id === eventId)
    if (idx !== -1 && idx !== selectedIndex.value) {
      pauseTimeline()
      selectedIndex.value = idx
    }
  }
})
</script>

<style scoped>
.timeline-slider-container {
  background: white;
  padding: 10px 12px;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  font-family: system-ui, -apple-system, sans-serif;
}

.timeline-header {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.timeline-header h3 {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  color: #1a1a1a;
}

.timeline-period {
  font-size: 0.75rem;
  color: #888;
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 20px;
  font-weight: 500;
}

.timeline-track {
  position: relative;
  height: 70px;
  margin-top: 3px;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0 18px;
  scrollbar-width: thin;
}

.timeline-range {
  position: relative;
  min-width: 640px;
  height: 3px;
  background: #e8e8e8;
  border-radius: 2px;
  top: 32px;
  cursor: pointer;
}

.progress-line {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: linear-gradient(90deg, #1976D2, #42A5F5);
  border-radius: 2px;
  transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.event-marker {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: 10;
}

.event-marker::before {
  content: '';
  position: absolute;
  inset: -8px;
}

.event-point {
  width: 12px;
  height: 12px;
  background: #ccc;
  border: 2px solid white;
  border-radius: 50%;
  box-shadow: 0 1px 4px rgba(0,0,0,0.15);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.event-marker.active .event-point {
  background: #1976D2;
  transform: scale(1.4);
  box-shadow: 0 0 0 5px rgba(25, 118, 210, 0.2);
}

.event-marker:hover .event-point {
  background: #1976D2;
  transform: scale(1.2);
}

.event-label {
  position: absolute;
  top: 22px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.7rem;
  color: #888;
  white-space: nowrap;
  font-weight: 500;
  transition: color 0.2s ease;
}

.event-marker.active .event-label {
  color: #1976D2;
  font-weight: 600;
}

.event-marker.above .event-label {
  top: auto;
  bottom: 22px;
}

.event-label::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 1.5px;
  height: 8px;
  background: #d0d0d0;
  top: -9px;
}

.event-marker.above .event-label::before {
  top: auto;
  bottom: -9px;
}

.event-marker.active .event-label::before {
  background: #1976D2;
  width: 2px;
}

.current-event {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  gap: 0;
  background: #f8f9fa;
  border-radius: 12px;
  padding: 6px;
  margin-bottom: 5px;
  flex-shrink: 0;
}

/* Let the tallest event at this width reserve space for every timeline step. */
.summary-stack {
  display: grid;
  width: 100%;
}

.event-summary {
  grid-area: 1 / 1;
  visibility: hidden;
  min-width: 0;
}

.event-summary.summary-active {
  visibility: visible;
}

.current-event .event-location,
.current-event .event-date {
  overflow-wrap: anywhere;
}

.current-event .event-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: #1a1a1a;
  overflow-wrap: anywhere;
  margin-bottom: 2px;
}

.current-event .event-location {
  font-size: 0.75rem;
  color: #555;
  margin-bottom: 2px;
}

.current-event .event-date {
  font-size: 0.75rem;
  color: #888;
}

.timeline-controls {
  display: flex;
  gap: 4px;
}

.timeline-disclosures {
  display: none;
  margin-top: 6px;
}

.track-toggle {
  border: 1px solid #d7dce2;
  border-radius: 5px;
  background: white;
  padding: 4px 8px;
  color: #374151;
  font-size: 0.75rem;
  cursor: pointer;
}

.control-btn {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  padding: 6px 4px;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  color: #555;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.control-btn:hover:not(:disabled) {
  background: #f5f5f5;
  border-color: #1976D2;
  color: #1976D2;
}

.control-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.play-btn {
  background: #1976D2;
  color: white;
  border-color: #1976D2;
}

.play-btn:hover:not(:disabled) {
  background: #1565C0;
  border-color: #1565C0;
  color: white;
}

@container (max-width: 420px) {
  .control-btn .btn-label {
    display: none;
  }
}

@media (max-width: 768px), (max-height: 500px) and (max-width: 1000px) {
  .timeline-slider-container {
    padding: 5px 10px 6px;
  }

  .timeline-header {
    display: none;
  }

  .current-event {
    margin-bottom: 4px;
    line-height: 1.25;
  }

  .control-btn {
    padding-block: 5px;
  }

  .timeline-disclosures {
    display: block;
  }

  .event-label {
    top: 22px;
    bottom: auto;
  }
  .event-marker.above .event-label {
    top: 22px;
    bottom: auto;
  }
  .event-label::before {
    top: -9px;
    bottom: auto;
  }
  .event-marker.above .event-label::before {
    top: -9px;
    bottom: auto;
  }

  .timeline-track {
    display: none;
    height: 58px;
    padding: 0 14px;
  }

  .timeline-track.track-open {
    display: block;
  }

  .timeline-range {
    min-width: 580px;
    top: 24px;
  }
}
</style>
