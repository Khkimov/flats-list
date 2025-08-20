<template>
  <div class="tablet-headers">
    <div 
      :class="['tablet-headers__item', sortBy === 'area' && 'tablet-headers__item--active']"
      @click="sort('area')"
    >
      S, м²
      <div class="tablet-headers__sort-arrows">
        <span 
          :class="['tablet-headers__sort-arrow', 'tablet-headers__sort-arrow--up', sortBy === 'area' && sortOrder === 'asc' && 'tablet-headers__sort-arrow--active']"
        >^</span>
        <span 
          :class="['tablet-headers__sort-arrow', 'tablet-headers__sort-arrow--down', sortBy === 'area' && sortOrder === 'desc' && 'tablet-headers__sort-arrow--active']"
        >^</span>
      </div>
    </div>
    
    <div 
      :class="['tablet-headers__item', sortBy === 'floor' && 'tablet-headers__item--active']"
      @click="sort('floor')"
    >
      Этаж
      <div class="tablet-headers__sort-arrows">
        <span 
          :class="['tablet-headers__sort-arrow', 'tablet-headers__sort-arrow--up', sortBy === 'floor' && sortOrder === 'asc' && 'tablet-headers__sort-arrow--active']"
        >^</span>
        <span 
          :class="['tablet-headers__sort-arrow', 'tablet-headers__sort-arrow--down', sortBy === 'floor' && sortOrder === 'desc' && 'tablet-headers__sort-arrow--active']"
        >^</span>
      </div>
    </div>
    
    <div 
      :class="['tablet-headers__item', sortBy === 'price' && 'tablet-headers__item--active']"
      @click="sort('price')"
    >
      Цена, ₽
      <div class="tablet-headers__sort-arrows">
        <span 
          :class="['tablet-headers__sort-arrow', 'tablet-headers__sort-arrow--up', sortBy === 'price' && sortOrder === 'asc' && 'tablet-headers__sort-arrow--active']"
        >^</span>
        <span 
          :class="['tablet-headers__sort-arrow', 'tablet-headers__sort-arrow--down', sortBy === 'price' && sortOrder === 'desc' && 'tablet-headers__sort-arrow--active']"
        >^</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useFlatsStore } from '~/stores/flats';

const flatsStore = useFlatsStore();

const sortBy = computed(() => flatsStore.sortBy);
const sortOrder = computed(() => flatsStore.sortOrder);

const sort = (field: string) => {
  if (sortBy.value === field) {
    flatsStore.setSorting(field, sortOrder.value === 'asc' ? 'desc' : 'asc');
  } else {
    flatsStore.setSorting(field, 'asc');
  }
};
</script>

<style lang="scss" scoped>
.tablet-headers {
  // Скрыт по умолчанию
  display: none;

  // Показываем только на планшетах (960-1439px)
  @include media(desktop) {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
    font-family: 'PT Root UI', sans-serif;
    font-size: 14px;
    font-weight: 600;
    color: $text-secondary;
  }

  // Скрываем на больших экранах
  @include media(desktop-xl) {
    display: none;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    user-select: none;
    transition: color 0.2s ease;

    &:hover {
      color: $text-dark;
    }

    &--active {
      color: $text-dark;
    }
  }

  &__sort-arrows {
    display: flex;
    flex-direction: column;
    margin-left: 8px;
    gap: 7px;
  }

  &__sort-arrow {
    // font-size: 8px;
    color: $text-muted;
    opacity: 0.4;
    transition: all 0.2s ease;
    line-height: 1;
    display: inline-block;
    width: 7px;
    height: 4px;
    
    &--down {
      transform: rotate(180deg);
      margin-left: 1px;
    }
    
    &--active {
      opacity: 1;
      color: #3EB57C;
    }
  }
}
</style>
