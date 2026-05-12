const pptxgen = require("pptxgenjs");
const fs = require("fs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Claude";
pres.title = "游戏项目技术文档写作规范学习";

// 配色
const C = {
  navy: "1E2761",
  ice: "CADCFC",
  white: "FFFFFF",
  dark: "0F1629",
  gray: "8896AB",
  lightBg: "F4F6FA",
  accent: "3B82F6",
  green: "10B981",
  orange: "F59E0B",
  red: "EF4444",
};

// 工厂函数：每次返回新对象（避免pptxgenjs mutation问题）
const mkShadow = () => ({
  type: "outer",
  blur: 6,
  offset: 2,
  angle: 135,
  color: "000000",
  opacity: 0.12,
});

// ========== 封面 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.dark };
  // 左侧装饰条
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 0.12,
    h: 5.625,
    fill: { color: C.accent },
  });
  // 底部装饰线
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.8,
    y: 4.2,
    w: 3.5,
    h: 0.04,
    fill: { color: C.accent },
  });
  s.addText("游戏项目技术文档\n写作规范学习", {
    x: 0.8,
    y: 1.2,
    w: 8,
    h: 2.8,
    fontSize: 40,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    lineSpacingMultiple: 1.3,
    margin: 0,
  });
  s.addText('基于"决战引擎"文档库的分析总结', {
    x: 0.8,
    y: 4.4,
    w: 8,
    h: 0.5,
    fontSize: 16,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    margin: 0,
  });
  s.addText("2026.05", {
    x: 0.8,
    y: 4.9,
    w: 3,
    h: 0.4,
    fontSize: 12,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    margin: 0,
  });
}

// ========== 目录 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addText("目录", {
    x: 0.8,
    y: 0.4,
    w: 8,
    h: 0.7,
    fontSize: 32,
    fontFace: "Microsoft YaHei",
    color: C.navy,
    bold: true,
    margin: 0,
  });
  const items = [
    { num: "01", title: "文档库整体结构", desc: "四大模块的组织方式" },
    { num: "02", title: "文档写法分类", desc: "8种写法类型与代表页面" },
    { num: "03", title: "7个值得学习的技巧", desc: "从优秀文档中提炼的写作方法" },
    { num: "04", title: "可改进的地方", desc: "现有文档的优化建议" },
    { num: "05", title: "总结与行动建议", desc: "落地执行要点" },
  ];
  items.forEach((item, i) => {
    const y = 1.4 + i * 0.78;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.8,
      y: y,
      w: 8.4,
      h: 0.65,
      fill: { color: C.white },
      shadow: mkShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.8,
      y: y,
      w: 0.08,
      h: 0.65,
      fill: { color: C.accent },
    });
    s.addText(item.num, {
      x: 1.1,
      y: y,
      w: 0.6,
      h: 0.65,
      fontSize: 20,
      fontFace: "Consolas",
      color: C.accent,
      bold: true,
      valign: "middle",
      margin: 0,
    });
    s.addText(item.title, {
      x: 1.8,
      y: y,
      w: 4,
      h: 0.65,
      fontSize: 16,
      fontFace: "Microsoft YaHei",
      color: C.navy,
      bold: true,
      valign: "middle",
      margin: 0,
    });
    s.addText(item.desc, {
      x: 5.5,
      y: y,
      w: 3.5,
      h: 0.65,
      fontSize: 12,
      fontFace: "Microsoft YaHei",
      color: C.gray,
      valign: "middle",
      margin: 0,
    });
  });
}

