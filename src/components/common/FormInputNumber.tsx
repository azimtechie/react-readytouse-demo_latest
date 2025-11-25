import React from 'react';
import {Form, InputNumber} from 'antd';
import type {Rule} from 'antd/es/form';
import {generatePlaceholder} from '@/utils/common';

interface FormInputNumberProps {
  label: string;
  name: string;
  rules?: Rule[];
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  disabled?: boolean;
  className?: string;
  size?: 'small' | 'middle' | 'large';
  prefix?: string;
  suffix?: string;
  formatter?: (value: number | string | undefined) => string;
  parser?: (value: string | undefined) => number;
}

const FormInputNumber: React.FC<FormInputNumberProps> = ({label, name, rules, placeholder, min, max, step, precision, disabled = false, className = 'w-full', size = 'middle', prefix, suffix, formatter, parser}) => {
  return (
    <Form.Item label={label} name={name} rules={rules}>
      <InputNumber placeholder={placeholder || generatePlaceholder(label)} min={min} max={max} step={step} precision={precision} disabled={disabled} className={className} size={size} prefix={prefix} suffix={suffix} formatter={formatter} parser={parser} />
    </Form.Item>
  );
};

export default FormInputNumber;
