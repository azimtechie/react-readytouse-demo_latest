import React from 'react';
import {Form, Input} from 'antd';
import type {Rule} from 'antd/es/form';
import {generatePlaceholder} from '@/utils/common';

interface FormInputProps {
  label: React.ReactNode;
  name: string;
  rules?: Rule[];
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  className?: string;
  size?: 'small' | 'middle' | 'large';
  isPassword?: boolean;
  iconRender?: (visible: boolean) => React.ReactNode;
}

const FormInput: React.FC<FormInputProps> = ({label, name, rules, placeholder, type = 'text', disabled = false, prefix, suffix, className, size = 'middle', isPassword = false, iconRender}) => {
  const labelText = typeof label === 'string' ? label : name;
  return (
    <Form.Item label={label} name={name} rules={rules}>
      {isPassword ? (
        <Input.Password placeholder={placeholder || generatePlaceholder(labelText, 'Enter')} disabled={disabled} prefix={prefix} suffix={suffix} className={className} size={size} iconRender={iconRender} />
      ) : (
        <Input placeholder={placeholder || generatePlaceholder(labelText, 'Enter')} type={type} disabled={disabled} prefix={prefix} suffix={suffix} className={className} size={size} />
      )}
    </Form.Item>
  );
};

export default FormInput;
