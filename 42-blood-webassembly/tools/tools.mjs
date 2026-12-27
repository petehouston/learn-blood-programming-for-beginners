export async function load(code) {
  const { instance } = await WebAssembly.instantiate(code, {});
  const blood = instance.exports;

  function withText(text, call) {
    const bytes = new TextEncoder().encode(text);
    const at = blood.blood_alloc(bytes.length, 16) >>> 0;
    if (at === 0) throw new Error("out of memory");
    new Uint8Array(blood.memory.buffer, at, bytes.length).set(bytes);
    try {
      return call(at, bytes.length);
    } finally {
      blood.blood_free(at, bytes.length);
    }
  }

  return {
    add: (a, b) => blood.add(a, b) >>> 0,
    countWords: (text) => withText(text, blood.count_words) >>> 0,
  };
}
