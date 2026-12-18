# react-web-template

> 个人基于工作中的实践抽离出的前端模版

## 表单与校验

使用 [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) 处理表单状态与校验，并通过 `@hookform/resolvers/zod` 接入。

- `src/app/shared/form`：`useZodForm(schema, options)` 自动推导表单类型并接入 zod 校验；`FormField` 将 `Controller` 与 antd `Form.Item` 绑定，统一展示错误信息。
- `src/app/components/form-example`：注册表单示例（含跨字段校验：确认密码）。

```tsx
const schema = z.object({ email: z.string().email('邮箱格式不正确') });
const { control, handleSubmit } = useZodForm(schema, { defaultValues: { email: '' } });

<Form onSubmit={handleSubmit(values => console.log(values))}>
  <FormField control={control} name="email" label="邮箱" render={field => <Input {...field} />} />
</Form>
```

> 依赖 TypeScript 4.9+（react-hook-form v7 / zod v3 的类型定义不兼容 TS 3.x）。
