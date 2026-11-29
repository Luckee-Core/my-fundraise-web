'use client';

import { listFilterBarStyles } from '@/components/list-filter-bar-styles';
import { useAppDispatch, useAppSelector } from '@/store';
import { InvestorsFiltersActions } from '@/store/filters';

export const InvestorsFilters = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.investorsFilters);
  const hasFilters = Boolean(filters.searchTerm.trim());

  return (
    <div className={listFilterBarStyles.section}>
      <div className={listFilterBarStyles.searchInputWrapper}>
        <input
          type="search"
          value={filters.searchTerm}
          onChange={(e) => {
            dispatch(InvestorsFiltersActions.setSearchTerm(e.target.value));
          }}
          placeholder="Search name or website…"
          className={listFilterBarStyles.searchInput}
        />
        {filters.searchTerm ? (
          <button
            type="button"
            className={listFilterBarStyles.clearButton}
            onClick={() => {
              dispatch(InvestorsFiltersActions.setSearchTerm(''));
            }}
            aria-label="Clear search"
          >
            ×
          </button>
        ) : null}
      </div>
      {hasFilters ? (
        <button
          type="button"
          className={listFilterBarStyles.clearFiltersButton}
          onClick={() => {
            dispatch(InvestorsFiltersActions.clearFilters());
          }}
        >
          Clear filters
        </button>
      ) : null}
    </div>
  );
};
