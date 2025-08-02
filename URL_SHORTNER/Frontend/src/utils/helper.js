import { redirect } from "@tanstack/react-router";
import { getCurrentUser } from "../api/user.api";
import { login_redux } from "../store/slice/authSlice";

export const checkAuth = async ({ context }) => {
  try {
    const queryClient = context.queryClient;

    const user = await queryClient.ensureQueryData({
      queryKey: ['currentUser'],
      queryFn: getCurrentUser,
      retry: false,
    });

    if (!user) {
      return false;
    }

    context.store.dispatch(login_redux(user));

    const auth = context.store.getState().auth;

    if (!auth.isAuthenticated) {
      throw redirect({ to: "/auth" });
    }
  } catch (error) {
    console.error("Auth check failed:", error);
    throw redirect({ to: "/auth" });
  }
};
