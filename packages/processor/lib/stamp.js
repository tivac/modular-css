const STAMP = Symbol("STAMPED SO LEAVE IT BE");

export const isStamped = (o) => (STAMP in o);

export const stamp = (o) => Object.defineProperty(o, STAMP, {});
