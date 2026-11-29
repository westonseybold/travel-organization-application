import { TextInput, View } from 'react-native';
import { Button } from '@/shared/components/Button/Button.component';
import { Chip } from '@/shared/components/Chip/Chip.component';
import { fieldStyles } from '@/shared/components/TextField/TextField.styles';
import { colors } from '@/shared/theme/theme';
import { FilterRow } from './FilterRow/FilterRow.component';
import { styles } from './FilterBar.styles';
import type { FilterBarProps } from './FilterBar.types';
import { useFilterBar } from './useFilterBar.hook';

/**
 * Native (iOS/Android) version of FilterBar: a search box plus multi-select chip rows.
 * On web, Metro uses FilterBar.component.web.tsx (Mantine dropdowns) instead.
 */
export function FilterBar({ filters, onChange, countries }: FilterBarProps) {
  const { statusOptions, seasonOptions, countryOptions, setSearch, toggle, hasActiveFilters, clearAll } =
    useFilterBar(filters, onChange, countries);

  return (
    <View style={styles.container}>
      <TextInput
        value={filters.search}
        onChangeText={setSearch}
        placeholder="Search by name, town or region…"
        placeholderTextColor={colors.sage}
        style={[fieldStyles.input, styles.search]}
      />

      <FilterRow label="Status">
        {statusOptions.map((opt) => (
          <Chip
            key={opt.value}
            label={opt.label}
            selected={filters.statuses.includes(opt.value)}
            onPress={() => toggle('statuses', opt.value)}
          />
        ))}
      </FilterRow>

      <FilterRow label="Season">
        {seasonOptions.map((opt) => (
          <Chip
            key={opt.value}
            label={opt.label}
            selected={filters.seasons.includes(opt.value)}
            onPress={() => toggle('seasons', opt.value)}
          />
        ))}
      </FilterRow>

      <FilterRow label="Country">
        {countryOptions.map((opt) => (
          <Chip
            key={opt.value}
            label={opt.label}
            selected={filters.countries.includes(opt.value)}
            onPress={() => toggle('countries', opt.value)}
          />
        ))}
      </FilterRow>

      {hasActiveFilters && (
        <View style={styles.clear}>
          <Button label="Clear all filters" variant="secondary" onPress={clearAll} />
        </View>
      )}
    </View>
  );
}
