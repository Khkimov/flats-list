export interface Flat {
    id: number;
    name: string;
    address: string;
    price: number;
    area: number;
    rooms: number;
    floor: number;
    totalFloors: number;
    planImage: string;
  }

  export interface Filter {
    minPrice: number | null;
    maxPrice: number | null;
    minArea: number | null;
    maxArea: number | null;
    rooms: number[];
  }

  export interface FilterForm {
    minPrice: number | null;
    maxPrice: number | null;
    minArea: number | null;
    maxArea: number | null;
    rooms: string[];
  }

  export interface FlatsState {
    allFlats: Flat[];
    filteredFlats: Flat[];
    currentFilter: Filter;
    itemsPerPage: number;
    currentPage: number;
    loading: boolean;
    hasMore: boolean;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  }