// ========== 第一部分：文档库整体结构 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addText("01", {
    x: 0.8,
    y: 0.3,
    w: 1,
    h: 0.6,
    fontSize: 14,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("文档库整体结构", {
    x: 0.8,
    y: 0.7,
    w: 8,
    h: 0.7,
    fontSize: 30,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    margin: 0,
  });
  s.addText("四大模块 · 分层组织 · 各司其职", {
    x: 0.8,
    y: 1.3,
    w: 8,
    h: 0.4,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    margin: 0,
  });

  const modules = [
    {
      icon: "CLIENT",
      title: "客户端",
      items: "文件目录 · 修改UI · 代码目录结构",
      color: "3B82F6",
    },
    {
      icon: "SERVER",
      title: "服务端",
      items: "tips系统 · GM命令 · 数据同步 · 开发指南",
      color: "10B981",
    },
    {
      icon: "TOOLS",
      title: "工具",
      items: "工具下载 · PVRPacker使用 · 配表转换指南",
      color: "F59E0B",
    },
    {
      icon: "ASSETS",
      title: "素材库",
      items: "技能资源 · 角色裸模 · 头盔装备",
      color: "8B5CF6",
    },
  ];
  modules.forEach((m, i) => {
    const x = 0.8 + i * 2.25;
    s.addShape(pres.shapes.RECTANGLE, {
      x: x,
      y: 2.0,
      w: 2.05,
      h: 3.2,
      fill: { color: "1A2350" },
      shadow: mkShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: x,
      y: 2.0,
      w: 2.05,
      h: 0.06,
      fill: { color: m.color },
    });
    s.addText(m.icon, {
      x: x,
      y: 2.2,
      w: 2.05,
      h: 0.4,
      fontSize: 11,
      fontFace: "Consolas",
      color: m.color,
      align: "center",
      margin: 0,
    });
    s.addText(m.title, {
      x: x,
      y: 2.6,
      w: 2.05,
      h: 0.5,
      fontSize: 18,
      fontFace: "Microsoft YaHei",
      color: C.white,
      bold: true,
      align: "center",
      margin: 0,
    });
    s.addText(m.items, {
      x: x + 0.15,
      y: 3.3,
      w: 1.75,
      h: 1.6,
      fontSize: 11,
      fontFace: "Microsoft YaHei",
      color: C.gray,
      lineSpacingMultiple: 1.5,
      margin: 0,
    });
  });
}

// ========== 文档写法分类 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addText("02", {
    x: 0.8,
    y: 0.3,
    w: 1,
    h: 0.5,
    fontSize: 14,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("文档写法分类", {
    x: 0.8,
    y: 0.7,
    w: 8,
    h: 0.6,
    fontSize: 28,
    fontFace: "Microsoft YaHei",
    color: C.navy,
    bold: true,
    margin: 0,
  });

  const rows = [
    ["写法类型", "代表页面", "特点"],
    ["目录树", "文件目录、代码目录结构", "缩进树形，视觉直观"],
    ["图文教程", "修改UI", "截图+简短文字，步骤清晰"],
    ["参考手册", "GM命令速查", "分类表格+命令示例+索引"],
    ["系统设计", "tips系统、数据同步", "问题→方案→原理→代码"],
    ["开发规范", "开发指南", "场景对比→工具链→代码示例"],
    ["详细教程", "配表转换使用指南", "目录导航→决策树→实战→FAQ"],
    ["资源下载", "技能、裸模、工具下载", "表格+下载链接"],
    ["编号规范", "资源说明", "公式+注释，程序员视角"],
  ];

  const tableData = rows.map((row, ri) => {
    return row.map((cell, ci) => ({
      text: cell,
      options: {
        fill: { color: ri === 0 ? C.navy : ri % 2 === 0 ? "EDF0F7" : C.white },
        color: ri === 0 ? C.white : C.navy,
        bold: ri === 0,
        fontSize: ri === 0 ? 12 : 11,
        fontFace: "Microsoft YaHei",
        align: ci === 0 ? "center" : "left",
        valign: "middle",
        border: { pt: 0.5, color: "D0D5DD" },
      },
    }));
  });

  s.addTable(tableData, {
    x: 0.6,
    y: 1.5,
    w: 8.8,
    colW: [1.6, 2.8, 4.4],
    rowH: 0.45,
  });
}

