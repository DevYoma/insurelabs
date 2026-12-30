import { fail, ok } from '../../common/response';
import { getAuthContext } from '../../middleware/auth.middleware';
import { auth } from './auth.config';
import { authService } from './service';
import type { RegisterCustomerInput } from './types';

export const authController = {
  async registerCustomer(
    body: RegisterCustomerInput,
    headers: Headers,
    set: { status?: number | string; headers: Record<string, string | number> }
  ) {
    const signUpResponse = await auth.api.signUpEmail({
      body: {
        name: body.fullName.trim(),
        email: body.email.trim().toLowerCase(),
        password: body.password,
      },
      headers,
      asResponse: true,
    });

    const payload = (await signUpResponse.json().catch(() => null)) as
      | { user?: { id: string; email: string; name: string }; message?: string; code?: string }
      | null;

    if (!signUpResponse.ok || !payload?.user) {
      set.status = signUpResponse.status || 400;
      return fail(
        payload?.code ?? 'REGISTRATION_FAILED',
        payload?.message ?? 'Unable to complete registration.'
      );
    }

    // Forward Better Auth session cookie(s) back to the browser
    const setCookie = signUpResponse.headers.get('set-cookie');
    if (setCookie) {
      set.headers['set-cookie'] = setCookie;
    }

    const provisioned = await authService.provisionCustomerAccount({
      authUserId: payload.user.id,
      email: payload.user.email,
      fullName: payload.user.name,
      phoneNumber: body.phoneNumber?.trim() || null,
    });

    set.status = 201;
    return ok(provisioned, 'Customer account and wallet created successfully.');
  },

  async getMe(
    headers: Headers,
    set: { status?: number | string }
  ) {
    const authContext = await getAuthContext(headers);
    if (!authContext) {
      set.status = 401;
      return fail('UNAUTHORIZED', 'Authentication is required.');
    }

    const currentUser = await authService.getCurrentUser(authContext);
    return ok(currentUser, 'Authenticated user retrieved.');
  },
};
