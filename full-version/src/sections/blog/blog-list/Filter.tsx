import { MouseEvent, useState } from 'react';

// @mui
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip, { ChipProps } from '@mui/material/Chip';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Fade from '@mui/material/Fade';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Popper from '@mui/material/Popper';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

// @third-party
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { ColumnFiltersState } from '@tanstack/react-table';

// @project
import { handleBlogFilter, initialBlogFilter, useGetBlogFilter } from '../api';
import { categoryOptions, draftOptions, statusOptions } from '../data/blogs';
import MainCard from '@/components/MainCard';
import { varSlide } from '@/components/third-party/motion/animate/dialog';
import SimpleBar from '@/components/third-party/SimpleBar';

// @assets
import { IconFilter, IconX } from '@tabler/icons-react';

const chipProps = { variant: 'outlined', size: 'small', sx: { color: 'text.disabled' } } as ChipProps;

const defaultFilter = initialBlogFilter.columnFilters;
const defaultRange = [0, 100];

export interface BlogFilterProps {
  search: string;
  categories: string[];
  status: string[];
  draftStatus: string[];
  visitor: number[];
  startDate: Date | null;
  endDate: Date | null;
}

interface FilterFormProps {
  defaultValues?: BlogFilterProps;
  setFilterAnchorEl: (value: null | HTMLElement) => void;
  setDefaultValues: (value: BlogFilterProps) => void;
  maxHeight: number;
}

/***************************  FILTER - FORM  ***************************/