// ========== 技巧1：决策引导而非罗列 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 10,
    h: 1.1,
    fill: { color: C.navy },
  });
  s.addText("03", {
    x: 0.8,
    y: 0.1,
    w: 1,
    h: 0.4,
    fontSize: 12,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("技巧 1  |  决策引导而非罗列", {
    x: 0.8,
    y: 0.4,
    w: 8,
    h: 0.55,
    fontSize: 22,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    margin: 0,
  });

  // 左侧：差的写法
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 3.8,
    fill: { color: C.lightBg },
    shadow: mkShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.06,
    fill: { color: C.red },
  });
  s.addText("❌  纯罗列", {
    x: 0.9,
    y: 1.6,
    w: 3.6,
    h: 0.4,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.red,
    bold: true,
    margin: 0,
  });
  s.addText(
    '配表有三种方式：\n\nA. Excel → Lua\nB. Excel → CSV\nC. Excel → JSON\n\n"请根据需要选择"',
    {
      x: 0.9,
      y: 2.1,
      w: 3.6,
      h: 2.8,
      fontSize: 12,
      fontFace: "Microsoft YaHei",
      color: "666666",
      lineSpacingMultiple: 1.4,
      margin: 0,
    }
  );

  // 右侧：好的写法
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.2,
    y: 1.4,
    w: 4.2,
    h: 3.8,
    fill: { color: C.lightBg },
    shadow: mkShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.2,
    y: 1.4,
    w: 4.2,
    h: 0.06,
    fill: { color: C.green },
  });
  s.addText("✅  决策引导", {
    x: 5.5,
    y: 1.6,
    w: 3.6,
    h: 0.4,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.green,
    bold: true,
    margin: 0,
  });
  s.addText(
    "是Lua脚本直接require？\n  ├─ 是 → 方式A\n  └─ 否 → 是服务器C++读的？\n            ├─ 是 → 方式C\n            └─ 否 → 方式B\n\n新手建议：90%用方式A",
    {
      x: 5.5,
      y: 2.1,
      w: 3.6,
      h: 2.8,
      fontSize: 12,
      fontFace: "Consolas",
      color: "333333",
      lineSpacingMultiple: 1.4,
      margin: 0,
    }
  );

  s.addText("来源：配表转换使用指南", {
    x: 0.6,
    y: 5.2,
    w: 5,
    h: 0.3,
    fontSize: 10,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    margin: 0,
  });
}

// ========== 技巧2：场景驱动的对比表 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 10,
    h: 1.1,
    fill: { color: C.navy },
  });
  s.addText("03", {
    x: 0.8,
    y: 0.1,
    w: 1,
    h: 0.4,
    fontSize: 12,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("技巧 2  |  场景驱动的对比表", {
    x: 0.8,
    y: 0.4,
    w: 8,
    h: 0.55,
    fontSize: 22,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    margin: 0,
  });

  // 适合
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 3.0,
    fill: { color: "ECFDF5" },
    shadow: mkShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.06,
    fill: { color: C.green },
  });
  s.addText("适合 SyncVec 的场景", {
    x: 0.9,
    y: 1.6,
    w: 3.6,
    h: 0.4,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.green,
    bold: true,
    margin: 0,
  });
  s.addText(
    [
      { text: "数据归属于某个玩家（非全服数据）", options: { bullet: true, breakLine: true } },
      { text: "客户端需要知道（用于展示或判断）", options: { bullet: true, breakLine: true } },
      { text: "数据结构简单（int键值对）", options: { bullet: true } },
    ],
    {
      x: 0.9,
      y: 2.1,
      w: 3.6,
      h: 2.0,
      fontSize: 12,
      fontFace: "Microsoft YaHei",
      color: "333333",
      lineSpacingMultiple: 1.6,
      margin: 0,
    }
  );

  // 不适合
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.2,
    y: 1.4,
    w: 4.2,
    h: 3.0,
    fill: { color: "FEF2F2" },
    shadow: mkShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.2,
    y: 1.4,
    w: 4.2,
    h: 0.06,
    fill: { color: C.red },
  });
  s.addText("不适合的场景", {
    x: 5.5,
    y: 1.6,
    w: 3.6,
    h: 0.4,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.red,
    bold: true,
    margin: 0,
  });
  s.addText(
    [
      { text: "全服公共数据 → 前端直接读配置", options: { bullet: true, breakLine: true } },
      { text: "复杂嵌套结构 → 自定义协议消息", options: { bullet: true, breakLine: true } },
      { text: "一次性通知 → 走普通消息通道", options: { bullet: true } },
    ],
    {
      x: 5.5,
      y: 2.1,
      w: 3.6,
      h: 2.0,
      fontSize: 12,
      fontFace: "Microsoft YaHei",
      color: "333333",
      lineSpacingMultiple: 1.6,
      margin: 0,
    }
  );

  s.addText("用场景对比代替纯功能描述，读者一眼判断是否适用", {
    x: 0.6,
    y: 4.7,
    w: 8,
    h: 0.4,
    fontSize: 13,
    fontFace: "Microsoft YaHei",
    color: C.navy,
    bold: true,
    italic: true,
    margin: 0,
  });
  s.addText("来源：玩家数据同步系统", {
    x: 0.6,
    y: 5.2,
    w: 5,
    h: 0.3,
    fontSize: 10,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    margin: 0,
  });
}

