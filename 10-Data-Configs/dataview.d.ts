declare global {
  interface DataView {
    getUint64(byteOffset: number, littleEndian?: boolean): number;
  }
}

export {};
