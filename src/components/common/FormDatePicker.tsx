import React from 'react';
import {Form, DatePicker} from 'antd';
import type {Rule} from 'antd/es/form';
import type {Dayjs} from 'dayjs';
import dayjs from 'dayjs';

interface FormDatePickerProps {
  label: React.ReactNode;
  name: string;
  rules?: Rule[];
  placeholder?: string;
  format?: string;
  disabled?: boolean;
  allowClear?: boolean;
  showTime?: boolean;
  size?: 'small' | 'middle' | 'large';
  className?: string;
  disabledDate?: (current: Dayjs) => boolean;
  onChange?: (date: Dayjs | null, dateString: string | string[]) => void;
}

const FormDatePicker: React.FC<FormDatePickerProps> = ({label, name, rules, placeholder, format = 'YYYY-MM-DD', disabled = false, allowClear = true, showTime = false, size = 'middle', className = 'w-full', disabledDate, onChange}) => {
  const labelText = typeof label === 'string' ? label : name;
  
  // Normalize value to dayjs for DatePicker
  const normalizeValue = (value: string | Dayjs | null | undefined): Dayjs | undefined => {
    if (!value) return undefined;
    if (dayjs.isDayjs && dayjs.isDayjs(value)) return value;
    return dayjs(value);
  };

  return (
    <Form.Item label={label} name={name} rules={rules} getValueProps={(value) => ({value: normalizeValue(value)})}>
      <DatePicker placeholder={placeholder || `Select ${labelText}`} format={format} disabled={disabled} allowClear={allowClear} showTime={showTime} size={size} className={className} disabledDate={disabledDate} onChange={onChange} />
    </Form.Item>
  );
};

export default FormDatePicker;
