# AGENTS.md

## Project Goal
这是一个用于《梦幻西游》的本地计算工具集合。
所有功能必须可以通过“直接打开 index.html”运行，不依赖任何服务器或构建工具。

---

## 🔴 Core Constraints (必须遵守)

- MUST: 只能使用原生 HTML + CSS + JavaScript
- MUST: 所有代码可直接在浏览器本地运行（file://）
- MUST NOT: 禁止使用任何框架（Vue / React / jQuery 等）
- MUST NOT: 禁止使用 npm / 构建工具 / 打包工具
- MUST NOT: 禁止使用 require / import（除非是原生 ES Module 且本地可运行）
- MUST: 所有资源必须本地可用（不能依赖 CDN）

---

## 🟡 Code Structure

项目结构必须保持清晰：
/project-root
index.html
/css
style.css
/js
main.js
calculators/
magicDamage.js
weapon.js
- 每个“计算器”一个独立 JS 文件
- 所有计算逻辑必须写在 /js/calculators/ 目录
- main.js 只负责 UI 绑定和调度，不写业务计算

---

## 🟢 UI Rules

- 使用简单直观的表单（input / select / button）
- 每个计算器必须有：
  - 输入区域
  - 计算按钮
  - 结果展示区域
- 不要使用复杂 UI 技术（如虚拟 DOM）

---

## 🔵 Code Style

- 使用 ES6 语法（let / const / arrow function）
- 禁止使用 any（如果有类型说明，使用 JSDoc）
- 函数必须职责单一
- 命名必须语义清晰（例如：calculateMagicDamage）

---

## 🟣 Calculator Rules（非常重要）

每个计算器必须满足：

- MUST: 输入 → 计算 → 输出 三段分离
- MUST: 计算逻辑必须是“纯函数”（无副作用）
- MUST: 不要在计算函数中操作 DOM
- MUST: 所有公式必须写清楚注释来源

示例：

```js
/**
 * 计算法伤
 * 公式来源：XXX（必须写）
 */
export function calculateMagicDamage(params) {
  return result;
}