// ========== 技巧3：代码示例+速查表格互补 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 10,
    h: 1.1,
    fill: { color: C.navy },
  });
  s.addText("03", {
    x: 0.8,
    y: 0.1,
    w: 1,
    h: 0.4,
    fontSize: 12,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("技巧 3  |  代码示例 + 速查表格互补", {
    x: 0.8,
    y: 0.4,
    w: 8,
    h: 0.55,
    fontSize: 22,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    margin: 0,
  });

  // 表格场景
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 3.5,
    fill: { color: C.lightBg },
    shadow: mkShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.06,
    fill: { color: C.accent },
  });
  s.addText("场景一：快速查找", {
    x: 0.9,
    y: 1.6,
    w: 3.6,
    h: 0.35,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.accent,
    bold: true,
    margin: 0,
  });
  s.addText("表格速查", {
    x: 0.9,
    y: 1.95,
    w: 3.6,
    h: 0.3,
    fontSize: 11,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    margin: 0,
  });
  // 简化表格
  const miniRows = [
    ["命令", "等级", "说明"],
    ["makeitem", "3", "生成物品"],
    ["move", "3", "移动传送"],
    ["reloaddb", "5", "热重载表"],
  ];
  const miniTable = miniRows.map((row, ri) =>
    row.map((cell) => ({
      text: cell,
      options: {
        fill: { color: ri === 0 ? C.navy : C.white },
        color: ri === 0 ? C.white : "333333",
        bold: ri === 0,
        fontSize: 10,
        fontFace: "Microsoft YaHei",
        border: { pt: 0.5, color: "D0D5DD" },
        valign: "middle",
      },
    }))
  );
  s.addTable(miniTable, {
    x: 0.9,
    y: 2.4,
    w: 3.6,
    colW: [1.4, 0.8, 1.4],
    rowH: 0.38,
  });

  // 代码场景
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.2,
    y: 1.4,
    w: 4.2,
    h: 3.5,
    fill: { color: C.lightBg },
    shadow: mkShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.2,
    y: 1.4,
    w: 4.2,
    h: 0.06,
    fill: { color: C.green },
  });
  s.addText("场景二：实际使用", {
    x: 5.5,
    y: 1.6,
    w: 3.6,
    h: 0.35,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.green,
    bold: true,
    margin: 0,
  });
  s.addText("代码示例", {
    x: 5.5,
    y: 1.95,
    w: 3.6,
    h: 0.3,
    fontSize: 11,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.5,
    y: 2.4,
    w: 3.6,
    h: 2.2,
    fill: { color: "1E1E2E" },
  });
  s.addText(
    '@makeitem baseid=10001 count=5\n@move x=200 y=300\n\n-- Lua调用示例\nTipsById(p, "TeleportOk")\nTipsById(p, "GetItem", 100)',
    {
      x: 5.7,
      y: 2.5,
      w: 3.2,
      h: 2.0,
      fontSize: 10,
      fontFace: "Consolas",
      color: "CDD6F4",
      lineSpacingMultiple: 1.5,
      margin: 0,
    }
  );

  s.addText("两种形式服务不同阅读场景：浏览 vs 实操", {
    x: 0.6,
    y: 5.0,
    w: 8,
    h: 0.4,
    fontSize: 13,
    fontFace: "Microsoft YaHei",
    color: C.navy,
    bold: true,
    italic: true,
    margin: 0,
  });
}