function BlogFilterForm({ defaultValues, setDefaultValues, setFilterAnchorEl, maxHeight }: FilterFormProps) {
  const theme = useTheme();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isDirty }
  } = useForm<BlogFilterProps>({ defaultValues, mode: 'onChange' });

  const onSubmit: SubmitHandler<BlogFilterProps> = (data) => {
    setDefaultValues(data);

    const filters: ColumnFiltersState = [];
    if (data.status?.length) filters.push({ id: 'isArchived', value: data.status });
    if (data.draftStatus?.length) filters.push({ id: 'isDraft', value: data.draftStatus });
    if (data.categories?.length) filters.push({ id: 'categories', value: Array.from(data.categories) });
    if (data.visitor?.length > 0 && !defaultRange.every((val) => data.visitor.includes(val)))
      filters.push({ id: 'visits', value: data.visitor });
    if (data.startDate instanceof Date || data.endDate instanceof Date)
      filters.push({ id: 'createdDate', value: { start: data.startDate, end: data.endDate } });

    handleBlogFilter({ columnFilters: filters, globalFilter: data.search });
    setFilterAnchorEl(null);
  };

  const selectedCategories = watch('categories', []);
  const selectedStatus = watch('status', []);
  const selectedDraftStatus = watch('draftStatus', []);
  const startDate = watch('startDate');
  const endDate = watch('endDate');
  const visitorRange = watch('visitor') || defaultRange;

  const renderCheckboxGroup = (options: string[], selected: string[], name: keyof BlogFilterProps) => (
    <Controller
      name={name as keyof BlogFilterProps}
      control={control}
      render={({ field }) => (
        <FormGroup sx={{ gap: 0.375 }}>
          {options.map((item) => {
            return (
              <FormControlLabel
                key={item}
                control={
                  <Checkbox
                    size="medium"
                    checked={selected.includes(item as never)}
                    onChange={() =>
                      field.onChange(selected.includes(item as never) ? selected.filter((v) => v !== item) : [...selected, item])
                    }
                  />
                }
                label={item}
              />
            );
          })}
        </FormGroup>
      )}
    />
  );

  const renderDatePicker = (
    name: 'startDate' | 'endDate',
    label: string,
    compareDate: Date | null,
    compareName: 'endDate' | 'startDate'
  ) => (
    <Box sx={{ width: 1 }}>
      <InputLabel sx={(theme) => ({ ...theme.typography.caption1 })}>{label}</InputLabel>
      <Controller
        name={name}
        control={control}
        rules={{
          validate: (value) => {
            if (
              value &&
              compareDate &&
              ((name === 'startDate' && value.getTime() > compareDate.getTime()) ||
                (name === 'endDate' && value.getTime() < compareDate.getTime()))
            ) {
              return `${label} must be ${name === 'startDate' ? 'before' : 'after'} ${compareName}`;
            }
            return true;
          }
        }}
        render={({ field }) => (
          <DatePicker
            value={field.value instanceof Date && !isNaN(+field.value) ? field.value : null}
            onChange={(date: Date | null) => field.onChange(date instanceof Date && !isNaN(+date) ? date : null)}
            slotProps={{
              textField: { fullWidth: true, error: !!errors[name], helperText: errors[name]?.message },
              actionBar: { actions: ['clear'] }
            }}
          />
        )}
      />
    </Box>
  );

  return (
    <form>
      <SimpleBar sx={{ minHeight: 280, maxHeight: maxHeight - 75, height: 1 }}>
        <Box sx={{ px: 1, py: 2 }}>
          <Stack gap={1.5}>
            <OutlinedInput fullWidth placeholder="Search filters" {...register('search')} />

            <Box px={1}>
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
                <Typography variant="caption1" color="text.disabled">
                  Category
                </Typography>
                <Chip label={`${selectedCategories.length} Categor${selectedCategories.length > 1 ? 'ies' : 'y'}`} {...chipProps} />
              </Stack>
              {renderCheckboxGroup(categoryOptions, selectedCategories, 'categories')}
            </Box>

            <Box px={1}>
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
                <Typography variant="caption1" color="text.disabled">
                  Status
                </Typography>
                <Chip label={`${selectedStatus.length} Status`} {...chipProps} />
              </Stack>
              {renderCheckboxGroup(statusOptions, selectedStatus, 'status')}
            </Box>

            <Box px={1}>
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
                <Typography variant="caption1" color="text.disabled">
                  Draft
                </Typography>
                <Chip label={`${selectedDraftStatus.length} Draft${selectedDraftStatus.length > 1 ? 's' : ''}`} {...chipProps} />
              </Stack>
              {renderCheckboxGroup(draftOptions, selectedDraftStatus, 'draftStatus')}
            </Box>

            <Stack sx={{ gap: 2, px: 1, pt: 1 }}>
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="caption1" color="text.disabled">
                  Visitor
                </Typography>
                {(visitorRange[0] || visitorRange[1]) && <Chip label={`${visitorRange[0]} - ${visitorRange[1]} Visitor`} {...chipProps} />}
              </Stack>
              <Stack direction="row" sx={{ alignItems: 'center', px: 2.5, pt: 3 }}>
                <Controller
                  name="visitor"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Slider
                      getAriaLabel={() => 'Visitor'}
                      value={value}
                      onChange={(_, newValue: number[]) => onChange(newValue)}
                      valueLabelDisplay="on"
                      min={0}
                      max={100}
                    />
                  )}
                />
              </Stack>
            </Stack>

            <Stack sx={{ gap: 2, p: 1 }}>
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="caption1" color="text.disabled">
                  Date
                </Typography>
                {(startDate || endDate) && (
                  <Chip
                    label={`${startDate instanceof Date ? format(startDate, 'dd MMM') : 'xxx'} - ${endDate instanceof Date ? format(endDate, 'dd MMM') : 'xxx'}`}
                    {...chipProps}
                  />
                )}
              </Stack>
              <Stack direction="row" sx={{ gap: 1.5, alignItems: 'center' }}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  {renderDatePicker('startDate', 'From', endDate ?? null, 'endDate')}
                  {renderDatePicker('endDate', 'To', startDate ?? null, 'startDate')}
                </LocalizationProvider>
              </Stack>
            </Stack>
          </Stack>
        </Box>
      </SimpleBar>

      <Stack
        direction="row"
        sx={{ width: 1, justifyContent: 'space-between', gap: 2, p: 2, borderTop: `1px solid ${theme.vars.palette.divider}` }}
      >
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => {
            const defaults: BlogFilterProps = {
              search: initialBlogFilter.globalFilter || '',
              categories: (defaultFilter?.find((f) => f.id === 'categories')?.value as string[]) || [],
              status: (defaultFilter?.find((f) => f.id === 'isArchived')?.value as string[]) || [],
              draftStatus: (defaultFilter?.find((f) => f.id === 'isDraft')?.value as string[]) || [],
              visitor: (defaultFilter?.find((f) => f.id === 'visits')?.value as number[]) || defaultRange,
              // @ts-expect-error date
              startDate: (defaultFilter?.find((f) => f.id === 'createdDate')?.value?.start as Date) || null,
              // @ts-expect-error date
              endDate: (defaultFilter?.find((f) => f.id === 'createdDate')?.value?.end as Date) || null
            };
            Object.entries(defaults).forEach(([k, v]) => setValue(k as keyof BlogFilterProps, v, { shouldDirty: true }));
          }}
        >
          Reset
        </Button>
        <Button variant="contained" onClick={handleSubmit(onSubmit)} disabled={!isDirty}>
          Apply
        </Button>
      </Stack>
    </form>
  );
}

