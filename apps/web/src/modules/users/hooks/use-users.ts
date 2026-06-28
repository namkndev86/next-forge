import { useQuery } from "@tanstack/react-query";
import { createQueryKeys } from "@repo/core";
import { userService } from "../services/user-service";

export const userKeys = createQueryKeys("users");

export function useUsers() {
  return useQuery({
    queryKey: userKeys.lists(),
    queryFn: () => userService.getUsers(),
  });
}