// ========== 技巧4：易错点显式标注 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 10,
    h: 1.1,
    fill: { color: C.navy },
  });
  s.addText("03", {
    x: 0.8,
    y: 0.1,
    w: 1,
    h: 0.4,
    fontSize: 12,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("技巧 4  |  易错点显式标注", {
    x: 0.8,
    y: 0.4,
    w: 8,
    h: 0.55,
    fontSize: 22,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    margin: 0,
  });

  const pitfalls = [
    {
      num: "01",
      title: "索引列的 Row 3 和 Row 4 必须空",
      desc: "索引列只填 Row 2（类型）和 Row 5（层级）",
    },
    {
      num: "02",
      title: '数据类型只能用 6 种：number/string/table 及其 |nil',
      desc: "不要写 int、float、bool、boolean",
    },
    {
      num: "03",
      title: "工作表名必须是 Sheet1",
      desc: "新xlsx默认可能是Sheet，需手动改名",
    },
    {
      num: "04",
      title: "范围索引用 string 类型",
      desc: '值写成 [{min,max}]，不要用 table 类型',
    },
  ];

  pitfalls.forEach((p, i) => {
    const y = 1.4 + i * 0.95;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.6,
      y: y,
      w: 8.8,
      h: 0.8,
      fill: { color: i % 2 === 0 ? "FEF3C7" : "FFFBEB" },
      shadow: mkShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.6,
      y: y,
      w: 0.08,
      h: 0.8,
      fill: { color: C.orange },
    });
    s.addText("⚠️", {
      x: 0.9,
      y: y,
      w: 0.5,
      h: 0.8,
      fontSize: 18,
      valign: "middle",
      margin: 0,
    });
    s.addText(p.title, {
      x: 1.5,
      y: y,
      w: 7.5,
      h: 0.45,
      fontSize: 13,
      fontFace: "Microsoft YaHei",
      color: "92400E",
      bold: true,
      valign: "bottom",
      margin: 0,
    });
    s.addText(p.desc, {
      x: 1.5,
      y: y + 0.4,
      w: 7.5,
      h: 0.35,
      fontSize: 11,
      fontFace: "Microsoft YaHei",
      color: "78350F",
      margin: 0,
    });
  });

  s.addText("来源：配表转换使用指南", {
    x: 0.6,
    y: 5.2,
    w: 5,
    h: 0.3,
    fontSize: 10,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    margin: 0,
  });
}

