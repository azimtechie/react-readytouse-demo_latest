import React from 'react';
import {Form, Input} from 'antd';
import type {Rule} from 'antd/es/form';
import {generatePlaceholder} from '@/utils/common';

const {TextArea} = Input;

interface FormTextAreaProps {
  label: React.ReactNode;
  name: string;
  rules?: Rule[];
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  disabled?: boolean;
  autoSize?: boolean | {minRows?: number; maxRows?: number};
  className?: string;
  size?: 'small' | 'middle' | 'large';
}

const FormTextArea: React.FC<FormTextAreaProps> = ({label, name, rules, placeholder, rows = 4, maxLength, showCount = false, disabled = false, autoSize = false, className, size = 'middle'}) => {
  const labelText = typeof label === 'string' ? label : name;
  return (
    <Form.Item label={label} name={name} rules={rules}>
      <TextArea placeholder={placeholder || generatePlaceholder(labelText)} rows={rows} maxLength={maxLength} showCount={showCount} disabled={disabled} autoSize={autoSize} className={className} size={size} />
    </Form.Item>
  );
};

export default FormTextArea;
