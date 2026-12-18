import React from 'react';
import { Button, Form, Input, message } from 'antd';
import { FormField, useZodForm } from 'app/shared/form';
import { registerSchema, RegisterFormValues } from './schema';

/**
 * @description
 * React Hook Form + Zod + antd 表单示例
 */
const FormExample = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useZodForm(registerSchema, {
    defaultValues: { username: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    // TODO: 替换为实际接口调用
    message.success(`提交成功：${values.username}`);
    reset();
  };

  return (
    <Form layout="vertical" onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 400 }}>
      <FormField control={control} name="username" label="用户名" required render={field => <Input {...field} />} />
      <FormField control={control} name="email" label="邮箱" required render={field => <Input {...field} />} />
      <FormField
        control={control}
        name="password"
        label="密码"
        required
        render={field => <Input.Password {...field} />}
      />
      <FormField
        control={control}
        name="confirmPassword"
        label="确认密码"
        required
        render={field => <Input.Password {...field} />}
      />
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={isSubmitting}>
          注册
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormExample;
