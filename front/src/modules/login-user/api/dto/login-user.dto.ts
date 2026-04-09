import type { AuthModel } from "../../domain/model/auth-model";

export type LoginUserDto = {
    user: AuthModel.User;
}