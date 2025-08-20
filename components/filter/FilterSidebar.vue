<template>
  <div class="filter-sidebar">
    <div class="filter-sidebar__section">
      <RoomTabs />
    </div>
    
    <div class="filter-sidebar__section">
      <h3 class="filter-sidebar__title">Стоимость квартиры, ₽</h3>
      <div class="filter-sidebar__range">
        <div class="filter-sidebar__range-labels">
          <span>от {{ formatPrice(minPrice) }}</span>
          <span>до {{ formatPrice(maxPrice) }}</span>
        </div>
                 <div class="filter-sidebar__slider">
           <div 
             class="filter-sidebar__slider-track"
             :style="getPriceTrackStyle()"
           ></div>
           <input
             type="range"
             :min="absoluteMinPrice"
             :max="absoluteMaxPrice"
             :step="100000"
             v-model="minPrice"
             class="filter-sidebar__range-input filter-sidebar__range-input--min"
           />
           <input
             type="range"
             :min="absoluteMinPrice"
             :max="absoluteMaxPrice"
             :step="100000"
             v-model="maxPrice"
             class="filter-sidebar__range-input filter-sidebar__range-input--max"
           />
         </div>
      </div>
    </div>

    <div class="filter-sidebar__section">
      <h3 class="filter-sidebar__title">Площадь, м²</h3>
      <div class="filter-sidebar__range">
        <div class="filter-sidebar__range-labels">
          <span>от {{ minArea }}</span>
          <span>до {{ maxArea }}</span>
        </div>
                 <div class="filter-sidebar__slider">
           <div 
             class="filter-sidebar__slider-track"
             :style="getAreaTrackStyle()"
           ></div>
           <input
             type="range"
             :min="absoluteMinArea"
             :max="absoluteMaxArea"
             :step="1"
             v-model="minArea"
             class="filter-sidebar__range-input filter-sidebar__range-input--min"
           />
           <input
             type="range"
             :min="absoluteMinArea"
             :max="absoluteMaxArea"
             :step="1"
             v-model="maxArea"
             class="filter-sidebar__range-input filter-sidebar__range-input--max"
           />
         </div>
      </div>
    </div>

    <button 
      @click="resetFilters" 
      class="filter-sidebar__reset"
    >
      Сбросить параметры ✕
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useFlatsStore } from '~/stores/flats';
import RoomTabs from './RoomTabs.vue';

const debounce = (func: Function, wait: number) => {
  let timeout: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(null, args), wait);
  };
};

const flatsStore = useFlatsStore();

const absoluteMinPrice = 4000000;
const absoluteMaxPrice = 20000000;
const absoluteMinArea = 30;
const absoluteMaxArea = 130;

const minPrice = ref(flatsStore.currentFilter.minPrice || absoluteMinPrice);
const maxPrice = ref(flatsStore.currentFilter.maxPrice || absoluteMaxPrice);
const minArea = ref(flatsStore.currentFilter.minArea || absoluteMinArea);
const maxArea = ref(flatsStore.currentFilter.maxArea || absoluteMaxArea);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const updateFilter = debounce(() => {
  flatsStore.setFilter({
    minPrice: Number(minPrice.value),
    maxPrice: Number(maxPrice.value),
    minArea: Number(minArea.value),
    maxArea: Number(maxArea.value)
  });
}, 300);

watch([minPrice, maxPrice, minArea, maxArea], () => {
  updateFilter();
}, { immediate: false });

const getPriceTrackStyle = () => {
  const minPercent = ((minPrice.value - absoluteMinPrice) / (absoluteMaxPrice - absoluteMinPrice)) * 100;
  const maxPercent = ((maxPrice.value - absoluteMinPrice) / (absoluteMaxPrice - absoluteMinPrice)) * 100;
  
  return {
    left: `${minPercent}%`,
    width: `${maxPercent - minPercent}%`,
  };
};

