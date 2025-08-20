import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import type { Flat, Filter } from '~/types/flats';

export const useFlatsStore = defineStore('flats', () => {
  // State
  const PERSIST_KEY = 'flats-store-v1';
  const allFlats = ref<Flat[]>([]);
  const filteredFlats = ref<Flat[]>([]);
  const currentFilter = ref<Filter>({
    minPrice: null,
    maxPrice: null,
    minArea: null,
    maxArea: null,
    rooms: [],
  });
  const itemsPerPage = ref(10);
  const currentPage = ref(1);
  const loading = ref(false);
  const sortBy = ref('price');
  const sortOrder = ref<'asc' | 'desc'>('asc');

  // Гидратация из localStorage (если есть)
  const hydrateFromStorage = () => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem(PERSIST_KEY) : null;
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && typeof saved === 'object') {
        if (saved.currentFilter) {
          const f = saved.currentFilter as Partial<Filter>;
          currentFilter.value = {
            minPrice: f.minPrice ?? null,
            maxPrice: f.maxPrice ?? null,
            minArea: f.minArea ?? null,
            maxArea: f.maxArea ?? null,
            rooms: Array.isArray(f.rooms) ? f.rooms : [],
          };
        }
        if (typeof saved.sortBy === 'string') {
          sortBy.value = saved.sortBy;
        }
        if (saved.sortOrder === 'asc' || saved.sortOrder === 'desc') {
          sortOrder.value = saved.sortOrder;
        }
        if (typeof saved.currentPage === 'number' && saved.currentPage > 0) {
          currentPage.value = saved.currentPage;
        }
      }
    } catch {
      /* ignore broken state */
    }
  };
  hydrateFromStorage();

  // Getters
  const paginatedFlats = computed(() => {
    const start = 0;
    const end = currentPage.value * itemsPerPage.value;
    return filteredFlats.value.slice(start, end);
  });

  const hasMoreFlats = computed(() => {
    return (currentPage.value * itemsPerPage.value) < filteredFlats.value.length;
  });

  // Actions
  const fetchFlats = async () => {
    loading.value = true;
    try {
      const response = await fetch('/data/flats.json');
      const data: Flat[] = await response.json();
      allFlats.value = data;
      applyFilter();
      if (sortBy.value) {
        applySorting();
      }
    } catch (error) {
      console.error('Ошибка при загрузке данных о квартирах:', error);
    } finally {
      loading.value = false;
    }
  };

  const applyFilter = () => {
    let tempFlats = [...allFlats.value];

    // Фильтр по цене
    if (currentFilter.value.minPrice !== null) {
      tempFlats = tempFlats.filter(flat => flat.price >= currentFilter.value.minPrice!);
    }
    if (currentFilter.value.maxPrice !== null) {
      tempFlats = tempFlats.filter(flat => flat.price <= currentFilter.value.maxPrice!);
    }

    // Фильтр по площади
    if (currentFilter.value.minArea !== null) {
      tempFlats = tempFlats.filter(flat => flat.area >= currentFilter.value.minArea!);
    }
    if (currentFilter.value.maxArea !== null) {
      tempFlats = tempFlats.filter(flat => flat.area <= currentFilter.value.maxArea!);
    }

    // Фильтр по количеству комнат
    if (currentFilter.value.rooms.length > 0) {
      tempFlats = tempFlats.filter(flat => currentFilter.value.rooms.includes(flat.rooms));
    }

    filteredFlats.value = tempFlats;
    applySorting();
  };

  const setFilter = (filter: Partial<Filter>) => {
    currentFilter.value = { ...currentFilter.value, ...filter };
    // При изменении фильтров сбрасываем пагинацию на первую страницу
    currentPage.value = 1;
    applyFilter();
  };

  const loadMoreFlats = () => {
    if (hasMoreFlats.value) {
      currentPage.value++;
    }
  };

  const resetFilter = () => {
    currentFilter.value = {
      minPrice: null,
      maxPrice: null,
      minArea: null,
      maxArea: null,
      rooms: [],
    };
    sortBy.value = 'price';
    sortOrder.value = 'asc';
    currentPage.value = 1;
    applyFilter();
  };

  const setSorting = (field: string, order: 'asc' | 'desc') => {
    sortBy.value = field;
    sortOrder.value = order;
    applySorting();
  };

  const applySorting = () => {
    if (!sortBy.value) return;

    filteredFlats.value.sort((a, b) => {
      let aValue: any = a[sortBy.value as keyof Flat];
      let bValue: any = b[sortBy.value as keyof Flat];

      // Преобразуем в числа для корректной сортировки
      if (typeof aValue === 'string' && !isNaN(Number(aValue))) {
        aValue = Number(aValue);
        bValue = Number(bValue);
      }

      if (sortOrder.value === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  };

  // Слежение и сохранение в localStorage
  watch(
    [currentFilter, sortBy, sortOrder, currentPage],
    () => {
      try {
        if (typeof window === 'undefined') return;
        localStorage.setItem(
          PERSIST_KEY,
          JSON.stringify({
            currentFilter: currentFilter.value,
            sortBy: sortBy.value,
            sortOrder: sortOrder.value,
            currentPage: currentPage.value,
          })
        );
      } catch {
        
      }
    },
    { deep: true }
  );

  return {
    // State
    allFlats,
    filteredFlats,
    currentFilter,
    itemsPerPage,
    currentPage,
    loading,
    sortBy,
    sortOrder,
    // Getters
    paginatedFlats,
    hasMoreFlats,
    // Actions
    fetchFlats,
    applyFilter,
    setFilter,
    loadMoreFlats,
    resetFilter,
    setSorting,
    applySorting,
  };
});