import { describe, it, expect } from "vitest";
import { calcularDV, validarRut, formatRut, limpiarRut } from "./chilean-rut";

describe("calcularDV", () => {
  it("calcula el DV correcto para cuerpos conocidos", () => {
    expect(calcularDV("77111111")).toBe("4");
    expect(calcularDV("12345678")).toBe("5");
  });

  it("maneja el caso DV = K (resto 10)", () => {
    expect(calcularDV("6")).toBe("K");
  });

  it("maneja el caso DV = 0 (resto 11)", () => {
    expect(calcularDV("0")).toBe("0");
  });
});

describe("validarRut", () => {
  it("acepta RUTs con DV correcto", () => {
    expect(validarRut("77.111.111-4")).toBe(true);
    expect(validarRut("12.345.678-5")).toBe(true);
  });

  it("rechaza RUTs con DV incorrecto", () => {
    expect(validarRut("12.345.678-9")).toBe(false);
    expect(validarRut("77.111.111-1")).toBe(false);
  });

  it("rechaza basura", () => {
    expect(validarRut("")).toBe(false);
    expect(validarRut("abc")).toBe(false);
  });
});

describe("formatRut", () => {
  it("formatea con puntos y guion", () => {
    expect(formatRut("771111114")).toBe("77.111.111-4");
    expect(formatRut("123456785")).toBe("12.345.678-5");
  });
});

describe("limpiarRut", () => {
  it("quita puntos y guion", () => {
    expect(limpiarRut("12.345.678-5")).toBe("123456785");
  });
});
