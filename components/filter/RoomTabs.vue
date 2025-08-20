<template>
  <div class="room-tabs">
    <button
      v-for="room in roomOptions"
      :key="room.value"
      @click="selectRoom(room.value)"
      :class="[
        'room-tabs__tab',
        { 'room-tabs__tab--active': isActive(room.value) }
      ]"
    >
      {{ room.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useFlatsStore } from '~/stores/flats';

const flatsStore = useFlatsStore();

const props = withDefaults(defineProps<{ multiple?: boolean }>(), {
  multiple: true,
});

const roomOptions = [
  { value: 1, label: '1к' },
  { value: 2, label: '2к' },
  { value: 3, label: '3к' },
  { value: 4, label: '4к' }
];

const isActive = (roomCount: number) => {
  return flatsStore.currentFilter.rooms.includes(roomCount);
};

const selectRoom = (roomCount: number) => {
  if (props.multiple) {
    // Мультивыбор: добавляем/убираем из массива
    const currentRooms = [...flatsStore.currentFilter.rooms];
    const index = currentRooms.indexOf(roomCount);
    if (index > -1) {
      currentRooms.splice(index, 1);
    } else {
      currentRooms.push(roomCount);
    }
    flatsStore.setFilter({ rooms: currentRooms });
  } else {
    // Радио: одна активная, повторный клик снимает выбор
    const current = flatsStore.currentFilter.rooms;
    const isSame = current.length === 1 && current[0] === roomCount;
    flatsStore.setFilter({ rooms: isSame ? [] : [roomCount] });
  }
};
</script>

<style lang="scss" scoped>
@use 'sass:color';

.room-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 0;
  justify-content: center;

  @include media(desktop) {
    gap: $spacing-xs;
  }

  &__tab {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.3);
    background: $bg-white;
    color: $text-primary;
    font-family: 'PT Root UI', sans-serif;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    @include media(desktop) {
      width: 44px;
      height: 44px;
      font-size: 14px;
    }

    &:hover {
      border-color: rgba(255, 255, 255, 0.6);
      background: rgba(255, 255, 255, 0.3);
      color: $text-dark;
    }

    &--active {
      background: #3EB57C;
      border-color: #3EB57C;
      color: $bg-white;
      box-shadow: 0px 6px 20px 0px #95D0A1;
      font-weight: 600;
    }
  }
}
</style>
