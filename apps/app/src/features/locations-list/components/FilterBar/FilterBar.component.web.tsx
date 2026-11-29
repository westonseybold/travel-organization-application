import { Button, Group, MultiSelect, SimpleGrid, Stack, TextInput } from '@mantine/core';
import type { Season } from '@travel/shared';
import type { FilterBarProps, VisitedStatus } from './FilterBar.types';
import { mantineStyles } from './FilterBar.styles';
import { useFilterBar } from './useFilterBar.hook';

/**
 * Web version of FilterBar (Metro picks `.web.tsx` on web): a search box plus Mantine
 * multi-select dropdowns for status, season and country. The native version uses chips.
 */
export function FilterBar({ filters, onChange, countries }: FilterBarProps) {
  const {
    statusOptions,
    seasonOptions,
    countryOptions,
    setSearch,
    setStatuses,
    setSeasons,
    setCountries,
    hasActiveFilters,
    clearAll,
  } = useFilterBar(filters, onChange, countries);

  return (
    <Stack gap="sm">
      <TextInput
        value={filters.search}
        onChange={(e) => setSearch(e.currentTarget.value)}
        placeholder="Search by name, town or region…"
        size="md"
        aria-label="Search locations"
      />
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
        <MultiSelect
          label="Status"
          placeholder={filters.statuses.length ? undefined : 'Any status'}
          data={statusOptions}
          value={filters.statuses}
          onChange={(v) => setStatuses(v as VisitedStatus[])}
          clearable
          styles={mantineStyles.multiSelect}
        />
        <MultiSelect
          label="Ideal season"
          placeholder={filters.seasons.length ? undefined : 'Any season'}
          data={seasonOptions}
          value={filters.seasons}
          onChange={(v) => setSeasons(v as Season[])}
          clearable
          styles={mantineStyles.multiSelect}
        />
        <MultiSelect
          label="Country"
          placeholder={filters.countries.length ? undefined : 'Any country'}
          data={countryOptions}
          value={filters.countries}
          onChange={setCountries}
          searchable
          // Typing "can" + Enter picks Canada without needing the arrow keys.
          selectFirstOptionOnChange
          clearable
          nothingFoundMessage="No matching country"
          styles={mantineStyles.multiSelect}
        />
      </SimpleGrid>
      {hasActiveFilters && (
        <Group justify="flex-end">
          <Button variant="subtle" size="compact-sm" onClick={clearAll}>
            Clear all filters
          </Button>
        </Group>
      )}
    </Stack>
  );
}
