# LRU 缓存

一个使用 JavaScript `Map` 实现的固定容量缓存。LRU 表示 Least Recently Used，容量满时会淘汰最久未使用的项。

## 运行演示

在本项目目录打开终端，使用 Node.js 22 或更高版本运行。

```bash
node lru-cache.js
```

输出如下。

```text
写入 a、b 后：["a","b"]
读取 a：10
写入 c，淘汰最久未使用的 b：["a","c"]
读取 b：未命中
更新 a 为 99 后：["c","a"]
读取 a：99
```

键的展示顺序为从最久未使用到最近使用。读取 `a` 后它会移动到末尾，下一次容量不足时优先淘汰 `b`。

## 在代码中使用

```javascript
const { LRUCache } = require('./lru-cache');

const cache = new LRUCache(2);
cache.put('user:1', { name: '小林' });
cache.put('user:2', { name: '小周' });

console.log(cache.get('user:1'));
cache.put('user:3', { name: '小陈' });

console.log(cache.has('user:2'));
console.log(cache.keys());
console.log(cache.size);
```

`get(key)` 未命中时默认返回 `null`，也可以通过第二个参数指定返回值。缓存允许存储 `null`、`undefined`、`0` 和 `false`。需要准确判断键是否存在时使用 `has(key)`。

## 方法

| 方法 | 行为 |
| --- | --- |
| `put(key, value)` | 写入或更新，同时设为最近使用 |
| `get(key, defaultValue)` | 返回值，命中时设为最近使用 |
| `has(key)` | 检查键是否存在 |
| `keys()` | 返回从旧到新的键列表副本 |
| `size` | 返回当前缓存项数量 |

`Map` 保留插入顺序。命中或更新后先删除该键，再重新插入，就能将其移到末尾。超出容量时，删除 `keys().next().value` 对应的第一个键。

在常见的哈希表实现下，核心读写操作平均约为 O(1)，`keys()` 生成列表为 O(n)，缓存使用 O(n) 空间。JavaScript 规范对 Map 要求平均次线性的访问性能，具体实现由引擎决定。

## 测试

```bash
npm test
```

9 项测试覆盖命中刷新、更新刷新、容量为一、假值、非法容量、列表副本、参考实现对比和命令行演示。

## 面试问答

**为什么读操作也要改变顺序？**

读取命中代表该数据刚被使用过，LRU 需要记录这次使用。

**为什么用 has 判断存在性？**

通过值的真假判断会错误处理 `0`、`false` 等合法值，`has` 能直接检查键。

**更新一个已有键，容量会增长吗？**

先删除已有键，再插入新值，更新前后的项数相同，使用顺序会变化。

**缓存在哪里保存？**

保存在当前 Node.js 进程的内存中，进程结束后需要重新写入数据。

**如果面试要求自己实现底层结构呢？**

可以使用哈希表保存键到节点的映射，配合双向链表保存顺序。命中时移动节点，容量满时移除链表头部节点。

## 自己动手练习

1. 增加 `delete(key)` 和 `clear()`。
2. 增加命中次数、未命中次数和命中率。
3. 给每项增加过期时间，设计可控时钟，测试过期边界。
