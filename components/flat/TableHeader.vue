<template>
  <div class="table-header">
    <!-- На 1440px+ планировка первая -->
    <div class="table-header__column table-header__column--plan table-header__column--plan-xl">
      Планировка
    </div>
    
    <div class="table-header__column table-header__column--name">
      Квартира
    </div>
    <div 
      :class="['table-header__column', 'table-header__column--sortable', sortBy === 'area' && 'table-header__column--sortable--active']"
      @click="sort('area')"
    >
      S, м²
              <div class="table-header__sort-arrows">
          <span 
            :class="['table-header__sort-arrow', 'table-header__sort-arrow--up', sortBy === 'area' && sortOrder === 'asc' && 'table-header__sort-arrow--active']"
          >^</span>
          <span 
            :class="['table-header__sort-arrow', 'table-header__sort-arrow--down', sortBy === 'area' && sortOrder === 'desc' && 'table-header__sort-arrow--active']"
          >^</span>
        </div>
    </div>
    <div 
      :class="['table-header__column', 'table-header__column--sortable', sortBy === 'floor' && 'table-header__column--sortable--active']"
      @click="sort('floor')"
    >
              Этаж
        <div class="table-header__sort-arrows">
          <span 
            :class="['table-header__sort-arrow', 'table-header__sort-arrow--up', sortBy === 'floor' && sortOrder === 'asc' && 'table-header__sort-arrow--active']"
          >^</span>
          <span 
            :class="['table-header__sort-arrow', 'table-header__sort-arrow--down', sortBy === 'floor' && sortOrder === 'desc' && 'table-header__sort-arrow--active']"
          >^</span>
        </div>
    </div>
    <div 
      :class="['table-header__column', 'table-header__column--sortable', sortBy === 'price' && 'table-header__column--sortable--active']"
      @click="sort('price')"
    >
              Цена, ₽
        <div class="table-header__sort-arrows">
          <span 
            :class="['table-header__sort-arrow', 'table-header__sort-arrow--up', sortBy === 'price' && sortOrder === 'asc' && 'table-header__sort-arrow--active']"
          >^</span>
          <span 
            :class="['table-header__sort-arrow', 'table-header__sort-arrow--down', sortBy === 'price' && sortOrder === 'desc' && 'table-header__sort-arrow--active']"
          >^</span>
        </div>
    </div>
    
    <div class="table-header__column table-header__column--plan table-header__column--plan-lg">
      Планировка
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
.table-header {
  // Mobile и планшеты: скрыт по умолчанию
  display: none;

  // На 1440px+ показываем таблицу с планировкой слева
  @include media(desktop-xl) {
    display: grid;
    grid-template-columns: 80px 1fr 100px 100px 110px;
    gap: 20px;
    padding: $spacing-sm 20px;
    background: #f8fafc;
    border-radius: $border-radius $border-radius 0 0;
    border-bottom: 1px solid #e2e8f0;
    font-family: 'PT Root UI', sans-serif;
    font-size: 14px;
    font-weight: 600;
    color: $text-secondary;
  }

  &__column {
    display: flex;
    align-items: center;
    gap: 4px;

    &--sortable {
      cursor: pointer;
      user-select: none;
      transition: color 0.2s ease;
      position: relative;

      &:hover {
        color: $text-dark;
      }
      
      &--active {
        color: $text-dark;
      }
    }

    &--plan {
      justify-content: center;
      
      // Скрываем обе колонки планировки по умолчанию на мобильных
      &-xl, &-lg {
        display: none;
      }
    }
    
    // На 960-1439px показываем только правую колонку планировки
    @include media(desktop) {
      &__column--plan-lg {
        display: flex;
      }
    }
    
    // На 1440px+ показываем только левую колонку планировки
    @include media(desktop-xl) {
      &__column--plan-xl {
        display: flex;
      }
      &__column--plan-lg {
        display: none;
      }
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
