/**
 * Factory
 *
 * Decouple object creation from the consumer. Particularly handy when:
 *  - the runtime decides which concrete subtype to build
 *  - construction has setup steps you don't want every caller to repeat
 *
 * TS tip: prefer a discriminated union over an `instanceof` hierarchy when
 * "type" is just data.
 */

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

export function createShape(kind: Shape["kind"], dimensions: number[]): Shape {
  switch (kind) {
    case "circle": {
      const [radius] = dimensions;
      if (radius === undefined) throw new Error("circle requires radius");
      return { kind: "circle", radius };
    }
    case "rectangle": {
      const [width, height] = dimensions;
      if (width === undefined || height === undefined)
        throw new Error("rectangle requires width and height");
      return { kind: "rectangle", width, height };
    }
    case "triangle": {
      const [base, height] = dimensions;
      if (base === undefined || height === undefined)
        throw new Error("triangle requires base and height");
      return { kind: "triangle", base, height };
    }
  }
}

export function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
  }
}