/***************************  TABLE - FILTER  ***************************/

export default function FilterSection({ maxHeight }: { maxHeight: number }) {
  const theme = useTheme();
  const onlyXS = useMediaQuery(theme.breakpoints.only('xs'));

  const { blogFilter } = useGetBlogFilter();
  const { columnFilters, globalFilter } = blogFilter || {};

  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(filterAnchorEl);

  const filterValues: BlogFilterProps = {
    search: globalFilter || '',
    categories: (columnFilters?.find((f) => f.id === 'categories')?.value as string[]) || [],
    status: (columnFilters?.find((f) => f.id === 'isArchived')?.value as string[]) || [],
    draftStatus: (columnFilters?.find((f) => f.id === 'isDraft')?.value as string[]) || [],
    visitor: (columnFilters?.find((f) => f.id === 'visits')?.value as number[]) || defaultRange,
    // @ts-expect-error startDate
    startDate: (columnFilters?.find((f) => f.id === 'createdDate')?.value?.start as Date) || null,
    // @ts-expect-error endDate
    endDate: (columnFilters?.find((f) => f.id === 'createdDate')?.value?.end as Date) || null
  };

  const [defaultValues, setDefaultValues] = useState<BlogFilterProps>(filterValues);

  const handleActionClick = (event: MouseEvent<HTMLElement>) => {
    // manage default values - according to removed chip from tooltip
    setDefaultValues(filterValues);
    setFilterAnchorEl(open ? null : event.currentTarget);
  };

  return (
    <>
      <Button
        variant="text"
        color="secondary"
        startIcon={<IconFilter size={16} />}
        sx={{ display: { xs: 'none', sm: 'inline-flex' }, color: 'text.secondary', '& svg': { color: 'inherit' } }}
        onClick={handleActionClick}
      >
        Filter
      </Button>
      <IconButton
        size="small"
        color="secondary"
        sx={{ display: { xs: 'block', sm: 'none' }, color: 'text.secondary', '& svg': { color: 'inherit' } }}
        onClick={handleActionClick}
        aria-label="filter"
      >
        <IconFilter size={16} />
      </IconButton>
      <AnimatePresence>
        {open && (
          <Popper
            placement="bottom-end"
            id={open ? 'Filter-popper' : undefined}
            open={open}
            anchorEl={filterAnchorEl}
            transition
            popperOptions={{ modifiers: [{ name: 'offset', options: { offset: [onlyXS ? 12 : 22, onlyXS ? 12 : 0] } }] }}
          >
            {({ TransitionProps }) => (
              <Fade in={open} {...TransitionProps}>
                <motion.div variants={varSlide('slideInDown', { distance: 20 })} initial="initial" animate="animate" exit="exit">
                  <MainCard
                    sx={{
                      p: 0,
                      borderRadius: 3,
                      boxShadow: theme.vars.customShadows.tooltip,
                      width: { xs: 'calc(100vw - 32px)', sm: 352 }
                    }}
                  >
                    <ClickAwayListener onClickAway={() => setFilterAnchorEl(null)}>
                      <Box>
                        <Stack
                          direction="row"
                          sx={{
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 2,
                            p: 2,
                            borderBottom: `1px solid ${theme.vars.palette.divider}`
                          }}
                        >
                          <Typography variant="h6">Filter</Typography>
                          <IconButton variant="outlined" size="small" color="secondary" aria-label="close" onClick={handleActionClick}>
                            <IconX size={16} />
                          </IconButton>
                        </Stack>
                        <BlogFilterForm {...{ defaultValues, setDefaultValues, setFilterAnchorEl, maxHeight }} />
                      </Box>
                    </ClickAwayListener>
                  </MainCard>
                </motion.div>
              </Fade>
            )}
          </Popper>
        )}
      </AnimatePresence>
    </>
  );
}