// ========== 技巧5：实战演练从0到1 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 10,
    h: 1.1,
    fill: { color: C.navy },
  });
  s.addText("03", {
    x: 0.8,
    y: 0.1,
    w: 1,
    h: 0.4,
    fontSize: 12,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("技巧 5  |  实战演练从 0 到 1", {
    x: 0.8,
    y: 0.4,
    w: 8,
    h: 0.55,
    fontSize: 22,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    margin: 0,
  });

  const steps = [
    { num: "1", title: "设计表结构", desc: "先写出目标Lua结构" },
    { num: "2", title: "选择方式", desc: "决策树选型 → 方式A2" },
    { num: "3", title: "创建Excel", desc: "按5行表头规范填写" },
    { num: "4", title: "运行PVRPacker", desc: "双击exe执行转换" },
    { num: "5", title: "验证输出", desc: "检查生成的Lua文件" },
    { num: "6", title: "代码使用", desc: "require并调用配置" },
  ];

  steps.forEach((st, i) => {
    const x = 0.6 + (i % 3) * 3.1;
    const y = 1.5 + Math.floor(i / 3) * 2.0;

    // 步骤编号圆
    s.addShape(pres.shapes.OVAL, {
      x: x,
      y: y,
      w: 0.5,
      h: 0.5,
      fill: { color: C.accent },
    });
    s.addText(st.num, {
      x: x,
      y: y,
      w: 0.5,
      h: 0.5,
      fontSize: 16,
      fontFace: "Consolas",
      color: C.white,
      bold: true,
      align: "center",
      valign: "middle",
      margin: 0,
    });

    // 连接线（非最后一步）
    if (i < 5 && i % 3 !== 2) {
      s.addShape(pres.shapes.LINE, {
        x: x + 0.6,
        y: y + 0.25,
        w: 2.2,
        h: 0,
        line: { color: "D0D5DD", width: 1.5, dashType: "dash" },
      });
    }

    s.addText(st.title, {
      x: x + 0.6,
      y: y - 0.05,
      w: 2.2,
      h: 0.35,
      fontSize: 14,
      fontFace: "Microsoft YaHei",
      color: C.navy,
      bold: true,
      margin: 0,
    });
    s.addText(st.desc, {
      x: x + 0.6,
      y: y + 0.28,
      w: 2.2,
      h: 0.3,
      fontSize: 11,
      fontFace: "Microsoft YaHei",
      color: C.gray,
      margin: 0,
    });
  });

  s.addText("照着做就能成功，比只讲理论强很多", {
    x: 0.6,
    y: 5.0,
    w: 8,
    h: 0.4,
    fontSize: 13,
    fontFace: "Microsoft YaHei",
    color: C.navy,
    bold: true,
    italic: true,
    margin: 0,
  });
}

// ========== 技巧6+7合并页 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 10,
    h: 1.1,
    fill: { color: C.navy },
  });
  s.addText("03", {
    x: 0.8,
    y: 0.1,
    w: 1,
    h: 0.4,
    fontSize: 12,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("技巧 6 & 7  |  统一格式 + 公式规范", {
    x: 0.8,
    y: 0.4,
    w: 8,
    h: 0.55,
    fontSize: 22,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    margin: 0,
  });

  // 技巧6
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 3.8,
    fill: { color: C.lightBg },
    shadow: mkShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.6,
    y: 1.4,
    w: 4.2,
    h: 0.06,
    fill: { color: "8B5CF6" },
  });
  s.addText("技巧 6：资源页面统一格式", {
    x: 0.9,
    y: 1.6,
    w: 3.6,
    h: 0.4,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: "8B5CF6",
    bold: true,
    margin: 0,
  });
  const assetRows = [
    ["预览图", "名称", "PC下载", "mobile下载"],
    ["(图)", "格斗家男", "下载", "下载"],
    ["(图)", "魔法师男", "下载", "下载"],
  ];
  const assetTable = assetRows.map((row, ri) =>
    row.map((cell) => ({
      text: cell,
      options: {
        fill: { color: ri === 0 ? "8B5CF6" : C.white },
        color: ri === 0 ? C.white : "333333",
        bold: ri === 0,
        fontSize: 10,
        fontFace: "Microsoft YaHei",
        border: { pt: 0.5, color: "D0D5DD" },
        align: "center",
        valign: "middle",
      },
    }))
  );
  s.addTable(assetTable, {
    x: 0.9,
    y: 2.2,
    w: 3.6,
    colW: [0.8, 1.0, 0.9, 0.9],
    rowH: 0.35,
  });
  s.addText("裸模、技能、头盔页面\n格式完全一致，降低认知成本", {
    x: 0.9,
    y: 3.5,
    w: 3.6,
    h: 0.8,
    fontSize: 11,
    fontFace: "Microsoft YaHei",
    color: "555555",
    lineSpacingMultiple: 1.5,
    margin: 0,
  });

  // 技巧7
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.2,
    y: 1.4,
    w: 4.2,
    h: 3.8,
    fill: { color: C.lightBg },
    shadow: mkShadow(),
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.2,
    y: 1.4,
    w: 4.2,
    h: 0.06,
    fill: { color: C.orange },
  });
  s.addText("技巧 7：公式 + 注释的编号规范", {
    x: 5.5,
    y: 1.6,
    w: 3.6,
    h: 0.4,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.orange,
    bold: true,
    margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.5,
    y: 2.2,
    w: 3.6,
    h: 2.5,
    fill: { color: "1E1E2E" },
  });
  s.addText(
    "公式：\n100000000 * (sex-1)\n  * db.facesex\n  + 1000000 * job\n  * db.facejob\n  + db.faceid;\n\n//第一位：1男 2女\n//第二位：类型\n//第三位：职业1-4",
    {
      x: 5.7,
      y: 2.3,
      w: 3.2,
      h: 2.3,
      fontSize: 10,
      fontFace: "Consolas",
      color: "CDD6F4",
      lineSpacingMultiple: 1.3,
      margin: 0,
    }
  );
  s.addText("程序员视角，精确无歧义", {
    x: 5.5,
    y: 4.8,
    w: 3.6,
    h: 0.3,
    fontSize: 11,
    fontFace: "Microsoft YaHei",
    color: "555555",
    margin: 0,
  });
}

