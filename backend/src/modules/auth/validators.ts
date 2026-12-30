import { t } from 'elysia';

export const registerCustomerBody = t.Object({
  fullName: t.String({ minLength: 2, maxLength: 255 }),
  email: t.String({ format: 'email', maxLength: 255 }),
  phoneNumber: t.Optional(t.String({ minLength: 7, maxLength: 30 })),
  password: t.String({ minLength: 8, maxLength: 128 }),
});
