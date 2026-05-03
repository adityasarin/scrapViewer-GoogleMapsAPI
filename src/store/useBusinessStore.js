import { create } from 'zustand'

const DEFAULT_FILTERS = {
  minRating: 0,
  hasWebsite: false,
  hasEmail: false,
  hasPhone: false,
  categories: [],
  sourcesVisible: {},
}

const useBusinessStore = create((set, get) => ({
  businesses: [],
  sourceFiles: [],
  searchQuery: '',
  filters: { ...DEFAULT_FILTERS },
  sort: { field: 'review_rating', dir: 'desc' },
  viewMode: 'grid',

  addBusinesses: (newList, filename) =>
    set((state) => {
      const alreadyExists = state.sourceFiles.includes(filename)
      return {
        businesses: [...state.businesses, ...newList],
        sourceFiles: alreadyExists ? state.sourceFiles : [...state.sourceFiles, filename],
        filters: {
          ...state.filters,
          sourcesVisible: {
            ...state.filters.sourcesVisible,
            [filename]: true,
          },
        },
      }
    }),

  removeSource: (filename) =>
    set((state) => {
      const { [filename]: _removed, ...restVisible } = state.filters.sourcesVisible
      return {
        businesses: state.businesses.filter((b) => b._sourceFile !== filename),
        sourceFiles: state.sourceFiles.filter((f) => f !== filename),
        filters: { ...state.filters, sourcesVisible: restVisible },
      }
    }),

  setSearchQuery: (q) => set({ searchQuery: q }),

  setFilter: (key, value) =>
    set((state) => ({ filters: { ...state.filters, [key]: value } })),

  toggleSourceVisible: (filename) =>
    set((state) => ({
      filters: {
        ...state.filters,
        sourcesVisible: {
          ...state.filters.sourcesVisible,
          [filename]: !state.filters.sourcesVisible[filename],
        },
      },
    })),

  setSort: (field, dir) => set({ sort: { field, dir } }),
  setViewMode: (mode) => set({ viewMode: mode }),

  resetFilters: () =>
    set((state) => ({
      searchQuery: '',
      filters: {
        ...DEFAULT_FILTERS,
        sourcesVisible: Object.fromEntries(state.sourceFiles.map((f) => [f, true])),
      },
    })),
}))

export default useBusinessStore
