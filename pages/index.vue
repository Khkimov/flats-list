<template>
    <div class="page-home">
      <div class="page-home__container">
        <div class="page-home__layout">
          <div class="page-home__content">
            <h1 class="page-home__title">Квартиры</h1>
            <TabletHeaders />
            <FlatTable class="page-home__table" />
          </div>
          <div class="page-home__sidebar">
            <FilterSidebar />
          </div>
        </div>
      </div>
      
      <ScrollToTop />
    </div>
  </template>

  <script setup lang="ts">
  import { onMounted } from 'vue';
  import { useFlatsStore } from '~/stores/flats';
  import FlatTable from '~/components/flat/FlatTable.vue';
  import TabletHeaders from '~/components/flat/TabletHeaders.vue';
  import FilterSidebar from '~/components/filter/FilterSidebar.vue';
  import ScrollToTop from '~/components/ui/ScrollToTop.vue';

  const flatsStore = useFlatsStore();

  onMounted(async () => {
    if (flatsStore.allFlats.length === 0) {
      await flatsStore.fetchFlats();
    }
  });
  </script>

  <style lang="scss" scoped>
  .page-home {
    min-height: 100vh;
    background-color: $bg-light;

    &__container {
      padding: $spacing-md $spacing-sm;
      
      @include media(desktop) {
        max-width: $max-width;
        margin: 0 auto;
        padding: $spacing-lg $spacing-md;
      }
    }

    &__title {
      font-size: 28px;
      font-weight: 700;
      color: $text-dark;
      margin: 0 0 $spacing-md 0;
      line-height: 1.2;
      text-align: center;

      @include media(desktop) {
        font-size: 48px;
        margin-bottom: $spacing-lg;
        text-align: left;
      }
    }

    &__layout {
      display: flex;
      flex-direction: column;
      gap: $spacing-md;

      @include media(desktop) {
        flex-direction: row;
        gap: 30px;
        align-items: flex-start;
      }
    }

    &__content {
      display: flex;
      flex-direction: column;
      gap: 20px;
      flex: 1;
    }

    &__sidebar {
      order: -1;

      @include media(desktop) {
        flex: 0 0 320px;
        position: sticky;
        top: 20px;
        order: 1;
      }
    }
  }
  </style>