import { skipToken } from "@reduxjs/toolkit/query";
import { useGetMeQuery } from "../../app/api";
import { useAppSelector } from "../../app/hooks";

export function useCurrentUser() {
  const token = useAppSelector((state) => state.auth.token);
  const { currentData: user, isLoading, isFetching, isError } = useGetMeQuery(token ?? skipToken);

  return { user, isLoading, isFetching, isError };
}
