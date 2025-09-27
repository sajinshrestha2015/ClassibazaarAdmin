export * from "class-validator";

export const isPassword = (pass) => {
  return pass?.length >= 6;
};
