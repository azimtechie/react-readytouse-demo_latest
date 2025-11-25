import React from 'react';
import {Form, Select} from 'antd';
import type {Rule} from 'antd/es/form';
import {generatePlaceholder} from '@/utils/common';

const {Option} = Select;

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface FormSelectProps {
  label: string;
  name: string;
  rules?: Rule[];
  placeholder?: string;
  options: SelectOption[];
  loading?: boolean;
  disabled?: boolean;
  allowClear?: boolean;
  showSearch?: boolean;
  mode?: 'multiple' | 'tags';
  size?: 'small' | 'middle' | 'large';
  className?: string;
  onChange?: (value: string | number | (string | number)[]) => void;
  onSearch?: (value: string) => void;
  filterOption?: boolean | ((input: string, option?: SelectOption) => boolean);
}

const FormSelect: React.FC<FormSelectProps> = ({label, name, rules, placeholder, options, loading = false, disabled = false, allowClear = true, showSearch = false, mode, size = 'middle', className, onChange, onSearch, filterOption = true}) => {
  return (
    <Form.Item label={label} name={name} rules={rules}>
      <Select placeholder={placeholder || generatePlaceholder(label, 'Select')} loading={loading} disabled={disabled} allowClear={allowClear} showSearch={showSearch} mode={mode} size={size} className={className} onChange={onChange} onSearch={onSearch} filterOption={filterOption}>
        {options.map((option) => (
          <Option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </Option>
        ))}
      </Select>
    </Form.Item>
  );
};

export default FormSelect;
