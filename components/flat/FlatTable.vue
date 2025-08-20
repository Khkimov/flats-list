<template>
  <div class="flat-table">
    <TableHeader />
    
    <div class="flat-table__body">
      <div v-if="loading" class="flat-table__loading">
        <div class="flat-table__spinner"></div>
        <p>Загрузка квартир...</p>
      </div>
      
      <div v-else-if="paginatedFlats.length === 0" class="flat-table__empty">
        <div class="flat-table__empty-icon">🏠</div>
        <h3>Квартиры не найдены</h3>
        <p>Попробуйте изменить параметры фильтра</p>
      </div>
      
      <div v-else class="flat-table__list">
        <FlatTableRow
          v-for="flat in paginatedFlats"
          :key="flat.id"
          :flat="flat"
        />
      </div>
    </div>

    <div v-if="paginatedFlats.length > 0" class="flat-table__actions">
      <button
        v-if="hasMoreFlats"
        @click="loadMore"
        :disabled="loading"
        class="flat-table__load-more"
      >
        <span v-if="!loading">Показать ещё 10</span>
        <span v-else>Загрузка...</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useFlatsStore } from '~/stores/flats';
import TableHeader from './TableHeader.vue';
import FlatTableRow from './FlatTableRow.vue';

const flatsStore = useFlatsStore();

const loading = computed(() => flatsStore.loading);
const paginatedFlats = computed(() => flatsStore.paginatedFlats);
const hasMoreFlats = computed(() => flatsStore.hasMoreFlats);

const loadMore = () => {
  flatsStore.loadMoreFlats();
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};
</script>

<style lang="scss" scoped>
@use 'sass:color';

.flat-table {
  background: transparent;
  border-radius: 0;
  box-shadow: none;
  overflow: hidden;

  @include media(desktop) {
    background: #ffffff;
    border-radius: $border-radius;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  }

  &__body {
    min-height: 200px;
  }

  &__loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px $spacing-md;
    color: $text-secondary;
    font-family: 'PT Root UI', sans-serif;

    p {
      margin: 16px 0 0 0;
      font-size: 16px;
    }
  }

  &__spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #e2e8f0;
    border-top: 3px solid #4ade80;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px $spacing-md;
    text-align: center;
    color: $text-secondary;
    font-family: 'PT Root UI', sans-serif;

    &-icon {
      font-size: 48px;
      margin-bottom: 16px;
      opacity: 0.6;
    }

    h3 {
      font-size: 20px;
      font-weight: 600;
      color: $text-dark;
      margin: 0 0 8px 0;
    }

    p {
      font-size: 16px;
      margin: 0;
    }
  }

  &__actions {
    display: flex;
    justify-content: flex-start;
    padding: $spacing-md $spacing-sm;
    background: transparent;
    border-top: none;

    @include media(desktop) {
      padding: 30px $spacing-md;
      background: transparent;
      border-top: none;
    }
  }

  &__load-more {
    background: $bg-white;
    color: $text-muted;
    border: 1px solid $border-light;
    border-radius: $border-radius-large;
    font-family: 'PT Root UI', sans-serif;
    font-size: 14px;
    font-weight: 400;
    padding: 8px 20px;
    cursor: pointer;
    transition: all 0.2s ease;
    width: auto;
    min-width: 140px;

    &:hover:not(:disabled) {
      background: $bg-hover;
      border-color: $border-hover;
      transform: none;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    &:disabled {
      background: $bg-disabled;
      color: $text-disabled;
      cursor: not-allowed;
      transform: none;
    }

    &:active:not(:disabled) {
      background: $bg-disabled;
      transform: none;
    }
  }


}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