// ========== 第四部分：可改进的地方 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.lightBg };
  s.addText("04", {
    x: 0.8,
    y: 0.3,
    w: 1,
    h: 0.5,
    fontSize: 14,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("可改进的地方", {
    x: 0.8,
    y: 0.7,
    w: 8,
    h: 0.6,
    fontSize: 28,
    fontFace: "Microsoft YaHei",
    color: C.navy,
    bold: true,
    margin: 0,
  });

  const issues = [
    {
      problem: "空文档占位",
      location: "使用说明",
      suggestion: "要么写内容，要么删掉",
      color: C.red,
    },
    {
      problem: "目录树用 <pre> 标签",
      location: "文件目录、代码目录结构",
      suggestion: "改用 Markdown 代码块更易维护",
      color: C.orange,
    },
    {
      problem: "缺少版本/更新日期",
      location: "大部分页面",
      suggestion: "加上最后更新时间",
      color: C.orange,
    },
    {
      problem: "图片无 alt 文本",
      location: "修改UI",
      suggestion: "截图加简要描述",
      color: "F59E0B",
    },
    {
      problem: "单篇文档过长",
      location: "配表转换使用指南",
      suggestion: '拆成"快速入门"+"进阶参考"',
      color: "F59E0B",
    },
  ];

  issues.forEach((iss, i) => {
    const y = 1.5 + i * 0.78;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.6,
      y: y,
      w: 8.8,
      h: 0.65,
      fill: { color: C.white },
      shadow: mkShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.6,
      y: y,
      w: 0.08,
      h: 0.65,
      fill: { color: iss.color },
    });
    s.addText(iss.problem, {
      x: 0.9,
      y: y,
      w: 2.2,
      h: 0.65,
      fontSize: 12,
      fontFace: "Microsoft YaHei",
      color: "333333",
      bold: true,
      valign: "middle",
      margin: 0,
    });
    s.addText(iss.location, {
      x: 3.2,
      y: y,
      w: 2.5,
      h: 0.65,
      fontSize: 11,
      fontFace: "Microsoft YaHei",
      color: C.gray,
      valign: "middle",
      margin: 0,
    });
    s.addText(iss.suggestion, {
      x: 5.8,
      y: y,
      w: 3.4,
      h: 0.65,
      fontSize: 12,
      fontFace: "Microsoft YaHei",
      color: C.navy,
      valign: "middle",
      margin: 0,
    });
  });
}

// ========== 第五部分：总结与行动建议 ==========
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addText("05", {
    x: 0.8,
    y: 0.3,
    w: 1,
    h: 0.5,
    fontSize: 14,
    fontFace: "Consolas",
    color: C.accent,
    margin: 0,
  });
  s.addText("总结与行动建议", {
    x: 0.8,
    y: 0.7,
    w: 8,
    h: 0.6,
    fontSize: 28,
    fontFace: "Microsoft YaHei",
    color: C.white,
    bold: true,
    margin: 0,
  });

  const takeaways = [
    {
      title: "好文档的核心",
      desc: "帮读者快速找到答案，而非展示你知道多少",
      color: C.accent,
    },
    {
      title: "写作优先级",
      desc: "决策引导 > 场景对比 > 纯功能罗列",
      color: C.green,
    },
    {
      title: "格式是加分项",
      desc: '统一格式、易错标注、实战演练让文档从"能用"变"好用"',
      color: "8B5CF6",
    },
    {
      title: "持续迭代",
      desc: "文档不是一次写完的，跟着代码一起更新",
      color: C.orange,
    },
  ];

  takeaways.forEach((t, i) => {
    const y = 1.6 + i * 0.95;
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.8,
      y: y,
      w: 8.4,
      h: 0.8,
      fill: { color: "1A2350" },
      shadow: mkShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.8,
      y: y,
      w: 0.08,
      h: 0.8,
      fill: { color: t.color },
    });
    s.addText(t.title, {
      x: 1.1,
      y: y,
      w: 2.5,
      h: 0.8,
      fontSize: 16,
      fontFace: "Microsoft YaHei",
      color: t.color,
      bold: true,
      valign: "middle",
      margin: 0,
    });
    s.addText(t.desc, {
      x: 3.6,
      y: y,
      w: 5.4,
      h: 0.8,
      fontSize: 13,
      fontFace: "Microsoft YaHei",
      color: C.ice,
      valign: "middle",
      margin: 0,
    });
  });

  // 底部
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.8,
    y: 5.0,
    w: 8.4,
    h: 0.04,
    fill: { color: C.accent },
  });
  s.addText("文档写得好，团队效率高", {
    x: 0.8,
    y: 5.1,
    w: 8,
    h: 0.4,
    fontSize: 14,
    fontFace: "Microsoft YaHei",
    color: C.gray,
    align: "center",
    margin: 0,
  });
}

// ========== 输出 ==========
const outPath = "D:\\E\\workspace\\AI\\001\\技术文档写作规范学习.pptx";
pres.writeFile({ fileName: outPath }).then(() => {
  console.log("PPT已生成: " + outPath);
});
