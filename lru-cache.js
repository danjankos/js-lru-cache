class LRUCache {
  #capacity;
  #items = new Map();

  constructor(capacity) {
    if (!Number.isSafeInteger(capacity) || capacity <= 0) {
      throw new Error('缓存容量必须是正整数');
    }
    this.#capacity = capacity;
  }

  get(key, defaultValue = null) {
    if (!this.#items.has(key)) return defaultValue;
    const value = this.#items.get(key);
    // Map 保留插入顺序，删除后重新插入会把该键移到最近使用的位置。
    this.#items.delete(key);
    this.#items.set(key, value);
    return value;
  }

  put(key, value) {
    this.#items.delete(key);
    this.#items.set(key, value);
    if (this.#items.size > this.#capacity) {
      const oldestKey = this.#items.keys().next().value;
      this.#items.delete(oldestKey);
    }
  }

  has(key) {
    return this.#items.has(key);
  }

  get size() {
    return this.#items.size;
  }

  keys() {
    return [...this.#items.keys()];
  }
}

function demo() {
  const cache = new LRUCache(2);
  cache.put('a', 10);
  cache.put('b', 20);
  console.log('写入 a、b 后：' + JSON.stringify(cache.keys()));
  console.log('读取 a：' + cache.get('a'));
  cache.put('c', 30);
  console.log('写入 c，淘汰最久未使用的 b：' + JSON.stringify(cache.keys()));
  console.log('读取 b：' + cache.get('b', '未命中'));
  cache.put('a', 99);
  console.log('更新 a 为 99 后：' + JSON.stringify(cache.keys()));
  console.log('读取 a：' + cache.get('a'));
}

module.exports = { LRUCache };

if (require.main === module) demo();
