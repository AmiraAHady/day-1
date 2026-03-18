import types from "../utils/types";

export const userReducer = (state, { type, payload }) => {
  if (type == types.addUser) return [...state, { ...payload }];

  if (type == types.getAllUsers) return payload;

  if (type == types.clearUsers) return [];

  return state;
};
