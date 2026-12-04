import { describe, expect, it } from "vitest";
import authReducer, { loggedIn, loggedOut } from "./authSlice";

describe("authSlice", () => {
  it("al entrar, guarda solo el token", () => {
    const state = authReducer({ token: null }, loggedIn("abc"));

    expect(state).toEqual({ token: "abc" });
  });

  it("al salir, borra el token", () => {
    const state = authReducer({ token: "abc" }, loggedOut());

    expect(state.token).toBeNull();
  });
});
