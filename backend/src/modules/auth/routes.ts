import { Elysia } from 'elysia';
import { authController } from './controller';
import { registerCustomerBody } from './validators';

export const authRoutes = new Elysia({ prefix: '/auth' })
  .post(
    '/register',
    ({ body, request, set }) => authController.registerCustomer(body, request.headers, set),
    {
      body: registerCustomerBody,
      detail: {
        tags: ['Auth'],
        summary: 'Register a customer account and provision their NGN wallet',
      },
    }
  )
  .get(
    '/me',
    ({ request, set }) => authController.getMe(request.headers, set),
    {
      detail: {
        tags: ['Auth'],
        summary: 'Get the currently authenticated InsureLab user, roles, and wallet',
      },
    }
  );
