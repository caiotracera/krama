import type { Component, PropsWithoutRefOf } from '../shared/types';

export type DatepickerProps = PropsWithoutRefOf<
  'div',
  {
    fullWidth?: boolean;
    type: 'single' | 'range';
    placeholder?: string;
    startDate?: Date;
    endDate?: Date;
    disabled?: boolean;
    /** called when a date is selected and `type` is `single` */
    onSelectSingle?: (date: Date) => void;
    /** called when the start or end date changes and `type` is `range` */
    onSelectRange?: (startDate?: Date, endDate?: Date) => void;
    /** replaces the default range selection, called with the clicked date */
    customOnSelectRange?: (date: Date) => void;
    disablePastDates?: boolean;
    disableFutureDates?: boolean;
    disablePastFrom?: Date;
    disableFutureFrom?: Date;
    error?: string;
    onOpen?: (open: boolean) => void;
    displayEndDateOnly?: boolean;
    locale?: string;
  }
>;

declare const Datepicker: Component<DatepickerProps>;

export default Datepicker;
