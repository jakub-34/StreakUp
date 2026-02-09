import { useState } from 'react';
import { Box, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';

export interface BaseFilterState<Mode extends string> {
  search: string;
  mode: Mode;
}

interface FilterOption<Mode extends string> {
  value: Mode;
  label: string;
}

interface FilterBarProps<Mode extends string> {
  value: BaseFilterState<Mode>;
  onChange: (next: BaseFilterState<Mode>) => void;

  searchLabel: string;
  searchPlaceholder: string;

  modes: readonly FilterOption<Mode>[];
}

export function FilterBar<Mode extends string>({
  value,
  onChange,
  searchLabel,
  searchPlaceholder,
  modes,
}: FilterBarProps<Mode>) {
  const [internal, setInternal] = useState(value);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...internal, search: event.target.value };
    setInternal(next);
    onChange(next);
  };

  const handleModeChange = (_: React.MouseEvent<HTMLElement>, mode: Mode | null) => {
    if (!mode) return;
    const next = { ...internal, mode };
    setInternal(next);
    onChange(next);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 2,
        mb: 3,
        alignItems: { xs: 'stretch', md: 'center' },
      }}
    >
      <Box sx={{ flex: { xs: 1, md: 0 }, minWidth: { xs: '100%', md: 260 }, maxWidth: 320 }}>
        <TextField
          fullWidth
          size="small"
          label={searchLabel}
          placeholder={searchPlaceholder}
          value={internal.search}
          onChange={handleSearchChange}
        />
      </Box>

      <ToggleButtonGroup value={internal.mode} exclusive onChange={handleModeChange} size="small">
        {modes.map(opt => (
          <ToggleButton key={opt.value} value={opt.value}>
            {opt.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
