import { z } from 'zod';

/**
 * @description
 * 表单校验规则示例，类型由 schema 自动推导，无需重复声明 interface
 */
export const registerSchema = z
  .object({
    username: z.string().trim().min(2, '用户名至少 2 个字符').max(20, '用户名最多 20 个字符'),
    email: z.string().trim().min(1, '请输入邮箱').email('邮箱格式不正确'),
    password: z.string().min(8, '密码至少 8 位').regex(/^(?=.*[A-Za-z])(?=.*\d)/, '密码需同时包含字母和数字'),
    confirmPassword: z.string().min(1, '请再次输入密码'),
  })
  .refine(values => values.password === values.confirmPassword, {
    message: '两次输入的密码不一致',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