const getAreaTrackStyle = () => {
  const minPercent = ((minArea.value - absoluteMinArea) / (absoluteMaxArea - absoluteMinArea)) * 100;
  const maxPercent = ((maxArea.value - absoluteMinArea) / (absoluteMaxArea - absoluteMinArea)) * 100;
  
  return {
    left: `${minPercent}%`,
    width: `${maxPercent - minPercent}%`,
  };
};

const resetFilters = () => {
  minPrice.value = absoluteMinPrice;
  maxPrice.value = absoluteMaxPrice;
  minArea.value = absoluteMinArea;
  maxArea.value = absoluteMaxArea;
  flatsStore.resetFilter();
};
</script>

<style lang="scss" scoped>
.filter-sidebar {
   background: $bg-sidebar;
   border-radius: $border-radius;
   padding: 20px;
   font-family: 'PT Root UI', sans-serif;

   @include media(desktop) {
     border-radius: $border-radius-large;
     padding: $spacing-md;
   }

  &__section {
    margin-bottom: $spacing-md;

    &:last-of-type {
      margin-bottom: 20px;
    }

    @include media(desktop) {
      margin-bottom: $spacing-lg;

      &:last-of-type {
        margin-bottom: 30px;
      }
    }
  }

         &__title {
    font-size: 14px;
    font-weight: 500;
    color: $text-primary;
    margin: 0 0 $spacing-sm 0;
    line-height: 1.3;
  }

  &__range {
         &-labels {
       display: flex;
       justify-content: space-between;
             margin-bottom: 12px;
      font-size: 13px;
      color: $text-primary;
      font-weight: 400;
     }
  }

     &__slider {
         position: relative;
    height: 4px;
    background: $bg-slider;
    border-radius: 2px;
    margin: $spacing-sm 0;

         &-track {
      position: absolute;
      top: 0;
      height: 4px;
      background: $primary-green;
      border-radius: 2px;
      transition: all 0.2s ease;
    }
   }

  &__range-input {
    position: absolute;
    top: -8px;
    left: 0;
    width: 100%;
    height: 21px;
    background: transparent;
    pointer-events: none;
    -webkit-appearance: none;
    appearance: none;

                 &::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 20px;
      height: 20px;
      background: $primary-green;
      border-radius: 50%;
      cursor: pointer;
      pointer-events: all;
      border: 3px solid $bg-white;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
      transition: all 0.2s ease;
      margin-top: -8px;

       &:hover {
         transform: scale(1.05);
         box-shadow: 0 3px 8px rgba(0, 0, 0, 0.2);
       }
     }

                 &::-moz-range-thumb {
      width: 20px;
      height: 20px;
      background: $primary-green;
      border-radius: 50%;
      cursor: pointer;
      pointer-events: all;
      border: 3px solid $bg-white;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
      transition: all 0.2s ease;
      margin-top: -8px;

       &:hover {
         transform: scale(1.05);
         box-shadow: 0 3px 8px rgba(0, 0, 0, 0.2);
       }
     }

    &--min {
      &::-webkit-slider-thumb {
        transform: translateX(-5px);
        
        &:hover {
          transform: translateX(-5px) scale(1.05);
        }
      }
      &::-moz-range-thumb {
        transform: translateX(-5px);
        
        &:hover {
          transform: translateX(-5px) scale(1.05);
        }
      }
    }

    &--max {
      &::-webkit-slider-thumb {
        background: $primary-green;
      }
      &::-moz-range-thumb {
        background: $primary-green;
      }
    }
  }

     &__reset {
     width: 100%;
     background: transparent;
     border: none;
     color: $text-primary;
     padding: 12px 20px;
     border-radius: $border-radius-small;
     font-size: 14px;
     font-weight: 500;
     cursor: pointer;
     transition: all 0.2s ease;
     display: flex;
     align-items: center;
     justify-content: center;
     gap: $spacing-xs;
     font-family: 'PT Root UI', sans-serif;

     &:hover {
       background: rgba(74, 85, 104, 0.1);
       color: $text-dark;
     }

     &:active {
       background: rgba(74, 85, 104, 0.2);
     }
   }
}
</style>
