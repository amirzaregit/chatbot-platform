'use server'

import { apiFetch } from '@/lib/api';
import { ApiFetchError } from '@/types/api';
import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type LoginState = {
  success: boolean;
  message?: string;
};

export async function loginAction(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  try {
    const email = formData.get('email');
    const password = formData.get('password');

    if (!email || !password) {
      return {
        success: false,
        message: 'Email and password are required',
      };
    }

    const response = await apiFetch(`${API_URL}/api/token/`, 'POST', false,{
      email,
      password,
    });

    // Expecting: { access, refresh }
    if (!response?.access || !response?.refresh) {
      return {
        success: false,
        message: 'Invalid login response',
      };
    }

    const cookieStore = await cookies();

    const accessExpires = new Date();
    accessExpires.setMinutes(accessExpires.getMinutes() + 30);

    const refreshExpires = new Date();
    refreshExpires.setDate(refreshExpires.getDate() + 7);

    cookieStore.set('usta', response.access, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      expires: accessExpires,
    });

    cookieStore.set('ustr', response.refresh, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      expires: refreshExpires,
    });

    return {
        success: true,
        message: "Login was successful",
    };

  } catch (err) {
    if (err instanceof ApiFetchError) {
      return {
        success: false,
        message: err.message,
      };
    }

    return {
      success: false,
      message: 'Unexpected error during login',
    };
  }
}

export async function signUpSendOtpAction(
    prevState: any,
    formData: FormData
) {
    try {
        await apiFetch(`${API_URL}/api/signup/otp`, "POST", false,{
            email: formData.get("email"),
        });

        return {
            success: true,
            message: "OTP sent to your email",
        };
    } catch (err) {
        if (err instanceof ApiFetchError) {
            return {
                success: false,
                message: err.message,
            };
        }

        return {
            success: false,
            message: "Unexpected error",
        };
    }
}

export async function signUpAction(
    prevState: any,
    formData: FormData
) {
    try {
        const response = await apiFetch(`${API_URL}/api/signup/`, "POST", false,{
            email: formData.get("email"),
            password: formData.get("password"),
            code: formData.get("otp")
        });

        if (!response.data?.access || !response.data?.refresh) {
            throw new Error("SignUp failed: invalid credentials");
        }
    
        const cookieStore = await cookies();
    
        const accessExpires = new Date();
        accessExpires.setMinutes(accessExpires.getMinutes() + 30);
    
        const refreshExpires = new Date();
        refreshExpires.setDate(refreshExpires.getDate() + 7);
    
        cookieStore.set('usta', response.data.access, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            path: '/',
            expires: accessExpires,
        });
    
        cookieStore.set('ustr', response.data.refresh, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            path: '/',
            expires: refreshExpires,
        });

        return {
            success: true,
            message: "Account Created",
        };
    } catch (err) {
        if (err instanceof ApiFetchError) {
            return {
                success: false,
                message: err.message,
            };
        }

        return {
            success: false,
            message: "Unexpected error",
        };
    }
}

export async function addAutCookie(refresh:string, access:string) {
  const cookieStore = await cookies();

  const accessExpires = new Date();
  accessExpires.setMinutes(accessExpires.getMinutes() + 30);

  const refreshExpires = new Date();
  refreshExpires.setDate(refreshExpires.getDate() + 7);

  cookieStore.set('usta', access, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/',
    expires: accessExpires,
  });

  cookieStore.set('ustr', refresh, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    path: '/',
    expires: refreshExpires,
  });
  
}

export async function deleteAutCookie() {
  const cookieStore = await cookies();

  cookieStore.delete('usta');

  cookieStore.delete('ustr');
  
}