import React from 'react';
import {Form} from 'antd';

interface FormTextProps {
  label: string;
  name: string;
  value?: string | number | null | undefined;
  className?: string;
  formatter?: (value: string | number | null | undefined) => string;
}

const FormText: React.FC<FormTextProps> = ({label, name, value, className, formatter}) => {
  const displayValue = formatter ? formatter(value) : value || '-';

  return (
    <Form.Item label={label} name={name} className="mb-0">
      <span className={`block px-3 py-2 bg-disable-fill rounded border border-stroke text-secondary-font italic font-medium ${className || ''}`}>{displayValue}</span>
    </Form.Item>
  );
};

export default FormText;
