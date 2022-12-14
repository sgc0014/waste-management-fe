import * as React from 'react';
import {
  PickersCalendarHeader,
  useDefaultDates,
  useUtils,
  DayPicker
} from '@mui/x-date-pickers/internals';
import { doNothing } from '../internal/utils/utils';
import { DateRangePickerDay } from '../DateRangePickerDay';
import {
  isWithinRange,
  isStartOfRange,
  isEndOfRange
} from '../internal/utils/date-utils';

const onlyDayView = ['day'];

/**
 * @ignore - internal component.
 */
export function DateRangePickerViewMobile(props) {
  const {
    changeMonth,
    components,
    componentsProps,
    parsedValue,
    leftArrowButtonText,
    maxDate: maxDateProp,
    minDate: minDateProp,
    onSelectedDaysChange,
    renderDay = (_, dayProps) => <DateRangePickerDay {...dayProps} />,
    rightArrowButtonText,
    disabled,
    readOnly,
    ...other
  } = props;

  const utils = useUtils();
  const defaultDates = useDefaultDates();
  const minDate = minDateProp ?? defaultDates.minDate;
  const maxDate = maxDateProp ?? defaultDates.maxDate;

  // When disable, limit the view to the selected range
  const [start, end] = parsedValue;
  const minDateWithDisabled = (disabled && start) || minDate;
  const maxDateWithDisabled = (disabled && end) || maxDate;

  return (
    <React.Fragment>
      <PickersCalendarHeader
        components={components}
        componentsProps={componentsProps}
        leftArrowButtonText={leftArrowButtonText}
        maxDate={maxDateWithDisabled}
        minDate={minDateWithDisabled}
        onMonthChange={changeMonth}
        openView="day"
        rightArrowButtonText={rightArrowButtonText}
        views={onlyDayView}
        disabled={disabled}
        {...other}
      />
      <DayPicker
        {...other}
        minDate={minDate}
        maxDate={maxDate}
        disabled={disabled}
        readOnly={readOnly}
        selectedDays={parsedValue}
        onSelectedDaysChange={onSelectedDaysChange}
        onFocusedDayChange={doNothing}
        renderDay={(day, _, DayProps) =>
          renderDay(day, {
            isPreviewing: false,
            isStartOfPreviewing: false,
            isEndOfPreviewing: false,
            isHighlighting: isWithinRange(utils, day, parsedValue),
            isStartOfHighlighting: isStartOfRange(utils, day, parsedValue),
            isEndOfHighlighting: isEndOfRange(utils, day, parsedValue),
            ...DayProps
          })
        }
      />
    </React.Fragment>
  );
}
