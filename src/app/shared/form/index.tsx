import React from 'react';
import { Form } from 'antd';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Controller,
  ControllerRenderProps,
  FieldPath,
  FieldValues,
  useForm,
  UseFormProps,
  UseFormReturn,
  Control,
} from 'react-hook-form';
import { z } from 'zod';

/**
 * @description
 * 基于 React Hook Form + Zod 的表单封装：
 * - useZodForm：传入 zod schema，自动推导表单值类型并接入校验
 * - FormField：把 react-hook-form 的 Controller 与 antd Form.Item 绑定，统一展示错误信息
 */
export function useZodForm<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  options?: Omit<UseFormProps<z.infer<TSchema>>, 'resolver'>
): UseFormReturn<z.infer<TSchema>> {
  return useForm<z.infer<TSchema>>({
    mode: 'onTouched',
    ...options,
    resolver: zodResolver(schema),
  });
}

interface IFormFieldProps<TValues extends FieldValues, TName extends FieldPath<TValues>> {
  control: Control<TValues>;
  name: TName;
  label?: React.ReactNode;
  required?: boolean;
  render: (field: ControllerRenderProps<TValues, TName>) => React.ReactElement;
}

export function FormField<TValues extends FieldValues, TName extends FieldPath<TValues>>(
  props: IFormFieldProps<TValues, TName>
) {
  const { control, name, label, required, render } = props;
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Form.Item
          label={label}
          required={required}
          validateStatus={fieldState.error ? 'error' : undefined}
          help={fieldState.error ? fieldState.error.message : undefined}
        >
          {render(field)}
        </Form.Item>
      )}
    />
  );
}
