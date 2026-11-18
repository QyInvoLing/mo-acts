/**
 * 第一幕（心灵终结战役剧情）的任务数据，按该幕页面中的阵营分组。
 *
 * 来源：https://moapyr.miraheze.org/wiki/第一幕 及各任务详情页，抓取日期 2026-11-17。
 * 文字保持原文，未作翻译或改写；HTML 结构已转换为下方的类型化数据。
 * 未保存的内容：页面导航模板、“编辑”链接、引文框的引号符号（以 quote 类型表示）。
 */

export interface Act {
  /** 幕名 */
  title: string;
  /** 幕介绍：幕页面顶部的说明文字 */
  description: string;
  /** 三个阵营，每个阵营 12 个任务 */
  factions: Faction[];
}

export interface Faction {
  /** 阵营名称 */
  name: string;
  /** 阵营列表页开头的说明文字；阵营列在幕页面的标签页中时为 null */
  description: string | null;
  missions: Mission[];
}

export interface Mission {
  /** 阵营内的序号，从 1 开始，与页面中的 01–12 对应 */
  order: number;
  /** 任务名称 */
  name: string;
  /** 幕页面中引用的图片文件名 */
  image: string;
  /** 幕页面中的简介 */
  summary: string;
  /** 任务详情页 */
  detailPage: { title: string; url: string };
  /** 详情页右侧的信息框；页面没有时为 null */
  infobox: Infobox | null;
  /** 详情页第一个标题之前的内容 */
  intro: Block[];
  /** 详情页正文章节，按标题层级嵌套 */
  sections: Section[];
  /** 详情页末尾的脚注 */
  references: string[];
}

export interface Infobox {
  /** 信息框标题 */
  title: string;
  /** 信息框配图与图注；没有时为 null */
  image: { file: string; caption: string } | null;
  groups: InfoboxGroup[];
}

export interface InfoboxGroup {
  /** 分组标题，如“时间线”；没有时为 null */
  header: string | null;
  fields: InfoboxField[];
}

export interface InfoboxField {
  /** 字段名，如“发生于”；没有时为 null */
  label: string | null;
  /** 字段值，多行内容以换行符分隔 */
  value: string;
}

export interface Section {
  /** 章节标题（h2 或 h3） */
  title: string;
  blocks: Block[];
  /** 下一级标题下的章节 */
  sections: Section[];
}

export interface ListItem {
  text: string;
  children: ListItem[];
}

/** 正文内容块，按原文顺序排列 */
export type Block =
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; attribution: string | null }
  | { type: "list"; items: ListItem[] }
  | { type: "table"; rows: string[][] }
  | { type: "gallery"; items: { file: string; caption: string }[] }
  | { type: "image"; file: string; caption: string }
  | { type: "collapsible"; title: string; blocks: Block[] }
  | { type: "references"; items: string[] };

export const act1: Act = {
  title: "第一幕",
  description: "下面列出了所有第一幕：红色黎明的主线任务。盟军、苏联、厄普西隆每个阵营各拥有12个任务，总计36个任务。所有任务全部首次发布于3.0版本。",
  factions: [
    {
      name: "同盟国联军",
      description: null,
      missions: [
        {
          order: 1,
          name: "赤色黎明",
          image: "File:Allied 01 Reddawnrising.png",
          summary: "渴望复仇的苏联向美利坚合众国发动了全面入侵。和平守护者洲际导弹也因未知原因而瘫痪，苏联和美国之间的屏障仅剩一片渺小的海洋。",
          detailPage: {
            title: "赤色黎明",
            url: "https://moapyr.miraheze.org/wiki/%E8%B5%A4%E8%89%B2%E9%BB%8E%E6%98%8E"
          },
          infobox: {
            title: "赤色黎明",
            image: {
              file: "MO3 Red Dawn Rising.png",
              caption: "作为美国军事核心的五角大楼即将遭到苏联攻击，必须保护它的安全"
            },
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "下一个",
                    value: "鹰击长空"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "和平守护者"
                  },
                  {
                    label: "平行",
                    value: "血色蔓延"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年3月8日"
                  },
                  {
                    label: "地点",
                    value: "美国，华盛顿特区"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n侵略特区的苏军被暂时击退"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "保护城市和五角大楼\n击退苏联侵略者"
                  },
                  {
                    label: null,
                    value: "在市内建立一座基地\n占领或摧毁五角大楼"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "基础美国军备\n艾布拉姆斯坦克\n天火坦克\n企业航空母舰"
                  },
                  {
                    label: null,
                    value: "常规苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Speeder"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "渴望复仇的苏联向美利坚合众国发动了全面入侵。和平守护者洲际导弹也因未知原因而瘫痪，苏联和美国之间的屏障仅剩一片渺小的海洋。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 赤色黎明是同盟国联军第一幕中的首个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "在第二次世界大战苏联被我们击败，斯大林阵亡后，我们占领了俄罗斯及其卫星国，并扶植了一位有着响亮名号的总理：亚历山大·罗曼诺夫，以维持俄罗斯的稳定并提高我们的声望。多年以前，罗曼诺夫雇佣了新的顾问，我们只知道他的名字是尤里。在此之后，我们与俄罗斯的关系不断恶化。渐渐地，反对我们的群众越来越多，迫使我们逐步将部队撤出俄罗斯。紧接着，我们接二连三地失去了和间谍的联系，我们在东欧和亚洲的情报网络也因此彻底瘫痪。"
                },
                {
                  type: "paragraph",
                  text: "今天，我们最担心的事还是发生了：控制俄罗斯巨熊的企图已经失败，苏联已经向我们宣战。敌军正从四面八方接近美国本土，而我们位于范登堡的和平守卫者导弹系统也因不明原因而瘫痪。苏俄企图横渡波多马克河进攻五角大楼，摧毁我们的军事领导核心。这是绝不允许的！迅速集结部队保卫首都，做好战争准备，指挥官！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 在苏联的入侵中保卫华盛顿\n任务目标二： 保护五角大楼"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "虽然苏联成功地侵占了美国的大片领土，但你对五角大楼和华盛顿特区的成功坚守证明他们并非不可战胜。指挥官，我们必须重新集结并评估战损。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "华盛顿特区最终在盟军指挥官和美军部队的拼死守护下没有像纽约一样沦陷。美军部队也坚信，只要首都和五角大楼仍在自己的控制之下，美国便可以继续打持久战并最终击溃苏联的入侵。然而之后的战斗走向却完全出乎了所有人的预料，而华盛顿最终也在芝加哥战役后沦陷为苏联的占领区，并最终改名为斯大林顿。"
                },
                {
                  type: "paragraph",
                  text: "而对于盟军指挥官来说，在保卫首都的任务结束之后，他将前往科罗拉多州来恢复美军的空军力量。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "苏联部队将于开局5分50秒后发动进攻",
                          children: [
                            {
                              text: "此时地图上的一艘油轮大概航行至地图左上方水域接近离开地图的位置",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "在玩家占领科技医院与科技机械维修车间后，不会有敌方空降的步兵小队偷袭相应科技建筑",
                          children: []
                        },
                        {
                          text: "开局会额外获得一座盟军兵营",
                          children: []
                        },
                        {
                          text: "在苏军主进攻停止时，不会在地图右上方额外刷出一艘基洛夫飞艇与一队犀牛坦克偷袭玩家",
                          children: []
                        },
                        {
                          text: "盟友开局拥有的部队增加9辆艾布拉姆斯坦克",
                          children: []
                        },
                        {
                          text: "地图上的四栋平民建筑物会有盟友步兵驻守",
                          children: []
                        },
                        {
                          text: "在开局过场时，盟友将建造额外四座机枪碉堡与五座爱国者导弹",
                          children: []
                        },
                        {
                          text: "玩家开局时将获得4名军医空降增援",
                          children: []
                        },
                        {
                          text: "获得的伞兵增援数量较其它两个难度更多",
                          children: []
                        },
                        {
                          text: "地图左下方进攻的侵略部队会较其它两个难度更少",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$10000",
                          children: []
                        },
                        {
                          text: "苏联部队将于开局4分50秒后发动进攻",
                          children: [
                            {
                              text: "此时地图上的一艘油轮大概航行至刚通过地图中部靠下桥梁的位置",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "获得的伞兵增援数量较终结难度更多",
                          children: []
                        },
                        {
                          text: "地图左下方进攻的侵略部队会较终结难度更少",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$5000",
                          children: []
                        },
                        {
                          text: "苏联部队将于开局3分50秒后发动进攻",
                          children: [
                            {
                              text: "此时地图上的一艘油轮大概航行至刚经过地图右下方港口附近一块礁石的位置",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "五角大楼附近的两座机枪碉堡会被移除",
                          children: []
                        },
                        {
                          text: "玩家开局不会获得地图中部盟军基地内盟军建造场、军械库与发电厂的控制权",
                          children: []
                        },
                        {
                          text: "敌军会在侵略开始时空降两名工程师占领科技医院和科技机械维修车间",
                          children: []
                        },
                        {
                          text: "不会有文本提示玩家占领城市内的科技发电厂，也不会为玩家空降工程师协助占领",
                          children: []
                        },
                        {
                          text: "防守阶段赶来的“雷爪”中队增援较其它两个难度少一辆精英级艾布拉姆斯坦克",
                          children: []
                        },
                        {
                          text: "五角大楼西部斜坡顶，东南登陆点附近，以及地图北部科技发电厂旁，最南方港口斜坡顶四处的四栋平民建筑物初始就有一定程度的损伤",
                          children: []
                        },
                        {
                          text: "开局玩家部队所在的位置不会有火力强化和升级工具箱",
                          children: []
                        },
                        {
                          text: "发动空袭的基洛夫飞艇数量较其它两个难度更多",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A01B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Red Dawn Rising.jpg",
                      caption: "内测版的战役图片"
                    },
                    {
                      file: "File:Ss unitedstates.png",
                      caption: "3.0时期，使用了赤色黎明地图作为背景的美国的“子阵营亮点”视频封面"
                    },
                    {
                      file: "File:Promo rdr.png",
                      caption: "3.3.5版本中此任务的宣传图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "quote",
                      text: "很好，现在我们有足够空间来召唤这些炫酷的欧洲实验型防御塔了。",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "在苏联部队发动进攻前，如果玩家摧毁地图上全部13面美国旗帜，4座光棱塔增援会被传送至原先五角大楼旁四面旗帜所在的位置，并触发上述文本。",
                          children: [
                            {
                              text: "这个彩蛋可能是为了致敬原版红色警戒2的盟军任务第六关自由的设定：光棱塔在保卫五角大楼的战斗中首次投入实战。",
                              children: []
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "与血色蔓延性质相似，本任务是红色警戒2中苏联战役第一个任务红色黎明的反向复刻任务。",
                      children: [
                        {
                          text: "严格来说，本任务的地图只有杰弗逊纪念馆以及更加左上的小片区域处于华盛顿特区，包括五角大楼所在区域在内的主要战场实际上位于弗吉尼亚州，这个地点描述上的小问题也是从原版继承而来。",
                          children: []
                        },
                        {
                          text: "和红色黎明不同的是，原任务中的硫磺岛胜利纪念碑在赤色黎明中是一座普通的雕像。这有可能意味着心灵终结世界观中太平洋战争[1]的性质与意义与现实世界存在显著不同。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "在苏联部队开始入侵后会播放地狱进行曲，并同时伴随两栖登陆部队、伞兵和基洛夫空艇的多重进攻。这是对红色警戒2开场动画相关场景的还原。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "五角大楼前增加了盟军标志地形元素",
                          children: []
                        },
                        {
                          text: "天火坦克的介绍文本根据额外模式的加入作了调整",
                          children: []
                        },
                        {
                          text: "增加了使用工程师修复五角大楼的提示",
                          children: []
                        },
                        {
                          text: "任务开始时需要防御的区域会有相应的标记提示",
                          children: []
                        },
                        {
                          text: "现在开局过场会展示玩家的兵营，并增加了一支友军的驻扎建筑小队",
                          children: []
                        },
                        {
                          text: "休闲难度下，友军会额外建造2座爱国者导弹",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形并与其他华盛顿特区地图一同作了调整以使布局大致同步",
                          children: []
                        },
                        {
                          text: "开局过场增加包括卡维利将军在内的指挥官进入五角大楼的场景",
                          children: []
                        },
                        {
                          text: "由于全局科技等级和任务内科技等级限制调整，现在玩家可以训练军医",
                          children: []
                        },
                        {
                          text: "敌军不再会重新建造防御建筑",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        },
                        {
                          text: "对各级难度进行了调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "地图上原有的坦克杀手全部变为斗牛犬坦克，包括玩家初始部队中的那两辆",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "受坦克杀手被移除的全局修改影响，本任务的所有坦克杀手也全部消失，玩家初始部队也因而少了两辆坦克杀手",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: [
            "巨龙风暴的简报中提及日本曾经是美国的保护国，且有过是否并入美国的公投，因此可以推测两国发生过战争且和现实一样以美国击败日本告终。"
          ]
        },
        {
          order: 2,
          name: "鹰击长空",
          image: "File:Allied 02 Eagleflyfree.png",
          summary: "一支数量庞大的苏联军队占领了位于科罗拉多州的盟军空军基地，以此来削弱盟军的空中力量。美军派遣了顶级特工谭雅来夺回空军学院礼拜堂，并取回风暴之子战机的图纸。",
          detailPage: {
            title: "鹰击长空",
            url: "https://moapyr.miraheze.org/wiki/%E9%B9%B0%E5%87%BB%E9%95%BF%E7%A9%BA"
          },
          infobox: {
            title: "鹰击长空",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "赤色黎明"
                  },
                  {
                    label: "下一个",
                    value: "旅途之路"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "助燃剂"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "美国，科罗拉多斯普林斯"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n美国恢复部分空中力量\n苏联部队从美国西部山区撤退"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "占领苏联部队控制下的空军学院礼拜堂\n消灭该地区的苏联部队\n确保谭雅的存活"
                  },
                  {
                    label: null,
                    value: "防御空军学院礼拜堂\n消灭该地区的盟军部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "谭雅\n常规美国军备"
                  },
                  {
                    label: null,
                    value: "常规苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "一支数量庞大的苏联军队占领了位于科罗拉多州的盟军空军基地，以此来削弱盟军的空中力量。美军派遣了顶级特工谭雅来夺回空军学院礼拜堂，并取回风暴之子战机的图纸。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 鹰击长空 是同盟国联军第一幕中的第二个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我们再一次被卷入到了战火之中，那些与你一样年轻的指挥官和一众将士们将在战场上患难与共。卡维利将军对你在华盛顿的行动表示赞赏，他说他在你身上看到了他年轻时的影子，一样抱有强大的决心，一样怀揣百折不挠的勇气。诚如将军所言，国家的未来系于一线，而这条线就紧紧掌握在这代人的手中。而现在，指挥官，是时候证明你自己了。我们依旧无法得知为什么和平守护者被苏联如此迅速地瘫痪。然而，更令人费解的是：他们竟然能够在两个主要战场上同时发动攻击。我们收到了欧洲联盟的情报，他们声称东欧也遭受了苏俄的入侵。"
                },
                {
                  type: "paragraph",
                  text: "苏俄军队已经深入我国腹地，占领了科罗拉多空军学院。夺回空军学院及其附属空军基地至关重要，因为这可以增强我们的防御能力。情报指出，大批敌军部队正从墨西哥来袭，而我们很可能没有足够的地面部队来抵挡他们的进攻。"
                },
                {
                  type: "paragraph",
                  text: "我们最棒的突击队员之一，特工谭雅，将会协助你夺回空军基地，并将苏联逐出此区域。祝你好运，指挥官。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领空军学院礼拜堂\n任务目标二： 消灭苏联军队\n注意：谭雅需要在礼拜堂被重新占领前保持存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "随着空军学院的光复，我们将重夺制空权。情报显示拉丁同盟军队从墨西哥迅速地逼近，这时候正需要我们的空军一展雄风。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "空军学院的成功收复标志了美国恢复了自己强大的空军力量，而这次行动也成功将科罗拉多州一带的苏联部队成功击溃。但好景不长，拉丁同盟的装甲部队已经全军开拔并在美墨边境处兵临城下，这要比美军预估的早得多。为了确保南部领土的安全，美军决定将这些刚刚回收的空军力量派往美墨边境阻击敌军。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$12000",
                          children: []
                        },
                        {
                          text: "AI的进攻强度较其它两个难度小",
                          children: []
                        },
                        {
                          text: "初始位置会额外有护甲强化与升级工具箱各一个",
                          children: []
                        },
                        {
                          text: "移除了其它两个难度中在玩家行进至地图左上方苏俄哨站附近时刷出的一支军犬小队",
                          children: []
                        },
                        {
                          text: "地图上的所有狗窝不会在玩家接近时刷出军犬",
                          children: []
                        },
                        {
                          text: "地图上的所有EMP地雷会被移除",
                          children: []
                        },
                        {
                          text: "一阶段谭雅小队处沿路的哨戒机炮和磁爆线圈会被全部移除",
                          children: []
                        },
                        {
                          text: "地图上的其它几座哨戒机炮与磁爆线圈会被移除",
                          children: []
                        },
                        {
                          text: "左上方苏俄哨站内的一座军队营帐不会有敌方步兵驻守",
                          children: []
                        },
                        {
                          text: "玩家会额外获得由2辆艾布拉姆斯坦克与2辆斗牛犬坦克组成的小队增援",
                          children: []
                        },
                        {
                          text: "地图上的所有科技重炮阵地与右上角的两辆破坏神载具会被移除",
                          children: []
                        },
                        {
                          text: "地图左上方哨站内两座小型军队帐篷会被移除",
                          children: []
                        },
                        {
                          text: "在占领空军学院礼拜堂后会额外获得两个金钱工具箱",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$7500",
                          children: []
                        },
                        {
                          text: "AI的进攻强度较终结难度小",
                          children: []
                        },
                        {
                          text: "在一阶段中，如果玩家选择正面突入左上方的苏俄哨站，哨站内的狗窝会在相当长一段时间内持续刷出军犬攻击玩家",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$5000",
                          children: []
                        },
                        {
                          text: "AI的进攻强度较其它两个难度更大",
                          children: []
                        },
                        {
                          text: "开局部队比其它两个难度少一名间谍，仅一名",
                          children: []
                        },
                        {
                          text: "在一阶段中，如果玩家选择正面突入左上方的苏俄哨站，哨站内的狗窝会在相当长一段时间内持续刷出军犬攻击玩家",
                          children: []
                        },
                        {
                          text: "在一阶段中，谭雅小队在前进路途中会有苏俄步兵小队空降袭击",
                          children: []
                        },
                        {
                          text: "右上角苏俄主基地的入口处有辐射工兵防守",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段，一支犀牛坦克小队会从地图左边的小路进入战场偷袭玩家",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段，一辆搭乘由3名动员兵与3名疯狂伊文的破坏神载具会从地图左下方进入战场偷袭玩家",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段，一支包括6名动员兵与3名磁爆步兵的敌方步兵小队会空降至空军学院礼拜堂上方的悬崖上，并尝试摧毁盟军战争工厂旁边的油桶以炸毁战争工厂",
                          children: []
                        },
                        {
                          text: "地图上会比普通难度多出7枚EMP地雷",
                          children: []
                        },
                        {
                          text: "被占领的盟军基地内的所有磁爆线圈旁都会有一名磁爆步兵为其充能",
                          children: []
                        },
                        {
                          text: "不会有文本提示谭雅具有两栖作战能力，也不会显示通往地图左上方哨站的后路位置",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A02B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "从初始前哨站方向抵达地图左下方高地区域会获得额外的守卫大兵增援。",
                          children: []
                        },
                        {
                          text: "地图右边中部的一处被可摧毁岩石堵路的悬崖高地上有一辆可获得的精英级艾布拉姆斯坦克。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本战役复刻了红色警戒2中盟军战役第二个任务危机黎明。不同于原版战役，本战役全程没有战机供玩家使用。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "更改了谭雅出场时播放的语音",
                          children: []
                        },
                        {
                          text: "卫星侵入中心的闪烁效果现在会正常出现",
                          children: []
                        },
                        {
                          text: "增加了如何操作间谍的提示",
                          children: []
                        },
                        {
                          text: "苏俄不再会于普通和终结难度下占领油井并对其维修",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "现在玩家在进入右上方的苏俄主基地时将启动敌方AI生产触发",
                          children: []
                        },
                        {
                          text: "敌军的所属被统一，现在在摧毁所有非电厂建筑后敌方将变卖所有建筑发动冲锋",
                          children: []
                        },
                        {
                          text: "地图上的碉堡现在会正常装载步兵",
                          children: []
                        },
                        {
                          text: "由于全局科技等级调整，现在玩家可以训练军医",
                          children: []
                        },
                        {
                          text: "地图左下方增加一个扩张前哨站",
                          children: []
                        },
                        {
                          text: "敌方基地内的风暴之子战机现在免疫伤害",
                          children: []
                        },
                        {
                          text: "为遭遇战阶段增加了艾布拉姆斯坦克援军",
                          children: []
                        },
                        {
                          text: "在最后增加了空降援军过场（致敬RA2盟军第二关）",
                          children: []
                        },
                        {
                          text: "地图上增加了一些可被占领的盟军载具",
                          children: []
                        },
                        {
                          text: "新增了一条通往敌方基地的道路",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 3,
          name: "旅途之路",
          image: "File:Allied 03 Roadtripping.png",
          summary: "拉丁同盟的捷豹坦克部队正穿过墨西哥并逼近美国南部。美国的装甲部队仍在同苏俄坦克师交战，边境的防御部队仅有一个风暴之子战机中队和一群勇敢的士兵。",
          detailPage: {
            title: "旅途之路",
            url: "https://moapyr.miraheze.org/wiki/%E6%97%85%E9%80%94%E4%B9%8B%E8%B7%AF"
          },
          infobox: {
            title: "旅途之路",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "鹰击长空"
                  },
                  {
                    label: "下一个",
                    value: "天堂与地狱"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "流浪车手"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "美国墨西哥边境，德克萨斯州"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n拉丁同盟部队溃散需要重整\n美国获得更多收复陷落地区的时间"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国"
                  },
                  {
                    label: null,
                    value: "拉丁同盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "保卫美墨边境"
                  },
                  {
                    label: null,
                    value: "消灭保卫边境的盟军部队\n深入进军美国"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "风暴之子战机\n盟军步兵\n一些美国载具"
                  },
                  {
                    label: null,
                    value: "大量拉丁同盟军备\n莫拉莱斯（打倒后撤退）"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "拉丁同盟的捷豹坦克部队正穿过墨西哥并逼近美国南部。美国的装甲部队仍在同苏俄坦克师交战，边境的防御部队仅有一个风暴之子战机中队和一群勇敢的士兵。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 旅途之路是同盟国联军第一幕中的第三个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "在过去的十年里，共产主义革命迅速蔓延到了墨西哥，尼加拉瓜，委内瑞拉，乃至于整个拉丁美洲，甚至就连智利和巴西都没能幸免。在苏俄的支持下，全新组建起来的拉丁同盟的革命分子不断与我们部署在这些国家的部队发生冲突，并摧毁了我们位于拉丁美洲的许多军事基地和设施。由于维持这些据点的成本过于高昂，我们最终不得不放弃了所有位于拉丁美洲的军事据点。"
                },
                {
                  type: "paragraph",
                  text: "而现在，多米诺骨牌的最后一块终于倾覆在我们的国土上，他们的部队从墨西哥边境向我们发动了进攻以响应他们的苏俄盟友，这要远远早于我们的预期。而他们的坦克甚至推进到了我们在德克萨斯州附近的前哨站。现在，指挥官，只能靠您来遏止他们前进的脚步了！"
                },
                {
                  type: "paragraph",
                  text: "当地的国民警卫队被分散以抵御各地的威胁，我们的装甲部队正与苏俄军队缠斗。因此，我们只能使用新型的风暴之子战机以及火箭飞行兵来组织当地主要的防御力量。如果墨丘利卫星网络及时完成的话，这也将会是我们将其投入使用的理想时机，但目前我们只能尽可能利用我们当前所有的一切来进行防御。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 阻挡拉丁同盟的进攻"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "随着拉丁同盟的暂时撤退，我们为己方军队的重整争取到了些许时间。现在拉丁同盟在南方的活动已现颓势，是时候集中力量来削弱苏联海军了。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "拉丁同盟的第一批入侵部队被美军击退了，这一战也使得拉丁同盟不得不收缩并重整部队。无论如何，至少这场危机成功解除了。接下来，盟军指挥官与特工谭雅被一同派往位于佛罗里达州的海军基地，那里前不久刚刚被苏联占领，美军需要夺回它以从海上进行反击。"
                },
                {
                  type: "paragraph",
                  text: "而拉丁同盟也没有就此放弃对美国的入侵。一段时间之后，他们便从防守相对薄弱的西海岸进攻，一举占领了洛杉矶，并准备以洛杉矶为跳板向美国内部推进。两名驻守在洛杉矶的美国指挥官决定共同协作，齐心协力将拉丁同盟赶下海去。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$30000",
                          children: []
                        },
                        {
                          text: "敌方进攻的强度较其它两个难度小",
                          children: []
                        },
                        {
                          text: "敌方的进攻部队中不包含布拉提诺火箭车、火炮机车和辐射工兵",
                          children: []
                        },
                        {
                          text: "盟友的哨站后方会有额外2座科技混凝土碉堡",
                          children: []
                        },
                        {
                          text: "盟友会重建被摧毁的部署在部分岔路口的总共6座机枪碉堡",
                          children: []
                        },
                        {
                          text: "盟友的哨站会有额外2座炮台和4座机枪碉堡",
                          children: []
                        },
                        {
                          text: "开局会给予玩家全地图视野",
                          children: []
                        },
                        {
                          text: "敌方第一批进攻部队中的2辆自爆吉普车会被移除",
                          children: []
                        },
                        {
                          text: "移除了一辆偷袭玩家兵营的装载有疯狂伊文的破坏神载具",
                          children: []
                        },
                        {
                          text: "玩家的初始部队中会有额外2辆艾布拉姆斯坦克",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "敌方进攻的强度较终结难度小",
                          children: []
                        },
                        {
                          text: "敌方的进攻部队中不包含布拉提诺火箭车",
                          children: []
                        },
                        {
                          text: "最后发动空袭的基洛夫飞艇总数比休闲难度多出4艘",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$20000",
                          children: []
                        },
                        {
                          text: "敌方进攻的强度较其它两个难度更大",
                          children: []
                        },
                        {
                          text: "最后发动空袭的基洛夫飞艇总数比休闲难度多出8艘",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A03B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "盟友哨站的后方有一块名为“欢迎来到德克萨斯”广告牌，在玩家派遣工程师修复它后将在广告牌周围生成一圈混凝土墙，同时在附近生成一个金钱工具箱。"
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "很明显，该广告牌致敬了红色警戒2开场动画中天启坦克碾压得州宣传广告牌的一幕，即便在本任务中天启坦克并没有登场。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.0版本中，本任务的地点为亚利桑那州的一个叫做埃尔卡米诺-德尔迪亚波罗的地区，而不是位于得克萨斯州的美国墨西哥边境。",
                      children: []
                    },
                    {
                      text: "在3.0版本中，风暴之子战机仅在本关中可以使用激光炮对空，任务开始时两架战机攻击的标靶为一只侦察乌鸦。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "更新了任务简报，额外提及了墨丘利卫星系统连接还在研发中",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "降低了基洛夫飞艇的飞行速度",
                          children: []
                        },
                        {
                          text: "玩家的兵营位置附近增加一座科技重型火炮和两名军医",
                          children: []
                        },
                        {
                          text: "现在地图上所有科技混凝土碉堡初始为满耐久度",
                          children: []
                        },
                        {
                          text: "现在在任何难度下，盟友都会派遣步兵驻守混凝土碉堡",
                          children: []
                        },
                        {
                          text: "盟友的防守能力相比原先增强，哨站内增加一座爱国者导弹",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        },
                        {
                          text: "更改了任务所在地点：美国墨西哥边境，德克萨斯州",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 4,
          name: "天堂与地狱",
          image: "File:Allied 04 Heavenandhell.png",
          summary: "苏联占领了佛罗里达州的一个海军基地，严重限制了东海岸盟军舰队的行动。突击部队已被部署至该区域，以打击苏联军队并夺回港口。",
          detailPage: {
            title: "天堂与地狱",
            url: "https://moapyr.miraheze.org/wiki/%E5%A4%A9%E5%A0%82%E4%B8%8E%E5%9C%B0%E7%8B%B1"
          },
          infobox: {
            title: "天堂与地狱",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "旅途之路"
                  },
                  {
                    label: "下一个",
                    value: "坏苹果"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "生日快乐\n海难"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "美国，佛罗里达州，梅波特"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n盟军夺回了海军基地"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国"
                  },
                  {
                    label: null,
                    value: "拉丁同盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "夺回港口并驱逐那里的苏军"
                  },
                  {
                    label: null,
                    value: "保卫港口并击退进攻的盟军"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "谭雅、一名军医和一名工程师组成的突击队\n解救出的一队火箭飞行兵\n之后到达的机动建设车及其带来的常规美国军备"
                  },
                  {
                    label: null,
                    value: "常规拉丁同盟军备\n少量的布拉提诺火箭车\n伊文摩托兵"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Speeder"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "苏联占领了佛罗里达州的一个海军基地，严重限制了东海岸盟军舰队的行动。突击部队已被部署至该区域，以打击苏联军队并夺回港口。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 天堂与地狱是同盟国联军第一幕中的第四个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "出于对我们海军力量的防范，苏联尽可能地破坏了我国东西海岸的舰队。尽管你成功的抵挡了拉丁同盟的陆军入侵，其他的部队却没能阻止他们从海上发动的进攻。接下来，你在佛罗里达州的任务是：重建我军在此地的海军力量，这样我们就有将苏联舰队彻底赶出东海岸的可能。不幸的是，由于苏俄在此地建设了坚固的防线来封锁我军进攻所必经的桥梁，并在水域里部署了大量的水雷、潜艇以及两栖部队，我们难以通过直接攻击来夺回佛罗里达。"
                },
                {
                  type: "paragraph",
                  text: "我们将会指派一支由谭雅带领，海豹突击队协同的突击小队，以协助一名潜伏在此的工程师占领当地的港务局。这样我军将可以定位当地的敌军潜艇，进而摧毁它们。此外，一批火箭飞行兵被囚禁在敌军基地，解救他们也将大大提高我们的胜算。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 释放并重新武装火箭飞行兵\n任务目标二： 占领港务大楼\n任务目标三： 摧毁所有的台风攻击潜艇\n任务目标四： 消灭剩余的苏联部队\n注意： 谭雅必须在重新占领基地前保持存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "你对梅波特海军基地的成功渗透，为我们争取到了有限但宝贵的制海权。但敌人绝不会善罢甘休：收复纽约的部队与我们失去了一切联系，我们必须去调查此事。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "随着梅波特海军基地被美军夺回，美军在美国东海岸有了足够强大的海军有生力量，尽管说很难将苏联海军一口气赶回老家，但至少能有效地阻止他们的继续推进。"
                },
                {
                  type: "paragraph",
                  text: "然而好景不长，美军的加勒比舰队在不久之后便被全歼，而美军的指挥中枢也失去了与总统的联系，更糟糕的是，前往纽约的美军部队基本上全部失联。因此他们便派盟军指挥官带领部队前去调查情况，而他们在纽约的发现将永远地改变战争，甚至是世界格局的走向..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "遭遇战阶段获得初始资金：$18000",
                          children: []
                        },
                        {
                          text: "AI在遭遇战阶段的进攻强度较其它两个难度更小",
                          children: []
                        },
                        {
                          text: "科技医院在开局不归拉丁同盟所有",
                          children: []
                        },
                        {
                          text: "移除了水域中巡逻的三辆破坏神载具",
                          children: []
                        },
                        {
                          text: "被俘获的火箭飞行兵附近有两个护甲强化工具箱，一个火力强化工具箱和一个谭雅会自动拾取为火箭飞行兵升级的工具箱",
                          children: []
                        },
                        {
                          text: "小队作战阶段通往港务大楼沿路的所有哨戒机炮与部分高射炮会被移除",
                          children: []
                        },
                        {
                          text: "地图左下方高台上的四辆和右上方港口防守敌方基地的一辆布拉提诺火箭车会被移除",
                          children: []
                        },
                        {
                          text: "水域中的大部分水雷会被移除",
                          children: []
                        },
                        {
                          text: "移除了一支在遭遇战阶段进攻玩家的台风攻击潜艇小队",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段不会有敌军空降部队进攻玩家",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段不会有敌方的劫掠者武装直升机、自爆吉普车和布拉提诺火箭车增援进攻",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段开始时，拉丁同盟基地主入口的两座磁爆线圈会被移除",
                          children: []
                        },
                        {
                          text: "玩家基地所在岛屿的桥头会有一座科技重机枪塔供玩家占领",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "遭遇战阶段获得初始资金：$12000",
                          children: []
                        },
                        {
                          text: "AI在遭遇战阶段的进攻强度较终结难度小",
                          children: []
                        },
                        {
                          text: "被俘获的火箭飞行兵附近有一个护甲强化工具箱和一个谭雅会自动拾取为火箭飞行兵升级的工具箱",
                          children: []
                        },
                        {
                          text: "地图左下方高台上的一座哨戒机炮会被移除",
                          children: []
                        },
                        {
                          text: "地图左下方高台上的其中两辆布拉提诺火箭车会被移除",
                          children: []
                        },
                        {
                          text: "在占领港务大楼阶段会有一辆搭载有苏联步兵的破坏神载具从地图左上方隧道口前的道路进入战场追击玩家",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段会有一艘装载4辆捷豹坦克的野牛运输艇从地图中下方登陆玩家所在岛屿发动偷袭",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段敌方会先后空降两支步兵小队攻击玩家",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段会有一支敌方破坏神载具小队增援进攻玩家",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "遭遇战阶段获得初始资金：$12000",
                          children: []
                        },
                        {
                          text: "AI在遭遇战阶段的进攻强度较其它两个难度更大",
                          children: []
                        },
                        {
                          text: "敌方初始拥有一座科技机械维修车间",
                          children: []
                        },
                        {
                          text: "两处水域中各增加一艘海狼炮艇巡逻",
                          children: []
                        },
                        {
                          text: "初始位置没有任何工具箱",
                          children: []
                        },
                        {
                          text: "移除了玩家在小队作战阶段必须突破的三座战斗碉堡旁的油桶",
                          children: []
                        },
                        {
                          text: "停机坪前额外增加1名辐射工兵守卫",
                          children: []
                        },
                        {
                          text: "地图左侧基地入口的围墙后有4名磁爆步兵守卫",
                          children: []
                        },
                        {
                          text: "在占领港务大楼阶段先后会有两辆搭载有苏联步兵的破坏神载具从地图左上方隧道口前的道路进入战场追击玩家",
                          children: []
                        },
                        {
                          text: "小队作战阶段，当玩家获得精英海豹突击队的增援后，会有两支敌方步兵小队空降突袭玩家",
                          children: []
                        },
                        {
                          text: "移除了地图右下方两座发电厂旁的一个金钱工具箱",
                          children: []
                        },
                        {
                          text: "在玩家部队接近下方岛屿左边的科技钻油井时，敌方会空降16只军犬在附近攻击靠近的玩家步兵",
                          children: []
                        },
                        {
                          text: "遭遇战阶段会少获得2名工程师与2辆艾布拉姆斯坦克",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段会有两艘装载4辆捷豹坦克的野牛运输艇先后从地图中下方登陆玩家所在岛屿发动偷袭",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段敌方会先后空降三支步兵小队攻击玩家",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段会有两支敌方破坏神载具小队增援先后进攻玩家",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A04B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Heavenandhell.jpg",
                      caption: "内测版的战役图片"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "在地图扩张后，玩家可以派遣部队登陆地图左上方的港口获得2辆斗牛犬轻型坦克与2辆艾布拉姆斯坦克增援。",
                          children: []
                        },
                        {
                          text: "玩家可以通过登陆地图上的两座岛屿各获得一个金钱工具箱奖励：",
                          children: [
                            {
                              text: "一座岛屿位于地图中部靠左，周围有断路块围绕；",
                              children: []
                            },
                            {
                              text: "一座岛屿位于扩张后的地图左下方高台下，岛屿上有一座水车。由于地势特殊，玩家需要使用千里马运输机登陆该岛屿。",
                              children: []
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.0版本中本任务难度接近滑稽，因为突击队成员中没有谭雅和军医，仅有两名海豹突击队。再加上3.3.3之前的版本里玩家无法存档，这让海量玩家打到心态爆炸。",
                      children: [
                        {
                          text: "造成这种现象的原因是，在内测版中海豹突击队是盟军的T3步兵，属性要更强大，步兵还保留着匍匐减伤的能力，因此生存方面也比正式版要好得多；并且苏俄使用的也不是齐维利装甲车（猛虎装甲车的前身），而是更弱的内测单位山猫装甲车。所以本任务在内测时期的难度并不离谱，即使玩家操作不慎牺牲了一名初始的海豹突击队也能过关。到了3.0版本正式公测的时候，单位的强度已经发生了较大的变化，但本任务的各种设置却基本保持原样，就导致关卡难度严重失衡。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "在3.3.5版本以前，本任务的敌人是苏俄。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "若玩家在摧毁所有潜艇前摧毁了拉丁同盟基地的建筑，拉丁同盟AI会立即开始建造建筑和生产单位。除此之外，若在占领港务大楼或摧毁所有潜艇前摧毁拉丁同盟的基地，任务将会直接胜利。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "地图部分区域应用了新型地形元素",
                          children: []
                        },
                        {
                          text: "去除了地图上的部分敌军物件，包括守卫敌军主基地右侧入口的其中一辆布拉提诺",
                          children: []
                        },
                        {
                          text: "苏军基地内增加额外的钱箱",
                          children: []
                        },
                        {
                          text: "休闲与普通难度下，移除了本应该被移除的敌方步兵",
                          children: []
                        },
                        {
                          text: "休闲与普通难度下，初始位置增加一个本应出现的防御强化工具箱",
                          children: []
                        },
                        {
                          text: "用于占领港务大楼的工程师血量和速度提升；军医血量提升；谭雅和海豹突击队的血量与探测隐形范围提升",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "敌军所属变为拉丁同盟",
                          children: []
                        },
                        {
                          text: "开场增加了几名新增的火箭飞行兵被高射炮杀害的场景以对应任务文本内容",
                          children: []
                        },
                        {
                          text: "地图左侧被扩张，增加了一座科技扩张前哨站和科技钻油井",
                          children: []
                        },
                        {
                          text: "修复了原先科技医院不能被玩家占领的问题",
                          children: []
                        },
                        {
                          text: "修复了玩家占领苏联建造场后获得防御指挥部建造权的问题",
                          children: []
                        },
                        {
                          text: "敌军的所属被统一，现在摧毁所有非电厂建筑后敌军将变卖所有建筑冲锋，同时所有敌方海军单位自毁",
                          children: []
                        },
                        {
                          text: "为摧毁潜艇阶段增加了显示剩余潜艇数量的计数器",
                          children: []
                        },
                        {
                          text: "潜艇所在水域的入口不再位于东边，而是位于另两个新增的该阶段开始后打开的入口。该阶段风暴之子战机自杀袭击挡路战斗碉堡的过场随之取消",
                          children: []
                        },
                        {
                          text: "需要摧毁的直升机坪附近的防空物件全部更换为高射炮",
                          children: []
                        },
                        {
                          text: "地图中部的一座油井被替换为科技卫星侵入中心",
                          children: []
                        },
                        {
                          text: "和基地车一同到达的斗牛犬坦克援军被升级为艾布拉姆斯坦克",
                          children: []
                        },
                        {
                          text: "解锁了动力涡轮、海豹突击队和神盾巡洋舰的建造权",
                          children: []
                        },
                        {
                          text: "玩家的基地建设区域新增可占领的矿厂、军械库和一辆矿车",
                          children: []
                        },
                        {
                          text: "盟军工程师的血量增加",
                          children: []
                        },
                        {
                          text: "火箭飞行兵针对不同目标的伤害修正比增加",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋，并调整了原先就有的另一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "废弃盟军基地的建筑在进入任务最后一个阶段时将自动交由玩家控制，但其中一栋科技医院漏写了相关触发，而它又无法被手动占领",
                          children: []
                        },
                        {
                          text: "优化了部分地形细节",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，包括将初始部队的两名海豹突击队改为谭雅和军医",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 5,
          name: "坏苹果",
          image: "File:Allied 05 Badapple.png",
          summary: "一支试图从苏俄手中夺回纽约的盟军部队莫名其妙地失去了联系。一个特别小组被派遣去调查此事，重建与失踪部队的通讯并提供必要的援助。",
          detailPage: {
            title: "坏苹果",
            url: "https://moapyr.miraheze.org/wiki/%E5%9D%8F%E8%8B%B9%E6%9E%9C"
          },
          infobox: {
            title: "坏苹果",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "天堂与地狱"
                  },
                  {
                    label: "下一个",
                    value: "美丽心灵"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "海难"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "美国，纽约市"
                  },
                  {
                    label: "结果",
                    value: "决定性的盟军胜利\n驱逐了占领纽约市的苏联部队\n盟军一度占领了心灵信标并开展研究\n盟军终于察觉了苏军的心灵控制技术，并试图进行反制"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n被心控的的美国部队（后恢复自由）"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "找到失踪的小队\n收复纽约市\n占领心灵信标"
                  },
                  {
                    label: null,
                    value: "击退进攻的盟军\n保护心灵信标"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "部分载具和士兵组成的调查队（先锋）\n常规美国军备"
                  },
                  {
                    label: null,
                    value: "常规苏俄军备\n部分美国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "RP"
                  },
                  {
                    label: "触发",
                    value: "RP"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "一支试图从苏俄手中夺回纽约的盟军部队莫名其妙地失去了联系。一个特别小组被派遣去调查此事，重建与失踪部队的通讯并提供必要的援助。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 坏苹果是同盟国联军第一幕中的第五个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "经过数周的激战，我们已成功将苏联部队逐出我国南部以及东海岸各州。尽管如此，现在的局势也并非一片大好。不久前，我们离奇地失去了巴哈马的企业航空母舰舰队，报告称它们一度自相残杀，之后又被不久前刚刚派往那里的本属于我们自己的风暴之子战机轰炸。祸不单行，我们无法与总统取得联系。也许是苏联破坏了我们在当地的通讯设施，或者是他们使用了我们未曾见过的通讯干扰手段，但总之现在的情况不容乐观。"
                },
                {
                  type: "paragraph",
                  text: "此外，我们最近发现全国各地的敌军都在使用数量超乎寻常的我军坦克，这要远比苏联能缴获的多出很多。我们派出了一支侦察部队进入纽约搜集情报，以此为纽约的彻底光复做准备。然而就在今天早晨，我们突然与这支部队失去了联系。在这一异常状况水落石出之前，我们不能贸然派出主力部队。"
                },
                {
                  type: "paragraph",
                  text: "当心了，指挥官，这里正在发生一些很危险的事。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 找到失踪的小队\n任务目标二： 等待进一步的指示"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "你在纽约市的发现意义重大。如果苏联继续设法部署这种心灵控制技术，那么不仅是我们的国家会迎来末日，世界的自由意志也将万劫不复。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "随着盟军重新占领了纽约并研究了心灵信标，盟军很快就意识到这种技术的可怕之处：它可以影响一整片区域的平民和部队，说服他们为他们的敌人而战。这种心灵控制技术不仅会对盟军造成巨大打击，更重要的是如果这种技术普及，整个自由世界都将万劫不复。"
                },
                {
                  type: "paragraph",
                  text: "不久之后，苏联在芝加哥和圣路易斯也分别部署了一座心灵信标。为了确保自己的国家乃至整个自由世界的安危，盟军指挥官随后便率领部队向芝加哥进发..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$12000",
                          children: []
                        },
                        {
                          text: "二阶段心灵信标启动时间：55分钟",
                          children: []
                        },
                        {
                          text: "纽约市内仅有遭受心控的盟军部队巡逻，不包含苏联部队组成的巡逻队",
                          children: []
                        },
                        {
                          text: "地图上绝大部分的苏联防御设施会被移除以减小玩家登陆与推进的难度",
                          children: []
                        },
                        {
                          text: "玩家的初始部队中比其它两个难度多一辆艾布拉姆斯坦克",
                          children: []
                        },
                        {
                          text: "地图中上方岛屿下方的港口上有两个金钱工具箱",
                          children: []
                        },
                        {
                          text: "一阶段运输艇增援到达后玩家会额外得到四名海豹突击队和四名镇暴部队增援",
                          children: []
                        },
                        {
                          text: "一阶段在进军至失联部队附近的两座油井附近时，玩家会得到额外一名空降工程师支援",
                          children: []
                        },
                        {
                          text: "沿路包括一艘库兹涅佐夫无畏舰、部分台风攻击潜艇、一艘驱逐舰在内的部分敌军会被移除",
                          children: []
                        },
                        {
                          text: "心灵信标附近的3辆犀牛坦克会被移除",
                          children: []
                        },
                        {
                          text: "玩家在进军时遭遇包括动员兵、防空步兵和磁爆步兵组成的空降部队突袭次数比其它两个难度更少",
                          children: []
                        },
                        {
                          text: "占领电厂遭遇战阶段的AI进攻强度较其它两个难度更小",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$7500",
                          children: []
                        },
                        {
                          text: "二阶段心灵信标启动时间：40分钟",
                          children: []
                        },
                        {
                          text: "相比于休闲难度，地图上会有更多敌军驻守的平民建筑物",
                          children: []
                        },
                        {
                          text: "地图中上方岛屿下方的港口上会有一个金钱工具箱和一个火力强化工具箱",
                          children: []
                        },
                        {
                          text: "占领电厂遭遇战阶段的AI进攻强度较终结难度更小",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$5000",
                          children: []
                        },
                        {
                          text: "二阶段心灵信标启动时间：30分钟",
                          children: []
                        },
                        {
                          text: "心灵信标处会有四名辐射工兵防守",
                          children: []
                        },
                        {
                          text: "地图左下方的科技电厂旁部署有四枚EMP地雷",
                          children: []
                        },
                        {
                          text: "相比于前两个难度，地图上会有更多敌军驻守的平民建筑物",
                          children: []
                        },
                        {
                          text: "地图中上方岛屿上的盟军兵营和机枪碉堡被替换为一座驻扎有四名盟军大兵与四名守卫大兵的军队帐篷",
                          children: []
                        },
                        {
                          text: "玩家在占领信标后，右下方到达的援军比其它两个难度少了三名工程师",
                          children: []
                        },
                        {
                          text: "占领电厂遭遇战阶段的AI进攻强度较其它两个难度更大",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A05B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "玩家在登陆地图中上方一座被封锁的岛屿后会得到包括海豹突击队、镇暴部队和斗牛犬坦克在内的空降援军增援。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "quote",
                  text: "指挥官，没有来自失踪部队的情报，我们就没有机会成功。我们得放弃任务，我们完全失败了。",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "如果玩家在完成第一阶段任务前强行登陆下方陆地，则玩家所有部队会立刻被敌方心灵控制，并出现上述文本，同时宣布玩家任务失败。",
                      children: []
                    },
                    {
                      text: "在任务的第一阶段时，由于地平线驱逐舰的舰炮有溅射伤害，所以可以在磁爆线圈的射程外拆除地图下方港口的磁爆线圈。",
                      children: []
                    },
                    {
                      text: "此任务是红色警戒2中的苏联战役第三个任务大苹果的反向复刻。在原任务中，苏联需要在纽约市内建立一座心灵信标并保护它至启动，而本任务中盟军需要收复纽约并占领研究心灵信标。",
                      children: []
                    },
                    {
                      text: "本任务载入界面标记的位置并不准确，这个位置和华盛顿特区更接近。纽约市的实际位置在该位置的东北方向。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "一些猛虎装甲运输车巡逻队因脚本错误，导致猛虎装甲车内是有载员的，有些巡逻的猛虎装甲车会违反常理的装载4名士兵。此外，摧毁猛虎装甲车后爆出来的步兵会继续按照路线巡逻。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "地图部分区域应用了新型地形元素",
                          children: []
                        },
                        {
                          text: "左下角的部队不再有攻击苏军的可能",
                          children: []
                        },
                        {
                          text: "休闲和中等难度下，无论何时获得盟军兵营都能训练工程师了",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+2000，中等+1500，终结+1000",
                          children: []
                        },
                        {
                          text: "初始部队中增加2名工程师",
                          children: []
                        },
                        {
                          text: "去除了部分台风潜艇",
                          children: []
                        },
                        {
                          text: "地图上增加2个医疗箱、1个钱箱和一座科技医院",
                          children: []
                        },
                        {
                          text: "左下角的科技电厂处增加2座哨戒机炮保护",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "任务目标一发现盟友部队被控制时，他们会发起冲锋",
                          children: []
                        },
                        {
                          text: "科技电厂的所属颜色变为红色，失联部队的所属色统一为浅蓝色，其他盟友颜色改为深蓝色",
                          children: []
                        },
                        {
                          text: "在任务部分环节重新采用了一些曾未使用的任务文本",
                          children: []
                        },
                        {
                          text: "移除了初始区域的2座油井，开局随后到达的旅行者运输艇增援增加一艘",
                          children: []
                        },
                        {
                          text: "玩家在同小队接头之前无法进入主城区，入口处会有路障阻挡",
                          children: []
                        },
                        {
                          text: "由于任务内科技等级限制调整，现在可以训练海豹突击队",
                          children: []
                        },
                        {
                          text: "获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "地图上增加一座科技钻油井",
                          children: []
                        },
                        {
                          text: "任务目标四信标自毁后敌军会直接变卖所有建筑发动冲锋，玩家在消灭冲锋的敌人后就会胜利",
                          children: []
                        },
                        {
                          text: "调整了一个地图彩蛋",
                          children: []
                        },
                        {
                          text: "不再会因为断电而停止心灵信标启动倒计时（但之后玩家仍需要占领足够发电厂以启动心灵信标）",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.3",
                      children: [
                        {
                          text: "现在不能再占领苏军基地除心灵信标外的建筑了",
                          children: []
                        },
                        {
                          text: "优化了敌人的AI",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.1",
                      children: [
                        {
                          text: "镇暴部队已能在此任务中正确地使用武器",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，包括加入镇暴部队",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 6,
          name: "美丽心灵",
          image: "File:Allied 06 Beautifulmind.png",
          summary: "苏联正在部署更多的心灵信标来征服他们的敌人。盟军试图查明心灵信标的影响范围为何正在扩大，并最终找到了一座增强心灵控制效果的建筑。盟军决定不遗余力地摧毁它。",
          detailPage: {
            title: "美丽心灵",
            url: "https://moapyr.miraheze.org/wiki/%E7%BE%8E%E4%B8%BD%E5%BF%83%E7%81%B5"
          },
          infobox: {
            title: "美丽心灵",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "坏苹果"
                  },
                  {
                    label: "下一个",
                    value: "重锤出击"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "和平条约"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "美国，伊利诺伊州，芝加哥"
                  },
                  {
                    label: "结果",
                    value: "决定性的苏联惨胜\n芝加哥连同苏联守军和大量盟军部队都被MIDAS导弹夷为平地\n美国主力部队遭受毁灭性打击\n美国正规军保卫本土的计划破产"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n拉丁同盟\n心灵部门\n被心控的美国部队（后恢复自由）"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁心灵信标和心灵控制增幅器\n打乱苏联的心灵控制计划部署\n收复芝加哥市"
                  },
                  {
                    label: null,
                    value: "保护心灵信标和心灵控制增幅器\n消灭盟军部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规美国军备\n同温层堡垒轰炸机"
                  },
                  {
                    label: null,
                    value: "常规苏俄和拉丁同盟军备（包括一部分心灵部门军备）\n一些美国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "苏联正在部署更多的心灵信标来征服他们的敌人。盟军试图查明心灵信标的影响范围为何正在扩大，并最终找到了一座增强心灵控制效果的建筑。盟军决定不遗余力地摧毁它。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 美丽心灵是同盟国联军第一幕中的第六个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "随着对心灵控制科技的进一步深入了解，我们可以确定：心灵控制就是我们在初期被苏联如此迅速地击败的主要原因。苏联甚至可能早在战争开始前就使用了心灵技术来对抗我们。不难看出，我们的和平守护者网络就是被这种力量所瘫痪的。在这种秘密武器曝光后，我们不难想象到：心灵信标将会如同雨后春笋一般出现在各大城市里，并在完全部署时让男女老少都归于苏联的控制之下。我们最新的情报显示，苏联又分别在圣路易斯和芝加哥部署了两座新的心灵信标。"
                },
                {
                  type: "paragraph",
                  text: "通过对纽约的心灵信标的短暂研究，我们得知心灵信标的作用范围是有限的，但最近心灵信标的作用范围似乎在不断扩张。一些幸存的情报人员发现了位于芝加哥城市内部的一座大型装置，我们推测这座装置有可能是心灵信标的核心所在，但不排除是敌人正在使用该装置来扩大这些怪物的作用范围，直至其控制全国！因此，我们已经派出部队横渡密歇根湖，北部各州的部队也在向芝加哥进发，但他们可能无法及时赶到。倘若我们可以摧毁这座城市里的心灵信标，我们就可以获得从控制中被解放部队的协助。如果我们想要在苏联的铁蹄下重拾自由，这座增幅器就一定要被摧毁！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁心灵信标\n任务目标二： 摧毁心灵控制增幅器"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "今天会永远被镌刻在历史的耻辱柱上。虽然我们推迟心灵控制在全国范围内的扩散，但芝加哥和我军剩余部队遭受重创，我们付出了惨痛的代价。我们必须寻求盟友的帮助。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "尽管在盟军指挥官的指挥以及诸多美军将士的奋战下，心灵控制增幅器化为了瓦砾。然而紧随其后的MIDAS导弹袭击却彻底将芝加哥夷为平地，美军的许多主力部队都死在了这场浩劫之中。而随着另一座位于圣路易斯的心灵信标的启动，美国中西部地区的部队也都轰轰烈烈的加入了“世界革命”中，接二连三的打击直接导致了美国正规军保卫美国本土乃至北美洲安全的作战计划彻底破产。他们别无他法，只能设法寻求其他盟友的帮助。所幸，太平洋阵线的情报人员定位了苏俄的洲际导弹生产设施，这也给了美军乃至整个盟军一个可能逆转战局的机会..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "AI的进攻强度较其它两个难度更小",
                          children: []
                        },
                        {
                          text: "开局会揭示所有巨炮的视野",
                          children: []
                        },
                        {
                          text: "有敌军步兵驻守的平民建筑物数量比其它两个难度更少",
                          children: []
                        },
                        {
                          text: "地图上不会有劫掠者武装直升机巡逻",
                          children: []
                        },
                        {
                          text: "地图上包括苏俄基地内科技重炮阵地在内的部分敌方防御设施会被移除",
                          children: []
                        },
                        {
                          text: "地图上的两艘台风攻击潜艇会被移除",
                          children: []
                        },
                        {
                          text: "心灵信标所在港口附近的三艘海狼炮艇会被移除",
                          children: []
                        },
                        {
                          text: "在摧毁心灵信标后两分钟后，三艘旅行者运输艇会运来一批步兵与单位增援，再过八分钟后又会来三艘运输艇运来同样组成的一批单位。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段绝大部分进攻玩家的敌方增援部队被移除",
                          children: []
                        },
                        {
                          text: "在玩家部队接近心灵控制增幅器附近时，不会有犀牛坦克小队突袭玩家",
                          children: []
                        },
                        {
                          text: "拉丁同盟每10分50秒派出一艘基洛夫飞艇，从地图右上向玩家基地发起进攻；苏俄则不会派出基洛夫飞艇",
                          children: []
                        },
                        {
                          text: "初始部队有额外两艘地平线驱逐舰",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$30000",
                          children: []
                        },
                        {
                          text: "AI的进攻强度较终结难度更小",
                          children: []
                        },
                        {
                          text: "开局会揭示所有巨炮的视野",
                          children: []
                        },
                        {
                          text: "地图上较休闲难度更少的部分敌方防御设施会被移除",
                          children: []
                        },
                        {
                          text: "在摧毁心灵信标后两分钟后，三艘旅行者运输艇会运来一批步兵与单位增援，休闲难度下列出的第二批援军不会出现。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段敌方会派遣以下援军进攻：",
                          children: [
                            {
                              text: "一支由三名超能力部队组成的空降小队，在开战5分钟后乘运输机进入战场，空降点位于玩家基地上方的彩矿区",
                              children: []
                            },
                            {
                              text: "一辆装载有一名疯狂伊文的破坏神载具，在开战6分50秒后从玩家基地上方的彩矿区附近进入战场",
                              children: []
                            },
                            {
                              text: "一支由三名喷火兵、三名磁爆步兵和两名超能力部队组成的空降小队，在开战9分15秒后乘运输机进入战场，空降点位于玩家基地右方的矿区",
                              children: []
                            },
                            {
                              text: "一辆装载有两只恐怖无人机的破坏神载具，在开战12分15秒后从秘密科技实验室下方的水域进入战场",
                              children: []
                            },
                            {
                              text: "一辆自爆吉普车，在开战16分钟后从地图右上的拉丁同盟港口基地处进入战场",
                              children: []
                            },
                            {
                              text: "拉丁同盟港口停泊的两艘库兹涅佐夫无畏舰会在开战18分20秒后与一群潜艇一同起航进攻玩家",
                              children: []
                            },
                            {
                              text: "在玩家至少拥有一座苏联战争工厂的情况下，拉丁同盟港口基地附近不定时会刷出由两辆半履带车和三辆捷豹战斗坦克组成的小队进攻，增幅器附近会不定时刷出由三辆犀牛坦克组成的小队进攻",
                              children: []
                            },
                            {
                              text: "开战后每11分钟会有一支由四名磁爆步兵、两名超能力部队和四名动员兵组成的步兵小队从西尔斯大厦附近进入战场",
                              children: []
                            },
                            {
                              text: "与休闲难度相比，苏俄也会有一艘基洛夫飞艇从地图左上方进入战场进攻玩家，玩家可以在简报阶段介绍增幅器时看到它",
                              children: []
                            },
                            {
                              text: "不定时进攻的由三艘台风攻击潜艇组成的小队，从地图右上角水域进入战场",
                              children: []
                            }
                          ]
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "AI的进攻强度较其它两个难度更大，且会训练辐射工兵与巨型乌贼",
                          children: []
                        },
                        {
                          text: "敌方基地内有布拉提诺火箭车防守",
                          children: []
                        },
                        {
                          text: "铁幕会同时保护苏俄基地内苏联建造场，玩家会得到可以用航空母舰摧毁铁幕装置的提醒",
                          children: []
                        },
                        {
                          text: "玩家不会获得任何旅行者运输艇装载的步兵与单位增援",
                          children: []
                        },
                        {
                          text: "遭遇战阶段，除普通难度已列出部队外，敌军还会派遣以下援军进攻：",
                          children: [
                            {
                              text: "额外一支由三名超能力部队组成的空降小队，开战18分7秒后乘运输机进入战场，空降点位于玩家基地上方的彩矿区",
                              children: []
                            },
                            {
                              text: "两辆各装载有两名喷火工兵和一名磁爆步兵的破坏神载具，在开战15分40秒后从秘密科技实验室下方的水域进入战场",
                              children: []
                            },
                            {
                              text: "与休闲难度相比，苏俄也会每隔15分20秒派出一艘基洛夫飞艇，从地图左上向玩家基地发起进攻",
                              children: []
                            }
                          ]
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A06B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:MO3 Beautiful Mind MIDAS Explosion.png",
                      caption: "MIDAS核平了城市"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "摧毁两艘位于一排海狼炮艇附近的小艇后会有两个钱箱生成于附近的小岛上。",
                          children: []
                        },
                        {
                          text: "维修并派兵驻守西尔斯大厦可以揭示全图视野并获得钱箱。",
                          children: []
                        },
                        {
                          text: "维修芝加哥水塔可以获得钱箱和防御强化工具箱。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务是对红色警戒2中盟军战役的第四个任务最后机会的复刻。与原任务不同的是，海岸线上存在被心灵控制的盟军基地，玩家需要借助这座基地进行生产；且在本关中，心灵控制增幅器被铁幕装置保护，玩家需要首先摧毁铁幕才能摧毁心灵控制增幅器。此外，原作中摧毁整座芝加哥的是普通的核弹头，而在心灵终结中，拥有摧毁一整座城市能力的弹头是一种特殊的核弹头：MIDAS弹头。",
                      children: []
                    },
                    {
                      text: "在芝加哥被MIDAS弹头摧毁后，一辆装载着几名辐射工兵的钻地运输车会在地图中部出现。根据赴汤蹈火的简报推测，这些人应该是心灵部门的成员。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "任务期间，玩家可以呼叫同温层堡垒轰炸机，由空指部提供",
                          children: []
                        },
                        {
                          text: "开局时玩家会获得小雷达，开局的海豹突击队小队改为了海豚小队，并在不久后会有对海豚的介绍",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "任务结尾出现的钻地运输车现在被标为“敌方载具”",
                          children: []
                        },
                        {
                          text: "解锁了光棱攻城兵、海豚与动力涡轮的建造权",
                          children: []
                        },
                        {
                          text: "港口基地的爱国者导弹被替换为斯特瑞克步兵战车，增加一座盟军战争工厂，并移除了岸边的发电厂",
                          children: []
                        },
                        {
                          text: "秘密科技实验室现在还会提供空降控制站的建造权",
                          children: []
                        },
                        {
                          text: "遭心控部队的颜色更改为深红色，表明其归属于苏俄",
                          children: []
                        },
                        {
                          text: "移除了拉丁同盟的超能力部队",
                          children: []
                        },
                        {
                          text: "移除了例如背刺基洛夫等部分Weishi偷袭",
                          children: []
                        },
                        {
                          text: "秘密科技实验室现在不会有被玩家赶来的援军自动开火摧毁的危险",
                          children: []
                        },
                        {
                          text: "现在在玩家夺回港口基地后，船厂不会被自动变卖",
                          children: []
                        },
                        {
                          text: "增加了两个地图彩蛋",
                          children: []
                        },
                        {
                          text: "敌方的心灵控制增幅器会主动维修了",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "受坦克杀手被移除的全局修改影响，本任务的所有坦克杀手也全部消失",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整：由于全局修改上移除了美国策略中心，玩家不再能使用空降部队和猎犬小队，而战鹰直升机需要秘密科技实验室解锁",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 7,
          name: "重锤出击",
          image: "File:Allied 07 Hammertofall.png",
          summary: "在来自太平洋阵线的日本盟友的帮助下，美军将特工谭雅派遣到了一座苏俄基地附近，盟军的情报显示那里是苏俄铀矿供应路线的一部分。盟军需要渗透并破坏那里的浓缩设施。",
          detailPage: {
            title: "重锤出击",
            url: "https://moapyr.miraheze.org/wiki/%E9%87%8D%E9%94%A4%E5%87%BA%E5%87%BB"
          },
          infobox: {
            title: "重锤出击",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "美丽心灵"
                  },
                  {
                    label: "下一个",
                    value: "危机迷途"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，库页岛"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n摧毁了苏联的洲际导弹生产设施\n盟军获取了苏联白杨M发射台的具体位置"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n心灵部门"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "调查苏联洲际导弹相关计划的情报\n摧毁浓缩设施和储存仓库"
                  },
                  {
                    label: null,
                    value: "保护浓缩设施和储存仓库"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "谭雅\n一支盟军步兵小队"
                  },
                  {
                    label: null,
                    value: "大量苏俄军备\n超能力部队"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "RP"
                  },
                  {
                    label: "触发",
                    value: "RP"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在来自太平洋阵线的日本盟友的帮助下，美军将特工谭雅派遣到了一座苏俄基地附近，盟军的情报显示那里是苏俄铀矿供应路线的一部分。盟军需要渗透并破坏那里的浓缩设施。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 重锤出击是同盟国联军第一幕中的第七个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我们的卫国战争最终失败了，留给我们的只有一片疮痍：多数主要城市已经失守，我们的力量已经十不存一；我们的国家近乎沦亡，人民，军队和国家财产已经化为乌有；国家的领导核心也已崩溃，我们敬爱的总统已经遇刺，再也无法命令和控制这个国家；五角大楼也最终被苏联占领。我们的主力部队早已经四分五裂，现在各州的民兵部队依旧在抵抗，但效果甚微，而其他本土之外的军事基地则在强化防御，以期有朝一日能重新集结力量并反击。总而言之，虽然芝加哥的国难令人痛心疾首，我们也依然在奋勇作战，而阿拉斯加与夏威夷的基地也很难被突破。但反观我们的\"盟友\"，苏联的MIDAS弹头让他们像缩头乌龟一样无所作为！即使我们获得了这场战争的胜利，我们也绝不会原谅他们的软弱。"
                },
                {
                  type: "paragraph",
                  text: "但我们并没有失去一切，大西洋舰队依旧保有正常运作的能力，并已启程前往欧洲。谭雅也没有放弃战斗，即使那些懦夫因为对白杨的恐惧而颤抖，她也能重新激起他们的斗志。来自太平洋阵线的情报指出了一个疑团重重的设施所在，它集采集，浓缩铀矿以及生产核武器于一身，就像第二次世界大战中的黑骑士基地那样。这里的情报是十分重要的，即使这里空无一物，摧毁此地也将使我们的盟友重新考虑他们的立场。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领老式苏联机场\n任务目标二： 渗透并摧毁浓缩设施\n任务目标三： 摧毁所有储存设备的仓库\n任务目标四： 谭雅必须存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "这次渗透行动大获成功！我们破译了从任务中取得的情报，它揭示了苏俄数个洲际导弹发射台目前所在的位置。我们绝不能错过这个千载难逢的对苏联核武器发动打击的机会！",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "这次行动的成功大大的助长了盟军的士气，给尚在美国艰苦奋战的美军一丝希望。同时，借助间谍们在行动中获得的情报，盟军定位了位于格连吉克的洲际导弹发射基地的位置。因此，欧洲联盟派出了一支突击队前去一劳永逸地解决这场核威胁。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "相比于其它两个难度，敌军的巡逻部队更少",
                          children: []
                        },
                        {
                          text: "地图上不会有猎狼犬直升机巡逻",
                          children: []
                        },
                        {
                          text: "一阶段在向机场前进过程中，发动攻击的敌方动员兵数量减少两名",
                          children: []
                        },
                        {
                          text: "敌方不会定期生产/训练猛虎装甲运输车和辐射工兵攻击玩家",
                          children: []
                        },
                        {
                          text: "二阶段揭示任务目标后，玩家初始所在的军队营帐处会生成两个升级工具箱",
                          children: []
                        },
                        {
                          text: "二阶段开始时玩家会得到额外四名盟军大兵增援",
                          children: []
                        },
                        {
                          text: "移除了玩家单位被监狱里探照灯照射到会触发军犬攻击的设定，与之对应的提示文本随之取消",
                          children: []
                        },
                        {
                          text: "相比于终结难度，地图上共计八座高射炮、十三座哨戒机炮和两座磁爆线圈被移除",
                          children: []
                        },
                        {
                          text: "移除了地图上的共计四辆猛虎装甲运输车、三辆犀牛坦克和五名辐射工兵",
                          children: []
                        },
                        {
                          text: "没有提示谭雅免疫心灵控制的提示",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "相比于休闲难度，地图上多出两座被敌方动员兵驻守的平民建筑物",
                          children: []
                        },
                        {
                          text: "二阶段会有一支由四名磁爆步兵和八名动员兵组成的空降小队背刺玩家",
                          children: []
                        },
                        {
                          text: "相比于休闲难度，三阶段开始时增援仓库防守的敌方空降步兵小队增加三支",
                          children: []
                        },
                        {
                          text: "二阶段揭示任务目标后，玩家初始所在的军队营帐处会生成一个升级工具箱",
                          children: []
                        },
                        {
                          text: "相比于终结难度，地图上共计六座高射炮、九座哨戒机炮和一座磁爆线圈被移除",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "地图中部港口和浓缩装置附近总共三个回复工具箱会被移除",
                          children: []
                        },
                        {
                          text: "相比于休闲难度，地图上多出四座被敌方动员兵驻守的平民建筑物",
                          children: []
                        },
                        {
                          text: "一阶段在向机场前进途中，会有额外一只敌方军犬进攻玩家",
                          children: []
                        },
                        {
                          text: "二阶段会有一支由四名磁爆步兵和八名动员兵组成的空降小队背刺玩家",
                          children: []
                        },
                        {
                          text: "相比于休闲难度，三阶段开始时增援仓库防守的敌方空降步兵小队增加六支",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A07B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "quote",
                      text: "漂亮，你解放了这些奶牛。奶牛帝国就要崛起了！",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "通过摧毁地图东北部的油桶可以解救和操控三头奶牛并触发以上迷之语句。这些奶牛能进行自爆攻击，并使用了自爆卡车的“Aaaaah - kakakakaka!!!!”这条攻击语音作为自身语音。它们不会被敌人主动攻击，因此玩家可以操控它们轻松越过敌防线并炸毁关键建筑。",
                          children: [
                            {
                              text: "该彩蛋是对红色警戒2盟军战役的第五个任务“暗夜”中可以通过摧毁油桶解放的三头奶牛的致敬。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "地图右上角有一辆耐久度极高的冰淇淋车，摧毁后可以获得揭示全图的工具箱。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务可以看作是红色警戒2盟军战役的第五个任务暗夜的“复刻”，两者都是在美国受到核打击之后为了获得其他盟友的帮助从而消除苏联核威胁的行动。不过与原作中渗透苏联作战实验室并摧毁两座核弹发射井不同，本任务中盟军需要调查苏联白杨M发射台的相关情报并摧毁苏联的铀矿生产基地。两个任务的战役地点也相差甚远，原作中发生在德国波兰边境，而本任务则是发生在库页岛。",
                      children: []
                    },
                    {
                      text: "本任务的名字来源于皇后乐队的一首歌。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "右侧监狱设施的所属颜色变为橙色",
                          children: []
                        },
                        {
                          text: "去除了友军在左下角部署的守卫大兵增援，意味着玩家失去了反制追击的猎狼犬直升机的措施",
                          children: []
                        },
                        {
                          text: "现在千里马运输直升机在渗透浓缩装置之前会有一个标记",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "使用了新的浓缩设施代替使用普通造型的浓缩设施，存储仓库的造型也改为新的苏军版本",
                          children: []
                        },
                        {
                          text: "修复了错误的任务失败提示和错误文本",
                          children: []
                        },
                        {
                          text: "将地方基地内的工业工厂替换为了克隆缸",
                          children: []
                        },
                        {
                          text: "增加了间谍可以补充和在渗透浓缩设施后失去千里马不再任务失败的提示",
                          children: []
                        },
                        {
                          text: "千里马运输直升机的耐久度增加",
                          children: []
                        },
                        {
                          text: "增加了两个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "谭雅的生命值由320提升到400",
                          children: []
                        },
                        {
                          text: "超能力部队的名称现在已正确显示",
                          children: [
                            {
                              text: "但也改出了几个bug",
                              children: []
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.3",
                      children: [
                        {
                          text: "谭雅的生命值由220提升到320",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少量调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 8,
          name: "危机迷途",
          image: "File:Allied 08 Wrongside.png",
          summary: "根据在库页岛收集到的情报，盟军锁定了几个白杨M洲际导弹发射台的位置。苏联正在用洲际导弹瞄准世界各地，而能够在导弹发射前摧毁它们的仅有欧洲联盟。",
          detailPage: {
            title: "危机迷途",
            url: "https://moapyr.miraheze.org/wiki/%E5%8D%B1%E6%9C%BA%E8%BF%B7%E9%80%94"
          },
          infobox: {
            title: "危机迷途",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "重锤出击"
                  },
                  {
                    label: "下一个",
                    value: "零信号"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "战争科学"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，克拉斯诺达尔边疆区，格连吉克"
                  },
                  {
                    label: "结果",
                    value: "决定性的盟军胜利\n摧毁了苏联6枚洲际导弹中的4枚"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "欧洲联盟"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁所有白杨M发射台\n摧毁所有MIDAS洲际导弹"
                  },
                  {
                    label: null,
                    value: "保护白杨M发射台"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "一支由少量常规欧盟军备组成的突击部队"
                  },
                  {
                    label: null,
                    value: "常规苏俄军备\n重型坦克和猛犸坦克\n布拉提诺火箭车和一些伊文实习兵"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "根据在库页岛收集到的情报，盟军锁定了几个白杨M洲际导弹发射台的位置。苏联正在用洲际导弹瞄准世界各地，而能够在导弹发射前摧毁它们的仅有欧洲联盟。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 危机迷途[注 1]是同盟国联军第一幕中的第八个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "上一次突袭的成功远超我们的想象，胜利的喜讯至今仍在北美洲仍存的自由斗士间迴荡。来自生产设施的情报指明了苏俄的白杨M发射台的准确位置，而更令人振奋的是，所有的白杨M发射台都集中在同一区域！苏俄只有六枚MIDAS弹头，而且都位于格连吉克地区。该地附近的滩头为我们发动突袭提供了可能，虽然这种攻击有风险，但这是目前我们唯一的机会，我们已别无选择。大西洋舰队已经准备就绪，并且由于大多数苏俄海军部队都集中在美国附近，他们的行动将不受任何干扰。"
                },
                {
                  type: "paragraph",
                  text: "两栖突击行动必须迅速，果断，一击致命。如果运气好的话，我们甚至可以在受到阻拦之前就离开这片区域。尽管对我们所有人来说，这个计划成功的可能性都不高，但我们依旧没有后退的余地，因为这次行动几乎决定了盟军的命运。因此，太平洋阵线旗下的金川工业为我们提供了任务必须的干扰设施，而欧洲联盟为我们提供了人手。对时间的把控至关重要，由于我们会在你登陆的时候切断当地苏俄军队的通信，他们很可能会启动备用计划，立刻发射洲际导弹。如果它们发射，那就意味着末日降临，以及苏联的最后胜利。幸运的是，潜伏的特工就在附近，而如果你能占领一座雷达站，他们就能继续他们的工作并提供发射台的确切位置。切记，我们只有很少的时间进行这次任务。不过一旦成功，战争的走向就将被改变。欢迎来到欧洲，指挥官。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领苏联雷达站以定位洲际导弹\n任务目标二： 摧毁苏联所有的白杨M发射台"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "两个发射台没有携带弹头，发射的那个则出现了故障。不管怎样，这依然是我们对苏联的第一次重创。欧洲联盟已经与我们会合，为我们提供帮助，并告诉了我们关于他们一直在努力进行的秘密项目的重要信息。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "尽管其中有两个发射台没有携带弹头，但这次精准打击还是无比成功。欧洲联盟在此之后也开始尽可能给予美军更多的支持，同时还向众人透露了一个可以逆转局势，反败为胜的秘密计划。"
                },
                {
                  type: "paragraph",
                  text: "不过，虽然战局迎来了一些转机，但依旧有许多问题在困扰着盟军，首先苏俄的盟友中国似乎在波兰建立起了一座核研究设施，力图开发更多新型的核武器。为了彻底阻断新型核武器的开发，谭雅和一支美军小队被派往设施所在地扎科帕内来解决这个麻烦。其次，在失去了大部分洲际导弹之后，苏联也随即加快了自己征服欧洲的步伐。在中国的协助以及拉丁同盟在欧洲西南部的推进和施压下，苏联将部队推进到了波西米亚地区。并借此机会占领了位于伊泽拉山脉的一座重要的通讯阵列。这座通讯阵列是欧洲联盟用于与太平洋阵线进行联系的重要渠道，因此，盟军指挥官与欧洲联盟的英雄，也是命运科技的总裁西格弗里德将协同行动，击退苏联对波西米亚地区的侵占。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "洲际导弹发射倒计时：45分钟",
                          children: []
                        },
                        {
                          text: "关卡开始时地图上多出一个升级工具箱、一个火力强化工具箱和六个全体治疗工具箱。",
                          children: []
                        },
                        {
                          text: "开始阶段水域内的所有六艘台风攻击潜艇会被移除。",
                          children: []
                        },
                        {
                          text: "地图上的部分敌方守军会被移除。",
                          children: []
                        },
                        {
                          text: "地图上绝大部分敌方防御设施会被移除。",
                          children: []
                        },
                        {
                          text: "地图上的四枚EMP地雷被移除，对应的提示文本随之移除。",
                          children: []
                        },
                        {
                          text: "移除了玩家部队接近空军基地下方的白杨M发射台时，空降到空军基地位置背刺玩家的一辆精英级磁能巡航坦克和四名精英级动员兵。",
                          children: []
                        },
                        {
                          text: "移除了二阶段地图扩大后增加的所有敌方巡逻部队。",
                          children: []
                        },
                        {
                          text: "在玩家部队接近地图左上方的白杨M发射台时，敌方不会尝试将其撤离。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "洲际导弹发射倒计时：45分钟",
                          children: []
                        },
                        {
                          text: "地图上部分敌方防御设施会被移除。",
                          children: []
                        },
                        {
                          text: "相比于终结难度，关卡开始时地图上多出护甲强化、火力强化和全体治疗工具箱各一个。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "洲际导弹发射倒计时：40分钟",
                          children: []
                        },
                        {
                          text: "在玩家行进至某些区域时，敌方会在附近空投步兵小队攻击玩家。",
                          children: []
                        },
                        {
                          text: "移除了玩家接近雷达站附近的桥梁末端的科技碉堡。",
                          children: []
                        },
                        {
                          text: "地图上会有总共八名部署状态的辐射工兵。",
                          children: []
                        },
                        {
                          text: "在玩家接近一些危险区域时不会揭示相应区域的视野，玩家也不会收到相应的警告音效。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A08B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "本关可以获得三支隐藏增援：",
                          children: [
                            {
                              text: "在那台发射失误的白杨M发射台攻击地图左上角的两个火炬前尽快摧毁它，并接近那两个火炬，可以获得一名工程师和两个钱箱，且地图右下角还将额外生成两个钱箱。玩家可以使用该工程师占领敌方基地，甚至可以占领敌方的苏联空军基地生产狐步舞者战机来进行“速通”；",
                              children: []
                            },
                            {
                              text: "在地图扩张后前往第一阶段上岸的位置，然后向南走，可以在山谷里获得三名守卫大兵（扩图前无法前往这里）；",
                              children: []
                            },
                            {
                              text: "在地图南部的一辆白杨M发射台所处的悬崖中，其东南方向有一些路障，摧毁路障并向被挡住的部分前进会得到两辆骑士坦克。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "派出可在水域活动的单位接近地图左上角的一处排水口所在的位置可以获得一些隐藏工具箱。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本关的简报中提到苏俄有六枚MIDAS弹头，此任务中的六辆白杨M发射台的构成是：四辆携带了MIDAS，其中一辆由于操作失误导致发射失败；而剩余两辆没有携带弹头。",
                      children: []
                    },
                    {
                      text: "倒计时结束时，虽然提示MIDAS导弹已发射且任务失败，然而在游戏中并不会看到未被摧毁的白杨M发射台发射导弹的行为。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "如果在负责占领雷达站的友军工程师出现前，先将他藏身的帐篷摧毁，之后就会看到该工程师从帐篷原先所在处突然凭空刷出的穿帮场景。",
                      children: []
                    },
                    {
                      text: "如果在工程师出现后将雷达站摧毁，则工程师会去占领包括旁边的磁能反应炉之内的其他苏联建筑，且不会有任务失败的提示，导致卡关。",
                      children: []
                    },
                    {
                      text: "由于细节方面的一些疏忽，如果玩家使用通过彩蛋获得的工程师占领战地情报局和苏联空军基地时，可以正常生产尘旋风支援机。而在剧情上，尘旋风支援机是在第二幕才正式登场。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "现在地图左上角的白杨发射车的发射事件被解释为由于操作失误导致的发射失败，简报中对MIDAS数目的提及也作了更改",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "将占领目标由战地情报局改成雷达站",
                          children: []
                        },
                        {
                          text: "增加了发现苏联空军基地的相关任务文本",
                          children: []
                        },
                        {
                          text: "敌方守军增加一批重型坦克和猛犸坦克",
                          children: []
                        },
                        {
                          text: "运输艇增援中的两名大兵替换为一名守卫大兵和一名军医",
                          children: []
                        },
                        {
                          text: "移动了岸边升级工具箱的位置，以避免精英级的海豹突击队浪费该工具箱",
                          children: []
                        },
                        {
                          text: "增加了海豹突击队应在何处上岸的提示",
                          children: []
                        },
                        {
                          text: "调整了地图内的彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "注释",
              blocks: [
                {
                  type: "references",
                  items: [
                    "“危机迷途”一名为3.3.6版本发布后官方公布的中文名改动，3.3.6版本游戏中名为“危机边缘”。"
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 9,
          name: "零信号",
          image: "File:Allied 09 Zerosignal.png",
          summary: "为了能迅速将欧洲联盟与外界的援助隔离开来，苏联占领了一组老旧但不可或缺的通信阵列。现在盟军必须与苏联的军队正面对抗，这样才有可能避免欧洲大陆彻底落入敌人的手中。",
          detailPage: {
            title: "零信号",
            url: "https://moapyr.miraheze.org/wiki/%E9%9B%B6%E4%BF%A1%E5%8F%B7"
          },
          infobox: {
            title: "零信号",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "危机迷途"
                  },
                  {
                    label: "下一个",
                    value: "园丁"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "死从天降"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "捷克共和国，伊泽拉山脉"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n苏联中欧地区的战术核弹发射井被毁\n盟军重建了欧洲联盟与太平洋阵线的联络"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "欧洲联盟"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n中国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "重新占领所有老式雷达球并与外界盟军取得联络\n摧毁战术核弹发射井\n消灭苏联部队"
                  },
                  {
                    label: null,
                    value: "保护战术核弹发射井和占领的老式雷达球"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规欧盟军备\n西格弗里德"
                  },
                  {
                    label: null,
                    value: "大部分苏俄军备\n麒麟强袭坦克"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Speeder"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "为了能迅速将欧洲联盟与外界的援助隔离开来，苏联占领了一组老旧但不可或缺的通信阵列。现在盟军必须与苏联的军队正面对抗，这样才有可能避免欧洲大陆彻底落入敌人的手中。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 零信号是同盟国联军第一幕中的第九个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "也许只有欧洲战场的战局能够让我们松口气。感谢美国残余部队所做的一切，我军对白杨M发射台不计代价的突击让这里再也没有高悬于世间的达摩克利斯之剑了。不幸的是，由于美军的突击行动，苏俄决定放弃步步蚕食欧洲的既定计划，而开始如上一次战争般发动闪电战。"
                },
                {
                  type: "paragraph",
                  text: "现在，他们已经攻入了欧洲腹地，即将在波西米亚山脉与我们交战。苏俄曾在这里被击退过两次，而现在这场战斗将会比历史上的每一场都更具重要意义。现在，这里有著有史以来最高效的通讯阵列，由于通讯卫星的失灵，再加上我们失去了与著名的墨丘利卫星网络的连接，这一阵列将成为我军和太平洋阵线之间最重要的通讯手段。"
                },
                {
                  type: "paragraph",
                  text: "不幸的是，苏联察觉了通讯阵列的存在。就在昨天，苏联突袭并占领了五个雷达球中的三个。我们设法守住了一部分据点，但苏联仍然保有战术核武器，并在当地建立了核弹发射井，这让事态变得更加严峻，我们必须全力以待。不过，西格弗里德，欧盟的战争英雄以及传奇的爱因斯坦在晚年的继承人已抵达战场。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁战术核弹发射井\n任务目标二： 重新占领所有雷达球\n任务目标三： 保护雷达球\n任务目标四： 消灭苏联部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "这场胜利是我们在梦境中都不曾想到的！我们不仅解除了悬在头颅上的战术核威胁，还恢复了与太平洋阵线的通信。现在，我们终于可以更深入地了解西格弗里德的秘密计划了。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "随着盟军在伊泽拉山脉获得了胜利，盟军也终于与太平洋阵线取得了通讯联系。欧洲联盟的各方部队加强了自己的防御，暂时将苏联赶出了波西米亚地区。"
                },
                {
                  type: "paragraph",
                  text: "借助通讯阵列，盟军指挥官和其他指挥官终于了解到日本原来早就被中国占领了，很明显，尤里设法利用心灵技术封锁了这个消息。由于太平洋阵线旗下的知名军工企业金川工业的一些科学家们也参与了悖论计划，西格弗里德迫切需要他们回到欧洲。这些科学家们目前躲在了京都的妙心寺内，为了确保科学家的安全，盟军制定了一个大胆的计划：使用尚不成熟的新一代超时空传送仪将科学家们都转移到欧洲，虽然这个计划十分冒险，但此时的盟军也没有更好的选择了。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "战术核弹攻击冷却时间：45分钟",
                          children: []
                        },
                        {
                          text: "敌方AI的进攻强度较低",
                          children: []
                        },
                        {
                          text: "在敌方拥有宫殿时，敌方拥有以下无限不定期到达的增援部队：",
                          children: [
                            {
                              text: "三辆犀牛重型坦克，从地图中上部的小路刷出，在苏联主基地入口前集合后会搜寻并攻击玩家的载具。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "西格弗里德初始位置附近有护甲强化工具箱和升级工具箱各一个。",
                          children: []
                        },
                        {
                          text: "地图中上部苏联基地内的一座高射炮被移除。",
                          children: []
                        },
                        {
                          text: "敌方所有的磁爆线圈旁不会有磁爆步兵为其充能。",
                          children: []
                        },
                        {
                          text: "地图上的部分犀牛重型坦克会被移除。",
                          children: []
                        },
                        {
                          text: "玩家获得的幻影坦克援军额外增加四辆",
                          children: []
                        },
                        {
                          text: "玩家会额外获得一队狙击手增援",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "战术核弹攻击冷却时间：45分钟",
                          children: []
                        },
                        {
                          text: "敌方AI的进攻强度中等",
                          children: []
                        },
                        {
                          text: "在敌方拥有宫殿时，敌方拥有以下无限不定期到达的增援部队：",
                          children: [
                            {
                              text: "三辆犀牛重型坦克，从地图中上部的小路刷出，在苏联主基地入口前集合后会搜寻并攻击玩家的载具。",
                              children: []
                            },
                            {
                              text: "一支由动员兵、防空步兵、磁爆步兵和喷火工兵组成的空降小队，降落点位于村庄的科技医院附近，攻击玩家的随机目标。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "玩家获得的幻影坦克援军额外增加两辆",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$20000",
                          children: []
                        },
                        {
                          text: "战术核弹攻击冷却时间：35分钟",
                          children: []
                        },
                        {
                          text: "敌方AI的进攻强度最高",
                          children: []
                        },
                        {
                          text: "在敌方拥有宫殿时，敌方拥有以下无限不定期到达的增援部队：",
                          children: [
                            {
                              text: "两队犀牛重型坦克，每队各三辆，从地图中上部的小路和右下角刷出，各队在苏联主基地入口前集合后会搜寻并攻击玩家的载具。",
                              children: []
                            },
                            {
                              text: "两支由动员兵、防空步兵、磁爆步兵和喷火工兵组成的空降小队，降落点分别位于村庄的科技医院附近和地图中下部的矿区，攻击玩家的随机目标。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "苏联主基地内的科技机械维修车间和科技钻油井初始归敌方所有。",
                          children: []
                        },
                        {
                          text: "任务开始过场时前来增援的火箭飞行兵小队归玩家盟友所有且数量减少一半。",
                          children: []
                        },
                        {
                          text: "地图右下方盟军基地的两座科技重机枪塔被移除。",
                          children: []
                        },
                        {
                          text: "地图上有额外两名敌方的辐射工兵防守。",
                          children: []
                        },
                        {
                          text: "取消了玩家接近地图中部村庄时会获得空投在农田上的四名盟军大兵和守卫大兵增援的设定。",
                          children: []
                        },
                        {
                          text: "取消了玩家在每占领一座老式雷达球后会获得一队由三名盟军大兵、三名守卫大兵、两名光棱攻城兵、两名海豹突击队、一名狙击手和一名军医组成的伞兵增援的设定。",
                          children: []
                        },
                        {
                          text: "玩家在通过苏联主基地旁的桥梁前往对面村庄时，敌方会在桥对面空投一名疯狂伊文试图炸毁桥梁。",
                          children: []
                        },
                        {
                          text: "玩家在占领除苏联主基地内老式雷达球外的其它雷达球后，不定时会有敌方的工程师空投在相应雷达球附近，尝试夺回被玩家占领的雷达球。",
                          children: [
                            {
                              text: "（持续至玩家触发敌方变卖建筑冲锋为止）",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "开局八分钟后，一辆敌方的斯大林之拳会从地图右下角进入战场，行驶至地图中部的农田上部署为前线战争工厂，这为敌方提供了一个新的出兵点。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A09B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "摧毁地图上所有的火炬后，会有两个钱箱生成于玩家基地附近。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本战役的英文名“Zero Signal”与重金属乐队“Fear Factory”于1995年发行的专辑《Demanufacture》中一首音乐的名字相同。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "所有的老式雷达球现在被标注为“老式盟军雷达球”",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "增加了用来提示老式雷达球数量的计数器",
                          children: []
                        },
                        {
                          text: "修复了苏联基地车能够建造的问题",
                          children: []
                        },
                        {
                          text: "麒麟坦克现在归为独立所属，颜色更改为棕色",
                          children: []
                        },
                        {
                          text: "所有的老式雷达球现在都会被围墙或沙袋保护",
                          children: []
                        },
                        {
                          text: "为右侧的悬崖增加了一条上坡路线",
                          children: []
                        },
                        {
                          text: "地图上方的苏联矿石精炼厂现在不再会在玩家尝试占领时被自动变卖",
                          children: []
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整。幻影坦克不再能建造，因为全局修改上其建造条件已经改变",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 10,
          name: "园丁",
          image: "File:Allied 10 TheGardener.png",
          summary: "在中国入侵日本之后，一些参与悖论计划的日本科学家与盟军失联。盟军部署了一支特别行动小组，以在中国军队之前找到金川工业科学家并保护他们安全撤离。",
          detailPage: {
            title: "园丁",
            url: "https://moapyr.miraheze.org/wiki/%E5%9B%AD%E4%B8%81"
          },
          infobox: {
            title: "园丁",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "零信号"
                  },
                  {
                    label: "下一个",
                    value: "险象环生"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "尔虞我诈"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "日本，京都，妙心寺"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n金川工业科学家经超时空传送成功抵达德国"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "太平洋阵线"
                  },
                  {
                    label: null,
                    value: "中国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "找到金川工业科学家并将他们安全传送至德国"
                  },
                  {
                    label: null,
                    value: "找到并抓获躲藏的金川工业科学家"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "长剑步兵装甲原型机\n一名技师\n一名守卫大兵"
                  },
                  {
                    label: null,
                    value: "基础中国军备\n部分缴获的太平洋阵线和美国军备\n女娲加农炮"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare & Ignotus"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在中国入侵日本之后，一些参与悖论计划的日本科学家与盟军失联。盟军部署了一支特别行动小组，以在中国军队之前找到金川工业科学家并保护他们安全撤离。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 园丁是同盟国联军第一幕中的第十个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我们抓住通讯设施重归安全的短暂时间重建了与太平洋阵线的通讯联系，获胜的机会依然是存在的。虽然波西米亚最终还是被苏联攻陷，但好在我们终于从西格弗里德那里获得了悖论计划的关键情报：这是为行将失去一切的人所准备的希望。在上一次世界大战之后，爱因斯坦认为干预时空连续性是极其危险且违背人道主义的。实验中出现的一个又一个牺牲者折磨着爱因斯坦的良心，于是他在临死前决定加密有关悖论计划的全部科研数据和资料。缺少如他一般的天才头脑的支持，悖论计划有可能永久尘封于历史中。但爱因斯坦和他的朋友知道，自由国度的军队或许将再一次需要超时空传送仪的帮助。"
                },
                {
                  type: "paragraph",
                  text: "爱因斯坦为超时空科技留下了线索，所以人们在必要时可以重新启动这些装置。现在，西格弗里德的命运科技在欧洲领导着这项研究。显然，在日本的太平洋阵线人员也参与了悖论计划的研究，他们的研发由金川工业领导。但不幸接踵而至，中国最终还是参战了，目前他们已经占领了日本的部分地区。若不是尤里的心灵技术已经将这个消息封锁了几个月，我们早就该得知这一情报。为了这一计划的完成，西格弗里德需要撤回这些科学家，因而他决定使用目前仍不稳定的下一代超时空传送仪进行一场赌博，尝试救出被困的科学家。根据科学家们传来的最后讯息，他们躲藏在京都的妙心寺之中。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 定位并救出金川工业科学家\n任务目标二： 将科学家带到指定地点进行撤离"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "这场行动再次证明了超时空传送仪的不可或缺。研究人员已经成功地到达德国。但是事情并不是一帆风顺的，意外还是发生了，超时空传送的实际目的地稍微偏离了...几英里。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "科学家们被安全传送到了德国境内，这使得盟军高层们都松了一口气。同时这也让盟军意识到超时空传送仪是一种不可或缺的强大武器，这次行动的顺利成功也是给盟军的将士们吃了一颗“定心丸”。然而一波未平一波又起，出于某些未知原因，超时空传送仪发生了故障，科学家们没有直接回到命运科技实验室，而是直接传送到了黑森林的战场上。而此时，苏俄与中国的部队正在对黑森林以及命运科技实验室发起猛攻。盟军指挥官和西格弗里德不得不再次披挂上阵，亲自护送科学家们安全抵达..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始时地图上总共分布有五个全体治疗工具箱、两个火力强化工具箱和两个护甲强化工具箱。",
                          children: []
                        },
                        {
                          text: "在地图右侧营地内解救的守卫大兵初始为精英级。",
                          children: []
                        },
                        {
                          text: "移除了解救守卫大兵后营地内出现的三名敌方盟军大兵追兵。",
                          children: []
                        },
                        {
                          text: "没有敌方的女娲加农炮巡逻。",
                          children: []
                        },
                        {
                          text: "所有机枪碉堡、哨戒机炮和定点炮台会被移除。",
                          children: []
                        },
                        {
                          text: "守卫地图右上角寺庙的四辆河童悬浮坦克会被移除。",
                          children: []
                        },
                        {
                          text: "敌方的步兵不会自动回复血量。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始时地图上总共分布有四个全体治疗工具箱、一个火力强化工具箱和一个护甲强化工具箱。",
                          children: []
                        },
                        {
                          text: "在地图右侧营地内解救的守卫大兵初始为老兵级。",
                          children: []
                        },
                        {
                          text: "在任务开局11分钟后，一辆敌方的女娲加农炮会从地图左上角的公路进入战场，它会沿预定路径巡逻，最后停靠在地图左下角的哨站。玩家会收到相应的文本提示。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始时地图上总共分布有一个火力强化工具箱和一个护甲强化工具箱。",
                          children: []
                        },
                        {
                          text: "玩家在解救出一座有军队营帐的寺庙内的科学家时，如果寺庙内的狗窝此时未被摧毁，会从中刷出四只敌方的军犬攻击玩家。",
                          children: []
                        },
                        {
                          text: "有几处埋有EMP地雷的雷区，玩家在接近雷区时会收到相应的文本提示。",
                          children: []
                        },
                        {
                          text: "在任务开始后，一辆敌方的女娲加农炮会从地图左上角的公路进入战场，它会沿预定路径巡逻，最后停靠在地图左下角的哨站。玩家会收到相应的文本提示。",
                          children: []
                        },
                        {
                          text: "左上角的寺庙外有两辆精英级女娲加农炮守卫，它们所在位置的视野会被揭露出来。",
                          children: []
                        },
                        {
                          text: "敌方的所有盟军载具会自动回复耐久度。",
                          children: []
                        },
                        {
                          text: "摧毁敌方的麒麟坦克或女娲加农炮将惊动中国部队，敌方会派遣一名精英级火箭飞行兵和一名精英级旋翼飞行兵攻击玩家，之后每两分钟重复派遣一次（会有相应文本提醒玩家应尽量避免摧毁中国部队的坦克）。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A10B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:GardenerNew1.png",
                      caption: "3.3.5版本中重制了地形的本任务截图"
                    },
                    {
                      file: "File:GardenerNew2.png",
                      caption: "3.3.5版本中重制了地形的本任务截图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "地图南部有一艘被大量EMP地雷保护的搁浅渔船，玩家找到并摧毁它后可以使用一次性的空降劫持者技能。本彩蛋与主线剧情无任何关联。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "为了完善背景设定，本关这台特殊的长剑步兵装甲在3.3.5版本中改名为“长剑原型机”。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本前，任务最开始的文本中会提到盟军的情报来自PSIA，它的汉字全称是“公安调查厅”，是现实中存在的日本反间谍情报机构。在3.3.5版本之后便只提到情报来自日本。这也许是为了尽量规避游戏内容与现实的关联而做出的改动。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务中长剑步兵装甲必须由一名驾驶员操作才能运作。这是长剑步兵装甲在3.0版本开发期间曾预定使用的机制，因为无法被AI运用而最终被废弃。",
                      children: []
                    },
                    {
                      text: "尽管本任务发生在日本，当地盟军却有部分使用斗牛犬轻型坦克、斯特瑞克步兵战车等美国军备。不过剧情上没有对此进行解释，可能是在心灵终结的背景中美国仍然在日本有部分驻军以对抗共产主义势力，另有一说是当地美军实际为美国覆灭后的流亡部队。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "部分任务文本有少量增改",
                          children: []
                        },
                        {
                          text: "通过彩蛋获得的劫持者现在不能用于窃取卡玛兹卡车",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "金川工业科学家现在可以被T键全选",
                          children: []
                        },
                        {
                          text: "优化了各所属方的颜色，包括将撤离的战斗要塞颜色改为绿色以对应险象环生任务",
                          children: []
                        },
                        {
                          text: "本任务中的长剑步兵装甲设定为原型机，现在初始为精英级，耐久度增加但速度降低",
                          children: []
                        },
                        {
                          text: "增加了一名被关押的工程师，救出后可以派遣其占领地图上的卫星侵入中心",
                          children: []
                        },
                        {
                          text: "由于科学家提示守卫大兵的长语音中错误提及到“没有被心灵控制”，该语音现在被改为文本提示",
                          children: []
                        },
                        {
                          text: "四名科学家现在分别得到了不同的IFV武器：医疗枪、光棱步枪、强力坦克炮和狙击步枪",
                          children: []
                        },
                        {
                          text: "技师和金川科学家的移动速度提升",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.3",
                      children: [
                        {
                          text: "将地图上的两种树改为了樱花树",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.1",
                      children: [
                        {
                          text: "维修起重机能正确发挥作用了",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，包括增加两个维修起重机和简化开头过场",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 11,
          name: "险象环生",
          image: "File:Allied 11 Paniccycle.png",
          summary: "在将参与悖论计划的日本科学家传送至德国的过程中发生了意外。盟军别无选择，只能护送科学家穿过被苏联占领的黑森林，前往命运科技实验室。",
          detailPage: {
            title: "险象环生",
            url: "https://moapyr.miraheze.org/wiki/%E9%99%A9%E8%B1%A1%E7%8E%AF%E7%94%9F"
          },
          infobox: {
            title: "险象环生",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "园丁"
                  },
                  {
                    label: "下一个",
                    value: "曙光"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "尔虞我诈"
                  },
                  {
                    label: "平行",
                    value: "无果之路"
                  },
                  {
                    label: "之后",
                    value: "铁血前线"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "德国，黑森林"
                  },
                  {
                    label: "结果",
                    value: "决定性的苏联惨胜\n包括超时空传送仪和命运科技实验室在内的黑森林基地被MIDAS洲际导弹夷为平地，盟军在黑森林的主力部队全灭\n命运科技和金川工业的相关人员成功撤离至英国\n盟军在欧洲大陆的战局已无力回天，被迫全线溃退"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "欧洲联盟"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n中国\n心灵部门"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "护送科学家到达命运科技实验室\n安全传送科学家和西格弗里德到达英国\n消灭苏联部队\n确保实验室和传送仪的安全"
                  },
                  {
                    label: null,
                    value: "拦截护送科学家的盟军小队\n阻止盟军的撤离行动\n摧毁命运科技实验室和超时空传送仪\n消灭盟军部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量欧盟军备\n西格弗里德\n西风火炮"
                  },
                  {
                    label: null,
                    value: "大量苏俄&中国军备\n部分心灵部门军备\n两辆天启坦克"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare & Ignotus"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在将参与悖论计划的日本科学家传送至德国的过程中发生了意外。盟军别无选择，只能护送科学家穿过被苏联占领的黑森林，前往命运科技实验室。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 险象环生是同盟国联军第一幕中的第十一个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尽管我们在日本的行动可以说是千钧一发，但到目前为止，这次行动可以说是成功的。而另一个好消息是：新组装的超时空传送仪能够正常运转，并且不再像他的前辈一样极端致命。但目前依旧有坏消息传来：苏俄和新加入的中国部队突破了波西米亚，夺取了通讯阵列并逼近了黑森林边缘。更令人不安的是，超时空传送设定的目的地本来是德国黑森林中的命运科技实验室，那里是西格弗里德科技产品的诞生地，然而超时空传送仪出现了一些故障，科学家们并没有如预定计划一般被传送到实验室中，而是在中苏联军的控制范围内；雪上加霜的是，籍由在波西米亚占领的通讯阵列，位于京都的中国部队可以迅速将这支小队的特征告知欧洲的中苏联军。不用说，这对于我们将会是一场噩梦。"
                },
                {
                  type: "paragraph",
                  text: "在盟军防线和试验性光棱塔的保护下，实验室本身的安全暂时无忧。但也因为如此，中苏联军的目标发生了变化：被传送过来的科学家成为了他们的首要目标。西格弗里德将亲自带领部队和一辆机动建设车，护送科学家们前往实验室，可以想象这任务会是多么艰巨：自由世界最顶尖的超时空科学家都聚集在这支前往实验室的小队当中，如果失去他们，就失去了赢下这场战争所有仅存的希望。盟军部队早已意识到自己的命运取决于此，他们会为你分散中苏联军的注意力，援护西格弗里德的部队或以其他方式保障他们的安全。在科学家们成功抵达实验室后，你需要迅速建立基地以保护它和超时空传送仪。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 护送金川工业科学家前往命运科技实验室\n任务目标二： 保护命运科技实验室和超时空传送仪\n任务目标三： 消灭苏联部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们被胜利蒙蔽了双眼，严重低估了苏联的核武器力量。现在我们已经失去了美丽的黑森林以及实验室。但是随着时间的推移，森林必将会复原。而现在，我们的科学家们已经安全地传送至英国。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "盟军完全没有预料到苏联的核打击突然降临。几乎就在盟军指挥官在黑森林奋战的同时，远在西伯利亚的苏联将军则在指挥部队保卫两台装载了MIDAS导弹的白杨M发射台——尤里之前提前预知到了盟军对格连吉克的偷袭计划，所以他提前将两颗MIDAS导弹撤离了出来，并用在了黑森林战役中。这次核打击直接导致盟军在黑森林的主力部队全灭。所幸，西格弗里德和其他科研人员都安全转移到了英国，虽然盟军遭受了重大损失，但好在还没有丧失一切。"
                },
                {
                  type: "paragraph",
                  text: "然而这场战斗终究还是以盟军的惨败告终，而惨败的结果便是盟军基本彻底丧失了欧洲大陆的控制权。没过多久，柏林被俄中联军攻破，德国沦陷。紧随其后的是荷兰，中国远征军部队突袭了阿姆斯特丹的海军基地，彻底断送了盟军在欧洲大陆上最后的大型有生力量。尽管盟军的一些间谍设法破坏了苏联新式的天启坦克，但这都无法阻止整个欧洲大陆被染上赤红。除去法国依旧有少量抵抗军部队在英勇奋战之外，欧洲大陆已经被苏联尽数占领。而他们接下来的目标，便是那独居一角的英伦三岛。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$50000",
                          children: []
                        },
                        {
                          text: "遭遇战阶段敌方AI的进攻强度较低，不会生产基洛夫飞艇攻击。",
                          children: []
                        },
                        {
                          text: "天启坦克将在玩家接管基地20分钟后从地图右上角进入战场攻击玩家。",
                          children: []
                        },
                        {
                          text: "地图上的大部分EMP地雷会被移除。",
                          children: []
                        },
                        {
                          text: "护送阶段途中遭遇的两辆飞毛腿导弹发射车会被移除。",
                          children: []
                        },
                        {
                          text: "玩家的初始部队中增加三辆骑士中型坦克。",
                          children: []
                        },
                        {
                          text: "一阶段护送沿路分布有三个全体治疗工具箱，且初始位置有一个升级工具箱。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "遭遇战阶段敌方AI的进攻强度中等",
                          children: []
                        },
                        {
                          text: "天启坦克将在玩家接管基地15分钟后从地图右上角进入战场攻击玩家。",
                          children: []
                        },
                        {
                          text: "护送阶段遭遇的敌方伏击部队较休闲难度更多。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$30000",
                          children: []
                        },
                        {
                          text: "遭遇战阶段敌方AI的进攻强度最高",
                          children: []
                        },
                        {
                          text: "天启坦克将在玩家接管基地10分钟后从地图右上角进入战场攻击玩家。",
                          children: []
                        },
                        {
                          text: "护送阶段遭遇的敌方伏击部队较其它两个难度更多，包括增加两名辐射工兵等。",
                          children: []
                        },
                        {
                          text: "苏俄和中国基地内各有一门科技重炮阵地。",
                          children: []
                        },
                        {
                          text: "地图中部盟军前哨站的两座定点炮台和一座机枪碉堡会被移除。",
                          children: []
                        },
                        {
                          text: "中国基地内的电磁脉冲控制站从护送阶段就会启用。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段开始后，中国和苏俄会各建造一座铁幕装置，并将其用于相应的攻击小队上。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段开始后，一辆苏俄敌方的斯大林之拳会从地图左上角进入战场，行驶至中国基地左侧的一片树林里部署为前线战争工厂。这为苏俄提供了一个新的出兵点。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A11B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Ss euroalliance.png",
                      caption: "3.0时期，使用了险象环生地图作为背景的欧洲联盟的“子阵营亮点”视频封面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "地图上有4辆幻影坦克隐藏在了各处的树丛中。玩家找到并选中任意一辆就可以获得选中的这辆幻影坦克的控制权。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.3.3版本的改动后，军医的IFV模式由维修载具变为了治疗步兵，而地图师又忘记给本任务的初始部队加上工程师，导致玩家在护送阶段中完全不能维修载具，难度直线上升。不过现在已经得到了修正。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本前，两座在文本中提及的前哨站都有自己的名字（“格拉迪尔”和“西撒”），但是在3.3.5版本后便只用“第一座”和“下一座”前哨站指代它们了。",
                      children: []
                    }
                  ]
                },
                {
                  type: "paragraph",
                  text: "本任务曾在3.3.4版本的翻新中出现了以下错误："
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "简单与中等难度下，为了支持盟友建造额外防御建筑这一触发，地图外有一座盟友的厄普西隆建造场，这座建造场的控制权会在完成任务一后会一并移交给玩家，导致玩家可以使用部分厄普西隆科技。",
                      children: []
                    },
                    {
                      text: "占领任意苏军基地后会发生能建造拉丁同盟作战实验室的情况，这和上述厄普西隆建造场使用的所属有关。",
                      children: []
                    },
                    {
                      text: "触发第一座前哨站遭到苏军袭击的动作脚本被误删，导致车队会没有任何理由莫名其妙地绕过这里。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务可以看作是红色警戒2盟军第十个任务海市蜃楼的复刻。不同于原任务，传送仪和实验室最后毁于洲际导弹打击。",
                      children: []
                    },
                    {
                      text: "在玩家接管基地一段时间后，苏俄会派出两辆天启坦克来袭击玩家的基地。这个对应致敬的也是原任务海市蜃楼中的场景。不过与原作不同是，原作任务敌军会在玩家建立间谍卫星后派出三辆天启坦克且无任何护送单位来袭击玩家，而在心灵终结中则是一些犀牛坦克护送两辆天启坦克来袭击玩家。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "介绍力场护盾的相关触发的生效条件被写作拥有机枪碉堡，而不是拥有防御指挥部。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "玩家基地增加一座空军指挥部和3辆执政官装甲步兵车",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "修复了奇怪的全局光照",
                          children: []
                        },
                        {
                          text: "修复了一系列科技树错乱的问题",
                          children: []
                        },
                        {
                          text: "命运科技的所属由深绿色替换为绿色",
                          children: []
                        },
                        {
                          text: "迫使护送部队改道的敌军部队现在会正常出现",
                          children: []
                        },
                        {
                          text: "将中国军队的超能力部队和克隆缸分别替换为根除者和工业工厂",
                          children: []
                        },
                        {
                          text: "地图上增加科技机械维修车间和科技医院各一座、两座油井和一座科技矿石精炼厂，并新增几处矿区",
                          children: []
                        },
                        {
                          text: "防御指挥部现在会提供西风机器人支援技能",
                          children: []
                        },
                        {
                          text: "中国现在不会使用壁垒杀手导弹支援技能",
                          children: []
                        },
                        {
                          text: "现在如果玩家在护送阶段太接近敌方基地，AI生产将提前开启",
                          children: []
                        },
                        {
                          text: "在获得基地后不久，苏联会派出三辆天启坦克进攻",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "中国部队由橙色变为茶色",
                          children: []
                        },
                        {
                          text: "狙击手在此任务中可以训练了",
                          children: []
                        },
                        {
                          text: "玩家初始部队中多了一名工程师以修复受损载具",
                          children: []
                        },
                        {
                          text: "中国在此任务将会使用壁垒杀手",
                          children: []
                        },
                        {
                          text: "为苏俄基地增加了一座空军基地",
                          children: []
                        },
                        {
                          text: "调整了初始资金：由30000/25000/20000变为40000/35000/30000（增加了10000）",
                          children: [
                            {
                              text: "但也制造出了大量bug",
                              children: []
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.3",
                      children: [
                        {
                          text: "由于军医IFV不再是维修模式，玩家在第一阶段完全无法维修载具，导致难度直线上升",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，比如将彗星墙改为科技混凝土墙",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 12,
          name: "曙光",
          image: "File:Allied 12 Sunlight.png",
          summary: "盟军建造了实验型短剑防御系统，这个系统能够在洲际导弹命中目标之前拦截并摧毁它。为了征服英国，苏联发动了大规模的进攻，企图摧毁短剑防御系统。",
          detailPage: {
            title: "曙光",
            url: "https://moapyr.miraheze.org/wiki/%E6%9B%99%E5%85%89"
          },
          infobox: {
            title: "曙光",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "险象环生"
                  },
                  {
                    label: "下一个",
                    value: "美人鱼"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "悔改之时"
                  },
                  {
                    label: "平行",
                    value: "战争狂人\n没落之地"
                  },
                  {
                    label: "之后",
                    value: "杀戮刑场"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年9月[1]"
                  },
                  {
                    label: "地点",
                    value: "英吉利海峡"
                  },
                  {
                    label: "结果",
                    value: "决定性的盟军胜利\n入侵英国的苏联部队被击退\n英国和爱尔兰岛免于陷落\n在金川工业科学家的帮助下，命运科技重启悖论工程\n第三次世界大战基本宣告结束"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "欧洲联盟"
                  },
                  {
                    label: null,
                    value: "苏维埃联盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "保护短剑防御系统\n防御英吉利海峡\n消灭苏联部队"
                  },
                  {
                    label: null,
                    value: "至少摧毁一座短剑防御系统以发动洲际导弹打击\n征服英国"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量欧盟军备\n西格弗里德\n西风火炮"
                  },
                  {
                    label: null,
                    value: "包括心灵部门军备在内的大量苏联军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare & Gigacore"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "盟军建造了实验型短剑防御系统，这个系统能够在洲际导弹命中目标之前拦截并摧毁它。为了征服英国，苏联发动了大规模的进攻，企图摧毁短剑防御系统。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动：曙光是同盟国联军第一幕中的第十二个任务，也是盟军在第一幕的结局任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我们已处在生死关头：在苏俄用MIDAS导弹摧毁黑森林之后，德国最终还是沦陷了，而法国也紧随其后，被共产国际的联合部队两面夹攻。不得不说，我们不轻信欧洲联盟的想法是正确的。我们从国内获悉，欧洲联盟和太平洋阵线在想法设法地占有我国的科技，例如墨丘利卫星网络，这种行为已经持续了很长时间了。你大多数的远征部队全力以赴地对抗共产国际，虽然没有成功摧毁剩余的两枚MIDAS弹头，但却成功揭露了它们的位置。在欧洲联盟也失去了对墨丘利激光的控制后，大批部队曾深入俄罗斯并试图孤注一掷地摧毁这两个发射台，但他们失败了，超时空传送仪也因为来源不明的EMP干扰而出现了故障。而现在，超时空传送仪和命运科技实验室已经化为废墟，我们更是机会渺茫。"
                },
                {
                  type: "paragraph",
                  text: "不过，我们还有最后一个机会。与悖论计划相关的科学家已被传送到了英国，苏俄本想使用MIDAS导弹一举摧毁伦敦以直接取胜，但是却被英国秘密研发却拒绝与我们共享的短剑防御系统所阻拦。这是一种洲际导弹拦截装置，其采用的激光技术甚至落后于我们。其最大的问题在于：尽管短剑系统能够拦截洲际导弹，但它的射程限制了自身的实战作用，因而只有多个短剑系统才能确保拦截的成功。如果其中一个单元被摧毁，苏俄的MIDAS导弹就足以突破防御网。为了生存而战斗吧！英国的最终保卫战正等着你！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 在苏联的进攻中保护短剑防御系统\n任务目标二： 消灭苏联部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们的奋勇抵抗阻止了苏联人摧毁我们最后的避难之处，至少目前如此。虽然我们在苏联的战争机器和心灵控制面前失去了很多很多，但我们终究活下来了，我们仍然保有机会。我们必将发动反击！",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "英吉利海峡战役以同盟国联军的绝对胜利而告终，在盟军指挥官的领导和关键时刻团结一致的盟军部队的共同努力下，苏维埃联盟进攻英国的计划破产，他们的进攻部队被近乎全歼，短剑防御系统也安全了。苏联就此放弃了对英国继续进攻的计划，至少暂时是这样。这一战也基本宣告了第三次世界大战的结束。"
                },
                {
                  type: "paragraph",
                  text: "虽然一路走来，盟军遭受了巨大的损失，但所幸他们依旧幸存了下来，其他各地的盟军部队也依旧在奋勇抵抗。盟军上下坚信——“有朝一日，我们必将反击”。而西格弗里德也就此与其他的科研人员们正式开启了悖论计划的研究，并希望悖论计划能帮助盟军扭转局势，反败为胜。"
                },
                {
                  type: "paragraph",
                  text: "两年之后的1984年9月1日，盟军的情报网络偶然发现苏联的几个重大据点和城市都遭到了不明的突然袭击，莫斯科、斯大林顿和卡萨布兰卡相继沦陷，苏联的统治开始逐渐崩解。盟军在这之前还发现，两年前在柏林战场上不幸被俘的特工谭雅就被关在华沙，借此机会，1984年9月5日，西格弗里德决定借助自己的新式研究，只身前往华沙营救这位传奇的王牌特工。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$60000",
                          children: []
                        },
                        {
                          text: "拉丁同盟舰队到达时间：14分钟",
                          children: []
                        },
                        {
                          text: "敌方AI的进攻强度较低，在任务开始4分钟后启动生产。",
                          children: []
                        },
                        {
                          text: "拉丁同盟舰队进攻规模和突袭玩家的伞兵数量较其它两个难度更小。",
                          children: []
                        },
                        {
                          text: "玩家所在岛屿右侧和地图左下角被拉丁同盟部队占据的岛屿上各有一个金钱工具箱。",
                          children: []
                        },
                        {
                          text: "玩家的初始部队中增加三艘企业航空母舰。",
                          children: []
                        },
                        {
                          text: "玩家所在岛屿上的科技机械维修车间和科技医院初始就归玩家所有。",
                          children: []
                        },
                        {
                          text: "地图右下苏联部队所在主岛屿上的大部分哨兵防空车会被移除。",
                          children: []
                        },
                        {
                          text: "海域中的所有水雷会被移除。",
                          children: []
                        },
                        {
                          text: "苏联所在主岛屿岸滩上的部分防御设施会被移除。",
                          children: []
                        },
                        {
                          text: "没有试图断电的破坏者。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$45000",
                          children: []
                        },
                        {
                          text: "拉丁同盟舰队到达时间：12分钟",
                          children: []
                        },
                        {
                          text: "敌方AI的进攻强度中等，在任务开始2分钟后启动生产。",
                          children: []
                        },
                        {
                          text: "玩家基地某座军队营帐内潜伏有一名敌方破坏者。他会在拉丁同盟舰队开始进攻后行动，尝试渗透玩家的电力设施。玩家可以通过摧毁或占据该军队营帐将其提前赶出来。",
                          children: []
                        },
                        {
                          text: "第一支拉丁同盟舰队到达后，会有一支由七架狐步舞者战机组成的编队轰炸玩家单位。",
                          children: []
                        },
                        {
                          text: "第一支拉丁同盟舰队到达约7分钟后，敌方会在三座短剑防御系统和玩家所在的四座岛屿分别空降四名疯狂伊文突袭。",
                          children: []
                        },
                        {
                          text: "在第二支拉丁同盟舰队到达2分钟后，如果此时苏俄电力充足且拥有铁幕装置，两艘库兹涅佐夫无畏舰会从地图右侧海域到达，附加铁幕后前去攻击地图右上侧的短剑防御系统。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$40000",
                          children: []
                        },
                        {
                          text: "拉丁同盟舰队到达时间：11分钟",
                          children: []
                        },
                        {
                          text: "敌方AI的进攻强度最高，在任务开始1分钟后启动生产。",
                          children: []
                        },
                        {
                          text: "中国部队拥有电磁脉冲控制站。",
                          children: []
                        },
                        {
                          text: "玩家基地某座军队营帐内潜伏有一名敌方破坏者。他会在拉丁同盟舰队开始进攻后行动，尝试渗透玩家的电力设施。玩家可以通过摧毁或占据该军队营帐将其提前赶出来。",
                          children: []
                        },
                        {
                          text: "第一支拉丁同盟舰队到达后，会有两支共十二架狐步舞者战机组成的编队先后到达轰炸玩家单位。",
                          children: []
                        },
                        {
                          text: "第一支拉丁同盟舰队到达约7分钟后，敌方会在三座短剑防御系统和玩家所在的四座岛屿分别空降四名疯狂伊文突袭。",
                          children: []
                        },
                        {
                          text: "在第二支拉丁同盟舰队到达2分钟后，如果此时苏俄电力充足且拥有铁幕装置，两艘库兹涅佐夫无畏舰会从地图右侧海域到达，附加铁幕后前去攻击地图右上侧的短剑防御系统。",
                          children: []
                        },
                        {
                          text: "左下角岛屿上的科技建筑维护中心和科技军事码头初始归拉丁同盟所有。",
                          children: []
                        },
                        {
                          text: "左下角拉丁同盟部队所在岛屿上的科技扩张前哨站被平民建筑物替代。",
                          children: []
                        },
                        {
                          text: "移除了基洛夫飞艇编队到达时玩家获得的六艘神盾巡洋舰增援。",
                          children: []
                        },
                        {
                          text: "增加七艘攻击地图中部短剑防御系统的基洛夫飞艇。",
                          children: []
                        },
                        {
                          text: "第二支拉丁同盟到达一段时间后，苏俄部队将建造核弹发射井并利用其攻击短剑防御系统。本任务中战术核弹攻击冷却时间为40分钟，可以一击摧毁短剑防御系统，敌方在全程只会瞄准同一座短剑防御系统使用核弹攻击。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A12B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Englishsummerrain.png",
                      caption: "内测版的战役图片"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "玩家所在的一侧陆地的最东部有一座损坏的小屋，修复并驻守它后，它旁边的悬崖下方会生成两个升级工具箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.0版本中，当一座短剑防御系统被摧毁后，苏联会发动一次洲际导弹打击，在数十秒后摧毁除苏联基地外的所有建筑和单位，之后任务失败。在3.3版本中短剑防御系统被摧毁后直接任务失败。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本以前的中等与终结难度下，沃尔科夫与契特卡伊会和拉丁同盟舰队到达前的伞兵一起到达，他们会被空降到地图最北方，靠近一座现科技重炮阵地的位置，并开始进攻玩家基地。这里有一个设定问题，此时的沃尔科夫和契特卡伊正在西藏摧毁心灵信标，所以二人出现在这里实际上是不合理的。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本之前，本任务有一个臭名昭著的情报错误的情节。情报称“苏联并没有向法国方面获得很多的空中支援”。但一段时间后，大批基洛夫飞艇会到达战场。而且玩家选择的游戏难度越高，苏联派出的基洛夫飞艇就越多，就连副官都不得不自嘲“我们的情报向来不可靠”。这个设定因极具欺骗性带来的不好的游戏体验而最终经过开发者商议被移除了。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "quote",
                  text: "你在苏联的主力舰队抵达之前就摧毁了他们的基地！干的漂亮，指挥官！",
                  attribution: "- 副官对敌方第一批主力舰队来之前就消灭苏军基地的夸奖"
                },
                {
                  type: "quote",
                  text: "你在苏联的第二批舰队抵达之前就摧毁了他们的基地！真是厉害！",
                  attribution: "- 副官对敌方第二批主力舰队来之前就消灭苏军基地的夸奖"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "玩家如果能在拉丁同盟或苏俄舰队抵达之前就歼灭所有对岸敌军部队完成任务的话，便会触发上述两句对应的隐藏的文本。但从任务可行性角度考虑，和前一句文本使用常规的游戏方式基本不可能触发成功。",
                      children: []
                    },
                    {
                      text: "英国本土滩头的科技重炮阵地可能是致敬了红色警戒3盟军第一个战役的布莱顿海滩炮台。尽管和红色警戒3比起来，这里的科技重炮阵地作用十分有限。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "由于本关的西风火炮需要对西风信标强制攻击才能进行超远程打击，而协助玩家的西风火炮不会强制攻击西风信标，因此这些西风火炮形同虚设。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "玩家基地增加一座战争工厂",
                          children: []
                        },
                        {
                          text: "增加了协助轰炸玩家放置的西风机器人的友军西风火炮",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "移除了盟军情报员成名名场景",
                          children: []
                        },
                        {
                          text: "修正了奇怪的全局光照",
                          children: []
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "拉丁同盟部队现在有完整的生产设施且会出兵进攻",
                          children: []
                        },
                        {
                          text: "苏俄和中国部队现在也拥有科技机场",
                          children: []
                        },
                        {
                          text: "修正了之前由于注册名错误导致辐射根除者无法正常出现的问题",
                          children: []
                        },
                        {
                          text: "加入了两条之前未被采用的开局过场文本",
                          children: []
                        },
                        {
                          text: "修正了介绍冥卫坦克的相关触发",
                          children: []
                        },
                        {
                          text: "现在在战列舰增援到达前玩家无法建造战列舰，且战列舰入场后会播放一句独立语音",
                          children: []
                        },
                        {
                          text: "地图左下角的猎狼犬直升机替换为劫掠者武装直升机",
                          children: []
                        },
                        {
                          text: "将任务中错误出场的犰狳重型载具全部替换为破坏神载具",
                          children: []
                        },
                        {
                          text: "中国部队的所属色由棕色改为深棕色",
                          children: []
                        },
                        {
                          text: "修正了一支敌方小队中成员错误的问题",
                          children: []
                        },
                        {
                          text: "核弹发射井现在归苏俄所有",
                          children: []
                        },
                        {
                          text: "将可修复使用的五座巨炮替换为火力更强、射程更远且能为玩家节省更多电力的科技重炮阵地",
                          children: []
                        },
                        {
                          text: "解锁了狙击手、西风火炮和巨炮的建造权，防御指挥部现在会提供西风机器人支援技能",
                          children: []
                        },
                        {
                          text: "现在每座短剑防御系统初始有围墙保护",
                          children: []
                        },
                        {
                          text: "移除了沃尔科夫和契特卡伊在本任务中的错误出场",
                          children: []
                        },
                        {
                          text: "移除了中国和拉丁同盟的心灵部门科技",
                          children: []
                        },
                        {
                          text: "玩家所在岛屿增加几处小型矿区和科技机械维修车间和科技医院各一座",
                          children: []
                        },
                        {
                          text: "中国部队不再会使用壁垒杀手导弹支援技能",
                          children: []
                        },
                        {
                          text: "西格弗里德现在会在本任务中登场支援玩家",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "引用资料",
              blocks: [
                {
                  type: "references",
                  items: [
                    "任务开头显示的文字：“苏联仅仅用了六个月就把我们逼到了这种状况：美国沦为废墟， 我们也被迫撤离至英国。”"
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        }
      ]
    },
    {
      name: "苏维埃联盟",
      description: null,
      missions: [
        {
          order: 1,
          name: "血色蔓延",
          image: "File:Soviet 01 Bleedred.png",
          summary: "战火再次点燃，苏联对美国的入侵行动终于开始了，纽约将会是第一个目标。苏俄军队试图通过摧毁自由女神像来粉碎美国的士气，并以纽约为跳板深入美国内陆。",
          detailPage: {
            title: "血色蔓延",
            url: "https://moapyr.miraheze.org/wiki/%E8%A1%80%E8%89%B2%E8%94%93%E5%BB%B6"
          },
          infobox: {
            title: "血色蔓延",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "原型（前传）"
                  },
                  {
                    label: "下一个",
                    value: "金门之战"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "和平守护者"
                  },
                  {
                    label: "平行",
                    value: "赤色黎明"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年3月8日"
                  },
                  {
                    label: "地点",
                    value: "美国，纽约市"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n成功占领纽约市，并为之后在纽约市建立心灵信标打下基础\n苏俄英雄鲍里斯牺牲"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "美利坚合众国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁自由女神像\n维修桥梁\n消灭盟军部队"
                  },
                  {
                    label: null,
                    value: "保护城市并击退苏联侵略者"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规苏俄军备\n鲍里斯"
                  },
                  {
                    label: null,
                    value: "常规美国军备\n谭雅"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "RP"
                  },
                  {
                    label: "触发",
                    value: "RP"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "战火再次点燃，苏联对美国的入侵行动终于开始了，纽约将会是第一个目标。苏俄军队试图通过摧毁自由女神像来粉碎美国的士气，并以纽约为跳板深入美国内陆。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 血色蔓延是苏维埃联盟第一幕中的首个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "你好，同志！我们期待已久的战争终于开始了！解放世界的重任将落在我们肩上，在革命结束之后，全世界都将成为无产阶级的同志，如兄弟一般团结在一起！我们决定不惜一切代价，将大量部队经海路送往美国，同时攻击美国东西两侧。我们在拉丁美洲的同志将从南方进军，他们除了支援我们登陆以外，还将辅助我们掌控美国。你在军事学院的表现十分优异，而这也为你带来了一个考验：你将成为第一批袭击美国的指挥官，并直接指挥纽约的登陆作战。这个任务虽然并不是最优先的行动，但这并不能否定它的重要性。你的首要任务就是粉碎美军的士气，摧毁他们虚伪的自由女神像。我们将会在那里树立一个属于共产主义的真正的纪念碑！"
                },
                {
                  type: "paragraph",
                  text: "因为雕像的位置临近我们的下一个目标，所以在完成了第一个任务之后，你必须做好迎接我们后续进攻部队的准备，这样他们才能不受阻碍地出入这座城市。美军前哨站保护着桥梁，必须摧毁这些前哨站。如果美军摧毁了桥梁，那么你就必须修复它，并且保障另一侧桥梁的安全。在我军开始进入城市之后，立刻加入战场并消灭所有美军部队。这个任务的确有着不低的难度，但最高指挥部依然愿意相信你的能力。因此，苏联的战斗英雄：鲍里斯将抵达战场，并听从你的指示。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁自由女神像\n任务目标二： 摧毁盟军前哨站以保卫桥梁\n任务目标三： 消灭盟军部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "你迅速而果断地取得了胜利，我们已在城市里建立了大型的据点。至于鲍里斯，他的牺牲不会白费，因为我们已深入美国领土。我们必须攻占更多的土地来巩固现有的根据地。继续前进！",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "尽管鲍里斯牺牲了，但占领纽约无疑是为整个美国战场的苏联部队打响了胜利的第一枪，大大鼓舞了苏联的士气。同时，苏联部队在心灵部门的协助下开始在纽约建立据点，并随后树立起了一种神秘的武器——心灵信标。而这个装置也将会影响整个战争乃至未来发展的走向。"
                },
                {
                  type: "paragraph",
                  text: "对于将军同志来说，他则要带领部队继续征服美国的征途。很快他就带领部队前往西海岸城市旧金山继续战斗。"
                },
                {
                  type: "paragraph",
                  text: "不过令所有的苏联高层人士没想到的是，鲍里斯在这之后的三年后“还活着”。只不过再次遇到将军同志的他的部队时，是以敌人的方式再次见面..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$30000",
                          children: []
                        },
                        {
                          text: "美军的反击强度最低",
                          children: []
                        },
                        {
                          text: "任务目标二阶段我方初始军队最多",
                          children: []
                        },
                        {
                          text: "玩家在二阶段途中遭遇的伏击数量减少",
                          children: []
                        },
                        {
                          text: "敌军的守军里没有艾布拉姆斯坦克",
                          children: []
                        },
                        {
                          text: "敌军驻军和巡逻队的数量最少，没有战鹰直升机巡逻",
                          children: []
                        },
                        {
                          text: "任务二阶段两条路线上各增加一个全体治疗工具箱",
                          children: []
                        },
                        {
                          text: "玩家接管基地后的遭遇战阶段，谭雅不会参与进攻",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$20000",
                          children: []
                        },
                        {
                          text: "较休闲难度下美军的反击强度有所提高",
                          children: []
                        },
                        {
                          text: "较休闲难度下任务目标二阶段我方初始军队有所减少",
                          children: []
                        },
                        {
                          text: "较休闲难度下敌军驻军和巡逻队的数量有所增加",
                          children: []
                        },
                        {
                          text: "当玩家接管基地后，敌军会启用基地内的科技机场",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$15000",
                          children: []
                        },
                        {
                          text: "美军的反击强度最高",
                          children: []
                        },
                        {
                          text: "盟军基地增加一座巨炮守卫",
                          children: []
                        },
                        {
                          text: "敌军驻军和巡逻队的数量最多",
                          children: []
                        },
                        {
                          text: "任务目标二阶段，左路只有鲍里斯一人归玩家控制",
                          children: []
                        },
                        {
                          text: "当玩家通过三座桥梁时都会遭遇敌方步兵小队伏击",
                          children: []
                        },
                        {
                          text: "当玩家接管基地后，敌军会启用基地内的科技机场",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S01B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Ss russia.png",
                      caption: "3.0时期，使用了血色蔓延地图作为背景的苏俄的“子阵营亮点”视频封面"
                    },
                    {
                      file: "File:BleedRedNew1.jpg",
                      caption: "3.3.5版本中重置了地形的本任务截图"
                    },
                    {
                      file: "File:BleedRedNew2.jpg",
                      caption: "3.3.5版本中重置了地形的本任务截图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "地图上有两处孤岛，岛上各停有一辆白色加长轿车，使用基洛夫飞艇摧毁它们后会各获得一个金钱工具箱。不过由于玩家此时尚未解锁任何两栖运输载具和步兵，玩家只能使用军犬拾取该工具箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "与赤色黎明性质相似，本任务是红色警戒2中盟军战役第一个任务孤独守卫的反向复刻任务。",
                      children: []
                    },
                    {
                      text: "作为对原版任务的致敬，本任务中将基地控制权移交给玩家前，美军会使用风暴之子战机摧毁友军的V2火箭发射车。不过在剧情上，这些风暴之子战机都是原型机，没有装备激光武器。",
                      children: []
                    },
                    {
                      text: "为了引入苏俄阵营的新英雄，鲍里斯（原尤里的复仇中的苏联英雄）在本关一定会牺牲。即使鲍里斯没有被敌方单位杀死，他也必定会在盟军失去所有生产建筑时突然毒发身亡，死亡动画与被毒素武器杀死时的相同，还会产生毒素云。具体原因和内幕请看词条：鲍里斯与逃出生天战役。",
                      children: []
                    },
                    {
                      text: "本任务载入界面标记的位置有些不准确，这个位置在美国东北的康涅狄格州。纽约市的实际位置在该位置的西边。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "美化了主基地的苏联标志地形元素",
                          children: []
                        },
                        {
                          text: "更改了鲍里斯出场时播放的语音",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形并加入了大量新地表元素。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+$9000，终结难度下-$4000",
                          children: []
                        },
                        {
                          text: "对AI和任务流程进行了一定调整。",
                          children: []
                        },
                        {
                          text: "对地图建筑进行了调整与改动",
                          children: []
                        },
                        {
                          text: "由于科技树的改动，玩家基地加入战地情报局，解锁磁爆步兵、喷火工兵和战斗碉堡的建造权",
                          children: []
                        },
                        {
                          text: "谭雅会尝试进攻苏联基地，对应RA2盟1",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "为友军AI添加了辐射工兵作为最后的援军",
                          children: []
                        },
                        {
                          text: "添加了一条有关东边桥梁陷阱的警告文本",
                          children: []
                        },
                        {
                          text: "调整了初始资金：由16000/15000/14000变为21000/20000/19000（增加了5000）",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.3",
                      children: [
                        {
                          text: "将一座盟军矿石精炼厂替换为了科技矿石精炼厂",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "受坦克杀手被移除的全局修改影响，本任务的所有坦克杀手也全部消失",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.1",
                      children: [
                        {
                          text: "玩家在占领美国基地后不能再建造墨丘利卫星系统终端了",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 2,
          name: "金门之战",
          image: "File:Soviet 02 Goldengate.png",
          summary: "苏联从四面八方向旧金山发动袭击，以此来削弱美国海军。心灵部门要求抹去恶魔岛上的防空设施，以便他们开展工作。",
          detailPage: {
            title: "金门之战",
            url: "https://moapyr.miraheze.org/wiki/%E9%87%91%E9%97%A8%E4%B9%8B%E6%88%98"
          },
          infobox: {
            title: "金门之战",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "血色蔓延"
                  },
                  {
                    label: "下一个",
                    value: "生日快乐"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "针尖麦芒"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "美国，加利福尼亚州，旧金山"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n摧毁了旧金山的美国基地\n心灵部门开始了他们在恶魔岛上的工作"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "美利坚合众国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁美国在旧金山的基地\n协助心灵部门开展基因研究"
                  },
                  {
                    label: null,
                    value: "保护城市并击退苏联侵略者"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规苏俄军备\n大部分苏联海军"
                  },
                  {
                    label: null,
                    value: "常规美国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "苏联从四面八方向旧金山发动袭击，以此来削弱美国海军。心灵部门要求抹去恶魔岛上的防空设施，以便他们开展工作。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 金门之战是苏维埃联盟第一幕中的第二个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "祝贺你首战告捷，同志！攻占纽约的速度远快于我们的预期，而你对此功不可没。正因如此，最高指挥部决定调整我们的任务，现在我们将要进行海军作战。苏联正在进攻旧金山，但在主力部队登陆前需要先做好万全准备。美国太平洋舰队的力量十分强大，但幸运的是他们位于远离美国本土的基地。但尽管如此，本土的美国海军也并非一无是处，美国加利福尼亚舰队以及海岸警备部队驻守在这里。最高指挥部认为如果不能将他们全部消灭，就会威胁到主力部队的登陆。同时，你还需要处理掉美军的位于海岸线的巨炮，它们强大的火力哪怕是对于像库兹涅佐夫无畏舰这样的舰船来说都是巨大的威胁。由于我们远东舰队的舰艇数量不及大西洋舰队，在此处损失舰船的影响将比在纽约大得多，所以要尽量减少损失。"
                },
                {
                  type: "paragraph",
                  text: "在摧毁美军的海岸防线和海军部队之后，指挥一小支部队登陆。顾问建议你，指挥库兹涅佐夫无畏舰时不要把美军基地破坏的太严重，因为你的登陆部队并没有机动建设车。另外，我们接受到了一份来自神秘的心灵部门的领导：尤里同志的请求。他希望你扫除恶魔岛所有的防空设施，他们需要在那里完成一些任务，所以他们必须空降到恶魔岛。一般而言，尤里并不会把分内的工作交给其他人，但他信任你的能力。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁盟军的海军和巨炮\n任务目标二： 摧毁恶魔岛上的盟军防空设施\n任务目标三： 消灭盟军部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "尤里赞扬了你的成功。我们在毁坏的基地中发现了通信记录，其表明美国总统在德克萨斯州。这是一个难得的机会，我们要取下雄鹰的首级！而你则被光荣地授予了这项袭击任务。",
                  attribution: "- 战场报告"
                },
                {
                  type: "paragraph",
                  text: "随着旧金山被苏联拿下，苏联进一步将美国逐渐掌控在了自己的手中。而他们又在当地的基地的通信记录里发现了美国总统杜根的藏身之处。很快，一场针对美国总统的刺杀行动即将展开。"
                },
                {
                  type: "paragraph",
                  text: "至于登陆恶魔岛的心灵部门，他们则在岛上秘密进行了非人道的人体基因实验。而实验成果直到两年后才会在西班牙进行实战检验..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "美军进攻力度最低",
                          children: []
                        },
                        {
                          text: "移除了部分敌方防御设施",
                          children: []
                        },
                        {
                          text: "玩家在各阶段获得的援军数量最多",
                          children: []
                        },
                        {
                          text: "美军海军、驻军以及巡逻队数量最少",
                          children: []
                        },
                        {
                          text: "玩家开局拥有的海军中有三个维修无人机",
                          children: []
                        },
                        {
                          text: "盟军基地内的所有艾布拉姆斯坦克被移除",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$15000",
                          children: []
                        },
                        {
                          text: "玩家在各阶段获得的援军数量中等",
                          children: []
                        },
                        {
                          text: "较休闲难度下美军进攻力度有所增加",
                          children: []
                        },
                        {
                          text: "美军海军、驻军以及巡逻队数量有所增加",
                          children: []
                        },
                        {
                          text: "玩家开局拥有的海军中有两个维修无人机",
                          children: []
                        },
                        {
                          text: "在消灭盟军海军后，敌方AI将开始生产出兵",
                          children: []
                        },
                        {
                          text: "盟军的驻军会大量增加，并且进入部分区域后会有盟军的伞兵空投",
                          children: []
                        },
                        {
                          text: "当玩家占领两座盟军基地内的兵营、战争工厂或矿厂后，会定期有盟军的运输船运送敌军发起进攻",
                          children: []
                        },
                        {
                          text: "盟军基地内的所有艾布拉姆斯坦克被移除",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$10000",
                          children: []
                        },
                        {
                          text: "美军进攻力度最高",
                          children: []
                        },
                        {
                          text: "玩家在各阶段获得的援军数量最少",
                          children: []
                        },
                        {
                          text: "美军海军、驻军以及巡逻队数量最多",
                          children: []
                        },
                        {
                          text: "美军海军有航空母舰驻守",
                          children: []
                        },
                        {
                          text: "玩家开局拥有的海军中只有一个维修无人机",
                          children: []
                        },
                        {
                          text: "在消灭盟军海军后，敌方AI将开始生产出兵",
                          children: []
                        },
                        {
                          text: "较普通难度下进入更多区域后会有盟军的伞兵空投",
                          children: []
                        },
                        {
                          text: "当玩家占领两座盟军基地内的兵营、战争工厂或矿厂后，会有更多盟军的运输船运送敌军发起进攻",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S02B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "派兵驻扎地图右上角小岛处的救生员休息亭可以获得一个金钱工具箱。",
                          children: []
                        },
                        {
                          text: "金门大桥两处的陆地区域上各有一座可以摧毁的豪宅，摧毁后可以获得金钱工具箱（任务执行期间有明显的提示）。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在以前的任务简报中提到，守卫海岸线的除了巨炮，还有已被间谍破坏的大型激光炮。但任务中从来没有与“大型激光炮”相关的建筑或单位，3.3.5版本后更是直接删除了相关文本。",
                      children: []
                    },
                    {
                      text: "在以前的版本里，本关会出现尤里本人的语音指示。这些语音并非来自于原版游戏，而是由配音演员De'Lante Capers录制完成的。可能是由于这些语音并没有完全匹配尤里在原版游戏中的声线，这些语音在3.3.5版本中被移除了。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务是对尤里的复仇中苏联战役的第一个任务时空转移的复刻。本任务也使用了盟军战役的第一个任务光阴似箭的部分地形。不过在原任务中，尤里在恶魔岛上部署的是心灵支配仪，且同时与盟军和苏联敌对。双方指挥官也需要分别使用时间机器回到过去并摧毁心灵支配仪；而在本任务中，尤里尚是苏俄的顾问，玩家需要帮助心灵部门摧毁旧金山的美国基地以便他们利用囚犯展开研究。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "进一步美化了地形",
                          children: []
                        },
                        {
                          text: "休闲难度下，玩家不会收到对应的在本难度下移除的驱逐舰增援警告",
                          children: []
                        },
                        {
                          text: "部分任务文本有少量改写",
                          children: []
                        },
                        {
                          text: "锁定了千里马运输直升机和火箭飞行兵",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形并加入了大量新地表元素。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "增加了循环任务提示",
                          children: []
                        },
                        {
                          text: "对敌我单位和建筑进行了一定的调整。",
                          children: []
                        },
                        {
                          text: "任务目标一要摧毁的目标现在归为一个所属，且摧毁船坞后该所属的单位会冲锋",
                          children: []
                        },
                        {
                          text: "现在任务开场的基洛夫飞艇坠毁后会摧毁整座桥梁",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+10000，终结难度下-5000",
                          children: []
                        },
                        {
                          text: "破坏神载具和喷火兵现在使用白磷火",
                          children: []
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "增加一个秘密彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 3,
          name: "生日快乐",
          image: "File:Soviet 03 Happybirthday.png",
          summary: "为了破坏盟军的指挥系统，罗曼诺夫的首席顾问尤里要求刺杀美国总统。拉丁同盟的军队正在向阿拉莫要塞前进，狙击手莫拉莱斯上校已做好了刺杀的准备。",
          detailPage: {
            title: "生日快乐",
            url: "https://moapyr.miraheze.org/wiki/%E7%94%9F%E6%97%A5%E5%BF%AB%E4%B9%90"
          },
          infobox: {
            title: "生日快乐",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "金门之战"
                  },
                  {
                    label: "下一个",
                    value: "副作用"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "天堂与地狱"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "美国，德克萨斯州，圣安东尼奥"
                  },
                  {
                    label: "结果",
                    value: "决定性的苏联胜利\n圣安东尼奥的盟军被击败\n阿拉莫要塞被摧毁\n美国总统迈克尔·杜根被刺杀\n美国士气溃散"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "拉丁同盟"
                  },
                  {
                    label: null,
                    value: "美利坚合众国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "建造雷达站以获得情报和联络莫拉莱斯\n在莫拉莱斯前往指定地点后摧毁阿拉莫要塞\n刺杀美国总统\n消灭圣安东尼奥的盟军部队\n确保莫拉莱斯存活"
                  },
                  {
                    label: null,
                    value: "击退拉丁同盟入侵者\n保护并让总统安全撤离"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规拉丁同盟军备\n莫拉莱斯\n布拉提诺火箭车"
                  },
                  {
                    label: null,
                    value: "常规美国军备\n镇暴部队\n艾布拉姆斯坦克"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "为了破坏盟军的指挥系统，罗曼诺夫的首席顾问尤里要求刺杀美国总统。拉丁同盟的军队正在向阿拉莫要塞前进，狙击手莫拉莱斯上校已做好了刺杀的准备。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 生日快乐是苏维埃联盟第一幕中的第三个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "对美国的入侵仍在继续。无论什么困难都无法阻止我们前进的步伐。不过，我们面前的处境并不太顺利：美军依旧牢牢守卫着华盛顿，而且已经收复了佛罗里达的海军基地。此外，最高指挥部没有预料到：内陆才是美国工业的心脏地带，现在美军正以惊人的速度生产军备。而几天内，美国的第一批志愿军就训练完毕了。与此同时，拉丁同盟前期进攻的失败也让局势变得更加严峻。可以说，要不是因为美国海外部队在十年前撤离俄罗斯后放松了戒备的话，我们将会陷入更加困难的境地。"
                },
                {
                  type: "paragraph",
                  text: "不过，我们依旧手握王牌。情报指出，美国总统杜根正藏身在德克萨斯州，并在阿拉莫要塞建造了基地。在美军在阿拉莫要塞布置好防御之后，拉丁同盟终于突破了美军的防线并攻入了城市，这也给了我们一个一举击溃敌军的机会。来自古巴的暗杀突击队队员：莫拉莱斯也参与了此次的进攻。你的任务显而易见：刺杀美国总统。莫拉莱斯请求你协助并指示他抵达狙击位置，然后他将会完成剩下的工作。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 肃清基地建设所需的区域\n任务目标二： 建造雷达站以获得情报和联络莫拉莱斯\n任务目标三： 让莫拉莱斯前往指定地点\n任务目标四： 当莫拉莱斯到位后，摧毁阿拉莫要塞\n任务目标五： 杀死总统\n任务目标六： 消灭圣安东尼奥的盟军部队\n任务目标七： 莫拉莱斯必须存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "伴随着美国总统之死，美军陷入了混乱，在俄罗斯母亲的大军面前毫无还手之力。然而，他们在太平洋的盟友已经派出了一支海军部队，正在接近我国东部领土。",
                  attribution: "- 战后简报"
                },
                {
                  type: "paragraph",
                  text: "杜根总统被刺杀后，美国的士气急剧下降。而且由于失去了总统的调动指挥，美军的信息交流也不再通畅。拉丁同盟借此机会继续推进，圣安东尼奥也被苏联收入囊中。尽管之后美军派遣了一支小队前往墨西哥摧毁了拉丁同盟的白磷工厂，但效果杯水车薪，依旧无法阻止苏联在美国内陆的推进。"
                },
                {
                  type: "paragraph",
                  text: "然而不久之后，太平洋阵线的舰队突然向滨海边疆区进发，他们的目标直指海参崴，这完全出乎最高指挥部的意料。苏俄原本联系了中国盟友进行协助，但中国部队却没能及时响应。为了确保远东地区的安全，将军同志被紧急调回海参崴进行协防。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $35000",
                          children: []
                        },
                        {
                          text: "美军进攻力度最低",
                          children: []
                        },
                        {
                          text: "莫拉莱斯线上增加两个医疗工具箱",
                          children: []
                        },
                        {
                          text: "玩家初始位置增加一个护甲强化工具箱",
                          children: []
                        },
                        {
                          text: "移除了守卫右下方盟军空军指挥部的巨炮",
                          children: []
                        },
                        {
                          text: "守卫阿拉莫要塞的四座科技重机枪塔会被移除",
                          children: []
                        },
                        {
                          text: "移除了莫拉莱斯线上途中遭遇的大部分敌军单位、所有敌方防御设施和援军",
                          children: []
                        },
                        {
                          text: "移除了大量美军驻军和巡逻队，并额外移除了大量驻守建筑的步兵小队",
                          children: []
                        },
                        {
                          text: "敌方空降部队和空降猎犬小队支援技能冷却时间分别延长至8分钟和10分钟",
                          children: []
                        },
                        {
                          text: "当莫拉莱斯抵达狙击地点且右下盟军空军指挥部被摧毁后，会获得四辆装载着喷火工兵的破坏神载具的支援",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金:$20000",
                          children: []
                        },
                        {
                          text: "莫拉莱斯的防御倍率会变为0.8倍，等效耐久度为480",
                          children: []
                        },
                        {
                          text: "较休闲难度下美军进攻力度有所提高",
                          children: []
                        },
                        {
                          text: "当莫拉莱斯抵达狙击地点且右下盟军空军指挥部被摧毁后，会获得四辆装载着喷火工兵的破坏神载具的支援",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金:$15000",
                          children: []
                        },
                        {
                          text: "美军进攻力度最高，会尝试训练镇暴部队进攻",
                          children: []
                        },
                        {
                          text: "莫拉莱斯的防御倍率会变为0.64倍，等效耐久度为384",
                          children: []
                        },
                        {
                          text: "莫拉莱斯到达狙击点后玩家获得的援军数量减少",
                          children: []
                        },
                        {
                          text: "移除了摧毁盟军空军指挥部后获得的自爆吉普车增援",
                          children: []
                        },
                        {
                          text: "在莫拉莱斯线上，会有部分躲藏在树后极难发现的盟军军犬和海豹突击队",
                          children: []
                        },
                        {
                          text: "较普通难度下，基地部署一段时间后，盟军还有额外的两波空军援军",
                          children: []
                        },
                        {
                          text: "在右下盟军空军指挥部未被摧毁的情况下，每过一段时间都会有盟军的空军援军出现",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S03B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "地图北部的立交桥附近有一辆卡车，摧毁后可以获得升级工具箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务是对红色警戒2中的苏联战役的第九个任务狐狸与猎犬的复刻。两者的发生地点都在圣安东尼奥，目标都是杜根总统。不同的是，原任务中是心灵控制他，本任务中则是杀死他。",
                      children: [
                        {
                          text: "值得一提的是，原版游戏中存在着一些对应原任务的废弃副官语音和战役台词，以及一个废弃版任务地图；从这些内容可以推断出原任务最开始设计的任务流程大致为在杜根总统撤离到指定地点前控制他。相比现在的狐狸与猎犬的任务流程，废案版的流程显然更接近本任务一些。",
                          children: []
                        },
                        {
                          text: "2.0版本中厄普西隆战役第四个任务猎犬与狐狸（The Hound and the Fox）也是对狐狸与猎犬的复刻。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "在建造矿石精炼厂后玩家会收到提示说\"采矿车驾驶员一般不会被告知任务细节\"，然而四阵营采矿车在设定上均为无人驾驶的遥控载具；不过，苏联的武装采矿车确实是唯一一个带有驾驶舱结构的矿车。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在杜根总统在北方的撤离机场等待时，一旦他开始向直升机走去，那么即使他在前往直升机的路程中被狙杀，直升机仍然会在一段时间后离开机场。虽然杜根总统此时已经死亡，也会提示任务目标完成的相关文本，但如果未载有杜根总统的直升机成功撤离，任务也将直接失败。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "进一步美化了部分区域的地形",
                          children: []
                        },
                        {
                          text: "增加了对莫拉莱斯作战功能的简短介绍",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "进一步美化了地形。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "右上角的敌军由深绿色变为深蓝色",
                          children: []
                        },
                        {
                          text: "对地图上的建筑进行了调整。",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+10000",
                          children: []
                        },
                        {
                          text: "由于全局科技树调整，任务目标一需要建造的建筑改为雷达站，解锁了疯狂伊文的训练权",
                          children: []
                        },
                        {
                          text: "由于全局科技树中加入了雷达站，玩家现在可以使用侦察机",
                          children: []
                        },
                        {
                          text: "增加一个秘密彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "莫拉莱斯所在区域将在建造战地情报局后才会被揭示",
                          children: []
                        },
                        {
                          text: "大幅优化了地形细节",
                          children: []
                        },
                        {
                          text: "增加了一支布拉提诺增援",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.1",
                      children: [
                        {
                          text: "莫拉莱斯不会遭到美国空军单位攻击了",
                          children: []
                        },
                        {
                          text: "增加了初始雷达",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 4,
          name: "副作用",
          image: "File:Soviet 04 Sideeffect.png",
          summary: "太平洋阵线突袭了海参崴。由于中国友军的反应太慢，苏俄被迫使用东部沿海的少量军队来保卫祖国。",
          detailPage: {
            title: "副作用",
            url: "https://moapyr.miraheze.org/wiki/%E5%89%AF%E4%BD%9C%E7%94%A8"
          },
          infobox: {
            title: "副作用",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "生日快乐"
                  },
                  {
                    label: "下一个",
                    value: "和平条约"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "烧尽"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，滨海边疆区，海参崴"
                  },
                  {
                    label: "结果",
                    value: "苏联获胜\n侵略苏俄的太平洋阵线部队被击退"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "太平洋阵线\n苏俄叛军"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "击退太平洋阵线的入侵"
                  },
                  {
                    label: null,
                    value: "占领海参崴"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规苏俄军备\n中国支援的两艘库兹涅佐夫无畏舰"
                  },
                  {
                    label: null,
                    value: "常规太平洋阵线陆军\n大规模盟军海军部队\n部分苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "RP"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "太平洋阵线突袭了海参崴。由于中国友军的反应太慢，苏俄被迫使用东部沿海的少量军队来保卫祖国。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 副作用是苏维埃联盟第一幕中的第四个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "可怕的消息，同志！太平洋阵线出乎我们意料地参战了。我们原本以为，作为一个刚刚从美国的控制下独立出来的国家，日本的实力不足以参与这场博弈。这似乎意味着太平洋阵线不会参战。在此之前我们甚至还认为日本是因为欧洲的同情才独立的，所以他们应该不会对美国的遭遇表达丝毫的关切。但目前，敌军的确正在侵略我们脆弱不堪的远东防线。不仅如此，一支庞大的太平洋舰队也将在两天之内到达海参崴。情况已经不能更糟了，同志！我们将近乎一半的部队派向了美国，剩余的部队也集中在欧洲和中东，而这里的部队则所剩无几。"
                },
                {
                  type: "paragraph",
                  text: "祸不单行，军队里也出现了问题，某些人正在破坏我们的努力成果：几天前，一辆斯大林之拳原型失踪了，你甚至差点被划入嫌疑人名单。我们怀疑是欧洲联盟的间谍活动所致，但另一种令人不安的猜想也不能被忽视。我们的中国盟友本应该保障我们后方的安全，但至今为止他们依旧没有做出任何反应，我们所有让他们对侵略做出应对的请求都被漠视。虽然这些都很令人担忧，但所幸我们还不用怀疑太多。另外，切记这里是远东，在这里，共产主义的统治并不十分牢靠。甚至在去年，我们就和白军在这里战斗过。虽然红军向克里姆林宫声称他们取得了胜利，但真实情况谁也不能确认。事实上早在苏俄独立时，滨海边疆区就一直有加入美国或者太平洋阵线的想法。无论如何，请务必小心，同志。局势在不停地发生变化，没有人知道下一刻会发生什么。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 阻挡太平洋阵线的入侵"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "虽然我们一开始遭受了巨大损失，但你的防御还是将盟军舰队限制在了港湾，为我们在美国土地上的同志争取了更多的时间以巩固他们的根据地。为了预防这样的袭击再次到来，我们必须尽快掌控美国。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "随着太平洋阵线的主力部队被赶下海去，苏俄成功摆脱了本土的危机。尽管达利涅戈尔斯克被太平洋阵线和白军叛徒占领，但很快就被一支小队成功收回，远东地区暂时安全了。为了确保本土的防御完善，苏联决定加快征服美国的步伐。将军同志很快回到美国，并准备在密苏里州的著名独立市圣路易斯展开下一场行动。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $35000",
                          children: []
                        },
                        {
                          text: "太平洋阵线的进攻力度最低",
                          children: []
                        },
                        {
                          text: "敌军不会派出空降兵",
                          children: []
                        },
                        {
                          text: "移除敌军进攻部队中的四辆河童悬浮坦克",
                          children: []
                        },
                        {
                          text: "玩家的战地情报局处有一个金钱工具箱和两个升级工具箱",
                          children: []
                        },
                        {
                          text: "玩家获得的磁爆步兵援军增加一支",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $25000",
                          children: []
                        },
                        {
                          text: "较休闲难度下太平洋阵线的进攻力度增加",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $20000",
                          children: []
                        },
                        {
                          text: "太平洋阵线的进攻力度最强",
                          children: []
                        },
                        {
                          text: "太平洋阵线的登陆部队有额外的四辆河童悬浮坦克",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S04B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:SideEffectpv.png",
                      caption: "本任务的宣传图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "quote",
                      text: "我们已经遭到攻击了？别担心，援军马上就到！",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "找到并摧毁陆地左下角的一个岗哨将会获得额外增援，并触发上述语句。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "quote",
                  text: "为什么你要这么做？",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务可以看作是对红色警戒2中苏联战役的第四个任务家乡前线的复刻。",
                      children: []
                    },
                    {
                      text: "如果玩家提前对暂时保持盟友关系的叛军部队进行肃反，他们会提前叛变，并触发上述语句。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "现在中国派遣的无畏舰增援会正常出现",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "砍掉了地图南部无用的水域，并美化了地形。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "移除了错误的触发，并进行了相关的调整。",
                          children: []
                        },
                        {
                          text: "根据剧情需要对初始军队和相关建筑做出了调整。",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+5000",
                          children: []
                        },
                        {
                          text: "由于将雷达球改为了正常的雷达站，玩家现在可以使用侦察机",
                          children: []
                        },
                        {
                          text: "添加了肃反叛军会导致叛军提前叛变的机制",
                          children: []
                        },
                        {
                          text: "增加一个秘密彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 5,
          name: "和平条约",
          image: "File:Soviet 05 Peacetreaty.png",
          summary: "为了避免打消耗战，苏联决定使用心灵控制技术来大规模地控制多座人口庞大的城市。苏俄军队已抵达圣路易斯并准备开始部署心灵信标——尤里的一种新型的心灵控制装置。",
          detailPage: {
            title: "和平条约",
            url: "https://moapyr.miraheze.org/wiki/%E5%92%8C%E5%B9%B3%E6%9D%A1%E7%BA%A6"
          },
          infobox: {
            title: "和平条约",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "副作用"
                  },
                  {
                    label: "下一个",
                    value: "充电器"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "美丽心灵"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "美国，密苏里州，圣路易斯"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n美国中西部地区落入苏联控制之下"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n心灵部门"
                  },
                  {
                    label: null,
                    value: "美利坚合众国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "在市内建立并启动一座心灵信标"
                  },
                  {
                    label: null,
                    value: "防御圣路易斯市"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规苏俄军备\n超能力部队\n基洛夫飞艇"
                  },
                  {
                    label: null,
                    value: "大量美国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "RP & Beixya"
                  },
                  {
                    label: "触发",
                    value: "RP"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "为了避免打消耗战，苏联决定使用心灵控制技术来大规模地控制多座人口庞大的城市。苏俄军队已抵达圣路易斯并准备开始部署心灵信标——尤里的一种新型的心灵控制装置。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 和平条约是苏维埃联盟第一幕中的第五个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，你在海参崴的英勇表现真让人叫绝！然而令人不安的是，太平洋阵线的意图依旧不明，他们在能够进一步深入海参崴时停下了脚步。先不管他们如何。一直以来，莫斯科似乎都在研究一种终极的\"控制\"方法。我们对尤里亲自挑选的心灵专家的能力有了一些了解。尤里所做的一切都是为了创造“说服”敌人的方法，甚至只需要一个简单的命令就能让一整支军队倒戈！我们的下一个任务将由尤里同志本人安排，他向我们简单解释了这个“心灵信标”的技术资料。"
                },
                {
                  type: "paragraph",
                  text: "你已经看过这些资料了，对吧？这就是我们被派往纽约执行如同自杀一般的任务的原因。我们都被骗了！你真正的任务就是在纽约坚持足够长的时间来为心灵信标的建设提供条件而已。坦白来说，这就是在美军看过共产主义宣传片之后加入革命的原因，因为他们根本没有选择的机会。不过，盟军攻占了纽约市的心灵信标，显然他们在心灵信标超载自毁前尝试进行了研究，城市也从心灵控制中被释放了。由于来自祖国的援军正在减少，我们得在这片土地上自力更生。尤里正同时在芝加哥和圣路易斯建设心灵信标，并保证他的装置会生效。你目前的位置是圣路易斯。由于美国中西部是他们军事生产的中心，这里的盟军部队能够及时抵达芝加哥，不像在纽约的盟军那样无法及时进行增援。在心灵信标建设完毕之后，尤里将会在芝加哥建造一座更大的设施来将心灵控制扩散到整个北美。不幸的是，盟军似乎已经知道了我们的计划。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 消灭布希体育场的盟军部队\n任务目标二： 建造一座心灵信标\n任务目标三： 保护心灵信标直至其启动"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "干得漂亮！同志，圣路易斯的美军加入了我们，但这也有代价：在芝加哥的增幅器建成后，美军发动了孤注一掷的攻击并摧毁了它。因此，最高指挥部下令对城市进行MIDAS打击。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "伴随着心灵信标的启动，圣路易斯市成功落在苏联的手中，美国的中西部也就此逐渐落入苏联的掌控之下。然而，并非所有战区都一帆风顺，从芝加哥传来了坏消息，由于盟军孤注一掷摧毁了部署在当地的心灵控制增幅器，最高指挥部下令对芝加哥发动MIDAS导弹打击，将整个芝加哥夷为平地。虽然这一举动彻底击溃了美国主力军和他们保卫本土的计划，但这样的惨胜代价实在过大。"
                },
                {
                  type: "paragraph",
                  text: "祸不单行，更糟糕的事情发生了，苏联将军的副官在调查后发现，罗曼诺夫总理本人根本没有批准MIDAS的发射，并对最高指挥部的越权行为很是不满，这直接导致高层内部也出现了分歧和争执。同时，将军同志本人不幸被划在了窃取斯大林之拳事件的嫌疑人名单中。尽管将军同志的副官和内卫兵向罗曼诺夫担保其绝无二心，但他还是被剥夺了武器的使用权限。几经权衡，将军同志得到了一个特殊的任务，率领苏维埃俄罗斯的两位半机械英雄前往法国巴黎，摧毁扰乱欧洲联盟的作战部署。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "美军进攻力度最低",
                          children: []
                        },
                        {
                          text: "所有驻守的艾布拉姆斯坦克会被移除",
                          children: []
                        },
                        {
                          text: "驻守布希体育场和科技电厂的敌方防御设施会被移除",
                          children: []
                        },
                        {
                          text: "玩家基地附近的科技机械维修车间和科技医院在遭遇战阶段开始就归玩家所有",
                          children: []
                        },
                        {
                          text: "在揭示科技导弹发射井处视野后，友军会派遣破坏者前去摧毁科技导弹发射井",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "美军的进攻力度中等",
                          children: []
                        },
                        {
                          text: "在揭示科技导弹发射井处视野后，友军会派遣破坏者前去摧毁科技导弹发射井，派遣时间较休闲难度更晚",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$15000",
                          children: []
                        },
                        {
                          text: "美军的进攻力度最大",
                          children: []
                        },
                        {
                          text: "敌军会派出镇暴部队和更多艾布拉姆斯坦克攻击玩家",
                          children: []
                        },
                        {
                          text: "在倒计时最后阶段，敌军会派出两队艾布拉姆斯坦克攻击心灵信标",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S05B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:PeaceTreatypv.png",
                      caption: "以本任务地图为背景的宣传图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "在地图扩张后摧毁体育场附近的所有平民车辆，两座磁爆线圈和一座磁能反应炉将出现在体育场附近保护心灵信标。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务是红色警戒2中盟军战役的第八个任务自由门户的反向复刻。原任务中，玩家需要摧毁控制城市的心灵信标并收复圣路易斯市。",
                      children: []
                    },
                    {
                      text: "在第一阶段中，若玩家损失了共计10个单位，则会获得3辆各载有2名磁爆步兵和1名喷火工兵的猛虎装甲运输车，以及3辆犀牛坦克增援；损失共计20个单位后还会获得6辆犀牛坦克；如果玩家并未触发此类增援，它们则会在玩家建设心灵信标期间被提供。",
                      children: []
                    },
                    {
                      text: "尽管难度较高，本任务中可以通过摧毁敌军全部非防御性建筑来提前结束倒计时，这为速通提供了条件。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在非终结难度下，如果玩家过早失去战地情报局，之后前去渗透科技导弹发射井的破坏者将凭空刷出。而如果过早失去的是雷达站，反而不会让破坏者增援出现。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "美军主基地内增加一架停放在基地的黑寡妇干扰机阿尔法，表明黑寡妇实为后遭另两家偷走的美国科技",
                          children: []
                        },
                        {
                          text: "修复了心灵信标启动后一定会触发彩蛋的问题",
                          children: []
                        },
                        {
                          text: "降低了心灵信标的电力消耗量",
                          children: []
                        },
                        {
                          text: "科技医院和机械维修车间被移至距玩家基地更近的位置，且地图上增加一座科技机场",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "对地图美军颜色进行了调整",
                          children: []
                        },
                        {
                          text: "对玩家初始军队和援军以及美军的兵力进行了调整",
                          children: []
                        },
                        {
                          text: "对地图上的建筑进行了调整，美军增加一座科技导弹发射井",
                          children: []
                        },
                        {
                          text: "增加了注意偷袭电力设施的敌军的提示",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+10000，中等难度下+5000",
                          children: []
                        },
                        {
                          text: "增加额外任务完成条件：玩家在倒计时结束前摧毁三家盟军基地",
                          children: []
                        },
                        {
                          text: "增加一个秘密彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "受坦克杀手被移除的全局修改影响，本任务的所有坦克杀手也全部消失",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 6,
          name: "充电器",
          image: "File:Soviet 06 Recharger.png",
          summary: "当法国和德国的军队聚集在波兰边境，准备抵抗苏联的全面入侵时，重生的苏俄超级战士沃尔科夫和他的半机械犬契特卡伊，已秘密前往巴黎执行任务。",
          detailPage: {
            title: "充电器",
            url: "https://moapyr.miraheze.org/wiki/%E5%85%85%E7%94%B5%E5%99%A8"
          },
          infobox: {
            title: "充电器",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "和平条约"
                  },
                  {
                    label: "下一个",
                    value: "流言蜚语"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "法国，巴黎"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n巴黎的盟军部队全灭\n埃菲尔铁塔被摧毁\n扰乱了欧洲联盟的全局部署"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "欧洲联盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "磁化埃菲尔铁塔以消灭盟军部队\n摧毁位于巴黎的欧盟基地\n确保沃尔科夫存活"
                  },
                  {
                    label: null,
                    value: "消灭沃尔科夫\n防御巴黎市内的盟军基地"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "沃尔科夫和契特卡伊\n几辆偷来的执政官装甲步兵车\n几名辐射工兵[休/普]"
                  },
                  {
                    label: null,
                    value: "常规欧盟军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare & Ollerus"
                  },
                  {
                    label: "触发",
                    value: "Speeder & RP"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "当法国和德国的军队聚集在波兰边境，准备抵抗苏联的全面入侵时，重生的苏俄超级战士沃尔科夫和他的半机械犬契特卡伊，已秘密前往巴黎执行任务。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 充电器是苏维埃联盟第一幕中的第六个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，你必须高度重视你的内卫兵所带来的最新消息，并时刻注意克里姆林宫的风向。在芝加哥变为废墟之后，总理对此极为不满，似乎这次发射并没有征求他的意见。更让人不安的是，最高指挥部却声称是罗曼诺夫总理本人批准了发射。的确，美国人正在崩溃，你在圣路易斯也确实控制了大批美军。但由于单个心灵信标的作用范围有限，他们并不能离开太远。那里的心灵信标被摧毁不过是时间问题，而事实上美国人的暴乱已经成为我们的新问题，有些人可能天生就对心灵控制有抵抗力。苏维埃美利坚的权力面临着巨大的挑战，我们需要一记重拳来稳定住局势。"
                },
                {
                  type: "paragraph",
                  text: "还有许多事都是不确定的：太平洋阵线为何要参与这场战争，拉丁同盟是否有能力应对大规模的暴乱...最重要的是：我军能否取得欧洲战场的胜利。欧洲联盟的军队已经在波德边境会师，而中国则有着无视我们行动命令的问题。更糟糕的是，一些最高指挥部的人依旧怀疑：你与斯大林之拳的失窃以及其他令人不安的事件有关。他们已经再度开始了针对你背景的调查，并考虑是否实行清洗，尽管我们已经尽可能地向罗曼诺夫证明你的忠诚，你还是被暂时封锁了武器的使用权限，在接下来的任务中你甚至不能使用机动建设车和军事建筑。不过，在两位强大英雄的助力下，你依然可以证明你的实力。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 让沃尔科夫靠近埃菲尔铁塔以使其过载\n任务目标二： 消灭巴黎的欧洲联盟军队\n任务目标三： 沃尔科夫必须存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "并不是每个人都拥有第二次机会，欧洲人在你对巴黎的无情攻击之后惊慌失措。以更胜以往的姿态重生的半机械人会让盟军明白，斯大林的意志永垂不朽！",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "巴黎的守军最终被沃尔科夫和契特卡伊全歼。虽然不可能直接将法国甚至欧洲占领，但这次宛如外科手术一样精准的行动沉重打击了欧洲联盟的士气，重生的沃尔科夫和契特卡伊也向盟军宣告，即使斯大林已经去世，但他的意志和遗产将是盟军永生难忘的噩梦。同时这场突袭也彻底扰乱了欧盟部队的作战部署规划，从这一步开始，苏联将自己的主要作战目标放在了欧洲身上，并对欧洲大陆几座重要的海湾港口城市展开了登陆争夺战。"
                },
                {
                  type: "paragraph",
                  text: "而对将军同志来说，他回到了北美洲，并来到了加拿大的德文岛展开自己的行动。这次行动不仅是一场打击盟军在北美洲残余势力的战斗，同时也是将军同志的“自救”之法，在某种意义上来说，更是一场有着特殊意义的“解放行动”..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "沃尔科夫初始血量：1350",
                          children: []
                        },
                        {
                          text: "契特卡伊初始血量：1650",
                          children: []
                        },
                        {
                          text: "城市内驻军和巡逻队最少",
                          children: []
                        },
                        {
                          text: "开局有一个火力强化工具箱和防御强化工具箱",
                          children: []
                        },
                        {
                          text: "城市内的医疗工具箱数量大量增加",
                          children: []
                        },
                        {
                          text: "移除了大量城市内的建筑驻军和防御建筑",
                          children: []
                        },
                        {
                          text: "埃菲尔铁塔附近的海豹突击队数量减少",
                          children: []
                        },
                        {
                          text: "城市内将不会有狙击手，且会减少光棱攻城兵的数量",
                          children: []
                        },
                        {
                          text: "城市内盟军绝大部分建筑的视野会被揭示出来",
                          children: []
                        },
                        {
                          text: "玩家会得到两波援军，共计四辆AMC和四名辐射工兵",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "沃尔科夫获得0.8倍防御力加成，相当于初始血量：1080",
                          children: []
                        },
                        {
                          text: "契特卡伊获得0.8倍防御力加成，相当于初始血量：1320",
                          children: []
                        },
                        {
                          text: "较休闲难度下城市内驻军和巡逻队数量有所提升",
                          children: []
                        },
                        {
                          text: "较休闲难度下移除了更少的城市内的建筑驻军和防御建筑",
                          children: []
                        },
                        {
                          text: "城市内的光棱攻城兵和狙击手的数量会有所减少",
                          children: []
                        },
                        {
                          text: "城市内盟军绝大部分建筑的视野会被揭示出来",
                          children: []
                        },
                        {
                          text: "玩家开局稍微前进就会遇到盟军的大量伞兵以及海豹AMC的攻击",
                          children: []
                        },
                        {
                          text: "当沃尔科夫激活埃菲尔铁塔时，盟军会空投两队伞兵",
                          children: []
                        },
                        {
                          text: "在玩家进入某些区域后，盟军会向一座停车场空投大量伞兵，并在一段时间后派出两辆海豹AMC对玩家发动攻击",
                          children: []
                        },
                        {
                          text: "玩家会得到一波援军，共计两辆AMC和两名辐射工兵",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "沃尔科夫获得0.64倍防御力加成，相当于初始血量：864",
                          children: []
                        },
                        {
                          text: "契特卡伊获得0.64倍防御力加成，相当于初始血量：1056",
                          children: []
                        },
                        {
                          text: "城市内驻军和巡逻队最多",
                          children: []
                        },
                        {
                          text: "玩家开局稍微前进就会遇到盟军的大量伞兵以及海豹AMC的攻击",
                          children: []
                        },
                        {
                          text: "当沃尔科夫激活埃菲尔铁塔时，盟军会空投两队伞兵",
                          children: []
                        },
                        {
                          text: "在玩家进入某些区域后，盟军会向一座停车场空投大量伞兵，并在一段时间后派出四辆海豹AMC对玩家发动攻击",
                          children: []
                        },
                        {
                          text: "玩家接近城市内某些区域时，欧洲联盟会立即部署一座机枪碉堡",
                          children: []
                        },
                        {
                          text: "玩家会得到一波援军，共计两辆AMC",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S06B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Teslaeiffla.jpg",
                      caption: "内测版的本任务宣传图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "在铁塔被毁之前摧毁地图右侧的一座教堂建筑会得到一名工程师。获得教堂位置的方法有两种：一是抵达塞纳河南岸的右侧断桥尽头（有路障和冰激凌车挡路），可以自动获得其视野；二是在铁塔消灭左侧桥头守军后，让沃尔科夫或契特卡伊前往教堂所在位置。",
                          children: []
                        },
                        {
                          text: "在任务第二阶段时摧毁卢浮宫和凯旋门会获得钱箱。",
                          children: [
                            {
                              text: "完成工程师和钱箱这两个彩蛋的触发能使玩家可以占领敌方基地并进行各种建设。",
                              children: []
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "3.0版本中，玩家的部队试图通过埃菲尔铁塔北方的桥时，桥会自毁，玩家会得到一辆破坏神载具用来渡河。这个设定在3.3版本中被移除，现在对岸的桥头有一队狙击手把守，玩家必须完成任务一，让埃菲尔铁塔消灭他们，才能让部队安全渡河。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务是对红色警戒2中苏联战役的第五个任务灯火之城的复刻。不同的是，原任务中当埃菲尔铁塔被磁化后基本上就宣告了任务的完成。而本任务中埃菲尔铁塔会在中途被摧毁，玩家只能让沃尔科夫和契特卡伊使用“传统的手段”来继续执行任务。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "Bug汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "如果玩家在磁化铁塔前强行过桥夷平欧盟基地并消灭地图中的所有盟军，埃菲尔铁塔同样会被墨丘利激光命中但不会被摧毁。此后即使铁塔被磁化，地图也不会展开，将导致卡关。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "敌军基地内增加了盟军标志地形元素",
                          children: []
                        },
                        {
                          text: "增加了对沃尔科夫和契特卡伊作战功能的简短介绍",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "调整了沃尔科夫和契特卡伊的数据",
                          children: []
                        },
                        {
                          text: "盟军现在可以正常驻扎建筑",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 7,
          name: "流言蜚语",
          image: "File:Soviet 07 Idlegossip.png",
          summary: "随着美国濒临战败，苏联将注意力转向了加拿大的盟军联合作战基地，太平洋阵线和欧洲联盟仍在试图收编协调北美洲的美军幸存者，至少看起来是这样。",
          detailPage: {
            title: "流言蜚语",
            url: "https://moapyr.miraheze.org/wiki/%E6%B5%81%E8%A8%80%E8%9C%9A%E8%AF%AD"
          },
          infobox: {
            title: "流言蜚语",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "充电器"
                  },
                  {
                    label: "下一个",
                    value: "死从天降"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "夜幕降临"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "加拿大，德文岛"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n欧洲联盟和太平洋阵线两个表面盟友偷窃美国情报的行为暴露\n第一批未受心控影响的美国人开始支持苏联将军\n通过渗透通讯塔获得的情报，苏军发现了命运科技位于欧洲的三座研究设施"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "欧洲联盟\n太平洋阵线"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "渗透欧盟的通讯塔以获取相关情报\n摧毁通讯塔"
                  },
                  {
                    label: null,
                    value: "保护通讯塔以防止自己的相关计划暴露"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "两名破坏者和三只军犬（初始部队）\n大量苏俄军备\n火炮机车和自爆吉普车\n一些天火坦克和艾布拉姆斯坦克\n雷泽诺夫和库可夫"
                  },
                  {
                    label: null,
                    value: "大量欧盟与太平洋阵线军备\n少量窃取的美国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "RP"
                  },
                  {
                    label: "触发",
                    value: "Speeder & RP"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "随着美国濒临战败，苏联将注意力转向了加拿大的盟军联合作战基地，太平洋阵线和欧洲联盟仍在试图收编协调北美洲的美军幸存者，至少看起来是这样。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 流言蜚语是苏维埃联盟第一幕中的第七个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "向你致敬，同志！战局十分顺利。尽管你麾下的大部分部队都回到俄罗斯并投入欧洲战场，不过驻守美国的我军力量依旧强大，所以这并不会影响接下来的行动。美国最终崩溃了，他们的多数指挥官和部队已撤去了其它国家。大西洋舰队全部逃亡至欧洲，虽然我们为此也遭受了一些损失。美国各州州长依旧领导着大量正规军和民兵。不过，事态的发展似乎还在可控范围内。然而，其他战区的进展并不顺利。我军已经攻入德国，但遭到了顽强的抵抗，太平洋阵线的部分武器也出现在了那边。而让事态更加扑朔迷离的是，中国已成功登陆日本并发动攻击。我们不明白发生了什么，中国也未做出多少解释。不过我们在欧洲战场上还需要他们的帮助，中苏联军随时都将攻克波西米亚地区。"
                },
                {
                  type: "paragraph",
                  text: "而我们则回到了北美。欧洲联盟和太平洋阵线的部队在努瓦武特地区建造了通讯基地，据说是用于调配支援美军残部的。但我们从美军战俘处得知，欧洲联盟和太平洋阵线在美国最危急的时刻选择见死不救。我们推测这个基地很有可能是他们用来窃取美国的军事资产和机密的。这也能解释为什么那些战俘十分痛恨这些所谓的“盟友”。"
                },
                {
                  type: "paragraph",
                  text: "这个任务还有另一个意义：从莫斯科传来了让我们担忧的消息。虽然你的部队战功赫赫，但最高指挥部意识到他们只愿服从你。指挥部对此非常害怕，甚至密谋让你在古拉格集中营度过余生。你必须为未来留下后路。这场战斗可以让你获得美国人的青睐。如果莫斯科跟你翻脸，那这里就是你的退路。也许，你真的能够成为一个民族解放者。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 渗透通讯塔\n任务目标二： 摧毁两座通讯塔"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "通讯塔已化为一片瓦砾，那群自称美国\"朋友\"的秃鹫无法再靠近我们敌人的尸体。你胜利的新闻如野火一般在莫斯科传播。今天，第一批没有被心灵控制的美国人加入了我们的军队，我们胜利在望！",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "德文岛的通讯基地被摧毁了，通讯塔变成了废墟。欧洲联盟和太平洋阵线这两个塑料盟友假意联络收留美军，但实际是偷取美国科技的计划就这样告吹了。将军同志在德文岛行动的消息很快就传回了美国本土，许多美国人对于自己两个“盟友”的无耻行为大为恼怒，借此，有不少没有被心灵控制影响的美国人开始支持将军同志，并加入了苏联的部队。除去自己本来的直属部队，以及与自己有着良好合作关系的其他驻美苏联部队，再加上这些开始主动支持自己的美国人。将军同志在北美洲有了属于自己的势力，至少，此后他不用过度担心最高指挥部的各种问责与控告了。"
                },
                {
                  type: "paragraph",
                  text: "同时，他们在通讯塔中还获得了关于欧洲联盟武器研究的有关信息。苏联自然不会放过这个“天赐良机”。收到德文岛的情报后不久。苏联相继组织了几场打击命运科技研究设施的行动，且都获得了成功。这使得欧洲联盟的许多新型科技的研发进程有所减缓，甚至是被彻底销毁。"
                },
                {
                  type: "paragraph",
                  text: "没过多久，苏联发现了太平洋阵线的部队已经占据了珍珠港，并控制了位于当地的墨丘利卫星系统终端。将军同志曾在巴黎一战中见识过墨丘利激光打击的威力，如果放任太平洋阵线继续通过系统终端控制墨丘利卫星，那么他们很可能完全将其掌控甚至强化它的威力，而这必然会对苏联造成更严重的威胁，因此，将军同志率领着一支拉丁同盟的海军部队前往珍珠港并准备将这个潜在威胁连根拔除。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $40000",
                          children: []
                        },
                        {
                          text: "敌军进攻力度最低。",
                          children: []
                        },
                        {
                          text: "破坏者所经路上除于通讯塔旁巡逻的军犬小队外的所有军犬都会被移除。",
                          children: []
                        },
                        {
                          text: "盟军基地内的一些坦克会被移除。",
                          children: []
                        },
                        {
                          text: "敌军不再会使用空降技能攻击玩家基地（美械基地除外）。",
                          children: []
                        },
                        {
                          text: "大量的巨炮和所有的黑幕产生器都会被移除。",
                          children: []
                        },
                        {
                          text: "玩家会获得三队由艾布拉姆斯坦克和天火坦克组成的援军。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$30000",
                          children: []
                        },
                        {
                          text: "较休闲难度下敌军进攻力度有所提高。",
                          children: []
                        },
                        {
                          text: "较休闲难度下更少的防御建筑被移除。",
                          children: []
                        },
                        {
                          text: "欧洲联盟基地附近会有数艘巡逻的雷神炮艇。",
                          children: []
                        },
                        {
                          text: "海岸线会有固守的雷神炮艇。",
                          children: []
                        },
                        {
                          text: "欧洲联盟和太平洋阵线会各占有一座科技机场。",
                          children: []
                        },
                        {
                          text: "玩家会获得两队由艾布拉姆斯和天火坦克组成的援军。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $25000",
                          children: []
                        },
                        {
                          text: "敌军进攻力度最高，任务中途会提示玩家美械军队的存在。",
                          children: []
                        },
                        {
                          text: "欧洲联盟基地附近会有数艘巡逻的雷神炮艇。",
                          children: []
                        },
                        {
                          text: "海岸线会有更多固守的雷神炮艇。",
                          children: []
                        },
                        {
                          text: "欧洲联盟和太平洋阵线会各占有一座科技机场。",
                          children: []
                        },
                        {
                          text: "欧盟会拥有科技医院、太平洋阵线会拥有科技机械维修车间、美械基地会拥有科技建筑维护中心的控制权。",
                          children: []
                        },
                        {
                          text: "移除了一支由破坏神载具运送的援军。",
                          children: []
                        },
                        {
                          text: "玩家会获得一队由艾布拉姆斯和天火坦克组成的援军。",
                          children: []
                        },
                        {
                          text: "美械军队会定期派出两组艾布拉姆斯坦克攻击玩家的阵地。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S07B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "quote",
                      text: "一直有东西在暗处伏击我们， 好在你及时把它解决掉了。",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "玩家基地附近有一座隐形的迷彩机枪碉堡，找到并摧毁它可以获得金钱工具箱并触发上述语句。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "玩家基地南部增加一座平行于已有桥梁的桥",
                          children: []
                        },
                        {
                          text: "增加了如何操作破坏者的文本提示",
                          children: []
                        },
                        {
                          text: "地图左侧边界不再有持续产生盟军大兵部署音效的可能",
                          children: []
                        },
                        {
                          text: "任务简介、简报和战后报告的部分内容有少量改写",
                          children: []
                        },
                        {
                          text: "敌方战机对艾布拉姆斯和天火坦克的伤害减弱",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形并略微调暗了光照。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "对触发进行了调整，摧毁通讯塔后敌军不再会卖家冲锋",
                          children: []
                        },
                        {
                          text: "扩张了地形并对部分建筑进行了调整",
                          children: [
                            {
                              text: "两座普通造型的无线电塔都被改为了新的通讯塔",
                              children: []
                            },
                            {
                              text: "调整了地图上的科技建筑构成",
                              children: []
                            },
                            {
                              text: "地图左侧被扩张并加入美械基地，同时将欧盟和太平洋阵线基地的背面联通以增加路径选择",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "根据剧情需要对任务进行了一定调整",
                          children: [
                            {
                              text: "洗脑的美军颜色变为深红色",
                              children: []
                            },
                            {
                              text: "太平洋阵线的斯特瑞克被替换为长剑步兵装甲",
                              children: []
                            },
                            {
                              text: "移除了太平洋阵线的幻影坦克并弱化了金川实验室处的防御",
                              children: []
                            },
                            {
                              text: "现在渗透欧盟或太平洋阵线的通讯塔会揭示其所有者的绝大部分活动区域",
                              children: []
                            },
                            {
                              text: "太平洋阵线基地增加冷冻地雷",
                              children: []
                            },
                            {
                              text: "锁定了应急碉堡",
                              children: []
                            },
                            {
                              text: "由于全局科技树中加入了雷达站，玩家现在可以使用侦察机",
                              children: []
                            },
                            {
                              text: "雷泽诺夫和库可夫会赶到战场协助玩家作战",
                              children: []
                            },
                            {
                              text: "解锁了核子反应炉和辐射工兵",
                              children: []
                            },
                            {
                              text: "自爆卡车现在被自爆吉普车取代，以体现拉丁同盟的协助",
                              children: []
                            },
                            {
                              text: "当玩家建造战争工厂和宫殿一段时间后，会陆续得到每次3架猎狼犬的两波增援",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "增加了针对光棱坦克和光棱塔的文本警告",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+5000",
                          children: []
                        },
                        {
                          text: "对玩家的援军进行了调整",
                          children: []
                        },
                        {
                          text: "增加了一个秘密彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "增加了初始雷达",
                          children: []
                        },
                        {
                          text: "更换了太平洋阵线机器人控制中心和科技中心的位置",
                          children: []
                        },
                        {
                          text: "将初始位置附近的废弃盟军矿石精炼厂和发电厂改为了科技矿石精炼厂和科技电厂",
                          children: []
                        },
                        {
                          text: "大幅移除了敌方基地的建筑节点，即减少了会重建的建筑的数量",
                          children: []
                        },
                        {
                          text: "玩家在占领敌方基地后不能再建造实验型传送平台了",
                          children: []
                        },
                        {
                          text: "清理了初始位置的杂物",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 8,
          name: "死从天降",
          image: "File:Soviet 08 Deathfromabove.png",
          summary: "鉴于美军土崩瓦解，太平洋阵线试图控制位于夏威夷的墨丘利卫星系统。为避免如此强大的武器落入敌人手中，苏联决定摧毁墨丘利卫星系统终端。",
          detailPage: {
            title: "死从天降",
            url: "https://moapyr.miraheze.org/wiki/%E6%AD%BB%E4%BB%8E%E5%A4%A9%E9%99%8D"
          },
          infobox: {
            title: "死从天降",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "流言蜚语"
                  },
                  {
                    label: "下一个",
                    value: "无果之路"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "零信号"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "夏威夷，珍珠港"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n墨丘利卫星网络瘫痪"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "拉丁同盟\n心灵部门 (协助)"
                  },
                  {
                    label: null,
                    value: "太平洋阵线"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "在尼豪岛上建立一座基地\n摧毁墨丘利卫星系统终端"
                  },
                  {
                    label: null,
                    value: "保护墨丘利卫星\n击退入侵的苏联部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量拉丁同盟军备\n部分心灵部门军备"
                  },
                  {
                    label: null,
                    value: "大量太平洋阵线军备\n部分窃取的美国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "RP & Lovalmidas"
                  },
                  {
                    label: "触发",
                    value: "RP & Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "鉴于美军土崩瓦解，太平洋阵线试图控制位于夏威夷的墨丘利卫星系统。为避免如此强大的武器落入敌人手中，苏联决定摧毁墨丘利卫星系统终端。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 死从天降是苏维埃联盟第一幕中的第八个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "有趣的事情发生了，同志：我们在德文岛的行动揭露了一个奇怪的状况：盟军并不如我们想象中那样是铁板一块。那个基地的确不像之前所说是用来协调美国的残余部队的，而是欧洲联盟和太平洋阵线部队用于从美国手中夺取科技和资源的。我们的宣传也起效了，最近有更多的美国人加入了我们的军队，但问题是莫斯科很快就会意识到他们的支援，你的前程也可能会因此毁于一旦。所幸他们暂时还不知道这些，并且专注于欧洲战场。不用管他们，最高指挥部希望你在美洲乘胜追击。因此你成为了北美战区的总司令，并重新获得了武器权限。"
                },
                {
                  type: "paragraph",
                  text: "你在巴黎遭遇的墨丘利激光打击并不是意外，看起来太平洋阵线正设法从美军手中夺取墨丘利卫星系统。这个系统看起来仍不完整，而且太平洋阵线还没有完全控制它，这也使得它的威力不太稳定。不过这些都应该只是暂时的，我们得先发制人。之前的几天里，我们苦于无法定位它的控制站。但今天情况发生了变化：我们收到了我们的特工发来的情报。我们原本认为美国的海军总部位于夏威夷珍珠港，但进一步的分析表明，那里似乎是一个巨大的太平洋阵线军事基地。情报特别指出，那里有一个被某种护盾保护的墨丘利控制中心。如果墨丘利卫星继续被太平洋阵线所控制，他们就有能力进一步升级它的武器，这将对我们造成更严重的威胁！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 消灭尼豪岛上的所有盟军部队\n任务目标二： 保护基地直至核弹发射井建成\n任务目标三： 摧毁墨丘利卫星系统终端"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "墨丘利系统现在滞留在太空中，变成了一堆废铁。假如我们有充足的时间和机遇的话，我们本可利用它来加强我们自己仍在开发中的军事卫星的，但木已成舟。不过我们现在已然无所畏惧。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "随着墨丘利卫星系统终端被摧毁，远在太空之中的墨丘利卫星系统也因此变成了一颗百无一用的“太空垃圾”，尽管将军同志和部分将领认为也许这个卫星可以为苏联自己所用，但因为种种原因这种设想还无法变成现实。总之，墨丘利卫星对于苏联来说不再是威胁了，苏联也就此少了一个后顾之忧。尽管在这之后有不少美军部队试图将墨丘利卫星重启上线，但彻底恢复墨丘利卫星的全面功能，还要等到两年之后，美军重返非洲大陆时才顺利达成。"
                },
                {
                  type: "paragraph",
                  text: "不久之后，将军同志被派往欧洲战场，前往位于西伯利亚平原的克麦罗沃州。在那里，他将主导指挥一场洲际导弹的发射行动..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$50000",
                          children: []
                        },
                        {
                          text: "移除了部分敌军防御建筑",
                          children: []
                        },
                        {
                          text: "太平洋阵线部队的反击强度最低",
                          children: []
                        },
                        {
                          text: "玩家初始部队增加两个维修无人机以及3架台风潜艇",
                          children: []
                        },
                        {
                          text: "移除了肃清尼豪岛阶段敌方的火箭飞行兵攻击",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段，敌方不会在玩家基地部署西风机器人",
                          children: []
                        },
                        {
                          text: "墨丘利激光打击支援技能冷却时间：12分钟",
                          children: []
                        },
                        {
                          text: "敌方猎杀机器人支援技能冷却时间：11分钟",
                          children: []
                        },
                        {
                          text: "敌方两种空降支援技能冷却时间均延长至8分钟",
                          children: []
                        },
                        {
                          text: "玩家在得到防守岛屿阶段的第二支援军时额外获得两个维修无人机",
                          children: []
                        },
                        {
                          text: "玩家在接管基地一段时间后获得的海军增援增加9只巨型乌贼",
                          children: []
                        },
                        {
                          text: "科技机械维修车间与科技医院初始为中立状态",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "太平洋阵线部队的反击强度中等",
                          children: []
                        },
                        {
                          text: "移除了肃清尼豪岛阶段敌方的一组火箭飞行兵攻击",
                          children: []
                        },
                        {
                          text: "墨丘利激光打击支援技能冷却时间：6分钟",
                          children: []
                        },
                        {
                          text: "敌方猎杀机器人支援技能冷却时间：11分钟",
                          children: []
                        },
                        {
                          text: "敌方两种空降支援技能冷却时间均延长至8分钟",
                          children: []
                        },
                        {
                          text: "在玩家发动对尼豪岛的进攻后，四名海豹突击队会从兵营内出现，并且还有额外的海豹突击队伏击玩家",
                          children: []
                        },
                        {
                          text: "在防守岛屿阶段，盟军会在右上方的小岛部署一支防御小队",
                          children: []
                        },
                        {
                          text: "玩家在接管基地一段时间后获得的海军增援增加5只巨型乌贼",
                          children: []
                        },
                        {
                          text: "科技机械维修车间与科技医院初始为中立状态",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$30000",
                          children: []
                        },
                        {
                          text: "太平洋阵线部队的反击强度最高",
                          children: []
                        },
                        {
                          text: "墨丘利激光打击支援技能冷却时间：6分钟",
                          children: []
                        },
                        {
                          text: "猎杀机器人支援技能冷却时间：5分钟30秒",
                          children: []
                        },
                        {
                          text: "盟军在区域内部署的西风火炮数量大幅增加",
                          children: []
                        },
                        {
                          text: "在玩家发动对尼豪岛的进攻后，四名海豹突击队会从兵营内出现，并且还有额外的海豹突击队伏击玩家",
                          children: []
                        },
                        {
                          text: "当尼豪岛的兵营被摧毁后，会有四架战鹰直升机从右上方进入地图攻击玩家",
                          children: []
                        },
                        {
                          text: "移除了防守岛屿阶段第二支援军中的两个维修无人机",
                          children: []
                        },
                        {
                          text: "在防御岛屿阶段，盟军会在右上方的小岛部署一支防御小队，其中西风火炮的数量较普通难度更多",
                          children: []
                        },
                        {
                          text: "墨丘利卫星系统终端附近的海军防御部队损失后，敌方会自动补充",
                          children: []
                        },
                        {
                          text: "墨丘利卫星系统终端处增加一座黑幕产生器",
                          children: []
                        },
                        {
                          text: "科技军事码头归美械军队所有，科技建筑维护中心、科技机械维修车间和科技医院归太平洋阵线本部所有",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S08B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:DfAeasy.jpg",
                      caption: "2012年11月放出的本任务宣传图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "玩家基地处的尼豪岛南方有一座小屋，派兵驻扎它后可以获得升级工具箱。这是对红色警戒2的原任务深海中的一个隐藏速通手段的致敬：在该任务中，在苏军开始建设基地之前找到并摧毁这座小岛上的哨戒炮可以直接完成任务。",
                          children: []
                        },
                        {
                          text: "地图南部有一处位于地图边缘的岛屿，岛上有一座爱国者导弹。摧毁它可以获得两个维修无人机增援。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务是红色警戒2中盟军战役的第七个任务深海的反向任务。与原版任务中苏联意图摧毁夏威夷海军基地不同，本任务中苏联的目标是摧毁太平洋阵线控制的墨丘利卫星系统终端。",
                      children: [
                        {
                          text: "此外，本任务的部分设计则是采用了红色警戒2中苏联战役的第六个任务划分的地图设计。尽管任务目标和地图设计有较大差异，划分和深海也可以看作是一种“镜像任务”，三个任务的战役地点也都是位于珍珠港。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "在本关设定上，墨丘利卫星系统终端之所以有很高的耐久度是因为在剧情上有力场护盾的保护。由于平台无法设置真正意义上有耐久度的护盾去保护墨丘利卫星系统终端，因此制作组选择大幅增加墨丘利卫星的耐久度，以防止玩家用战术核弹攻击直接一发将其摧毁。",
                      children: []
                    },
                    {
                      text: "本任务的名字“死从天降”（Death From Above）取自于加拿大的一支同名摇滚乐队。有趣的是，西风火炮有一句语音台词也是“死从天降”。而本任务中的西风火炮又恰好是玩家游戏进程中最为恼人的阻碍之一。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "出于不明原因，拉丁同盟友军在建设基地时，显示建设进程的倒计时有可能会突然消失（一般是卡在准备建设战争工厂时），导致进程中断从而卡关。此时除了重开外没有更好的解决办法。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "秘密科技实验室解锁的单位被替换为战鹰直升机",
                          children: []
                        },
                        {
                          text: "移除了地图右上角重合的一座多余发电厂",
                          children: []
                        },
                        {
                          text: "简报和战后报告的部分内容有少量改写",
                          children: []
                        },
                        {
                          text: "更正了空降猎犬小队技能在非终结难度下的冷却时间",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "优化了墨丘利终端在本任务的特效",
                          children: []
                        },
                        {
                          text: "移除了无用的海上西风机器人触发",
                          children: []
                        },
                        {
                          text: "调整了三家敌方AI的建筑节点",
                          children: [
                            {
                              text: "美械军队不会重建任何被摧毁的建筑",
                              children: []
                            },
                            {
                              text: "太平洋阵线本部军队在拥有建造场的前提下会重建部分被摧毁的建筑",
                              children: []
                            },
                            {
                              text: "墨丘利卫星系统终端旁的海军船坞总会在被摧毁后重建",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "对地图上的建筑进行了调整",
                          children: [
                            {
                              text: "将主岛美械军队前哨站内的光棱塔替换为其它科技防御建筑",
                              children: []
                            },
                            {
                              text: "左下岛屿上的敌军被移除，岛上原有的一座矿厂也被替换为科技扩张前哨站以增加战略选择；也不再有高难度下占领这座矿厂触发敌军反击的事件",
                              children: []
                            },
                            {
                              text: "增加一座秘密科技实验室，占领后解锁艾布拉姆斯和天火坦克",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "统一了右上角的所属，颜色改为浅蓝色；美械军队颜色统一为雾霾蓝",
                          children: []
                        },
                        {
                          text: "修正了本关的AI问题，这导致了AI强度大幅提升",
                          children: [
                            {
                              text: "现在西风机器人部署与敌方的机器人控制中心绑定，且会显示冷却时间",
                              children: []
                            },
                            {
                              text: "强化了敌方各处基地防御",
                              children: []
                            },
                            {
                              text: "移除了部分防御建筑的基地节点",
                              children: []
                            },
                            {
                              text: "增加盟友建筑设施的耐久度以减少防守阶段的压力",
                              children: []
                            },
                            {
                              text: "盟友现在会建造一座核子反应炉",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "太平洋阵线的斯特瑞克步兵战车被替换为长剑步兵装甲，美械军队的狙击手被替换为镇暴部队",
                              children: []
                            },
                            {
                              text: "现在乌贼、超能力部队和心灵探测器在引入介绍后才会解锁建造权",
                              children: []
                            },
                            {
                              text: "解锁了核子反应炉和辐射工兵",
                              children: []
                            },
                            {
                              text: "由于全局科技树中加入了雷达站，玩家现在可以使用侦察机",
                              children: []
                            },
                            {
                              text: "玩家在防御阶段会得到自爆艇增援，并会在接管基地后解锁其建造权",
                              children: []
                            },
                            {
                              text: "玩家增加基洛夫飞艇增援",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+15000，中等和终结难度下+10000",
                          children: []
                        },
                        {
                          text: "玩家会先后得到占领西南岛矿厂、北岛以及主岛扩张前哨站的文本提示",
                          children: []
                        },
                        {
                          text: "防守阶段完成后尼豪岛上会生成一个医疗工具箱",
                          children: []
                        },
                        {
                          text: "增加秘密彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，包括解锁劫掠者武装直升机，并以其替换任务中原有的猎狼犬直升机",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 9,
          name: "无果之路",
          image: "File:Soviet 09 Roadtonowhere.png",
          summary: "在尤里的帮助下，苏联设法从格连吉克救回了两个MIDAS弹头，并准备部署它们。盟军使用了他们仍然不稳定的超时空传送设备发动了孤注一掷的攻击，以阻止洲际导弹的发射。",
          detailPage: {
            title: "无果之路",
            url: "https://moapyr.miraheze.org/wiki/%E6%97%A0%E6%9E%9C%E4%B9%8B%E8%B7%AF"
          },
          infobox: {
            title: "无果之路",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "死从天降"
                  },
                  {
                    label: "下一个",
                    value: "战争狂人"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "险象环生"
                  },
                  {
                    label: "之后",
                    value: "铁血前线"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，克麦罗沃州"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n成功保护了两辆白杨M发射台不被破坏\n发射的洲际导弹摧毁了包括超时空传送仪和命运科技实验室在内的黑森林基地"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n心灵部门"
                  },
                  {
                    label: null,
                    value: "欧洲联盟\n太平洋阵线"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "保护白杨M发射台至其发射"
                  },
                  {
                    label: null,
                    value: "消灭苏联部队\n阻止洲际导弹发射"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "基础苏俄军备\n数量有限的苏俄高级单位\n哨兵防空车\n超能力部队"
                  },
                  {
                    label: null,
                    value: "大部分欧盟与太平洋阵线军备\n传送至陆地上的企业航空母舰"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare & Terumasa"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在尤里的帮助下，苏联设法从格连吉克救回了两个MIDAS弹头，并准备部署它们。盟军使用了他们仍然不稳定的超时空传送设备发动了孤注一掷的攻击，以阻止洲际导弹的发射。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 无果之路是苏维埃联盟第一幕中的第九个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，欢迎重归欧洲战场。不过想必你已经知道，这里的情况并不尽如人意，虽然我们已经取得了重大进展，但被迫再次停下来进行整顿，因为虽然我们占领了大部分德国领土，但伤亡十分惨重，中苏联军也被阻挡在黑森林的命运科技实验室之外。而更糟糕的是，大部分MIDAS弹头都被摧毁了，而最高指挥部却完全没有告知我们！直到尤里同志告诉我们他将两枚MIDAS弹头藏了起来，并抹去了大部分知情者的记忆以防止情报泄漏给盟军，但即使如此盟军的间谍还是比我们先一步知道了这些情况。尤里声称他如此做的目的是为了防止弹头被墨丘利卫星摧毁，但直到埃菲尔铁塔被一道激光摧毁前，我们并不知道有关墨丘利的情报。他还提醒说盟军试图使用上次战争中突袭苏联所使用的超时空科技，但我们今天得到的消息才证实，盟军正试图重建不稳定的超时空传送仪！"
                },
                {
                  type: "paragraph",
                  text: "最高指挥部要求你保护最后两枚弹头，因为他们急于向黑森林的命运科技实验室发射它们，德国的西格弗里德也在那里进行研究。潮水一般的盟军部队正通过不稳定的超时空传送仪赶来，并且很快就会发动攻击。一旦这里的任务结束了，你最好尽快返回美国。无论尤里在计划着什么，我们都不希望你被卷进去。现在，你还是有被送进古拉格集中营的危险。我们的内卫兵已经开始把我们的家人转移至美国，以防万一。或许我们所有人终有一天都将在美国再会..."
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 在盟军的超时空攻击中保护白杨M"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "任务完成了，一枚MIDAS弹头已经发射，它将抹平黑森林。欧洲联盟军队现在正全线撤退。将军同志，我能预感到，胜利已经为期不远了！",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "尽管盟军部队朝着克麦罗沃州发动了无数次突击，甚至是抱着同归于尽的心态向白杨M发射台冲锋，但是在将军同志的指挥下，这些冲锋终究只是徒劳。MIDAS导弹发射后直接消灭了黑森林的盟军部队，虽然盟军部队中一些重要的科研人员和指挥成员安全撤离，但是黑森林的覆灭也就此导致盟军在欧洲大陆上全面溃败。不久之后，德国和荷兰相继被苏联占领。除了法国依旧有少量盟军抵抗军在反击之外，整个欧洲大陆都处于苏联掌控之下。最高指挥部也借此开始筹备对盟军最后的落脚点——英国的最终作战计划。"
                },
                {
                  type: "paragraph",
                  text: "形势似乎一片大好，不过对于将军同志和其他理智的将领来说，他们明白一个道理——盟军此时已是背水一战，他们必定会倾尽一切来拼死保护英国。所以这场总决战绝对没有想象中的那么轻松。而就在英吉利海峡决战打响后不久，将军同志却收到了一个奇怪的任务：帮助中国盟友解决一个麻烦——摧毁矗立在西藏的一座已经控制了不少中国部队的心灵信标..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $30000",
                          children: []
                        },
                        {
                          text: "直升机碉堡最多能提供五次资金补给，总计$15000。",
                          children: []
                        },
                        {
                          text: "盟军传送的进攻部队最少。",
                          children: []
                        },
                        {
                          text: "移除了所有的西风火炮、暴风雪坦克和冥卫坦克。",
                          children: []
                        },
                        {
                          text: "最后一支磁爆步兵空降改为两名辐射工兵，并加入了更多伞兵增援。",
                          children: []
                        },
                        {
                          text: "玩家附近的三处关口各有一座盟友的磁爆线圈，且各有一名磁爆步兵为其充能。",
                          children: []
                        },
                        {
                          text: "玩家能获得四架猎狼犬直升机和额外一队由磁能巡航坦克和哨兵防空车组成的支援。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $20000",
                          children: []
                        },
                        {
                          text: "直升机碉堡最多能提供四次资金补给，总计$12000。",
                          children: []
                        },
                        {
                          text: "较休闲难度下盟军传送的进攻部队数量大幅增加。",
                          children: []
                        },
                        {
                          text: "欧盟会传送装载狙击手的执政官装甲步兵车和装载一定步兵的战斗要塞攻击玩家步兵。",
                          children: []
                        },
                        {
                          text: "最后一支磁爆步兵空降改为两名辐射工兵，并加入了更多伞兵增援。",
                          children: []
                        },
                        {
                          text: "玩家附近的三处关口各有一座盟友的磁爆线圈。",
                          children: []
                        },
                        {
                          text: "玩家能获得两架猎狼犬直升机和额外一队由磁能坦克和哨兵防空车组成的支援。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金: $10000",
                          children: []
                        },
                        {
                          text: "直升机碉堡最多能提供三次资金补给，总计$9000。",
                          children: []
                        },
                        {
                          text: "盟军传送的进攻部队数量最多。",
                          children: []
                        },
                        {
                          text: "盟军会派出更多装载狙击手的执政官装甲步兵车以及装载一定步兵的战斗要塞攻击玩家。",
                          children: []
                        },
                        {
                          text: "移除了基地内的维修起重机。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S09B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "地图左上角有一辆宣传车，它会持续播放全地图都能听见的劝诱向盟军投降的宣传语音，玩家摧毁它之后可以获得钱箱。这其实是对红色警戒2的原任务超时空防御战的致敬，在原任务里摧毁宣传车会出现揭示全图的工具箱。",
                          children: []
                        },
                        {
                          text: "摧毁地图西北部的一座旧战争工厂可以获得一辆猛犸坦克。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.3.5版本以前，本任务的地图尺寸比现在小，没有炮灰友军，地形基本上没有任何美化修饰。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本以前，玩家可以利用磁能巡航坦克的EMP来让白杨M瘫痪，这会让白杨M“提早发射”。而在3.3.5版本后对这个现象进行了处理。",
                      children: []
                    },
                    {
                      text: "在3.3.6版本以前，本关有句臭名昭著的名台词。在第一波磁能巡航坦克支援到达战场一段时间后，副官会说道：“我们先进的磁能坦克已经完全超越了老式的猛犸坦克和天启坦克。”。然而实际情况却是，天启坦克的综合强度要显著高于磁能巡航坦克，即便是老式的猛犸坦克也略胜一筹。因此在3.3.6版本更新后，此文本更改为在“性价比上超越了两者”。",
                      children: [
                        {
                          text: "也正是因为这一句名台词，部分社区玩家会以“先进”来代指磁能巡航坦克。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务可以看作是红色警戒2中苏联战役的第七个任务超时空防御战的复刻，两个任务中苏联都需要防御盟军的超时空攻击。不同的是，原任务中是保护苏联位于乌拉尔山的实验室，而本任务则是保护位于克麦罗沃州的MIDAS弹头。",
                      children: []
                    },
                    {
                      text: "补给资金的直升机坪碉堡在玩家的资金低于$2000时才会发挥效果。在该前提下，直升机坪碉堡在玩家拾取上一个钱箱后3分钟提供一个新的钱箱。",
                      children: []
                    },
                    {
                      text: "本任务里，会有一艘企业航空母舰被盟军超时空传送至陆地，还会有一艘传送进前哨站内部。在3.3.6版本的更新中，攻城旗舰不再会被心灵控制，但本关的企业航空母舰仍然可以被玩家控制并使用。这可能是本关的特殊设计。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在本任务的最后几秒时，玩家的作战控制将会强制断开，并播放MIDAS洲际导弹发射的场景。然而在这几秒内敌人并不会停止攻击，这导致两辆白杨M发射台都有在这几秒内被摧毁的可能性。滑稽的是，此时它们被摧毁却不会导致任务失败，甚至可能出现明明MIDAS洲际导弹还没发射就被摧毁了却仍显示任务完成的搞笑场面。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "修复了钱箱给予机制，不再可能在正常情况下中断给予",
                          children: []
                        },
                        {
                          text: "改写了介绍磁能巡航坦克的“名台词”",
                          children: []
                        },
                        {
                          text: "为玩家提供了放射性装甲贝塔技能",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "扩大了地图，对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "加入了用于撑场面的炮灰队友AI",
                          children: []
                        },
                        {
                          text: "开场增加一个从左下基地切换到玩家前哨站的镜头跳转",
                          children: []
                        },
                        {
                          text: "更换了派发补给用的岗哨的造型",
                          children: []
                        },
                        {
                          text: "白杨M现在免疫EMP效果，以阻止发生被磁能巡航坦克强制攻击造成的“过早发射”现象",
                          children: []
                        },
                        {
                          text: "玩家的一部分步兵现在初始载入了战斗碉堡内",
                          children: []
                        },
                        {
                          text: "现在玩家会像在任务和平条约中那样定期获得应急碉堡的使用权",
                          children: []
                        },
                        {
                          text: "现在任务一开始就拥有全图视野",
                          children: []
                        },
                        {
                          text: "全面调整了敌军进攻小队构成",
                          children: []
                        },
                        {
                          text: "玩家的前哨站处增加一座战地情报局",
                          children: []
                        },
                        {
                          text: "玩家的前哨站处增加一座科技混凝土碉堡，且初始部队中增加一名辐射工兵",
                          children: []
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "白杨发射平台的血量增加",
                          children: []
                        },
                        {
                          text: "钱箱的生成速度减慢",
                          children: []
                        },
                        {
                          text: "增加了两个地图彩蛋",
                          children: []
                        },
                        {
                          text: "地图上增加了一些可以被占领的精英级重型坦克",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "维修无人机能从斯大林之拳中被正确建造了",
                          children: []
                        },
                        {
                          text: "任务结尾只会有一枚MIDAS发射而不是两枚都发射，以符合剧情需要",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        },
                        {
                          text: "现在给出了更详细的任务地点：由俄罗斯中部改为俄罗斯，克麦罗沃州",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 10,
          name: "战争狂人",
          image: "File:Soviet 10 TheLunatic.png",
          summary: "一座本该控制着叛军的心灵信标现已被叛军夺取。苏俄对这座装置出现在盟友的国土上大为震惊。为了解决这场危机，苏俄意识到必须使用非常规的战术来确保行动的成功。",
          detailPage: {
            title: "战争狂人",
            url: "https://moapyr.miraheze.org/wiki/%E6%88%98%E4%BA%89%E7%8B%82%E4%BA%BA"
          },
          infobox: {
            title: "战争狂人",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "无果之路"
                  },
                  {
                    label: "下一个",
                    value: "不可撼动"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "保险失效"
                  },
                  {
                    label: "平行",
                    value: "曙光"
                  },
                  {
                    label: "之后",
                    value: "杀戮刑场"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "中国，西藏"
                  },
                  {
                    label: "结果",
                    value: "苏俄胜利\n解除了该地区中国部队的心灵控制\n苏俄与中国关系恶化"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "反动派叛军\n被心控的中国部队（后恢复自由）"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁心灵信标以解除中国部队的心灵控制\n撤离沃尔科夫"
                  },
                  {
                    label: null,
                    value: "保护心灵信标"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "沃尔科夫和契特卡伊\n一艘无人驾驶的基洛夫飞艇"
                  },
                  {
                    label: null,
                    value: "部分上次世界大战中的老式军备\n大量中国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "一座本该控制着叛军的心灵信标现已被叛军夺取。苏俄对这座装置出现在盟友的国土上大为震惊。为了解决这场危机，苏俄意识到必须使用非常规的战术来确保行动的成功。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 战争狂人是苏维埃联盟第一幕中的第十个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，欧洲资产阶级的最后时刻已经来临。除了一些盟军残部仍在法国顽抗之外，残余的盟军都已经撤退到了英国。看起来克里姆林宫希望尽快结束战争，并且已经批准使用最后的MIDAS弹头，目前的障碍仅有盟军用来保护英国免遭洲际导弹袭击的短剑防御系统了。整个共产国际的军队都已聚集到法国北岸。最高指挥部确信战争必定胜利，甚至忽视了盟军还并未被击败的事实。对于你，他们则有其他安排：他们发现中国西部一带发生了大规模的内战，而导致内战的原因是一个你一定非常感兴趣的东西：心灵信标。我们目前的猜测是，当中国大部队专注于对欧洲和日本的远征而无暇顾及国内的时候，反动派分子见缝插针，在西藏建立了一座心灵信标。心灵信标的作用范围相当惊人，我们俘获的美国科学家怀疑：心灵信标仅需很少的能量就可以维持控制效果，而大部分的能量则被用来提升控制范围。"
                },
                {
                  type: "paragraph",
                  text: "目前中国对此事一直三缄其口，然而内战造成的重大伤亡也会影响我们在欧洲战场的计划。使用MIDAS导弹更是无稽之谈，它应当用来轰炸伦敦，即使可以使用，中国也不可能允许我们这么做。我们被迫使用非常规战术：使用机械化作战，摧毁那个本就不该出现的信标。"
                },
                {
                  type: "paragraph",
                  text: "但最大的问题是，他们是怎么获得心灵信标的？除了最高指挥部以外，只有少数人才知道心灵信标的作用。对于其他人而言，被信标控制的美国人不过是自愿加入我们的部队而已。而唯一能够将心灵信标部署在那里的人，也就只有尤里了。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 在防空火力中保护基洛夫飞艇\n任务目标二： 让你的部队撤离到运输机上\n任务目标三： 沃尔科夫必须存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们已经成功地摧毁了心灵信标，但情况发生了意想不到的转变。中国人竟愤怒地谴责我们在西藏的干涉行动并要求解释，而他们自己却否认这个心灵信标的存在。做好最坏的打算吧，同志。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "无人驾驶的基洛夫空艇成功摧毁了心灵信标，但可能是由于当地部队还没搞清楚是什么情况，中国部队并没有和反动部队交火。随着警戒部队越来越多，沃尔科夫只得选择搭乘一架废弃的运输机以撤离。"
                },
                {
                  type: "paragraph",
                  text: "然而云茹的部队也赶到了战场，在处理当地动乱的同时也开始了对沃尔科夫的调查。中方也愤怒的谴责苏俄在其国土内的所作所为，声称这是大国沙文主义。而苏俄则认为中国作为盟友，却总是不肯坦诚与其他伙伴分享信息，并且鉴于心灵信标的存在，苏俄怀疑中国有窃取盟友科技的行为。从此刻开始，中国与苏俄之间的关系便恶化了。"
                },
                {
                  type: "paragraph",
                  text: "西藏事件之后，将军同志向罗曼诺夫总理谏言了对中国与尤里的种种行为的疑虑，并申请前往日本调查有关中国对日本作战的种种信息。罗曼诺夫总理批准了这一请求，随后将军同志率领部队前往位于鹿儿岛大川瀑布的金川工业研究基地开始了自己的调查行动。然而谁都没想到的是，这次行动却彻底导致了中国与苏俄两个盟友的关系彻底破裂，并由此爆发了数场手足相残的厮杀..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "地图上的防御部队最少",
                          children: []
                        },
                        {
                          text: "地图上增加三个医疗工具箱",
                          children: []
                        },
                        {
                          text: "初始位置有火力强化和护甲强化工具箱各一个",
                          children: []
                        },
                        {
                          text: "除战斗碉堡外，所有挡在路上的防御建筑都会被移除",
                          children: []
                        },
                        {
                          text: "移除了所有女娲加农炮",
                          children: []
                        },
                        {
                          text: "心灵信标附近的防空火力会被揭示出来",
                          children: []
                        },
                        {
                          text: "当玩家接近地图右方的斜坡时会收到警告，并且斜坡上的两个战斗碉堡将会被揭示出来",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "较休闲难度下地图上的防御部队有所提升",
                          children: []
                        },
                        {
                          text: "心灵信标附近的防空火力会被揭示出来",
                          children: []
                        },
                        {
                          text: "移除了所有女娲加农炮",
                          children: []
                        },
                        {
                          text: "当玩家接近地图右方的斜坡时会收到警告，并且斜坡上的两个战斗碉堡将会被揭示出来",
                          children: []
                        },
                        {
                          text: "当基洛夫飞艇摧毁心灵信标后，中国会在地图中空投更多伞兵",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "地图上的防御部队最多",
                          children: []
                        },
                        {
                          text: "当基洛夫飞艇摧毁心灵信标后，中国会在地图中空投大量伞兵",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S10B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "quote",
                      text: "这是一座连接着地下隧道网络的矿井，这可能能够解释这些反动派叛军是如何占领这片区域的。",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "占领地图左上角的矿井会触发上述文本，并获得揭示全图视野的工具箱。",
                          children: []
                        },
                        {
                          text: "在地图右上方，心灵信标所在的悬崖后有一位友方的工程师，玩家在摧毁信标后到其附近后，他会加入玩家的队伍。不同于其他小队作战的任务，本关中玩家有$5000初始资金，可以在利用上述工程师占领敌人生产设施后组织起一支部队，并训练更多工程师占领地图上的两座油井获得更多的资金。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在早期开发阶段，本关的名字叫Open Mind。",
                      children: []
                    },
                    {
                      text: "3.0版本中占领地图左上角矿井后的文字信息与现在完全不同，内容大意为苏军发现矿井下存储了大量蜻蜓无人机，但需要占有三座雷达站才能破解它们的控制权。当时即使占领了敌军基地也不能训练更多工程师，而且地图上也没有三座雷达站，苏军最后认为那些蜻蜓无人机毫无用武之地。",
                      children: []
                    },
                    {
                      text: "3.0版本时期的契特卡伊不能攻击恐怖机器人、沃尔科夫也会被恐怖机器人秒杀，地图中的恐怖机器人比现在更多；图中又埋满了伤害相比现在更高的EMP地雷；并且沃尔科夫没有磁能榴弹而是使用电击攻击建筑，对建筑的效率更低，而地图左侧需要摧毁的那堆磁能反应炉旁边甚至没有油桶。这些因素导致这关成为3.0时期四大反人类难度任务之一。",
                      children: []
                    },
                    {
                      text: "在3.3.5之前的版本里，本关的背景剧情完全不同。在以前的版本里，是中国主动向苏俄发出请求，并主动承认了心灵信标的存在，因此苏俄才出兵摧毁心灵信标。但由于这个剧情与之后“中国谴责苏俄的干涉”和“中国否认心灵信标的存在”前后矛盾且完全不合理。因此3.3.5版本更新后剧情改为中国一直对信标之事保密，是苏俄自己察觉了心灵信标的存在，并未经中国方面的同意就向西藏擅自出兵。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本前，心灵信标被摧毁后，契特卡伊会在一段时间后莫名其妙地损坏。彼时若设法成功让他登上飞机，留下的便是沃尔科夫，导致在结尾过场中孤独无助的沃尔科夫被孑然一身的云茹用EMP瘫痪。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本关的基洛夫飞艇的飞行速度被刻意调低，这使玩家的时间更加充足，但是也让基洛夫飞艇更难飞离防空武器的攻击范围，即使一名防空步兵也能造成很大威胁。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "任务结尾出现的云茹现在为茶色，并会有一些中国部队陪同",
                          children: []
                        },
                        {
                          text: "增加一条对敌方女娲加农炮的介绍",
                          children: []
                        },
                        {
                          text: "任务中涉及到原叛军的内容有改写",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，并在地图上摆放了新的树种。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "契特卡伊现在也是初始精英级了",
                          children: []
                        },
                        {
                          text: "结局事件进行了优化，现在只有沃尔科夫和契特卡伊能够登机，且沃尔科夫登机触发胜利事件",
                          children: []
                        },
                        {
                          text: "沃尔科夫和契特卡伊血量下降",
                          children: []
                        },
                        {
                          text: "哨兵不会在被沃尔科夫攻击一次后完全罢工",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "犰狳载具已被修正为破坏神载具",
                              children: []
                            },
                            {
                              text: "叛军的犀牛坦克改为旧重型坦克",
                              children: []
                            },
                            {
                              text: "契特卡伊现在不会在阶段二中途莫名其妙地自毁，并增加了契特卡伊上飞机的判定",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "彩蛋工程师的颜色由深绿色变为橙色",
                          children: []
                        },
                        {
                          text: "用彩蛋工程师占领敌军基地后能够训练更多工程师",
                          children: []
                        },
                        {
                          text: "调整秘密彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "沃尔科夫初始就为精英级",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 11,
          name: "不可撼动",
          image: "File:Soviet 11 Unshakeable.png",
          summary: "苏俄获得的情报涉及到一项针对日本的武器开发商——金川工业的一些秘密行动。为了查明事件的真相，苏俄将尝试占领日本的金川装配车间，夺取他们的技术并为自己所用。",
          detailPage: {
            title: "不可撼动",
            url: "https://moapyr.miraheze.org/wiki/%E4%B8%8D%E5%8F%AF%E6%92%BC%E5%8A%A8"
          },
          infobox: {
            title: "不可撼动",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "战争狂人"
                  },
                  {
                    label: "下一个",
                    value: "巨龙风暴"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "杀戮刑场"
                  },
                  {
                    label: "之后",
                    value: "焦点转移"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "日本，鹿儿岛，大川瀑布"
                  },
                  {
                    label: "结果",
                    value: "苏俄胜利\n中国和太平洋阵线间的合作关系以及获取金川工业科技的计划暴露\n中俄战争全面爆发"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "太平洋阵线叛军\n中国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "调查中国关于金川工业的行动\n消灭敌军部队\n保护地震平衡杆"
                  },
                  {
                    label: null,
                    value: "隐藏中日联盟的情况\n消灭苏俄部队\n摧毁地震平衡杆"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "两名破坏者 (先锋)\n部分苏俄军备\n莫拉莱斯\n火炮机车\n友川纪夫 (暂时合作)"
                  },
                  {
                    label: null,
                    value: "大量中国军备\n部分太平洋阵线军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Speeder & Takitoru"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "苏俄获得的情报涉及到一项针对日本的武器开发商——金川工业的一些秘密行动。为了查明事件的真相，苏俄将尝试占领日本的金川装配车间，夺取他们的技术并为自己所用。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 不可撼动是苏维埃联盟第一幕中的第十一个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "看来我们的预料是正确的，同志：进攻英国的行动失败了。短剑系统依旧在运行。欧洲联盟和美国残余海军的联合过于强大，大部分的共产国际舰队已被击沉。最高指挥部向我们表示，他们将再一次尝试进攻英国，但他们似乎只是想让你再度服从他们傲慢的命令。你被派去防守危险的远东地区，好消息是，罗曼诺夫亲自批准了你的请求：调查一直以来在中国身上显现的种种疑点。中国仍然否认建造了心灵信标，并且对我们在西藏的干涉表达了极度的不满，而我们也急需这起事件的答案。罗曼诺夫的脸色看起来很差，但他明确表示：我们需要找出背后的真相，并且他承诺会向最高指挥部保密。我们找到了一个合适的目标：一座还未被占领的金川研究中心。我们需要了解中国究竟提取了多少金川工业的技术，以及他们是否按照协议与共产国际一同分享了这些技术。"
                },
                {
                  type: "paragraph",
                  text: "我们同时获得了向总理对尤里最近的行为表达质疑的机会，然而他被传唤时并未出现，看来他已经逃跑了。根据拉丁同盟传来的消息，天蝎组织的头头拉什迪能够从关那塔摩监狱脱逃的唯一可能便是心灵部门的施以援手。结合过去几个月发生的种种事件来看，尤里似乎一直在大幅度左右着事情的发展。我们会弄清楚这些的，但首先我们需要进入那座基地。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 渗透盟军科技中心\n任务目标二： 占领金川工业装配车间\n任务目标三： 消灭敌军部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "事态终于到了这一步：中国有自己的打算，他们与太平洋阵线达成了协议，中日联军的大量军队已经在往边境线处集结。同志，我们必须惩罚这些背叛苏维埃大业的叛徒！",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "鹿儿岛事件揭露了一个震惊众人的事实——中国有着一套自己的算盘，在战斗中与将军同志暂时合作的太平洋阵线战斗英雄友川纪夫告知了太平洋阵线和中国之间不为人知的秘密：早在战争爆发之前，中国就与太平洋阵线的核心成员日本秘密签订了互不侵犯条约，这也正是中国可以轻松占领日本的原因之一——因为除去像友川纪夫这样绝对忠于盟军的少部分成员之外，大部分成员要么选择了投降，要么早就直接叛变。这也可以解释为什么战争早期太平洋阵线对海参崴发动进攻时中国面对他们的入侵选择了按兵不动而不是及时响应苏联的应对请求，因为这场突袭本身就是在中国的默许下发动的。"
                },
                {
                  type: "paragraph",
                  text: "鉴于已经没有隐藏秘密的必要了，中国彻底与苏俄撕破脸皮，苏维埃联盟也因此破裂。直白地讲，中国并不想彻底消灭苏俄，但中国的确希望苏俄与拉丁同盟能够认同中国在共产国际中的领导地位。换句话说，便是让苏俄和拉丁同盟认中国作为“老大哥”来主导世界革命。而这种事是苏俄绝对不可能答应的。很快，中国与太平洋阵线的叛军部队组成了一支强大的联合兵团对苏俄发起了攻击，在这之前，中国的渗透突击队还前往克麦罗沃州摧毁了苏联最后一颗MIDAS导弹。为了确保苏俄在共产国际中的领导地位，也是为了保护自己祖国的安全，将军同志随后前往滨海边疆区北部，作为该地区唯一的苏联指挥官组织反击，击退中日联军的进攻。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "三阶段前来摧毁地震平衡杆的中国部队到达时间：15分钟",
                          children: []
                        },
                        {
                          text: "中国部队进攻地震平衡杆的强度较低，进攻部队中不包含基洛夫飞艇",
                          children: []
                        },
                        {
                          text: "科技中心旁没有盟军军犬守卫，与其相关的一句提示文本也随之移除。",
                          children: []
                        },
                        {
                          text: "地图上的大部分敌方防御设施会被移除。",
                          children: []
                        },
                        {
                          text: "地震平衡杆基地三处入口前部署的EMP地雷会被移除。",
                          children: []
                        },
                        {
                          text: "地震平衡杆基地内的部分敌军部队会被移除。",
                          children: []
                        },
                        {
                          text: "二阶段获得的步兵援军中增加十名动员兵、八名防空步兵、六名磁爆步兵和两名喷火工兵。",
                          children: []
                        },
                        {
                          text: "地图上的两座科技重炮阵地初始不归敌方所有。",
                          children: []
                        },
                        {
                          text: "二阶段会获得两辆额外的飞毛腿导弹发射车和两艘额外的收割巡逻艇。",
                          children: []
                        },
                        {
                          text: "取消了玩家在攻击地图右上角敌方的两座核子反应炉时会有敌方增援部队反击的设定。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "三阶段前来摧毁地震平衡杆的中国部队到达时间：13分钟",
                          children: []
                        },
                        {
                          text: "中国部队进攻地震平衡杆的强度中等",
                          children: []
                        },
                        {
                          text: "二阶段到达的步兵援军中增加四名动员兵、四名防空步兵和四名磁爆步兵。",
                          children: []
                        },
                        {
                          text: "二阶段会获得两艘额外的收割巡逻艇。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$20000",
                          children: []
                        },
                        {
                          text: "三阶段前来摧毁地震平衡杆的中国部队到达时间：12分钟",
                          children: []
                        },
                        {
                          text: "中国部队进攻地震平衡杆的强度最高，且会有更多针对地震平衡杆的攻击",
                          children: []
                        },
                        {
                          text: "地震平衡杆附近的一座机器人控制中心会被移除。",
                          children: []
                        },
                        {
                          text: "科技中心前后各有一座闸门封口。",
                          children: []
                        },
                        {
                          text: "二阶段获得的援军中不包含飞毛腿导弹发射车。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S11B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "地图左侧高地下有一处下水道沟渠入口，使用疯狂伊文或海豹突击队炸开它可以获得隐藏增援（一辆破坏神载具加六个辐射工兵）。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在早期开发阶段，本关的名字叫Enter the Machine。",
                      children: []
                    },
                    {
                      text: "3.3.5版本前，友川纪夫出场时是蓝色，但在接受将军指挥后所属色会变为苏俄的红色。这与剧情中为了阻止中国军队摧毁地震平衡杆而暂时与苏俄联手的行径显然并不相符，更像是友川纪夫直接投靠了苏俄。因此在3.3.5版本更新后这个细节被修正了。",
                      children: []
                    },
                    {
                      text: "3.0版本时期，如果玩家不尽快摧毁或者占领敌方生产类建筑，敌对Ai会不断出兵，打乱玩家部署；同时在3.0时期的中国基地内有盟军战争工厂和盟军空军指挥部，但后续版本就换成了苏军空军基地和苏军战争工厂，纠正了这一错误。",
                      children: []
                    },
                    {
                      text: "同样也是3.0时期，如果玩家占领了中国基地的建造厂或者其他苏系生产建筑，生产出来的是苏俄军备，而不是中国军备。3.3.0以后的版本则修改了这一设定。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "由于同友川纪夫的暂时合作，本关成为除焚风起源战役以外唯一可以指挥其它阵营的英雄的战役。",
                      children: []
                    },
                    {
                      text: "接近地图右下角高地附近时会获得一批由犀牛坦克、维修无人机和破坏者组成的援军。",
                      children: []
                    },
                    {
                      text: "地图左上角高地里面的一座寺庙附近藏着一个火力升级工具箱和一个护甲升级工具箱。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "二阶段运送援军的旅行者运输艇偶尔不会返回。",
                      children: []
                    },
                    {
                      text: "中国的增援部队有概率卡在地图右下角。",
                      children: []
                    },
                    {
                      text: "二阶段的工程师小队支援技能的信号弹提示为盟军的蓝色信号弹，而非苏军的红色信号弹。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "进一步美化了地形",
                          children: []
                        },
                        {
                          text: "简化了最后一个任务目标",
                          children: []
                        },
                        {
                          text: "普通难度下不再会出现有关闸门的提示",
                          children: []
                        },
                        {
                          text: "地图扩张后玩家会获得收割巡逻艇增援，休闲与普通难度下还有额外一批",
                          children: []
                        },
                        {
                          text: "增加了对友川纪夫作战功能的简短介绍，友川纪夫对未来坦克的介绍也会提到金川工业偷窃美军科技的事件",
                          children: []
                        },
                        {
                          text: "任务简介和战场报告有少量改写",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对地形进行了美化，对各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "友川纪夫的所属色现在始终为蓝色，归玩家控制时不再是红色",
                          children: []
                        },
                        {
                          text: "将任务中错误出场的犰狳载具全部替换为破坏神载具",
                          children: []
                        },
                        {
                          text: "金川工业装配车间旁的未来坦克现在不会被任何部队主动攻击",
                          children: []
                        },
                        {
                          text: "修正了地图右上方一处局部光照失效的问题",
                          children: []
                        },
                        {
                          text: "一支援军内的布拉提诺火箭车现在被替换为维修无人机",
                          children: []
                        },
                        {
                          text: "和莫拉莱斯一同到达的四名磁爆步兵被替换为八辆火炮机车",
                          children: []
                        },
                        {
                          text: "中国基地的所有建筑现在初始为满耐久度且会自动维修，新增医疗碉堡、起重机、雷达和战地情报局",
                          children: []
                        },
                        {
                          text: "移除了本关中国基地的心灵科技，不过玩家的乌贼仍旧保留",
                          children: []
                        },
                        {
                          text: "略微提升了莫拉莱斯和友川纪夫的血量",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，比如将开局的劫持者也改为破坏者，并将科技中心附近的闸门和军犬设定为更难的难度下才会出现",
                          children: []
                        },
                        {
                          text: "为体现剧情设定合理性，玩家占领的金川工业车间附近的中国基地，能够建造中国军备，而不是苏俄军备",
                          children: []
                        },
                        {
                          text: "中国基地附近的太平洋阵线部队建筑改为了中国部队建筑",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 12,
          name: "巨龙风暴",
          image: "File:Soviet 12 Dragonstorm.png",
          summary: "两个巨人之间的战争已经打响，苏俄的新敌人不会容许他们的胜利，一支强大的军队已经侵占了滨海边疆区，还囚禁了他们的英雄，苏俄军队将再一次保卫自己的祖国。",
          detailPage: {
            title: "巨龙风暴",
            url: "https://moapyr.miraheze.org/wiki/%E5%B7%A8%E9%BE%99%E9%A3%8E%E6%9A%B4"
          },
          infobox: {
            title: "巨龙风暴",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "不可撼动"
                  },
                  {
                    label: "下一个",
                    value: "暗鸦"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "焦点转移"
                  },
                  {
                    label: "平行",
                    value: "失忆"
                  },
                  {
                    label: "之后",
                    value: "猎头者\n奇点"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，滨海边疆区北部"
                  },
                  {
                    label: "结果",
                    value: "决定性的苏俄胜利\n震慑了入侵苏俄的中国部队\n确定了苏俄在革命中的主导地位"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "中国\n太平洋阵线叛军"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "消灭中国和太平洋阵线部队"
                  },
                  {
                    label: null,
                    value: "消灭苏俄部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量苏俄军备\n心灵探测器、克隆缸和巨型乌贼（短暂可用，开战后不久便失去了相关科技）\n莫拉莱斯和一些火炮机车（开战后不久抵达）\n沃尔科夫和契特卡伊（被中国部队囚禁，可被苏俄部队解救）\n包括天启坦克和一辆机动建设车在内的内陆援军"
                  },
                  {
                    label: null,
                    value: "大量中国军备\n大多数太平洋阵线军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "两个巨人之间的战争已经打响，苏俄的新敌人不会容许他们的胜利，一支强大的军队已经侵占了滨海边疆区，还囚禁了他们的英雄，苏俄军队将再一次保卫自己的祖国。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 巨龙风暴是苏维埃联盟第一幕中的第十二个任务，也是苏联在第一幕的结局任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，这一切最终还是发生了！命运注定了两个巨人间的战争。也许是由于我们在日本的行动太过接近真相，但中国宣战的计划似乎也绝非一朝一日之事，这也能够解释战争开始以来发生的种种事件。我们早该警觉这一点，尤其在太平洋阵线第一次入侵我国海岸时，我们就应该察觉到中国漠视他们的进军而按兵不动背后的真相。友川纪夫，那位已经流亡的太平洋阵线的英雄向我们表示，中日之间确实签订了秘密条约，这也是中国能够如此轻松地攻占日本的原因。尽管友川并不知道条约的细节，但他怀疑这牵涉到几十年前，日本仍处于美国的保护之下时，在为决定独立还是并入美国的问题举行的公投上，中国做了一些动作。也并非所有太平洋阵线的部队都接受了条约，友川本人就是其中之一，但至少这件事就完全说得通了！"
                },
                {
                  type: "paragraph",
                  text: "现在，中国部队正跨越边界进入我国远东地区。他们似乎并不打算将我们彻底消灭，但可以肯定他们妄图强迫我们以及拉丁同盟承认他们在这次革命中的主导地位。但对莫斯科来说，这等同于否定了整个革命的理念。因此这场战斗比我们与同盟国联军的战斗更具重要意义。中国的情报系统十分优秀，这让他们能够在开战之初就摧毁硕果仅存的MIDAS导弹。此外，他们还瘫痪了沃尔科夫和契特卡伊，并命令他们年轻的天才科学家云茹尝试破坏他们的控制系统，妄图使我们的英雄对我们举起武器。作为此区域唯一的指挥官，你必须完成看起来不可能完成的任务：为了我们的祖国和世界革命，击退他们的侵略，一旦我们输掉这场战争，那我们长久以来所做的一切努力都将化为泡影。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 消灭滨海边疆区的敌军部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们取得了最终的胜利。中国已经失去了进攻的锐气，世界正在我们脚下颤抖，认为我们仍然拥有心灵部门和MIDAS导弹。尽管叛徒尤里的去向仍是个未解之谜，但至少这场战争已经结束了。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "尽管在战斗初期遭受了不少伤亡，但苏俄最终还是成功击退了进攻滨海边疆区的中国部队。虽然不服气，但中国也不得不承认这次战斗的失利，并思考与苏俄对抗之间出现的问题和差距。共产国际领导人的宝座依然属于苏俄，而随着胜利的到来，苏俄也强化牢固了自己的统治。虽然他们在这场战争中失去了最后一颗MIDAS弹头，心灵部门也随之叛逃，然而其他各国成员仍旧相信苏俄依旧保有MIDAS导弹以及心灵部门的支援。无论如何，战争结束了。尽管之后仍有各种小股冲突爆发，但接下来的两年整体还是和平的。"
                },
                {
                  type: "paragraph",
                  text: "而将军同志在这之后回到了美国，或者说，现在应该称为苏维埃美利坚。在北美洲与雷泽诺夫还有库可夫两位曾经共事的战友维护苏联对北美的统治，并尽可能击败剩余的美军反抗者。"
                },
                {
                  type: "paragraph",
                  text: "两年之后，1984年9月1日。将军同志收到了一条请求——调查位于斯大林顿（原华盛顿）的情况。据情报所说，美国本土的反抗军势力将要对斯大林顿发起反攻，将军同志必须要做好防御美军反扑的准备。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$40000",
                          children: []
                        },
                        {
                          text: "中国军队和太平洋阵线叛军的进攻力度最小。",
                          children: []
                        },
                        {
                          text: "西伯利亚援军抵达时间：40分钟",
                          children: []
                        },
                        {
                          text: "地图上增加两个钱箱。",
                          children: []
                        },
                        {
                          text: "一批驻守在悬崖上的女娲加农炮会被移除。",
                          children: []
                        },
                        {
                          text: "",
                          children: []
                        },
                        {
                          text: "地图上的一批水雷会被移除。",
                          children: []
                        },
                        {
                          text: "地图上大量EMP地雷会被移除。",
                          children: []
                        },
                        {
                          text: "太平洋阵线叛军会使用四辆西风火炮通过西风定位机器人轰炸玩家基地。",
                          children: []
                        },
                        {
                          text: "地图上的科技导弹发射井保持中立。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "较休闲难度下中国军队和太平洋阵线叛军的进攻力度大幅提升。",
                          children: []
                        },
                        {
                          text: "西伯利亚援军抵达时间：50分钟",
                          children: []
                        },
                        {
                          text: "较休闲难度下更少的EMP地雷会被移除。",
                          children: []
                        },
                        {
                          text: "开局一段时间后会有一批敌方的狐步舞者战机前来轰炸玩家的雷达站。",
                          children: []
                        },
                        {
                          text: "敌方会持续空投伞兵进攻玩家。",
                          children: []
                        },
                        {
                          text: "开局一段时间后会有一批由喷火工兵与疯狂伊文组成的小队通过空降偷袭玩家建筑。",
                          children: []
                        },
                        {
                          text: "中国会使用放射性装甲贝塔和冷却时间有延长的辐射空袭技能。",
                          children: []
                        },
                        {
                          text: "太平洋阵线叛军会使用八辆西风火炮通过西风定位机器人轰炸玩家基地。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$30000",
                          children: []
                        },
                        {
                          text: "中国军队和太平洋阵线叛军的进攻力度最大。",
                          children: []
                        },
                        {
                          text: "西伯利亚援军抵达时间：60分钟",
                          children: []
                        },
                        {
                          text: "移除了一队由破坏神载具运送的步兵援军。",
                          children: []
                        },
                        {
                          text: "开局一段时间后会有一批敌方的狐步舞者战机前来轰炸玩家的雷达。",
                          children: []
                        },
                        {
                          text: "开局一段时间后会有一批由喷火工兵与疯狂伊文组成的小队通过空降偷袭玩家建筑。",
                          children: []
                        },
                        {
                          text: "地图扩展的时间更快。这会使玩家更早陷入太平洋阵线部队的进攻中。",
                          children: []
                        },
                        {
                          text: "中国军队开局派遣破坏者渗透兵营，即其所有建造和触发的步兵均为老兵级。",
                          children: []
                        },
                        {
                          text: "敌方会持续空降疯狂伊文至玩家基地。",
                          children: []
                        },
                        {
                          text: "中国会使用放射性装甲贝塔和辐射空袭技能。",
                          children: []
                        },
                        {
                          text: "太平洋阵线叛军会使用十二辆西风火炮通过西风定位机器人轰炸玩家基地。",
                          children: []
                        },
                        {
                          text: "太平洋阵线叛军使用的猎杀机器人的冷却间隔较其它两个难度更短。",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:S12B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:DrStPreview.jpg",
                      caption: "内测版的战役图片，注意百夫长攻城机甲出现在了此图中，不知此为废设，还是为了宣传百夫长攻城机甲"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "河流东面有一个浸在水中的龙头雕像，摧毁它可以获得钱箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.0版本中，太平洋阵线基地所在大陆与玩家的大陆间无陆地连接，这使得玩家需要动用一些两栖运输工具或采取空袭的方法进攻太平洋阵线的基地。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "quote",
                  text: "我本以为核武器是禁止使用的。这可不公平呀，将军。",
                  attribution: "- 在玩家建立核弹发射井后武秀荣将军的不满"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "如果玩家建立一座核弹发射井，武秀荣将军也会在太平洋阵线基地建立一座核弹发射井予以回击。",
                      children: []
                    },
                    {
                      text: "莫拉莱斯会在任务开始不久后与一支火炮机车小队空降到战场加入战斗。讽刺的是，这也意味着本任务是目前唯一的苏维埃联盟的四位常规英雄一起出场的战役。虽然云茹是作为敌方单位且开局过场中就离开了战场。",
                      children: []
                    }
                  ]
                },
                {
                  type: "quote",
                  text: "你在援军到达前就结束了战斗。干得漂亮，将军同志！",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "玩家如果能在来自西伯利亚的增援部队抵达之前歼灭所有敌军部队完成任务的话，便会触发上面的文字信息。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "去除了“玩家失去所有建筑后判定CN战败”的自3.0以来一直存在的错误触发",
                          children: []
                        },
                        {
                          text: "任务简报内容有少量扩充",
                          children: []
                        },
                        {
                          text: "普通与终结难度下，由于科技树改动，CN会使用放射装甲贝塔和辐射空袭，普通难度下辐射空袭的冷却时间会延长",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "对地图上的建筑进行了调整",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "移除了开局的天启和部分援军，改之为在一段时间后获得来自西伯利亚的援军，包括四辆天启坦克和一辆MCV",
                              children: []
                            },
                            {
                              text: "移除了中国的心灵部门科技",
                              children: []
                            },
                            {
                              text: "太平洋阵线叛徒的EMP地雷被换成了冷冻地雷",
                              children: []
                            },
                            {
                              text: "莫拉莱斯会加入战斗",
                              children: []
                            },
                            {
                              text: "锁定了空降坦克和斯大林之拳",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "占领太平洋阵线叛徒基地后能正常建造机器人控制中心和科技中心了",
                          children: []
                        },
                        {
                          text: "太平洋阵线叛徒的颜色变为深棕色",
                          children: []
                        },
                        {
                          text: "修复了PF叛徒基地被灭后的大型增援被卡住的问题",
                          children: []
                        },
                        {
                          text: "增加了秘密彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "强化了敌方AI",
                          children: []
                        },
                        {
                          text: "为玩家基地增加了空军基地和科技钻油井，中国基地增加了空军学院，太平洋阵线基地增加了科技机场",
                          children: []
                        },
                        {
                          text: "强化了沃尔科夫和契特卡伊",
                          children: []
                        },
                        {
                          text: "玩家在占领敌方基地后不能再建造犰狳载具和冷冻直升机了",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.3",
                      children: [
                        {
                          text: "玩家在占领敌方基地后不能再建造实验型传送平台了",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，比如在太平洋阵线基地所在区域同主要区域之间添加了连接的陆地，任务开始一段时间后会失去心灵部门相关科技等",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        }
      ]
    },
    {
      name: "厄普西隆军",
      description: null,
      missions: [
        {
          order: 1,
          name: "和平守护者",
          image: "File:Epsilon 01 Peacekeeper.png",
          summary: "心灵部门将负责破坏位于加利福尼亚范登堡空军基地内的和平守卫者洲际导弹发射井，以防止美国发射导弹来报复苏联的入侵行动。",
          detailPage: {
            title: "和平守护者",
            url: "https://moapyr.miraheze.org/wiki/%E5%92%8C%E5%B9%B3%E5%AE%88%E6%8A%A4%E8%80%85"
          },
          infobox: {
            title: "和平守护者",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "下一个",
                    value: "助燃剂"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "赤色黎明\n血色蔓延"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战正式爆发的前一天"
                  },
                  {
                    label: "详细日期",
                    value: "1982年3月7日"
                  },
                  {
                    label: "地点",
                    value: "美国，加利福尼亚州，范登堡"
                  },
                  {
                    label: "结果",
                    value: "决定性的苏联胜利\n“和平守护者”导弹网络被摧毁"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门"
                  },
                  {
                    label: null,
                    value: "美利坚合众国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "定位并渗透科技中心以阻止导弹发射"
                  },
                  {
                    label: null,
                    value: "使用洲际导弹消灭入侵的苏联部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "超能力部队\n工程师"
                  },
                  {
                    label: null,
                    value: "大量美国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Lovalmidas & Cesare"
                  },
                  {
                    label: "触发",
                    value: "Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "心灵部门将负责破坏位于加利福尼亚范登堡空军基地内的和平守卫者洲际导弹发射井，以防止美国发射导弹来报复苏联的入侵行动。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 和平守护者是厄普西隆军第一幕中的首个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "异教，欢迎来到未来。尤里已经为你以及心灵部门的其他成员做好了计划，我们要让这个世界进入一个宏伟的新纪元。我只是一名普通的信使和侍者，一旦你证明了你的能力，你便无需我的协助了。我们的行动刻不容缓：苏俄总理罗曼诺夫已决定发动战争，而一旦美国总统杜根得知了苏联的入侵，他们就会毫不犹豫地启动和平守护者洲际导弹来进行反击。我们向总理保证：苏联会走向胜利的道路，而现在我们必须履行这一承诺。"
                },
                {
                  type: "paragraph",
                  text: "和平守护者导弹正在加利福尼亚州的范登堡空军基地装填燃料。我们已经联系了一些潜伏在那里的特工，他们是你当前可以使用的唯一部队。你需要争分夺秒，如果和平守护者导弹发射，那么一切都将结束。但你拥有的是尤里赠予的神秘礼物：一种能够重塑人的思想，甚至能够重塑未来的力量。利用这份力量来打开前往范登堡空军基地的道路，然后摧毁关键目标。这样一来，他们将束手无策。请记住，尤里一直在关注着一切，不要让他失望。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 控制盟军的旅行者运输艇\n任务目标二： 占领卫星侵入中心\n任务目标三： 渗透盟军科技中心"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "异教，你在人员有限的情况下进行的快速袭击，拯救了成千上万的苏俄同志的性命，他们已平安地到达了美国的海岸。这次入侵将引发很多事，很快，世界将会明白这只是个开始。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "“和平守护者”洲际导弹发射井被摧毁，美国失去了反制苏联的手段。由于执行任务的超能力部队在任务完成之后立刻自杀，美军没能立刻获知洲际导弹自毁的真相。一天后，第三次世界大战正式爆发，美国的命运将被彻底改写，同时，世界的命运也将因此而转变。"
                },
                {
                  type: "paragraph",
                  text: "至于异教，在美国入侵开始后不久，他和其他心灵部门的同志们来到了乌克兰，协助苏俄对东欧进行入侵。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "无任务限时",
                          children: []
                        },
                        {
                          text: "间谍位于科技卫星侵入中心附近的一座小镇里",
                          children: []
                        },
                        {
                          text: "除导弹发射基地和右下方盟军基地的所有机枪碉堡会被移除",
                          children: []
                        },
                        {
                          text: "移除了科技中心周围的部分围墙",
                          children: []
                        },
                        {
                          text: "移除了科技卫星侵入中心旁两座敌方的科技炮台",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "导弹发射时间：60分钟",
                          children: []
                        },
                        {
                          text: "间谍位于导弹发射基地右下方的道路旁",
                          children: []
                        },
                        {
                          text: "地图上有大量盟军部队巡逻",
                          children: []
                        },
                        {
                          text: "在占领科技卫星侵入中心后，盟军会派出一些部队攻击卫星侵入中心",
                          children: []
                        },
                        {
                          text: "玩家在进入导弹发射基地前会遭遇共两支盟军部队伏击",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "导弹发射时间：40分钟",
                          children: []
                        },
                        {
                          text: "间谍位于科技机械维修车间旁",
                          children: []
                        },
                        {
                          text: "盟军巡逻部队的数量较普通难度更多",
                          children: []
                        },
                        {
                          text: "科技中心完全被围墙和闸门封锁",
                          children: []
                        },
                        {
                          text: "导弹发射基地内增加机枪碉堡和定点炮台各两座",
                          children: []
                        },
                        {
                          text: "在占领科技卫星侵入中心后，盟军会派出大量部队攻击卫星侵入中心",
                          children: []
                        },
                        {
                          text: "玩家在进入导弹发射基地前会遭遇共三支盟军部队伏击",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E01B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Peacekeeper.png",
                      caption: "预告图"
                    },
                    {
                      file: "File:Promo peacekeeper.png",
                      caption: "3.3.5版本中此任务的宣传图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "在任务开始时，派超能力部队心灵控制一艘港口东南部的橙色小艇；",
                          children: []
                        },
                        {
                          text: "让小艇拾起被灯塔遮住的箱子，可以使小艇获得一次铁幕保护。借助该保护，可以再让该小艇前往地图右下角的桥墩下拾取一个提供一次性战术核弹攻击的箱子。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务的设计是基于红色警戒2的开场动画中的场景：在美国即将发射洲际导弹打击苏联时，尤里使用电话控制了发射井的操作人员，使火箭在发射仓内爆炸。不过与原作动画中不同的是，任务中是一支心灵部门的小队渗透了美军基地，而不是尤里本人。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "现在不再会有超过一辆通过闸门的卡车出现在地图中",
                          children: []
                        },
                        {
                          text: "增加了如何操作间谍的提示",
                          children: []
                        },
                        {
                          text: "改写了简报的部分内容",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "三座不运作的巨炮被替换为科技防空阵地（不可占领）",
                          children: []
                        },
                        {
                          text: "移除了卫星侵入中心旁边的弹药箱",
                          children: []
                        },
                        {
                          text: "一阶段的超能力部队现在和其它超能力部队血量相等",
                          children: []
                        },
                        {
                          text: "间谍现在以自己的形象出现以避免被玩家误杀",
                          children: []
                        },
                        {
                          text: "增加一条新的跨越悬崖的道路",
                          children: []
                        },
                        {
                          text: "增加了用超能力部队释放心灵波杀狗和未控制步兵的提示",
                          children: []
                        },
                        {
                          text: "超能力部队的生命值下降",
                          children: []
                        },
                        {
                          text: "科技中心后方的铁栅栏改为围墙",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "修正了存档名称",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "受坦克杀手被移除的全局修改影响，本任务的所有坦克杀手也全部消失",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 2,
          name: "助燃剂",
          image: "File:Epsilon 02 Accelerant.png",
          summary: "一个被欧洲联盟军队重兵把守的隘口是苏联进攻欧洲的必经之地，因此要削弱欧洲联盟的防御以让苏俄的重型坦克师能够安全地驶入西欧。",
          detailPage: {
            title: "助燃剂",
            url: "https://moapyr.miraheze.org/wiki/%E5%8A%A9%E7%87%83%E5%89%82"
          },
          infobox: {
            title: "助燃剂",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "和平守护者"
                  },
                  {
                    label: "下一个",
                    value: "废料回收"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "鹰击长空"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "乌克兰，维瑞克隘口"
                  },
                  {
                    label: "结果",
                    value: "心灵部门行动成功\n苏联部队顺利进入东欧"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门\n苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "欧洲联盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "占领或摧毁这片地区的科技重炮阵地\n支援苏俄装甲部队\n消灭欧洲联盟军队"
                  },
                  {
                    label: null,
                    value: "阻挡进攻的苏联部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "超能力部队\n一支由动员兵和防空步兵组成的小队\n几支苏俄坦克师"
                  },
                  {
                    label: null,
                    value: "基础欧盟军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "一个被欧洲联盟军队重兵把守的隘口是苏联进攻欧洲的必经之地，因此要削弱欧洲联盟的防御以让苏俄的重型坦克师能够安全地驶入西欧。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 助燃剂是厄普西隆军第一幕中的第二个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "美利坚“帝国”现在正被天灾般的入侵吞没。正如尤里所预见到的，欧洲没有立即支援美国，他们很快就会意识到自己的所做究竟有多么愚蠢。现在，下一个任务来了。位于祖国的最高指挥部开始实施他们计划的另一部分：夺回上一次战争中被盟军分割的苏联领土。"
                },
                {
                  type: "paragraph",
                  text: "若要完成第一阶段的目标，我们必须夺回原属于苏维埃社会主义共和国的领地。尽管中亚的共和国很快就会沦陷，但乌克兰，波罗的海联邦共和国和波兰不会那么轻易地被击败。这些国家获得了美国的保护，同时也和欧洲联盟建立了防务合作关系。他们已经习惯于所谓的自由，绝不会轻易放弃。而且，这一次行动的指挥官缺乏经验。他指挥部队直接穿越维瑞克隘口。这一地区遍布乌克兰和欧洲联盟部队，并且建有大量的重型火炮，参与进攻的坦克部队还没到达目的地就会被撕成碎片。因而你被尤里选中，领导这次行动以支援他。拿下所有的重型火炮并支援我们的同志，这样乌克兰就会陷落。"
                },
                {
                  type: "paragraph",
                  text: "我们需要这么做的另一个原因就是：在斯大林死后，最高指挥部一直以来都对心灵部门的独立行动甚至是对资金的需求感到不满。尤里的地位已经岌岌可危，所以我们不能再有任何差池了。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领或摧毁重型火炮\n任务目标二： 支援苏俄装甲部队\n任务目标三： 消灭欧洲联盟军队\n注意： 如果苏俄失败，任务就会失败"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "由于你的努力，我们的苏俄朋友们以最小的损失突破了关隘，并准备入侵东欧。他们在这段时间应该不再需要我们的援助。我们是时候来开展自己的计划了。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "在心灵部门的协助下，苏俄的进攻部队成功突破维瑞克隘口，向乌克兰进军。这次行动不仅成功使苏俄收复了以前的加盟国土地，也使苏联可以更为轻易的控制东欧，并向欧洲联盟发起打击。"
                },
                {
                  type: "paragraph",
                  text: "在这之后，心灵部门便暂时有了一小段属于自己的空闲期。在这段空档中，尤里决定开展自己的计划。于是他们前往非洲，与著名的恐怖分子头目兼天才机械师——天蝎组织的领导人拉什迪展开秘密合作。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$8000",
                          children: []
                        },
                        {
                          text: "移除了所有盟军的巡逻小队和火箭飞行兵",
                          children: []
                        },
                        {
                          text: "其余少量盟军单位会被移除",
                          children: []
                        },
                        {
                          text: "没有被敌方步兵驻守的平民建筑物",
                          children: []
                        },
                        {
                          text: "地图上增加六名工程师",
                          children: []
                        },
                        {
                          text: "盟军基地入口旁的悬崖下不会有狙击手守卫",
                          children: []
                        },
                        {
                          text: "地图左上方农田处的盟军兵营旁有一座科技卫星侵入中心",
                          children: []
                        },
                        {
                          text: "最后一座科技重炮阵地处不会有装载狙击手的执政官装甲步兵车防守",
                          children: []
                        },
                        {
                          text: "玩家初始位置有护甲强化和升级工具箱各一个",
                          children: []
                        },
                        {
                          text: "地图左上方农田处的盟军兵营附近有一个升级工具箱，最后一座火炮附近有一个金钱工具箱",
                          children: []
                        },
                        {
                          text: "盟军基地外一座警卫哨旁和地图左上角一堆油桶中间各有一个医疗工具箱",
                          children: []
                        },
                        {
                          text: "玩家在任务过程中不会遭遇盟军部队伏击",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$6000",
                          children: []
                        },
                        {
                          text: "地图上的部分平民建筑物有敌方步兵驻守",
                          children: []
                        },
                        {
                          text: "最后一座火炮所在高地的桥头附近有一座科技卫星侵入中心",
                          children: []
                        },
                        {
                          text: "地图上的所有桥梁在玩家第一次通过时会被一名海豹突击队炸毁",
                          children: []
                        },
                        {
                          text: "玩家初始位置有一个护甲强化工具箱",
                          children: []
                        },
                        {
                          text: "地图左上方农田处的盟军兵营附近有一个升级工具箱",
                          children: []
                        },
                        {
                          text: "玩家单位进入地图中下方哨塔探照灯照明区时，敌方会派遣四只军犬攻击玩家",
                          children: []
                        },
                        {
                          text: "玩家单位进入盟军基地入口哨塔探照灯照明区时，基地内的一座军队营帐内会刷出两名盟军大兵、一只军犬和两名守卫大兵攻击玩家",
                          children: []
                        },
                        {
                          text: "在接近第一座火炮附近的农田时，会有五名盟军大兵从玩家初始位置入场背刺玩家",
                          children: []
                        },
                        {
                          text: "占领第二座火炮后，敌方会在火炮旁空投四名盟军大兵和三名守卫大兵",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$5000",
                          children: []
                        },
                        {
                          text: "地图上增加大量机枪碉堡",
                          children: []
                        },
                        {
                          text: "地图上减少三名工程师",
                          children: []
                        },
                        {
                          text: "地图上的部分平民建筑物有敌方步兵驻守，数量较普通难度更多",
                          children: []
                        },
                        {
                          text: "地图上的所有桥梁在玩家第一次通过时会被一名海豹突击队炸毁",
                          children: []
                        },
                        {
                          text: "玩家单位进入地图中下方哨塔探照灯照明区时，敌方会派遣四只军犬攻击玩家",
                          children: []
                        },
                        {
                          text: "玩家单位进入盟军基地入口哨塔探照灯照明区时，基地内的一座军队营帐内会刷出两名盟军大兵、一只军犬和两名守卫大兵攻击玩家",
                          children: []
                        },
                        {
                          text: "接近第一座火炮附近的农田时，会有五名盟军大兵从玩家初始位置入场背刺玩家",
                          children: []
                        },
                        {
                          text: "占领第二座火炮后，敌方会在火炮旁空投四名盟军大兵和三名守卫大兵攻击玩家",
                          children: []
                        },
                        {
                          text: "接近第三座火炮时，旁边的狗窝内会钻出一只军犬攻击玩家",
                          children: []
                        },
                        {
                          text: "接近第五座火炮时，敌方会在附近空投大量伞兵，玩家会收到提示信息",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E02B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "在地图北部的农场里有一只袋鼠，这是迄今为止唯一的出现在任务中的袋鼠。杀死它后会获得两个升级工具箱。",
                          children: []
                        },
                        {
                          text: "打破地图南部农场的包围着牛群的护栏，并进入被护栏包围的区域，会获得一个医疗工具箱。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "quote",
                  text: "有趣，我们没想到还有这种操作。继续行动，异教。",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "地图左下角的盟军基地里有一名很靠近悬崖的工程师，玩家可以派超能力部队到悬崖下直接控制住他（建议先清干净悬崖附近的兵）。然后派遣该工程师走向基地深处时，就会触发上述称赞语句，并同时揭露该基地中央的一块圆形的黑幕。",
                      children: [
                        {
                          text: "然而，如果玩家在进行上述操作前，先探开了那块圆形黑幕的任意一部分（哪怕只是很小一块），都会导致上述触发不会出现。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本关的发生地“维瑞克隘口”（英语Verecke Pass，俄语Верецкий перевал）是乌克兰境内利沃夫州和外喀尔巴阡州接壤处的一个山口，可由此从乌克兰平原越过东喀尔巴阡山脉进入多瑙河盆地，是由东欧进入中欧的重要通道，因此古来就是兵家必争之地。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "修改了几处区域的地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "优化了敌军的冲锋条件",
                          children: []
                        },
                        {
                          text: "略微增加了重炮阵地的射程盲区范围",
                          children: []
                        },
                        {
                          text: "中立的猛虎装甲车现在可以被占领了",
                          children: []
                        },
                        {
                          text: "重炮阵地不再会主动攻击步兵和建筑",
                          children: []
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "最后一座火炮处增加有可摧毁岩石阻挡的下山道路",
                          children: []
                        },
                        {
                          text: "开局的超能力部队数量增加，但超能力部队生命值减半",
                          children: []
                        },
                        {
                          text: "调整了原有的地图彩蛋，增加了一个新的地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "受坦克杀手被移除的全局修改影响，本任务的所有坦克杀手也全部消失",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.1",
                      children: [
                        {
                          text: "重炮阵地不会向超能力部队开火了",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 3,
          name: "废料回收",
          image: "File:Epsilon 03 Scrapyard.png",
          summary: "心灵部门从苏俄那里“借”来了一辆斯大林之拳原型，并在开罗秘密会见了恐怖组织“天蝎组织”的首领，他表示愿意逆向解析斯大林之拳。作为交换，尤里要帮助他们打击盟军驻非部队。",
          detailPage: {
            title: "废料回收",
            url: "https://moapyr.miraheze.org/wiki/%E5%BA%9F%E6%96%99%E5%9B%9E%E6%94%B6"
          },
          infobox: {
            title: "废料回收",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "助燃剂"
                  },
                  {
                    label: "下一个",
                    value: "海难"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "埃及，开罗郊区"
                  },
                  {
                    label: "结果",
                    value: "心灵部门 / 天蝎组织获胜\n美国部队被迫从开罗撤离\n心灵部门与天蝎组织建立了合作关系\n拉什迪开始对机动建设技术的研究"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门\n天蝎组织"
                  },
                  {
                    label: null,
                    value: "美利坚合众国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "为拉什迪从科技钻油井取得$10000资金\n摧毁开罗的美国大使馆\n消灭盟军部队\n确保拉什迪、“借”来的斯大林之拳和毒刺载具原型机的安全"
                  },
                  {
                    label: null,
                    value: "保护大使馆并提防偷油贼\n消灭天蝎组织和他的盟友的部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "超能力部队\n部分天蝎组织军备\n斯大林之拳\n毒刺无人载具原型机\n拉什迪"
                  },
                  {
                    label: null,
                    value: "常规美国军备\n长弓直升机"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "心灵部门从苏俄那里“借”来了一辆斯大林之拳原型，并在开罗秘密会见了恐怖组织“天蝎组织”的首领，他表示愿意逆向解析斯大林之拳。作为交换，尤里要帮助他们打击盟军驻非部队。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 废料回收是厄普西隆军第一幕中的第三个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "在苏联的协助下，我们在美国的目标已经完成。因此尤里要求我们去执行下一阶段的计划。尤里的情报网络花费了大量时间来寻找一个人：位于非洲萨赫勒地区[1]的恐怖分子天蝎组织的首领拉什迪。在上次世界大战之后，饱受摧残的欧洲人放弃并离开了他们的殖民地，然而不久后美国人就填补了这个空缺。他正在领导一场被他称为\"反抗美国在非洲霸权的战争\"，尽管我们不知道他的最终目标，但我们认为他能为我们所用。"
                },
                {
                  type: "paragraph",
                  text: "拉什迪可能是非洲最有才华的机械师，如果给他适当的资源，他甚至可能成为世界上最强的机械师。他的机器确实可以高效完成各自的任务，但他缺乏机动建造技术，所以不能随时随地制造所需的机器。我们向他表示，我们会支持他的事业：尤里希望他加入我们，而作为交易，向他提供一直渴望的科技。和拉什迪一样，我们也需要机动建造的能力。尤里毕竟没有武器权限。而心灵部门要想自成一家并获取资金的话，机动建设技术是不可或缺的。因此，尤里\"借\"来了机动军工厂的原型机，斯大林之拳，并交给了拉什迪。见识了我们的实力和诚意后，拉什迪说他可能会加入。我们本想直接控制他的部队，但他似乎也在提防我们，并且可能在用药物来保护自己不被控制。除此之外，他的杀手在当地也是无处不在，务必小心。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 为拉什迪从钻油井取得10000资金\n任务目标二： 摧毁开罗的美国大使馆\n任务目标三： 消灭盟军部队\n任务目标四： 保护拉什迪，斯大林之拳和毒刺无人载具"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "难以置信！你确实给我带来了最有价值的礼物。告诉你的领导尤里，我对他的礼物很高兴，我将始终坚定遵守我们的协议。这将是我们的合作的良好开端。",
                  attribution: "- 拉什迪的讯息"
                },
                {
                  type: "paragraph",
                  text: "在异教的指挥下，天蝎组织不仅获得了足够的资源，同时还将开罗的美国大使馆摧毁，并将当地的美军击溃。这让拉什迪十分惊喜。同时，拉什迪也认为斯大林之拳将会是一个“最有价值的礼物”。拉什迪借此开始研究斯大林之拳的机动建设技术，并与心灵部门正式建立了合作关系。"
                },
                {
                  type: "paragraph",
                  text: "在此之后，异教前往美国，以完成另一个苏俄的任务要求——摧毁美军在巴哈马的加勒比海舰队。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "盟军进攻和反击强度较低",
                          children: []
                        },
                        {
                          text: "部分盟军单位和所有盟军防御建筑会被移除",
                          children: [
                            {
                              text: "部分盟军基地周围的防御建筑将在完成获取资金任务后移除",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "玩家初始位置有一个升级工具箱",
                          children: []
                        },
                        {
                          text: "油田处的视野会被揭露出来",
                          children: []
                        },
                        {
                          text: "油田处增加六名工程师",
                          children: []
                        },
                        {
                          text: "防守油田阶段，盟军不会空降狙击手增援进攻",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "盟军进攻和反击强度中等",
                          children: []
                        },
                        {
                          text: "油田处有大量油桶",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "盟军进攻和反击强度最高",
                          children: []
                        },
                        {
                          text: "油田处有大量油桶",
                          children: []
                        },
                        {
                          text: "盟军增加三架长弓直升机巡逻",
                          children: []
                        },
                        {
                          text: "美国大使馆处有六名镇暴部队守卫",
                          children: []
                        },
                        {
                          text: "初始部队减少一名超能力部队",
                          children: []
                        },
                        {
                          text: "遭遇战阶段，盟军会定期空降部队骚扰玩家",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E03B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Ss scorpioncell.png",
                      caption: "3.0时期，使用了废料回收地图作为背景的天蝎组织的“子阵营亮点”视频封面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "消灭经过河流南岸的一群鬣狗，此后直升机坪碉堡处会空降另一批鬣狗。再次消灭这群鬣狗后，直升机坪附近会生成火力强化、护甲强化和升级工具箱各一个。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "quote",
                  text: "为什么你要这么做？",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "在采油任务完成前，如果玩家强制攻击或控制了拉什迪手下的任何单位，他的部队就会瞬间与玩家敌对，并触发上述文本，同时判定玩家任务失败。",
                      children: []
                    },
                    {
                      text: "如果在任务第一阶段玩家失去了所有可操控的单位，即使玩家此时拥有科技钻油井，也会被判定任务失败，因为此时“采油任务完成后回天蝎组织前哨站汇报”的任务已经不可能完成了。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "通过彩蛋获得的钱箱被替换为升级箱，避免钱箱干扰任务进程",
                          children: []
                        },
                        {
                          text: "任务开头的破坏神载具不再能被提前强制心灵控制使用",
                          children: []
                        },
                        {
                          text: "任务目标一完成后，美军开始生产单位的时间推迟",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "现在如果玩家强制攻击拉什迪的部队，任务会直接失败",
                          children: []
                        },
                        {
                          text: "敌方的战鹰直升机被替换为长弓直升机",
                          children: []
                        },
                        {
                          text: "现在只有拉什迪能进入毒刺载具原型机",
                          children: []
                        },
                        {
                          text: "所有难度下皆增加一名超能力部队，且血量和速度略有增加",
                          children: []
                        },
                        {
                          text: "玩家现在可以使用斯大林之拳生产猛虎装甲防空车",
                          children: []
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "摧毁大使馆后玩家能获得一个全图箱",
                          children: []
                        },
                        {
                          text: "盟军基地的科技重型火炮被改为巨炮",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "受坦克杀手被移除的全局修改影响，本任务的所有坦克杀手也全部消失",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做了少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "引用资料",
              blocks: [
                {
                  type: "references",
                  items: [
                    "萨赫勒是非洲撒哈拉沙漠以南，刚果盆地以北，埃塞俄比亚高原以西的区域，二者音近而义不同。"
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 4,
          name: "海难",
          image: "File:Epsilon 04 Shipwrecked.png",
          summary: "为了摧毁大西洋的苏联海军，盟军出动了一支航空母舰编队。尤里的心灵部门必须先行渗透防守森严的美国海军基地，从内部摧毁这支编队。",
          detailPage: {
            title: "海难",
            url: "https://moapyr.miraheze.org/wiki/%E6%B5%B7%E9%9A%BE"
          },
          infobox: {
            title: "海难",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "废料回收"
                  },
                  {
                    label: "下一个",
                    value: "人盾"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "天堂与地狱"
                  },
                  {
                    label: "之后",
                    value: "坏苹果"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "巴哈马"
                  },
                  {
                    label: "结果",
                    value: "心灵部门行动成功\n美国巴哈马海军基地从内部瓦解"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门"
                  },
                  {
                    label: null,
                    value: "美利坚合众国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "渗透盟军海军基地，并从其内部摧毁它和停泊的航空母舰编队\n削弱盟军在加勒比海的军事力量"
                  },
                  {
                    label: null,
                    value: "保护航空母舰编队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "超能力部队\n常规美国军备\n常规苏俄军备（援军）\n巨型乌贼"
                  },
                  {
                    label: null,
                    value: "常规美国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "为了摧毁大西洋的苏联海军，盟军出动了一支航空母舰编队。尤里的心灵部门必须先行渗透防守森严的美国海军基地，从内部摧毁这支编队。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 海难是厄普西隆军第一幕中的第四个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "异教，苏联再一次要求我们执行一项特殊任务。我们的同志已经占领了佛罗里达海军基地，进而瘫痪了佛罗里达的美国海军并使其无法出海。此外，当心灵信标计划启动，纽约市的信标成功建立时，心灵部门在美国的真正任务也昭然若揭。不幸的是，局势发生了逆转：在几位强力特工的帮助下，佛罗里达海军基地已经被美军夺回。"
                },
                {
                  type: "paragraph",
                  text: "最高指挥部要求我们的特工准备下一个任务。加勒比群岛在十年前就被美国海外部队所占领，并且成为了另一支大型舰队：加勒比舰队的基地。他们正准备出动，并与已遭受重创的美国南部舰队取得联系。加勒比舰队所做的一切，都将会直接威胁到心灵信标以及苏联到美国的海上通道。因此，尤里要求你以及几名特工前去阻止他们。夺取美军的扩展基地，然后利用美国科技建造你自己的部队。美国人至今为止仍然没有意识到心灵控制是什么，想必他们永远也不会明白。拉丁同盟为摧毁美国南部舰队已经竭尽全力，所以他们几乎不可能阻止离开港口的加勒比舰队。所以，你需要利用这个美军基地，在加勒比舰队离开此地之前击沉他们。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领盟军建造场并建造基地\n任务目标二： 摧毁盟军的企业航空母舰\n任务目标三： 消灭盟军部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "东海岸的盟军舰队经受了巨大损失，已经无法也无力干涉我们的计划。你的偷袭已经在美国指挥部中引起了恐惧，他们选择终日龟缩于基地之中。干得漂亮。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "加勒比海的盟军航母编队被全部歼灭，美军东海岸的海上力量遭到了重创。这不仅帮助苏联进一步加强了对美国的控制，也为心灵部门之后的行动铺平了道路。"
                },
                {
                  type: "paragraph",
                  text: "不过，接下来的事情却并没有像尤里预料的那样一帆风顺。正所谓纸包不住火，心灵控制这一技术终究被美国人察觉，并展开了反制。在心控芝加哥的计划破产后，苏联被迫发射MIDAS导弹核平了芝加哥和美军主力。但即使如此，散落各地的美国残部依旧在奋力抵抗苏联的占领和统治。这场失败也导致尤里在最高指挥部眼中的影响力和权威一落千丈。祸不单行的是，斯大林之拳失窃的事情终究被发现了。尽管苏联目前没有查出斯大林之拳的盗窃是何人所为，但他们限制了所有列入怀疑对象名单的人的武器权限。为了获得独立自主的武器生产权，也是为了日后的大业做准备，尤里命令异教前往列宁格勒州窃取苏联的一种废弃坦克的图纸，以研发扩充自己的军备。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "盟军的进攻和反击强度较低",
                          children: []
                        },
                        {
                          text: "移除了三座定点炮台和机枪碉堡、爱国者导弹各一座",
                          children: []
                        },
                        {
                          text: "中部岛屿上的科技扩张前哨站初始归属中立方",
                          children: []
                        },
                        {
                          text: "玩家初始所在岛屿左侧增加一座科技防空阵地",
                          children: []
                        },
                        {
                          text: "地图上有额外两个金钱工具箱",
                          children: []
                        },
                        {
                          text: "盟军基地没有镇暴部队和火箭飞行兵防守",
                          children: []
                        },
                        {
                          text: "玩家获得的地平线驱逐舰援军增加一批（三艘）",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "盟军的进攻和反击强度中等",
                          children: []
                        },
                        {
                          text: "更多的盟军战鹰直升机小队会在地图上巡逻",
                          children: []
                        },
                        {
                          text: "除玩家初始位置外的三座科技重炮阵地初始归敌方所有",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$20000",
                          children: []
                        },
                        {
                          text: "盟军的进攻和反击强度最高",
                          children: []
                        },
                        {
                          text: "更多的盟军战鹰直升机小队会在地图上巡逻",
                          children: []
                        },
                        {
                          text: "盟军基地增加两座巨炮防守",
                          children: []
                        },
                        {
                          text: "除玩家初始位置外的三座科技重炮阵地初始归敌方所有",
                          children: []
                        },
                        {
                          text: "盟军会在开局空投一名工程师尝试夺回被占领的建造场",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E04B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "地图左下角有一个破损的科技军事码头，占领它可以为生产的海军单位提供初始精英级加成，但同时该军事码头隔一段时间便会损坏一次。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "quote",
                  text: "真是有趣！美国似乎在这座实验室里研究太平洋阵线的武器。",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "地图右上角有一个秘密科技实验室，玩家派遣工程师占领后会获得西风火炮的生产权并出现上述语句。",
                      children: []
                    },
                    {
                      text: "由于本任务最开头被空投来袭击玩家基地的部队里包含了对建筑伤害极低的武装悍马车等，因此玩家可能会故意留下些许敌人不管以阻止下个触发的出现，并拖延时间以建设基地。为防止这种取巧行为，如果一段时间后这些敌部队仍未被消灭或心控，他们就会突然原地爆炸，使用的还是疯狂伊文的炸弹的特效。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "更改了一支敌军空降小队中的步兵类型",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "移除了开局的一名光棱攻城兵",
                          children: []
                        },
                        {
                          text: "增加了一支玩家的超能力部队增援",
                          children: []
                        },
                        {
                          text: "增加了一些玩家的地平线驱逐舰增援，且在其到来时有模糊说明其“被心灵控制”的文本解释",
                          children: []
                        },
                        {
                          text: "玩家基地附近增加了一个混凝土碉堡",
                          children: []
                        },
                        {
                          text: "移除了美军的生产加成",
                          children: []
                        },
                        {
                          text: "解锁了动力涡轮和光棱攻城兵，以及由空指部单独解锁的空降控制站",
                          children: []
                        },
                        {
                          text: "玩家现在能训练巨型乌贼，训练条件为盟军船坞和空军指挥部",
                          children: []
                        },
                        {
                          text: "地图南部苏军增援进场的位置增加3名间谍，玩家可使用超能力部队控制他们使用",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做了少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 5,
          name: "人盾",
          image: "File:Epsilon 05 Humanshield.png",
          summary: "由于怀疑斯大林之拳被盗一案是内部人员所为，苏俄已经限制了尤里访问武器开发协议的权限。失去了苏联的技术支持后，心灵部门密谋窃取适合他们的老旧武器设计图。",
          detailPage: {
            title: "人盾",
            url: "https://moapyr.miraheze.org/wiki/%E4%BA%BA%E7%9B%BE"
          },
          infobox: {
            title: "人盾",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "海难"
                  },
                  {
                    label: "下一个",
                    value: "闭锁空间"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，列宁格勒州，普里莫尔斯克"
                  },
                  {
                    label: "结果",
                    value: "心灵部门行动成功\n成功窃取鞭打者坦克的数据并嫁祸给盟军"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "欧洲联盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "控制盟军间谍\n偷窃鞭打者坦克原型机的相关数据\n甩锅给盟军"
                  },
                  {
                    label: null,
                    value: "确保相关战场数据的保密性"
                  },
                  {
                    label: null,
                    value: "消灭苏联部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "超能力部队"
                  },
                  {
                    label: null,
                    value: "包括鞭打者坦克原型机在内的基础苏俄军备"
                  },
                  {
                    label: null,
                    value: "基础欧盟军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "由于怀疑斯大林之拳被盗一案是内部人员所为，苏俄已经限制了尤里访问武器开发协议的权限。失去了苏联的技术支持后，心灵部门密谋窃取适合他们的老旧武器设计图。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 人盾是厄普西隆军第一幕中的第五个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，我希望事情会向好的方向发展。尽管美军或多或少地受到打击，一部分也已经投降，但我们遭遇了挫折。对芝加哥使用的MIDAS导弹仅仅是增强了美国人战斗到底的决心。同样的，杜根的死虽然引起了他们指挥层的混乱，但是他们的决心却不减反增。我处于一个充满困境的世界，我的心灵装置本应是完美并且卓有成效的，但事实并非如此。心灵控制增幅器本是我在美国工作的核心，但随着心灵控制增幅器和芝加哥一同化为废墟，我在最高指挥部眼中的影响力和权威一落千丈。他们甚至计划解散或者分割心灵部门。此外，最高指挥部对斯大林之拳失窃事件的反应远比我想象要严重，即使是我也被限制了武器使用权。"
                },
                {
                  type: "paragraph",
                  text: "不过我还有第二手准备，再过一段时间你就会知道的，但不是现在。拉什迪籍由我们的帮助，在对美军的战争中占据了上风，而最高指挥部对我们的交易一无所知。当然，尽管盟军追击我们机动建设车的情况可谓千钧一发，但万幸这场变故已经解决了。我们需要坦克来组成我们自己的部队，但由于武器权限被限制，我们不得不把目标转向武器原型和失败的试验品上。既然最高指挥部相信斯大林之拳的失窃是欧洲联盟的间谍所为，那就给他们提供‘证据’吧，‘借用’盟军间谍来渗透这个战区的苏联战争工厂。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 消灭守卫盟军前哨站的狙击手\n任务目标二： 用盟军间谍渗透3座苏联战争工厂\n任务目标三： 让至少一个超能力部队撤离"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "在你的任务完成后，苏俄怀疑的焦点已经从我们的特工再次转移到盟军间谍上。你偷走的武器设计图将对我们自己军队的发展起到至关重要的作用。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "正如尤里期望的一样，借助盟军间谍进行渗透工作之后，苏俄将怀疑的目光再度转向了盟军那一边。心灵部门至少目前来说相对安全了。而这些窃取出来的鞭打者坦克原型机也将会成为十分重要的武器基础，并成为日后心灵军团军备中的中坚力量。"
                },
                {
                  type: "paragraph",
                  text: "然而天有不测风云，异教在不久之后又收到了一条十万火急的消息——拉什迪之前带领自己的部队在阿尔及利亚对美军进行了反击，同时他还安全地将已经初步成型的机动建设车原型机安全撤离。但很不幸的是，美军的一支突击部队最终还是成功窃取了这台原型机，并将它部署成了一座建造场原型。如果盟军或者苏联部队察觉到了这个建筑的实际用途和目的，心灵部门和天蝎组织目前所做的一切努力都将彻底白费。为此，异教率领一支天蝎组织的行动小队，前去处理掉这台原型机。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "军犬的数量显著减少",
                          children: []
                        },
                        {
                          text: "移除两支恐怖机器人巡逻小队",
                          children: []
                        },
                        {
                          text: "玩家初始部队增加两名超能力部队",
                          children: []
                        },
                        {
                          text: "减少两座有敌方步兵驻守的平民建筑物",
                          children: []
                        },
                        {
                          text: "大部分敌方防御设施和三名磁爆步兵会被移除",
                          children: []
                        },
                        {
                          text: "地图右上方苏联基地入口处的视野也会被揭示出来",
                          children: []
                        },
                        {
                          text: "盟军基地右侧入口外和玩家初始位置上方的村庄内各增加一辆武装悍马车巡逻，供玩家控制使用",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "玩家初始位置上方的村庄内增加一辆武装悍马车巡逻，供玩家控制使用",
                          children: []
                        },
                        {
                          text: "当玩家接近城市边缘时，盟军会向城市中空投数名狙击手，并在稍后自动搜寻目标攻击",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "移除玩家初始位置的护甲强化和升级工具箱各一个",
                          children: []
                        },
                        {
                          text: "初始位置附近的恐怖机器人不会自动被油桶炸毁",
                          children: []
                        },
                        {
                          text: "当玩家接近城市边缘时，盟军会向城市中空投数名狙击手，并在稍后自动搜寻目标攻击",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E05B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "地图左下角小镇中有一个被栅栏保护的热狗摊。摧毁栅栏并接近热狗摊可以获得两个升级工具箱和一个防御强化工具箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.0版本中，玩家没有暗影环绕支援技能，并且地图上有不少EMP地雷，却没有任何可以侦测它们的单位。而且那时的EMP地雷可以一击必杀这一关中出场的任何步兵，很容易就会翻车。再加上3.3.3之前的版本里玩家无法存档，这让许多玩家打到心态爆炸。",
                      children: [
                        {
                          text: "在当时，玩家应对EMP地雷的唯一办法就是心控平民单位进行探路，也许这就是本关任务名的由来之一。",
                          children: []
                        },
                        {
                          text: "值得一提的是，在3.0的内测阶段，心灵专家是拥有反隐能力的，因此地图中的EMP地雷在当时并不是巨大的威胁；但是在公测版中心灵专家的反隐能力被删除了，本任务却没有进行同步的调整，导致任务难度和游戏体验出现了崩坏。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "在之前的版本的任务简报中，尤里希望甩锅给太平洋阵线的间谍。但考虑到列宁格勒州离太平洋阵线的领地太过遥远、当地敌军使用的是欧盟军备，嫁祸太平洋阵线显然不符合常理。因此，嫁祸对象在3.3.5版本更新后被改为了欧洲联盟。",
                      children: []
                    },
                    {
                      text: "在以前的版本里，本关会出现尤里本人的语音指示。这些语音并非来自于原版游戏，而是由配音演员De'Lante Capers录制完成的。可能是由于这些语音并没有完全匹配尤里在原版游戏中的声线，这些语音在3.3.5版本中被移除了。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "判定超能力部队成功撤离的事件是接近而不是进入撤离用的破坏神载具，超能力部队接近它后会通过触发结盟关系的更改使所有苏联部队停止攻击。然而，隐形状态下的超能力部队接近破坏神载具后由于未知原因无法准时触发该事件。极端情况下甚至可能出现等待触发生效的所有超能力部队皆已阵亡却仍显示任务完成的场面。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "对一些地形细节稍作了补充",
                          children: []
                        },
                        {
                          text: "缩短了暗影环绕的冷却时间",
                          children: []
                        },
                        {
                          text: "敌方不再能使用战地情报局回收任何单位",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "现在无法重复渗透同一座战争工厂两次",
                          children: []
                        },
                        {
                          text: "盟军基地里的真动员兵现在使用盟军大兵的语音，以体现他们并不是苏联士兵",
                          children: []
                        },
                        {
                          text: "增加了超能力部队部署心灵波不会解除隐形状态的提示",
                          children: []
                        },
                        {
                          text: "修正了一个没有正确揭示磁爆线圈位置的触发",
                          children: []
                        },
                        {
                          text: "暗影环绕现在能在任务开局即时使用一次以减少垃圾时间",
                          children: []
                        },
                        {
                          text: "军犬和恐怖机器人的移动速度减慢",
                          children: []
                        },
                        {
                          text: "间谍在任何情况下都不再会被玩家的单位自动攻击了",
                          children: []
                        },
                        {
                          text: "调整了地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，比如删除所有地图中的EMP地雷，并在任务初期为玩家提供暗影环绕",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 6,
          name: "闭锁空间",
          image: "File:Epsilon 06 Landlocked.png",
          summary: "盟军突袭了天蝎组织的一个地下掩体，并缴获了他们为心灵部门开发的机动建设车原型。现在，天蝎组织必须在盟军知晓他们缴获的是何物，谁才是真正威胁他们的敌人之前，摧毁机动建设车原型。",
          detailPage: {
            title: "闭锁空间",
            url: "https://moapyr.miraheze.org/wiki/%E9%97%AD%E9%94%81%E7%A9%BA%E9%97%B4"
          },
          infobox: {
            title: "闭锁空间",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "人盾"
                  },
                  {
                    label: "下一个",
                    value: "另辟蹊径"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "反击时刻"
                  },
                  {
                    label: "之后",
                    value: "执法者"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "摩洛哥，托德噶峡谷"
                  },
                  {
                    label: "结果",
                    value: "心灵部门 / 天蝎组织获胜\n成功隐藏神秘建造场的相关数据"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "天蝎组织"
                  },
                  {
                    label: null,
                    value: "美利坚合众国"
                  },
                  {
                    label: null,
                    value: "苏维埃联盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "占领或摧毁建造场原型\n避免让盟军察觉到心灵部门的介入"
                  },
                  {
                    label: null,
                    value: "研究出缴获的不明建筑"
                  },
                  {
                    label: null,
                    value: "找到并研究不明建筑"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "部分天蝎组织军备\n使用苏联军备的天蝎组织士兵小队"
                  },
                  {
                    label: null,
                    value: "常规美国军备"
                  },
                  {
                    label: null,
                    value: "基础苏联步兵小队"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Lovalmidas"
                  },
                  {
                    label: "触发",
                    value: "Speeder & Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "盟军突袭了天蝎组织的一个地下掩体，并缴获了他们为心灵部门开发的机动建设车原型。现在，天蝎组织必须在盟军知晓他们缴获的是何物，谁才是真正威胁他们的敌人之前，摧毁机动建设车原型。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 闭锁空间是厄普西隆军第一幕中的第六个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "危险，异教！我们明白你在这几周非常繁忙，但现在有更紧急的情况需要你处理：拉什迪对斯大林之拳进行了足够的研究，并最终让我们获得了自己的战争工厂设计图，而他正在设计的机动建设车也终于到了原型测试阶段。不幸的是，当他在沙漠与孤注一掷的盟军奋战时，一支突击队渗透了进来并偷走了机动建设车原型。他们甚至将其展开成了建造场。就这项工程本身而言，如果他们把机动建设车原型带走，我们的工作将会倒退回几个月之前的状态。而真正糟糕的是，很多证据包含其中。原型的设计以及里面的记录，足以让盟军得知尤里与天蝎组织的联系，还有拉什迪对付盟军的计划！"
                },
                {
                  type: "paragraph",
                  text: "祸不单行，一支苏联部队正在附近追击美军，并且正准备袭击这座基地。在他们还没弄清楚这座建筑的用途前，我们设法通过秘密渠道获得了最高指挥部对他们的命令：很明显他们也是被派去占领那座神秘的建筑，并研究它的作用的。如果他们成功，那么不需要很长时间就会发现其中包含的斯大林之拳的设计。而这样一来，只需要几步就可以把这起事件同我们的领袖尤里联系到一起。因此你必须占领，或者至少摧毁建造场原型。建造场能够被再次建造，但证据必须被销毁。尤里正同苏俄指挥官一起工作，在你发出了任务完成的信号后，他会告诉苏俄指挥官：心灵部门已经完成了指派给他们的任务。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 重新占领或摧毁建造场原型"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "感谢你恰到好处的袭击，盟军无法从我的机动建设车上发现太多蛛丝马迹。幸运的是我仍然有蓝图和进行工作的必要条件，这让工程不会因此而间断。我现在终于知道尤里为什么如此器重你了。",
                  attribution: "- 拉什迪的讯息"
                },
                {
                  type: "paragraph",
                  text: "这场堪比“死亡竞赛”的突击行动顺利完成了，建造场原型最终变成了一摊废铁。盟军和苏联都无法借此来查询这座神秘建筑到底为何物。所幸，拉什迪还保有设计蓝图，设计工程依旧可以继续顺利进行。同时，拉什迪也称赞异教的指挥能力的确非比寻常。这场突如其来的威胁最终还是有惊无险地被化解掉了。"
                },
                {
                  type: "paragraph",
                  text: "一段时间之后，尤里决定加快自己计划的行进步伐。因此，在与中国达成了一笔秘密交易后，心灵部门便获得了在日本开展工作的机会。异教随之带领一支小队前往鹿儿岛，他们要设法窃取金川工业的一些科研成果，为研制新式的隐形坦克做准备。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "所有定点炮台和非基地主入口处的机枪碉堡会被移除",
                          children: []
                        },
                        {
                          text: "玩家的初始部队增加两辆加特林坦克",
                          children: []
                        },
                        {
                          text: "盟军巡逻队的数量较其它两个难度更少",
                          children: []
                        },
                        {
                          text: "盟军仅会在建造场原型被攻击时警觉，所有单位向玩家发起冲锋",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "除建造场原型被攻击外，摧毁总计两座盟军建筑也将引起盟军警觉，但此情况下只有部分单位向玩家发起冲锋",
                          children: []
                        },
                        {
                          text: "在任意情况引起盟军警觉后，盟军将建造单位进攻玩家",
                          children: []
                        },
                        {
                          text: "盟军基地内和主入口外的共计三座科技混凝土碉堡有敌军步兵驻守",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "盟军基地内增加一座巨炮",
                          children: []
                        },
                        {
                          text: "初始部队减少一名工程师",
                          children: []
                        },
                        {
                          text: "除建造场原型被攻击外，摧毁总计一座盟军建筑也将引起盟军警觉，但此情况下只有部分单位向玩家发起冲锋",
                          children: []
                        },
                        {
                          text: "在任意情况引起盟军警觉后，盟军将建造单位进攻玩家，进攻强度较普通难度更高",
                          children: []
                        },
                        {
                          text: "盟军基地内、主入口外的共计五座科技混凝土碉堡或部分平民建筑物有敌军步兵驻守",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E06B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "摧毁地图上的5面小型美国国旗可以获得2台额外的瘟疫投石机增援。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "此任务的设计基本上可以看作为对命令与征服：隐秘行动中的Nod任务Nod死亡小队的复刻。",
                      children: []
                    },
                    {
                      text: "如果玩家微操作能力足够，这会是全游戏中流程最短的一个任务。",
                      children: []
                    },
                    {
                      text: "当玩家可操控的部队仅剩侦察乌鸦时，虽然已经不可能完成任务，但不会判定任务失败。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "现在休闲难度攻击建造场原型能正确收到关于盟军冲锋的警告信息",
                          children: []
                        },
                        {
                          text: "地图下方增加一座科技混凝土碉堡，终结难度下会有一支原存在的盟军步兵驻扎",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "上方悬崖增加一个出口",
                          children: []
                        },
                        {
                          text: "开场时部分单位会跑步进场以体现任务的临时性",
                          children: []
                        },
                        {
                          text: "瘟疫投石机不再会主动攻击防御建筑",
                          children: []
                        },
                        {
                          text: "移除了所有的雷达干扰器，驻非美军没有这项科技",
                          children: []
                        },
                        {
                          text: "初始部队增加两辆螳螂和一名喷火兵",
                          children: []
                        },
                        {
                          text: "移除了建造场旁的幻影坦克",
                          children: []
                        },
                        {
                          text: "在任务进行一段时间后会出现一支苏联步兵巡逻队，以符合简报所述的情况",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "将精怪改为了苏联军犬",
                          children: []
                        },
                        {
                          text: "占领建造场原型不会再导致任务失败",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 7,
          name: "另辟蹊径",
          image: "File:Epsilon 07 Thinkdifferent.png",
          summary: "尤里向中国提供了一座心灵信标来镇压他们国土上的叛军。作为交换，心灵部门与中国达成了一个秘密协议，让自己的部队有机会接近金川工业的复合研究基地，这样心灵部门就能窃取他们的某些技术来满足自己下一步行动的需求了。",
          detailPage: {
            title: "另辟蹊径",
            url: "https://moapyr.miraheze.org/wiki/%E5%8F%A6%E8%BE%9F%E8%B9%8A%E5%BE%84"
          },
          infobox: {
            title: "另辟蹊径",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "闭锁空间"
                  },
                  {
                    label: "下一个",
                    value: "保险失效"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "星蚀"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "日本，鹿儿岛"
                  },
                  {
                    label: "结果",
                    value: "中国 / 心灵部门胜利\n中国部队进入日本\n心灵部门从金川工业基地窃取了所需情报"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门"
                  },
                  {
                    label: null,
                    value: "中国"
                  },
                  {
                    label: null,
                    value: "太平洋阵线"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "占领中国基地\n获取金川工业的相关科技情报\n避免使中国发现心灵部门的异常活动"
                  },
                  {
                    label: null,
                    value: "消灭选择抵抗中国的太平洋阵线部队"
                  },
                  {
                    label: null,
                    value: "尽可能抵抗中国部队的进攻"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "一支步兵小队\n部分中国军备"
                  },
                  {
                    label: null,
                    value: "大量中国军备"
                  },
                  {
                    label: null,
                    value: "大量太平洋阵线军备\n狙击手\n天狗机器人\n机动黑幕产生器"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare & Ignotus"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "尤里向中国提供了一座心灵信标来镇压他们国土上的叛军。作为交换，心灵部门与中国达成了一个秘密协议，让自己的部队有机会接近金川工业的复合研究基地，这样心灵部门就能窃取他们的某些技术来满足自己下一步行动的需求了。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 另辟蹊径是厄普西隆军第一幕中的第七个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，我们已共同奋斗了很久，而你的表现依旧那么地令人钦佩。但局势对我们克里姆林宫内的同志来说并不十分乐观：虽然美军组织的抵抗已被彻底粉碎，但美国民兵仍在不断骚扰我们的军队。现在只有圣路易斯的心灵信标依旧完好，然而一旦最高指挥部所派遣的指挥官因其他任务离开，美军将会立刻发动攻击，可以说我们必定会失去这最后的心灵信标。有趣但不幸的是，那位苏联同志在其成就以及其他一些方面，简直如镜中倒映的你一般。还有盟军的一位指挥官，一个极具毅力的美国人，不仅凭借一己之力夺回了纽约和芝加哥，还在最近袭击了苏联主要的MIDAS弹头制造工厂。有趣的是，最高指挥部并没有向苏联指挥官们公开这件事。好在我预料到盟军可能会发动袭击，所以我及时转移了其中的两枚导弹，并抹去了大多数人关于它们的记忆。这两枚导弹将在我们下一阶段的计划中起到至关重要的作用。"
                },
                {
                  type: "paragraph",
                  text: "中国参战了，与苏俄一同入侵了欧洲，同时也将单独进攻日本。虽然中国很强大，但中国依然对国内的反动派叛军保持着警惕，因为他们不惜使用各种手段妄图破坏政府的统治。我帮助中国的同志在他们境内建造了一座心灵信标来应对叛军，作为交换，他们同意我们在日本的中国占领区内开展工作。借此机会，我们会参与对一个重要的金川工业设施的突袭。不过这并不属于我们与中国的交易条件之一，所以我不能派遣超能力部队来协助你，因为这样势必会让我们暴露。当你到达后，伺机取得中国建造的前哨基地并继续进攻。必须在中国第二次攻击前夺取科技并撤退，否则他们将会发现我们只是在利用他们。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领盟军科技中心\n任务目标二： 消灭敌军的部队\n提示： 摧毁敌军的重要设施可能会让他们投降"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "这些获得的数据和情报远比我预想的还要有价值。我们解除了对中国指挥官的心灵控制并让他报告了这次‘由他带来’的胜利。第二支部队将被投入到另一个战场，这应该能给我们时间来掩盖我们的痕迹。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "心灵部门在成功获得了自己需要的科技，并“帮助”这位新人将军打扫了战场后便集体撤离了。由于鹿儿岛的战斗已经完成，第二批部队便无需再支援这里了。很快，统领第二批支援部队的中国将军收到了新的命令：前往宫崎，击溃另一座太平洋阵线抵抗者占有的研究设施。"
                },
                {
                  type: "paragraph",
                  text: "过了一段时间之后，战局逐渐明朗了起来，虽然苏联遭受了一定的损失，但凭借尤里之前从格连吉克保留下来的MIDAS导弹，苏联最终还是进一步向欧洲大陆迈进，盟军其余的幸存者主力都逃亡了英国，共产国际也将在不久后展开对英国最后的决战。而尤里则打算在决战之前，暗中削弱中国的实力，并希望借此能在中国与苏俄之间放把火，挑拨他们的关系。因此，异教被派往中国西藏执行一场破坏任务——把之前送给中国的心灵信标“夺”回来。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$45000",
                          children: []
                        },
                        {
                          text: "太平洋阵线部队的进攻强度较低",
                          children: []
                        },
                        {
                          text: "移除了部分敌方防御设施、单位和两座发电厂",
                          children: []
                        },
                        {
                          text: "敌方不会使用猎杀机器人支援技能",
                          children: []
                        },
                        {
                          text: "玩家获得的由中国单位组成的增援部队数量增加一支",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$30000",
                          children: []
                        },
                        {
                          text: "太平洋阵线部队的进攻强度中等",
                          children: []
                        },
                        {
                          text: "猎杀机器人支援技能冷却时间：12分钟30秒",
                          children: []
                        },
                        {
                          text: "地图右上角的高地处增加两辆西风火炮配合西风机器人轰炸",
                          children: []
                        },
                        {
                          text: "科技中心处增加一座机动黑幕产生器",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$25000",
                          children: []
                        },
                        {
                          text: "太平洋阵线部队的进攻强度最高",
                          children: []
                        },
                        {
                          text: "地图上部署有大量冷冻地雷",
                          children: []
                        },
                        {
                          text: "猎杀机器人支援技能冷却时间：8分钟30秒",
                          children: []
                        },
                        {
                          text: "地图右上角的高地处增加四辆西风火炮配合西风机器人轰炸",
                          children: []
                        },
                        {
                          text: "科技中心处、地图右侧的科技扩张前哨站处、中部盟军基地处和左侧六座发电厂附近各增加一座机动黑幕产生器",
                          children: []
                        },
                        {
                          text: "科技扩张前哨站、科技机械维修车间和科技医院初始归敌方所有",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E07B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Ss pacificfront.png",
                      caption: "3.0时期，使用了另辟蹊径地图作为背景的太平洋阵线的“子阵营亮点”视频封面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "占领地图北部的一台机动黑幕产生器后，附近的池塘边会出现钱箱和升级工具箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.0版本中，玩家需要利用破坏者渗透科技中心，并且玩家可以通过兵营训练更多破坏者。",
                      children: []
                    },
                    {
                      text: "科技中心前的地面上有酷似红色警戒3中的未来科技公司的标志，这是因为原本的地图作者对原图的设定为苏联与未来科技的战斗。[1]",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在本关的战场报告中，尤里提到我们解除了对中国指挥官的心灵控制，然而在本关中该指挥官的部队始终与玩家敌对，且会派遣部队主动袭击玩家的小队。该指挥官在被心灵控制期间做的所有事仅仅是不向中国主力部队发送求援信号，并在取得胜利之后隐瞒尤里的存在。",
                      children: []
                    },
                    {
                      text: "本关任务的英文原名Think Different也是苹果公司的一句广告词，后者通常被译作“非同凡想”。",
                      children: []
                    },
                    {
                      text: "本任务中所提到的“敌军的重要设施”包括太平洋阵线的建造厂及建造栏“建筑”一栏中的所有建筑，包括诸如发电厂、矿石精炼厂等非生产建筑。这可能会造成一定歧义，导致新手玩家误认为没有摧毁全部生产建筑，进而导致关卡超时。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "停放在跑道上的黑寡妇干扰机现在会直接显示本名",
                          children: []
                        },
                        {
                          text: "修复了一个敌方单位聚集的问题",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "科技中心附近放置了天狗机器人",
                          children: []
                        },
                        {
                          text: "放置了一些瘫痪的机器人坦克",
                          children: []
                        },
                        {
                          text: "当玩家没有生产设施和工程师时会任务失败",
                          children: []
                        },
                        {
                          text: "第二支中国部队入场时的核弹攻击被取消",
                          children: []
                        },
                        {
                          text: "增加了针对狙击手的说明与警告的文本提示",
                          children: []
                        },
                        {
                          text: "科技中心处的未来坦克X-0改为战斗要塞",
                          children: []
                        },
                        {
                          text: "地图上增加一座建筑维护中心和防卫局，且敌军基地附近增加了两个扩张前哨站",
                          children: []
                        },
                        {
                          text: "地图东部山地处增加一条道路",
                          children: []
                        },
                        {
                          text: "解锁了EMP地雷和工业工厂",
                          children: []
                        },
                        {
                          text: "开局的半履带车改为破坏神载具，并为玩家增加一名渗透者和两只军犬",
                          children: []
                        },
                        {
                          text: "地图上增加了可占领的包括无人战斗要塞和千里马直升机在内的空载具，并有文本提示占领",
                          children: []
                        },
                        {
                          text: "为玩家增加了CN单位增援并附有说明",
                          children: []
                        },
                        {
                          text: "移除了地图上的黑幕产生器，改之为部署的机动黑幕产生器",
                          children: []
                        },
                        {
                          text: "强化了地图右侧医院附近的敌方防御",
                          children: []
                        },
                        {
                          text: "现在PF部队只有在占领科技中心后才会投降",
                          children: []
                        },
                        {
                          text: "去除了CN基地右侧的油井",
                          children: []
                        },
                        {
                          text: "PF现在会使用西风机器人轰炸玩家",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "在中国基地附近增加了一些科技建筑",
                          children: []
                        },
                        {
                          text: "优化了部分地形细节",
                          children: []
                        },
                        {
                          text: "锁定了犰狳载具以保证剧情上的合理性",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，包括将开局的超能力部队改为工程师、将渗透科技中心的目标改为占领科技中心",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "引用资料",
              blocks: [
                {
                  type: "references",
                  items: [
                    "原地图发布地址 https://ppmforums.com/viewtopic.php?t=32518"
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 8,
          name: "保险失效",
          image: "File:Epsilon 08 Warrantyvoid.png",
          summary: "为了破坏中国部队在其本土的控制权，并借此削弱他们的实力，尤里的心灵部门派遣了一支精锐步兵小队来破坏作为赠给中国的礼物的心灵信标。",
          detailPage: {
            title: "保险失效",
            url: "https://moapyr.miraheze.org/wiki/%E4%BF%9D%E9%99%A9%E5%A4%B1%E6%95%88"
          },
          infobox: {
            title: "保险失效",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "另辟蹊径"
                  },
                  {
                    label: "下一个",
                    value: "杀戮刑场"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "战争狂人"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "中国，西藏"
                  },
                  {
                    label: "结果",
                    value: "心灵部门 / 反动派叛军胜利\n反动派叛军占领了心灵信标\n中国正规军被心灵信标控制"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门\n反动派叛军 (援助)"
                  },
                  {
                    label: null,
                    value: "中国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "切断敌人供电以释放所有被控制的反动派叛军\n占领心灵信标以控制中国部队"
                  },
                  {
                    label: null,
                    value: "防止心灵信标被敌方占领"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "劫持者\n基础苏联步兵\n一些老式苏联装备\nM.A.D.坦克"
                  },
                  {
                    label: null,
                    value: "常规中国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "为了破坏中国部队在其本土的控制权，并借此削弱他们的实力，尤里的心灵部门派遣了一支精锐步兵小队来破坏作为赠给中国的礼物的心灵信标。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 保险失效是厄普西隆军第一幕中的第八个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，我知道在前进的道路上必须要有人牺牲，但似乎我的所做作为只是徒增尸体，而没有任何的好处。现在，我们还要将舞台搭建在另一处墓地之中。心灵是我唯一理解的事物，没有人像我一样对心灵做出了如此多的研究，就连我自己也在研究中受益良多。尽管我拥有这种特殊的天赋，但我发现其实所有人都能运用这种能力，只要他们知晓确切的道路，这便不是什么困难的事。不过，现在我们应该庆幸，他们不理解这份天赋。中国对于我们给予他们的力量仅仅了解了冰山一角罢了。而对它了解最多的美国人，委婉地说，他们连自身都难保。甚至连我们的苏联同志们都对它知之甚少。或许他们也永远都不会理解。"
                },
                {
                  type: "paragraph",
                  text: "其实我希望一直如此，因为我们有了下一阶段的工作。由于盟军已是强弩之末，所以异教，我们需要在共产国际之中放一把火。只有让他们陷入自相残杀的泥潭，我们才能在阴影中继续我们的工作。我觉得是时候让中国部队体会一下心灵信标的威力了。反动派叛军目前在战俘营里，我们告诉中国心灵信标存在缺陷，所以中国不敢把被控制的叛军派往战场。由于拉什迪在亚洲拥有不少人脉，一支天蝎组织的小队也会加入我们的行动。切断心灵信标的电力并释放战俘，他们占领心灵信标之后，混乱就将爆发，我们的任务也宣告完成。只有所有人都处于混乱状态下，我们才能悄无声息的发展。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 修复村庄里的桥梁\n任务目标二： 在援军过桥前保护桥梁\n任务目标三： 让敌人断电以释放所有被控制的叛军\n任务目标四： 占领心灵信标"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们在西藏的行动已经因为心灵信标的力量而被隐藏。苏联强大和团结的时光已然不再，因为盟军很快就会溃败，而在此之后，我们便不再需要他们了。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "在心灵部门的帮助下，当地的反动派分子接管了心灵信标，并控制了当地的中国部队，造成了不小的混乱。苏俄随后也侦测到了这不寻常的波动和情况，于是苏俄未经中国同意就派遣沃尔科夫与契特卡伊赶到西藏，在那位优秀的苏联将军的指挥下，使用非常规战术摧毁了信标并展开了调查。一切就如尤里预料的一样——信标最终被摧毁，反动派分子也被中国部队消灭。苏俄安全撤离了两位英雄，但同时中国与苏俄之间的关系也因为这起事件而恶化。这场分化行动可以说是大获成功。"
                },
                {
                  type: "paragraph",
                  text: "然而，就在尤里在共产国际内部“暗中放火”的同时，另一团火也烧到了他自己身上：苏俄在西藏发现了天蝎组织行动的踪迹，并借此顺藤摸瓜将拉什迪逮捕。这对于心灵部门来说无异于是灭顶之灾，倘若拉什迪最终供出了尤里，或是其它的活动踪迹被苏俄追查到，心灵部门目前所做的一切努力都将付之东流。诚然，尤里现在已经被苏俄高层内部重点怀疑，但若是对当前的状况放任不管的话，尤里很快就会从“重点怀疑对象”变成“重大嫌疑对象”。为了自保，也是为了维护与天蝎组织的合作，尤里命令异教率领一支敢死队铤而走险，前往关塔那摩港营救拉什迪..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$16000",
                          children: []
                        },
                        {
                          text: "四阶段中国重启心灵信标时间：20分钟",
                          children: []
                        },
                        {
                          text: "部分敌方单位会被移除",
                          children: []
                        },
                        {
                          text: "包括两座科技重炮阵地在内的部分敌方防御设施会被移除",
                          children: []
                        },
                        {
                          text: "地图上额外分布有一个护甲强化工具箱和金钱、医疗工具箱各两个",
                          children: []
                        },
                        {
                          text: "心灵信标旁的战斗碉堡没有敌方步兵驻守",
                          children: []
                        },
                        {
                          text: "守桥阶段获得的援军中增加一个维修无人机",
                          children: []
                        },
                        {
                          text: "移除守桥阶段末尾一名尝试从对面炸毁桥梁的疯狂伊文",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$12000",
                          children: []
                        },
                        {
                          text: "四阶段中国重启心灵信标时间：15分钟",
                          children: []
                        },
                        {
                          text: "在玩家单位接近初始位置附近无人驾驶的中国载具时，敌方会从地图下方派遣两辆半履带车、一辆麒麟坦克和十名动员兵攻击玩家",
                          children: []
                        },
                        {
                          text: "玩家部队登上心灵信标所在的高地后，所有敌方单位会向玩家发起冲锋",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$8000",
                          children: []
                        },
                        {
                          text: "四阶段中国重启心灵信标时间：10分钟",
                          children: []
                        },
                        {
                          text: "初始位置附近无人驾驶的中国载具中一辆破坏神载具被替换为麒麟攻击坦克",
                          children: []
                        },
                        {
                          text: "在玩家单位接近初始位置附近无人驾驶的中国载具时，敌方会从地图下方派遣两辆半履带车、一辆麒麟攻击坦克和十名动员兵攻击玩家，随后再从左侧派遣一辆搭乘三名动员兵和三名防空步兵的破坏神载具攻击玩家",
                          children: []
                        },
                        {
                          text: "移除了玩家在守桥阶段获得的两名辐射工兵",
                          children: []
                        },
                        {
                          text: "玩家部队登上心灵信标所在的高地后，所有敌方单位会向玩家发起冲锋",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E08B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Ss china.png",
                      caption: "3.0时期，使用了保险失效地图作为背景的中国的“子阵营亮点”视频封面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "quote",
                      text: "你们是从部队里来的吗？你们是来找 ‘她’ 的吗？",
                      attribution: "- 一个妇女"
                    },
                    {
                      type: "paragraph",
                      text: "地图东部有一辆卡玛兹。找到它后可以获得升级工具箱并触发上述语句。同时卡玛兹显现出反重力场特效，还会出现诡异的笑声。\n实际上，这个彩蛋为剧情上重要伏笔，具体内容详见厄普西隆军第二幕任务现实与真实以及焚风反抗军特殊行动任务时间胶囊。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在早期开发阶段，本任务的名字叫Lord Taketh Away。",
                      children: []
                    },
                    {
                      text: "在3.0版本中，这个任务与战争狂人的任务地点有个更具体的名称：黑枣镇，这个名字曾出现在了本任务、战争狂人和不可撼动的三处文字表述中。不过这个地名是虚构的，现实中根本不存在。",
                      children: []
                    },
                    {
                      text: "在早期版本中，敌军不会攻击平民货车，因此玩家可以派遣劫持者找到并劫持一辆货车，之后装载工程师到达心灵信标附近占领信标快速完成任务。",
                      children: []
                    },
                    {
                      text: "在早期版本中，在初期可供劫持者劫持的载具全是麒麟攻击坦克，此外被劫持的麒麟攻击坦克会主动攻击其他尚未被劫持的麒麟攻击坦克。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本前的完成任务后的战场报告中，尤里会表示他“将建言克里姆林宫进行下一步行动，以此来进一步离间苏俄和中国”。由于这个设定与本任务原本“削弱中国的力量，并暗中放火破坏苏联关系”的剧情设计明显不符，因此在3.3.5版本更新中对剧情有所修改。同时也解释了那台螳螂坦克实际上为天蝎组织部队的支援，使得后续的剧情发展更为合理。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "增援中的自爆卡车被替换为旧M.A.D.坦克，并补充了一些与反动派势力相关的表述",
                          children: []
                        },
                        {
                          text: "简报的部分内容有改写，包括涉及到原叛军的内容",
                          children: []
                        },
                        {
                          text: "获得矿井的所有权前提前获得其他的工程师将不会导致因桥梁维修造成的任务失败",
                          children: []
                        },
                        {
                          text: "移交给玩家前的M.A.D.坦克现在使用天蝎组织的黄绿色",
                          children: []
                        },
                        {
                          text: "休闲难度下初始资金-1000，终结难度下-2000",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "优化了地形，与苏10同步",
                          children: []
                        },
                        {
                          text: "对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "移除了中立方的家犬以避免与军犬混淆",
                          children: []
                        },
                        {
                          text: "犰狳载具被修正为破坏神载具",
                          children: []
                        },
                        {
                          text: "中国叛军的颜色统一为黄色，解除控制前的那部分是深棕色",
                          children: []
                        },
                        {
                          text: "现在玩家在占领了兵营而失去地道入口的情况下也能正常训练步兵",
                          children: []
                        },
                        {
                          text: "如果玩家在解放叛军前接近他们，会收到警告信息",
                          children: []
                        },
                        {
                          text: "移除了战地情报局和矿厂旁的油桶以防止玩家误炸",
                          children: []
                        },
                        {
                          text: "叛军的犀牛坦克和飞毛腿分别改为旧重型坦克和旧V3导弹，移除了猛虎并增加猛犸坦克，西风火炮被替换为远程火炮",
                          children: []
                        },
                        {
                          text: "提前占领心灵信标将不再会出现不应出现的其他事件",
                          children: []
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "在初始位置旁车辆群中增加2辆半履带车，也对应地增加了2名偷车贼",
                          children: []
                        },
                        {
                          text: "需要偷车贼抢夺的载具将不再会自动攻击其余空载具",
                          children: []
                        },
                        {
                          text: "地图上增加了几座油井和一座科技医院",
                          children: []
                        },
                        {
                          text: "地道入口处的辐射工兵数量由4减为3",
                          children: []
                        },
                        {
                          text: "现在信标的倒计时根据难度有所不同",
                          children: []
                        },
                        {
                          text: "敌军现在会维修建筑了",
                          children: []
                        },
                        {
                          text: "调整了地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做少许调整",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 9,
          name: "杀戮刑场",
          image: "File:Epsilon 09 Killingfields.png",
          summary: "天蝎组织的首领在向尤里交付了第一辆能够运作的机动建设车之后被苏联逮捕。他现在被关押在由拉丁同盟占领的关塔那摩港，救援行动已经开始。",
          detailPage: {
            title: "杀戮刑场",
            url: "https://moapyr.miraheze.org/wiki/%E6%9D%80%E6%88%AE%E5%88%91%E5%9C%BA"
          },
          infobox: {
            title: "杀戮刑场",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "保险失效"
                  },
                  {
                    label: "下一个",
                    value: "焦点转移"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "曙光\n战争狂人"
                  },
                  {
                    label: "之后",
                    value: "不可撼动"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "古巴，关塔那摩港"
                  },
                  {
                    label: "结果",
                    value: "心灵部门胜利\n拉什迪成功逃狱\n心灵部门与天蝎组织建立了更深的合作关系\n苏维埃联盟对尤里的怀疑进一步加深"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门"
                  },
                  {
                    label: null,
                    value: "拉丁同盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "找到并将拉什迪从监狱中救出\n护送拉什迪登上运输机"
                  },
                  {
                    label: null,
                    value: "确保监狱安全"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "新兵\n磁爆步兵\n病毒狙击手\n防空步兵\n鞭打者坦克\n加特林坦克\n毒刺无人载具\n包括镇暴部队在内的一些美军步兵\n劫持者"
                  },
                  {
                    label: null,
                    value: "常规拉丁同盟军备\n劫掠者武装直升机\n部分缴获的美国军备，包括艾布拉姆斯坦克"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "RP & Terumasa"
                  },
                  {
                    label: "触发",
                    value: "RP"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "天蝎组织的首领在向尤里交付了第一辆能够运作的机动建设车之后被苏联逮捕。他现在被关押在由拉丁同盟占领的关塔那摩港，救援行动已经开始。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 杀戮刑场是厄普西隆军第一幕中的第九个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "可怕的消息，异教！拉什迪已经被我们“亲密”的苏联军队逮捕！出乎我们的意料，苏联设法查到了位于西藏的心灵信标，并派出了沃尔科夫和契特卡伊去调查。问题在于拉什迪的部队本应是隐藏在反动派叛军之内的，但离奇的是，他的一支部队居然把他最喜欢的螳螂坦克带到了战场上。随后，苏联的非洲远征军便顺藤摸瓜，最终设下陷阱抓捕了拉什迪。现在，他被拘留在臭名昭著的关塔那摩港，由拉丁同盟关押。如你所知，尤里已经尽可能掩盖他的踪迹。然而更糟糕的是种种蛛丝马迹已多到无法掩盖了。经过审讯，用不了多久，他们就会发现心灵部门和拉什迪的关系，并借此来逮捕尤里。鉴于以上种种突发情况，尤里已经感知到了他们的到来并及时躲藏了起来。"
                },
                {
                  type: "paragraph",
                  text: "从某种程度上来说，拉什迪被囚禁在这里而不是其他地方对我们而言已经是理想的情况，因为这里是拉丁同盟近期在附近唯一的控制区。到现在为止，美军的自由战士依旧在附近徘徊。拉丁同盟不会知道前来这里的是心灵部门的部队，这意味着他们将会对你开火。监狱关押着许多政治犯和战俘，尽你所能解救他们，他们就会帮助你。找到拉什迪并尽快把他送上运输机逃离这里！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁监狱主要营地的四座哨塔\n任务目标二： 找到拉什迪\n任务目标三： 让拉什迪登上运输机"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "你把我从那个地方救了出来，言语已经无法表达我对你的感激。有段时间我曾认为尤里会想让我‘消失’，因为他已经拥有了机动建设技术，现在我想我的预感是错误的。我们的合作也必将持续下去。",
                  attribution: "- 拉什迪的讯息"
                },
                {
                  type: "paragraph",
                  text: "拉什迪最终有惊无险地从关塔那摩港成功越狱。获救之后，他也对异教表示了感谢。尽管拉什迪内心的真正想法并无人知晓，但自此之后心灵部门与天蝎组织之间的伙伴关系和合作也的确进一步强化了。"
                },
                {
                  type: "paragraph",
                  text: "然而这次行动导致的另一个后果，便是苏联对尤里的怀疑也进一步加深了。一些苏联高层人士甚至推测近期所有不同寻常的怪异活动都是心灵部门在搞鬼。尤里自己也很清楚这一点，因此，在苏俄与中国的关系彻底破裂后，他准备了一张“王牌”：中国已经派了数支突击队前去摧毁苏俄的MIDAS导弹，而心灵部门便要协助苏俄护送白杨M发射台。只要将它护送到安全的地方，尤里便可以借这个机会重新获得信任并回到克里姆林宫。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "部分敌方单位会被移除，较普通难度更多",
                          children: []
                        },
                        {
                          text: "玩家的所有步兵会快速回复血量",
                          children: []
                        },
                        {
                          text: "主营地右侧的两座磁爆线圈会被移除",
                          children: []
                        },
                        {
                          text: "跑道尽头的磁爆线圈被替换为哨戒机炮",
                          children: []
                        },
                        {
                          text: "所有哨塔的视野都会被揭示，部分哨塔旁安置有额外的油桶",
                          children: []
                        },
                        {
                          text: "在玩家被哨塔探照灯发现后，敌方不会重复训练步兵攻击玩家",
                          children: []
                        },
                        {
                          text: "地图上共分布有五个医疗工具箱、三个升级工具箱、一个护甲强化工具箱和一个速度强化工具箱",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "部分敌方单位会被移除",
                          children: []
                        },
                        {
                          text: "所有哨塔的视野都会被揭示",
                          children: []
                        },
                        {
                          text: "玩家部队在海岸前进时会遭遇一支敌方的追兵攻击",
                          children: []
                        },
                        {
                          text: "地图上共分布有两个医疗工具箱、一个升级工具箱、一个护甲强化工具箱和一个速度强化工具箱",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "盟军战俘处增加一个恐怖机器人和两辆火炮机车守卫",
                          children: []
                        },
                        {
                          text: "跑道处增加布拉提诺火箭车和火炮机车守卫",
                          children: []
                        },
                        {
                          text: "玩家部队在海岸前进时会遭遇两支敌方的追兵攻击",
                          children: []
                        },
                        {
                          text: "解救拉什迪后地图右上方到达的援军减少3名新兵和2名病毒狙击手",
                          children: []
                        },
                        {
                          text: "肃清机场阶段，玩家单位在接近地图上方高台斜坡处时会遭遇一辆自爆吉普车攻击",
                          children: []
                        },
                        {
                          text: "地图上共分布有两个医疗工具箱和一个升级工具箱",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E09B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:KF2011.png",
                      caption: "内测版的战役图片"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "quote",
                      text: "你是认真的？在这种时刻同时在五个厕所蹲点？我们的兵力可不是无穷无尽的，你不会省着点吗？",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "派兵驻扎地图上的五个移动式厕所，就会被副官如此吐槽，并获得额外的精英级新兵增援。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.3.4版本以前，本关的中文译名叫“杀戮战场”。官方汉化组经过讨论以后认为这关作为一场劫狱行动不应该使用战场来概括，后来在3.3.4版本中改为与监狱、集中营更为贴近的“杀戮刑场”。",
                      children: []
                    },
                    {
                      text: "本任务曾是是截止334以来全游戏Bug最多的任务，包括但不仅限于：一架敌军的运输机会驶过地面投放步兵，并停靠在拉什迪撤离用的运输机后方的一格，使玩家同撤离用的运输机混淆；拉什迪关押地西边也会有一座类似的卡在一座哨塔下的怪异运输机；当拉什迪登上运输机后，运输机有可能将一动不动，造成卡关；玩家在取得作战控制前会有一名自爆驾驶员会在新兵们刚下船时就冲进他们之中自爆，重伤一半左右的新兵；如果玩家的新兵被探照灯发现且没有在限定时间内找到拉什迪，他在被引渡至千里马运输直升机附近后会“叛变”到苏联一方，无法再救出，等等。",
                      children: []
                    },
                    {
                      text: "3.0版本中，曾经有一段搭载新兵的野牛运输艇闯入地图左下关塔纳摩港口的过场，以此表现这场行动是心灵部门瞒着苏俄高层秘密进行的行动。现在该港口依然存在，但自3.3.0版本起，也许是由于曾经的开头过场太长，野牛运输艇被改为从地图右下角直接登陆。[1]",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "值得一提的是，本关的英文原名\"Killing Fields\"与著名的泰伯利亚之日Mod 扭曲暴动的原声曲目之一同名。三轮本人曾经也为扭曲暴动写过曲子。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "地图上部关押美军士兵的区域地形稍有改动",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "彻底的地形、触发机制和任务流程优化",
                          children: []
                        },
                        {
                          text: "修正了拉什迪在倒计时结束后更改所属卡关的问题",
                          children: []
                        },
                        {
                          text: "全面修正了所属错乱的问题",
                          children: []
                        },
                        {
                          text: "修复了敌方地上漂运输机的问题",
                          children: []
                        },
                        {
                          text: "修复了各种敌军的突袭部队卡在地图边缘的问题",
                          children: []
                        },
                        {
                          text: "优化了开局过场",
                          children: []
                        },
                        {
                          text: "去除了欧盟和太平洋阵线的相关单位建筑，因为任务地点是原美国领地",
                          children: []
                        },
                        {
                          text: "千里马直升机所在处的灾厄坦克被替换为艾布拉姆斯坦克，以匹配灾厄坦克在第一幕并未开发出来的实际情况",
                          children: []
                        },
                        {
                          text: "狙击手被替换为镇暴部队并会有提示",
                          children: []
                        },
                        {
                          text: "移除了所有的EMP地雷",
                          children: []
                        },
                        {
                          text: "上方的战俘可以通过派遣单位接近救出",
                          children: []
                        },
                        {
                          text: "跑道尽头增加两架沙暴支援机原型机（装饰）",
                          children: []
                        },
                        {
                          text: "拉什迪的颜色由品红色改为黄绿色，取得控制后变成紫色；运输机同，取得控制前是金色",
                          children: []
                        },
                        {
                          text: "增加了防止最后卡关的措施",
                          children: []
                        },
                        {
                          text: "将所有玩家的空降援军改为水路运输，不多于6人的步兵增援会使用破坏神载具运输",
                          children: []
                        },
                        {
                          text: "移除了开局的自爆驾驶员和军犬",
                          children: []
                        },
                        {
                          text: "下调了舰艇和船坞的血量以方便新兵练级",
                          children: []
                        },
                        {
                          text: "现在任何难度下都会出现哨塔的提示信息，并给玩家额外的新兵",
                          children: []
                        },
                        {
                          text: "如果触发警报导致拉什迪被转移，玩家会获得偷车贼增援解救行动",
                          children: []
                        },
                        {
                          text: "地图上增加了一些工具箱",
                          children: []
                        },
                        {
                          text: "第三阶段的援军略有增强",
                          children: []
                        },
                        {
                          text: "拉什迪现身后，右上角关卡的磁爆线圈会被移除",
                          children: []
                        },
                        {
                          text: "略微增加了病毒狙击手所在战俘营内单位的数量",
                          children: []
                        },
                        {
                          text: "增加任务目标四：摧毁防空设施，和任务目标三同时出现",
                          children: []
                        },
                        {
                          text: "跑道附近增加一些烈焰炮塔，以阻止玩家过早进攻这里",
                          children: []
                        },
                        {
                          text: "主营地左侧增加一处有敌军驻扎的关卡",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做调整，包括缩短开场情节",
                          children: [
                            {
                              text: "不过改出了喜闻乐见的地上漂运输机bug",
                              children: []
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "引用资料",
              blocks: [
                {
                  type: "references",
                  items: [
                    "Gigacore录制的3.0版本杀戮刑场通关视频"
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 10,
          name: "焦点转移",
          image: "File:Epsilon 10 Focusshift.png",
          summary: "当中国兵临城下之际，心灵部门打算将仅存的少数白杨M发射台撤离到安全地带。洲际导弹发射台将被护送到通向苏联地下基地的隧道。",
          detailPage: {
            title: "焦点转移",
            url: "https://moapyr.miraheze.org/wiki/%E7%84%A6%E7%82%B9%E8%BD%AC%E7%A7%BB"
          },
          infobox: {
            title: "焦点转移",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "杀戮刑场"
                  },
                  {
                    label: "下一个",
                    value: "奇点"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "不可撼动"
                  },
                  {
                    label: "之后",
                    value: "失忆\n巨龙风暴"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，克麦罗沃州"
                  },
                  {
                    label: "结果",
                    value: "中国胜利\n苏俄失去了最后的MIDAS战略核导弹\n尤里与心灵部门被迫脱离苏俄"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵部门\n苏维埃俄罗斯"
                  },
                  {
                    label: null,
                    value: "中国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "安全撤离运载最后一枚MIDAS的白杨M发射台\n稳固尤里在克林姆林宫的地位"
                  },
                  {
                    label: null,
                    value: "摧毁所有苏俄的战略核导弹（实际上最后一枚在埋葬后仍保持完好，后被天蝎组织回收）"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "超能力部队\n大量苏俄军备"
                  },
                  {
                    label: null,
                    value: "大量中国军备\n部分窃用的苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "当中国兵临城下之际，心灵部门打算将仅存的少数白杨M发射台撤离到安全地带。洲际导弹发射台将被护送到通向苏联地下基地的隧道。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 焦点转移是厄普西隆军第一幕中的第十个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，我为你和心灵部门最近的遭遇而道歉。我不得不离开，谎言构成的旋风依旧在克里姆林宫游荡。他们最终开始怀疑我了，我别无选择。你做得很好，让心灵部门仍然保持活跃，我们也很快就能从苏俄独立出来了。苏俄的同志也终于开始重新审视他们与中国的关系。很明显中华人民共和国的秘密也暴露了：他们对西藏出现心灵信标的事表示毫不知情。另一方面，虽然MIDAS导弹已经将黑森林以及建造中的超时空传送仪变为了灰烬。但对英国的总攻最终失败，这和我预料的并无二样。而现在，我们仅仅剩下了一枚MIDAS导弹，而苏俄很快就会需要它的，因为那位将军同志已经在鹿儿岛的金川工业复合基地的战斗中发现了可怕的真相。因此，我感觉中国会发动突袭，因为他们已经没有什么再需要隐瞒的了，毕竟他们的目标便是成为共产国际的领导者。"
                },
                {
                  type: "paragraph",
                  text: "幸运的是，我认为我还有最后一张底牌，一个可以让我回到莫斯科的机会。我会向罗曼诺夫提供一张王牌，我一定会的！如果中国已经大规模调动部队准备有所动作，那么他们就需要第一时间摧毁最后一枚MIDAS导弹。一旦双方开始交战，他们就将突袭我们仅存的两辆白杨M。苏俄还不知道，中国已经知道了发射台的位置。你必须保护MIDAS导弹，将它们护送至一个掩体里。然后，我将重获信任并回到莫斯科，同其他控告我的人对峙。如果一切努力都失败了，白杨M也被摧毁，那么就带领我们的部队离开战场并逃跑。我相信你和我所有的追随者，一直以来，都是如此。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 护送白杨M前往地下掩体"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "结束了，异教。我赌输了，我没有完全预见这一切。现在，我的天才，你必须准备逃跑。带上心灵部门到我们约定的地方，我们会再次见面。相信你自己，相信你的心灵，还有灵魂，你可以做到的。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "护送本身是成功结束了，只是谁都没有预想到白杨M发射台会在最后进入隧道后被坍塌掩埋。这场突如其来的变故使得尤里和心灵部门不得不彻底与苏俄分道扬镳。为了避免苏俄继续使用心灵部门的科技，尤里命令另外一支小队趁着中国与苏俄交战之际，骇入了苏俄的武器权限并抹除了心灵部门科技的使用权。自此之后，他们便逃离了苏俄的追捕并躲藏了起来。"
                },
                {
                  type: "paragraph",
                  text: "在共产国际的内战结束后不久，尤里也意识到中国与太平洋阵线的联盟实在是过于强大，因此必须要将其捣毁。所幸，这个强大的联盟还真的有一个致命的弱点，那就是朝鲜半岛——北边的朝鲜是中国的盟友，南边的韩国则是太平洋阵线的主要成员之一。尽管中国与日本达成了合作，但朝鲜半岛的两家兄弟的关系却并不怎么好，虽然双方停止了一切战斗行为，但三八线的火药味依旧很浓。于是尤里决定就在朝鲜半岛上挑起战火，打破中国与太平洋阵线的合作关系。"
                },
                {
                  type: "paragraph",
                  text: "另一方面，最后一颗MIDAS导弹实际上也并没有被摧毁。它在两年后的一场战斗中被引爆，最终导致所有参战方多败俱伤。而随后揭露的事实，更是直接导致了拉什迪与尤里的决裂......"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "玩家的初始部队为九名超能力部队",
                          children: []
                        },
                        {
                          text: "中国部队的进攻强度较低，伏击部队数量较少",
                          children: []
                        },
                        {
                          text: "白杨M发射台会快速回复耐久度",
                          children: []
                        },
                        {
                          text: "玩家初始位置附近有一个升级工具箱",
                          children: []
                        },
                        {
                          text: "地图上分布有两个护甲强化工具箱和一个医疗工具箱",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "玩家的初始部队为九名超能力部队",
                          children: []
                        },
                        {
                          text: "中国部队的进攻强度中等，伏击部队数量中等",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "玩家的初始部队为六名超能力部队",
                          children: []
                        },
                        {
                          text: "中国部队的进攻强度最高，伏击部队数量最多",
                          children: []
                        },
                        {
                          text: "只要有对应工厂建筑存在，敌方永久不会停止生产出兵攻击",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E10B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "心灵控制地图上的三名工人，可以揭示全图视野并获得防御强化和升级工具箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "如果玩家心灵控制了任何一方的苏联工程师，会发现他们无法拆除疯狂伊文的炸弹。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "由于不明原因，如果玩家通过杀戮刑场的任务完成界面进入本关，有可能导致开局过场卡住无法进行任务。即使重新开始任务也没用，必须退出并从客户端直接进入该任务。",
                      children: []
                    },
                    {
                      text: "任务进程到白杨M发射台抵达断桥后，前来修复桥梁的苏联工程师有可能在抵达桥梁维修小屋旁旋即调头，且稍后前来支援的苏联工程师也一样进入此循环，导致白杨M发射台在桥头被卡住。此时玩家只能自行让超能力部队绕到对岸并控制苏联工程师，命令其修复桥梁后，剧情才能顺利推进。",
                      children: [
                        {
                          text: "造成这个bug的原因是这名工程师进入桥梁维修小屋的路径点被错误地标在了右下角一座桥梁的维修小屋处。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "白杨M发射台还可能在地图右下角上坡处被卡住，退出游戏再从客户端重新开始任务的方法通常也会有效。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "一支在开场动画中进驻战斗碉堡的苏联步兵小队现在从附近的兵营出现，不再穿帮",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "初始的超能力部队现在通过钻地车提供，以表明事件的突发性以及拉什迪知道MIDAS的存在",
                          children: []
                        },
                        {
                          text: "开场增加一个从上侧基地切换到白杨M发射台经过的首座前哨站的镜头跳转",
                          children: []
                        },
                        {
                          text: "白杨M发射台的发车/停止所需时间缩短，意味着速度稍微变快",
                          children: []
                        },
                        {
                          text: "增加了一条可强制心控盟友单位的文本提示",
                          children: []
                        },
                        {
                          text: "盟友现在会维修建筑",
                          children: []
                        },
                        {
                          text: "超能力部队的血量和速度略有增加",
                          children: []
                        },
                        {
                          text: "白杨M发射台现在可以缓慢回复耐久度",
                          children: []
                        },
                        {
                          text: "敌军会占领地图上方的三座科技重型火炮",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "白杨M发射台应该不会在隧道前的桥头被卡住了",
                          children: []
                        },
                        {
                          text: "任务结束后将不再显示“任务完成”",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.3",
                      children: [
                        {
                          text: "白杨M发射台应该不会在隧道前的桥头被卡住了（未完全实现）",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做了相应改动，比如援军更多了",
                          children: []
                        },
                        {
                          text: "现在给出了更详细的任务地点：由俄罗斯中部改为俄罗斯，克麦罗沃州",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 11,
          name: "奇点",
          image: "File:Epsilon 11 Singularity.png",
          summary: "苏俄的新敌人与太平洋阵线签订了合约。为了打破这种令人不安的休战，天蝎组织派出了他们最好的特工前往朝鲜韩国边境，以点燃远东战争的导火索。",
          detailPage: {
            title: "奇点",
            url: "https://moapyr.miraheze.org/wiki/%E5%A5%87%E7%82%B9"
          },
          infobox: {
            title: "奇点",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "焦点转移"
                  },
                  {
                    label: "下一个",
                    value: "月光"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "巨龙风暴"
                  },
                  {
                    label: "之后",
                    value: "兵贵神速"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "朝鲜韩国非军事区"
                  },
                  {
                    label: "结果",
                    value: "天蝎组织胜利\n中国和太平洋阵线的联盟破裂"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "天蝎组织"
                  },
                  {
                    label: null,
                    value: "中国/朝鲜"
                  },
                  {
                    label: null,
                    value: "太平洋阵线"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "挑起中国与太平洋阵线的战争\n安全撤离所有行动人员"
                  },
                  {
                    label: null,
                    value: "保卫边境"
                  },
                  {
                    label: null,
                    value: "保卫边境"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "马尔翁\n病毒狙击手\n超能力部队"
                  },
                  {
                    label: null,
                    value: "大量中国军备"
                  },
                  {
                    label: null,
                    value: "大量太平洋阵线军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Lovalmidas & Ignotus"
                  },
                  {
                    label: "触发",
                    value: "Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "苏俄的新敌人与太平洋阵线签订了合约。为了打破这种令人不安的休战，天蝎组织派出了他们最好的特工前往朝鲜韩国边境，以点燃远东战争的导火索。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 奇点是厄普西隆军第一幕中的第十一个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，虽然中国军队在对苏俄的第一次入侵中失败了，但他们开始动员越来越多的士兵，即使面临着MIDAS炸弹的威胁。并且由于太平洋阵线的参与，战况变得越来越坏。看来中国的秘密网络正向远东延伸。太平洋阵线和中华人民共和国的联盟是那样隐秘，以至于我都没能发现哪怕一点蛛丝马迹。我们必须打破这个联盟，因为它太强大了，强大到足以摧毁一切。而讽刺的是，我们还恰好拥有瓦解这个强大联盟的方法。在被分裂的朝鲜半岛，北边的朝鲜由中国扶持，而南边的韩国，作为太平洋阵线成员之一却没有经历日本那样的命运。我认为太平洋阵线并没有看上去那么团结，他们内部分裂十分严重：有的忙于清理缴获美国的科技，有的则忙于和中国战斗...不过，他们边境线上的非军事区依旧充满了火药味，只需要一个小小的火花就能点燃一场大战。"
                },
                {
                  type: "paragraph",
                  text: "值得庆幸的是，拉什迪已经在全力支持我，这使得这个任务变得更加简单。为了报答我们在关塔那摩的拯救行动，他派出了他最好的杀手和朋友：马尔翁来协助我们。为了让他完美发挥自己的能力，我把正处于研究阶段的单兵隐形装置送给了他。除此之外，我们的一位超能力部队已经做好了伪装并躲藏在朝鲜一侧的基地里，你必须先与他建立联系。有了他们和一名精英狙击手的协助，你仍然能颠覆整个世界的走向。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 找到超能力部队\n任务目标二至四： 摧毁指定目标\n任务目标五： 让马尔翁，病毒狙击手和超能力部队登上钻地运输车以进行撤离"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "既然边境上已经有如此之多的军事戒备，我不知道战争的火花为何没有自行点燃。太平洋阵线现在应该能为苏俄提供一些喘息空间。无论如何，还有一些事情需要我们自己去争取。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "“搞事三人组”成功地将朝鲜韩国边境线搞得一团糟，而这弱不禁风的“休战平衡”也随着朝鲜的铁幕装置的摧毁而轰然倾倒。朝鲜与韩国都认为是对方在自己的领土上进行破坏，双方开始集结部队，并朝着另一方发起猛攻。这是一次一箭双雕的行动——既使得中国与太平洋阵线的合作关系破裂，也同时使苏俄在这段时间内能获得一些喘息空间。尤里相信，在中国与太平洋阵线的联盟关系破裂后，日本最终肯定会变成“被中国占领的状态”，而不是“中国的合作伙伴”。"
                },
                {
                  type: "paragraph",
                  text: "很快，尤里获得了另一个战场情报：太平洋阵线获得了一种新式武器——冰雹平台。这种“陆地航母”一般的超远程攻城武器可能会使太平洋阵线在对抗朝鲜和中国的战斗中获得先机。尤里不想看到这种情况发生，于是他派遣另外两位异教指挥天蝎组织的小队前往江原道，拦截并摧毁冰雹车队。"
                },
                {
                  type: "paragraph",
                  text: "对于自己最信任的异教，尤里则有另一项光荣重大的任务交给他：带领心灵军团的部队前往哈萨克斯坦的列宁斯科航天区，去夺取一些至关重要的物件..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "无警报系统设定",
                          children: []
                        },
                        {
                          text: "地图上敌方的巡逻部队数量最少",
                          children: []
                        },
                        {
                          text: "部分敌方防御设施和单位会被移除",
                          children: []
                        },
                        {
                          text: "地图上更多位置的视野会被揭示出来",
                          children: []
                        },
                        {
                          text: "玩家初始位置有护甲强化和速度强化工具箱各一个",
                          children: []
                        },
                        {
                          text: "玩家在任务开局会获得一只侦察乌鸦，且每当玩家的侦察乌鸦被消灭后，一只新的侦察乌鸦将在4分钟后到达",
                          children: []
                        },
                        {
                          text: "雷达站与韩国侧空军指挥部旁有额外的油桶和弹药箱",
                          children: []
                        },
                        {
                          text: "韩国侧空军指挥部旁有三辆不会反击的西风火炮，供玩家直接控制使用",
                          children: []
                        },
                        {
                          text: "玩家向钻地运输车撤离道路上的某座磁爆线圈旁边会额外有一个油桶",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "地图上敌方的巡逻部队数量中等",
                          children: []
                        },
                        {
                          text: "玩家需要摧毁的目标增加朝鲜侧的空军基地",
                          children: []
                        },
                        {
                          text: "当玩家单位进入哨塔探照灯照射范围内将触发警报",
                          children: []
                        },
                        {
                          text: "增加老兵级巡逻小队，在未被及时击杀时会拉响警报",
                          children: []
                        },
                        {
                          text: "玩家在任务开局和三人组撤离阶段会各得到一只侦察乌鸦",
                          children: []
                        },
                        {
                          text: "韩国侧空军指挥部旁有三辆不会反击的西风火炮，供玩家直接控制使用",
                          children: []
                        },
                        {
                          text: "铁幕装置附近的两辆女娲加农炮在被攻击后会被附加一次铁幕，在它们被摧毁后朝鲜会派遣援军，同时附近会生成治疗工具箱",
                          children: []
                        },
                        {
                          text: "玩家向钻地运输车撤离道路上的某座磁爆线圈旁边会额外有一个油桶，玩家摧毁以后韩国会额外派遣部队",
                          children: []
                        },
                        {
                          text: "开战之后，双方从地图外派遣的部队较休闲难度多",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "地图上敌方的巡逻部队数量最多",
                          children: []
                        },
                        {
                          text: "移除了部分位置的油桶",
                          children: []
                        },
                        {
                          text: "增加大量EMP地雷和冷冻地雷",
                          children: []
                        },
                        {
                          text: "风力发电厂附近三岔路口处增加闸门阻挡",
                          children: []
                        },
                        {
                          text: "玩家需要摧毁的目标增加朝鲜侧的空军基地和韩国侧的空军指挥部",
                          children: []
                        },
                        {
                          text: "当玩家单位进入哨塔探照灯照射范围内将触发警报",
                          children: []
                        },
                        {
                          text: "增加老兵级巡逻小队，在未被及时击杀时会拉响警报",
                          children: []
                        },
                        {
                          text: "在玩家经过风力发电厂对面时，会有一小队旋翼飞行兵经过玩家头顶，然后据守在左上角",
                          children: []
                        },
                        {
                          text: "击杀超能力部队所在高地最右侧磁爆线圈旁的磁爆步兵后，会有另一名磁爆步兵从同一高地左下赶来，试图恢复磁爆线圈的运作",
                          children: []
                        },
                        {
                          text: "摧毁机器人控制中心所在基地上方小道围墙旁的油桶后，会有一名光棱攻城兵与一名狙击手上来查看情况",
                          children: []
                        },
                        {
                          text: "铁幕装置附近的两辆女娲加农炮在被攻击后会被附加一次铁幕，在它们被摧毁后朝鲜会派遣援军，同时附近会生成治疗工具箱",
                          children: []
                        },
                        {
                          text: "玩家向钻地运输车撤离道路上的某座磁爆线圈被摧毁后，韩国会额外往附近派遣部队",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E11B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:20missionremake.png",
                      caption: "2012年11月放出的本任务宣传图"
                    },
                    {
                      file: "File:MO3 ESingularity 03 120613.jpg",
                      caption: "2013年6月放出的本任务宣传图"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "找到地图中部的一处有几个火把的区域并摧毁所有火把，可以得到揭示全图视野、火力强化、防御和速度提升的工具箱各一个。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "可能因为地图作者loval测试时忘记删除，3.0版本中地图下方的盟军前哨站内还会有额外的马尔翁。3.3版本更新后已修复此Bug。",
                      children: []
                    },
                    {
                      text: "在早于3.3.1的版本中，触发朝韩双方交战的条件只有铁幕装置被摧毁这一条，因此玩家可以通过控制一辆破坏神载具快速摧毁铁幕装置，之后的版本中这个bug被修复了。",
                      children: [
                        {
                          text: "早在3.0版本中，由于苏联空军基地附近的一座桥是连通状态的，玩家甚至可以直接控制女娲突击炮通过这座桥前往铁幕装置所在的区域将其摧毁；由于3.0版本的女娲突击炮强度极高，使得这条速通路线和正常路线相比显得极其简单。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务曾经是心灵终结史上最难的任务之一，任何一个小的失误都有可能导致任务失败。加上3.3.3之前的版本中玩家无法存档，且3.3.5版本前地图的光照很暗，这大幅度提高了玩家失误的可能性，让海量玩家怨声载道。即使在3.3.5版本的调整后，本关难度依然在心灵终结中名列前茅，甚至有外国玩家吐槽其为“命令与征服系列历史上最难的任务之一”。",
                      children: []
                    },
                    {
                      text: "本任务是2.0版本中厄普西隆战役的第八个任务渔翁之利的复刻。两个任务的背景和目标大致相同，唯一的区别是2.0版本中执行任务的是拉恩，且挑起战争后玩家还会获得大量援军支援，最终以消灭所有敌人为结束任务。",
                      children: [
                        {
                          text: "除此之外，本任务的英文名为Singularity（除奇点外，也有奇异性或突出性的含义），而渔翁之利的英文名则为Duality（有对偶性，二元性的意思），两者的名字有直接的对应。更有趣的是，本任务开始时的背景音乐的名字也叫“Duality\"。",
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "由于所属方错误，原设定在玩家接近战斗要塞弹药存放点时播报的一条剧情文本大概率不会在正确时间播报。",
                      children: []
                    },
                    {
                      text: "在非休闲难度下，即使在开战前，玩家在前往钻地运输车途中遭遇的固定几批韩国空降部队依然会出现。",
                      children: []
                    },
                    {
                      text: "尽管任务提示里说“只有老兵级的部队会拉响警报”，然而位于地图中央偏左下的桥下有一名新兵级的海豹突击队，他也会在自己或同伴被攻击后去拉响警报。",
                      children: []
                    },
                    {
                      text: "正常情况下，当玩家摧毁韩国方的两个关键建筑后，会从左下角基地的盟军兵营里出来一名精英级的海豹突击队，游戏文本还会建议去控制他。然而如果玩家提前将该兵营摧毁，之后就会看到该海豹突击队凭空突然刷出的穿帮场景。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "简报内容有少量扩充",
                          children: []
                        },
                        {
                          text: "增加了对马尔翁作战功能的简短介绍",
                          children: []
                        },
                        {
                          text: "现在任务地点被明确指出为“朝鲜韩国非军事区”，而非只是“朝鲜韩国边境”",
                          children: []
                        },
                        {
                          text: "增加了地图彩蛋收益",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，调亮了光照，对各级难度做了微调",
                          children: []
                        },
                        {
                          text: "病毒狙击手初始精英级以对应简报内容",
                          children: []
                        },
                        {
                          text: "现在摧毁狗窝或警卫哨后，对应的刷兵会被禁止",
                          children: []
                        },
                        {
                          text: "由于全局科技树调整，需要渗透的其中一个目标不再是战地情报局，而是雷达站",
                          children: []
                        },
                        {
                          text: "控制战斗要塞不再作为摧毁铁幕任务目标的前置条件",
                          children: []
                        },
                        {
                          text: "现在必须要摧毁所有指定目标才能触发开战",
                          children: []
                        },
                        {
                          text: "超能力部队处的速度提升工具箱改为护甲强化工具箱",
                          children: []
                        },
                        {
                          text: "最后掩护撤离的小队的颜色变为黄绿色",
                          children: []
                        },
                        {
                          text: "磁爆线圈的射程降为7",
                          children: []
                        },
                        {
                          text: "三人组和疯狂伊文的各项能力值均有强化",
                          children: []
                        },
                        {
                          text: "现在不再会有任何恐怖机器人藏在树后了",
                          children: []
                        },
                        {
                          text: "移除了初始位置处的闸门",
                          children: []
                        },
                        {
                          text: "恐怖机器人的速度减慢",
                          children: []
                        },
                        {
                          text: "侦察乌鸦提供方式改变",
                          children: []
                        },
                        {
                          text: "韩国一侧增加了冷冻地雷，同朝鲜一侧的EMP地雷对应",
                          children: []
                        },
                        {
                          text: "朝鲜一侧的根除者现在会正常出现，并替换了他们在任务最后派出的辐射工兵",
                          children: []
                        },
                        {
                          text: "马尔翁升至精英级时不再加移速，主要是为了三人的速度统一",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.1",
                      children: [
                        {
                          text: "病毒狙击手在此任务的射程调整为了13",
                          children: []
                        },
                        {
                          text: "修复了只要摧毁铁幕装置就会直接导致双方交战的bug",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做了调整，比如延长了任务撤离阶段的路线",
                          children: []
                        },
                        {
                          text: "移除了额外的马尔翁",
                          children: []
                        },
                        {
                          text: "苏联空军基地左侧的一座桥梁被改为断裂状态，以阻止玩家通过这条路线直接摧毁铁幕装置实现速通",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        },
        {
          order: 12,
          name: "月光",
          image: "File:Epsilon 12 Moonlight.png",
          summary: "现在，心灵军团集聚了他们全部的力量，动员他们的部队去占领列宁斯克航天区并窃取火箭技术来达成自己的目的。尤里揭示他征服世界的真实意图只是时间问题。",
          detailPage: {
            title: "月光",
            url: "https://moapyr.miraheze.org/wiki/%E6%9C%88%E5%85%89"
          },
          infobox: {
            title: "月光",
            image: {
              file: "MO-Moonlight.png",
              caption: "列宁斯克航天区的火箭发射台"
            },
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "奇点"
                  },
                  {
                    label: "下一个",
                    value: "征服者"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "沉默是金"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "第三次世界大战"
                  },
                  {
                    label: "详细日期",
                    value: "1982年"
                  },
                  {
                    label: "地点",
                    value: "哈萨克斯坦，列宁斯克航天区"
                  },
                  {
                    label: "结果",
                    value: "决定性的心灵军团胜利\n获取了苏俄的火箭科技\n厄普西隆军正式成立"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵军团"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "占领列宁斯克的火箭发射台\n保护占领的火箭发射台直至钻地运输车提取完成"
                  },
                  {
                    label: null,
                    value: "确保列宁斯克地区的安全"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量苏俄军备\n部分投入实战的心灵军团军备\n包括极速三轮摩托车、瘟疫投石机、病毒狙击手和劫持者在内的天蝎组织军备"
                  },
                  {
                    label: null,
                    value: "包括天启坦克在内的大量苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare"
                  },
                  {
                    label: "触发",
                    value: "Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "心灵军团集聚了他们全部的力量，动员他们的部队去占领列宁斯克航天区并窃取火箭技术来达成自己的目的。尤里揭示他征服世界的真实意图只是时间问题。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 月光是厄普西隆军第一幕中的第十二个任务，也是厄普西隆在第一幕的结局任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，我理解你一直承受着巨大的压力，但请相信我，我们差不多准备好了。再也不需要在阴影里躲藏，更不需要在幕后操纵一切。很快，我们就有能力让我们的理想由虚幻变为现实了。我们的部队正在一点点成长，并且做好了出战的准备。太平洋阵线与中国之间的条约已经被打破，而现在他们正于朝鲜半岛激战。我相信太平洋阵线将很快变回被中国征服的状态，而非合作伙伴。此外，为了阻止中国司令部轻率的举动，我伪造了苏俄有更多MIDAS弹头的情报。而对于苏俄，我相信他们也看过这些情报，但他们明显不希望揭穿我们的小小把戏。"
                },
                {
                  type: "paragraph",
                  text: "现在，该走出最后一步了。你在这段困难的时期一直在我身边，我唯一能报答你的，就是指挥这次战役的荣誉。由于苏俄被迫把部队撤回东部，所以他们对欧洲的控制已经动摇。另外，让我感觉奇怪的是，那位苏联的同志回到了他在美国的军事基地。或许他正在怀疑着什么，但我们的行动也不会在这两个地方展开。我需要你占领位于哈萨克斯坦的列宁斯克航天区。是的，我明白这是一个奇怪的请求。但你对我，或者说我的理想有信心吗？你目前所做的一切，都是为了实现这个目标。如果你仍然感到困惑，那么就用你的心灵去感受未来吧...”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领火箭发射台\n任务目标二： 保护火箭发射台直至装填完成\n任务目标三A： 占领并保护西北的火箭发射台\n任务目标三B： 占领并保护西部的火箭发射台\n任务目标三C： 占领并保护南部的火箭发射台"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "苏联现在知道了我是最近这些事件的幕后主使，但这已无关紧要了，这一页历史已经被翻过。现在，我们的纪元来临了。从此，我们将被称为厄普西隆。人类的未来将由我们去命令与征服！",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "列宁斯克航天区事件使得苏俄终于意识到原来最近一系列事件的幕后黑手就是尤里，但这些也已经无关紧要了。现在的他们不再是心灵部门，而是心灵军团，更是一支独立强大的势力——厄普西隆军。这场战斗可以说是心灵军团的“第一场决定性胜利”，从此之后，属于心灵军团，或者说属于厄普西隆军的时代就要到来了。"
                },
                {
                  type: "paragraph",
                  text: "不过，现在还不是厄普西隆军向世界展露锋芒的时候，在获得了足够的火箭技术和部件后，心灵军团便摆脱了苏俄部队的追击，再次躲藏在阴影之中。由心灵军团、天蝎组织，以及在休战期间逐步秘密建立起来的厄普西隆总部守卫组成的厄普西隆军越发壮大。他们也相继在世界各地，甚至是极天之外建立了自己的据点。不过在这期间，尤里还是下令尽可能帮助苏俄维护他们的统治，因为只有这样才会对厄普西隆军的发展有利，而所有试图打破苏俄统治平衡的人都会被无情地绞杀。"
                },
                {
                  type: "paragraph",
                  text: "两年后，1984年9月1日，莫斯科举行盛大的阅兵，庆祝第三次世界大战胜利两周年。尤里相信，是时候让全世界都看到苏俄那外强中干的本质了。异教本人则亲自带队，对莫斯科发动致命的一击..."
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$100000",
                          children: []
                        },
                        {
                          text: "苏联部队的反击强度较低",
                          children: []
                        },
                        {
                          text: "部分敌方防御设施会被移除",
                          children: []
                        },
                        {
                          text: "移除了部分苏联巡逻小队",
                          children: []
                        },
                        {
                          text: "第一座火箭发射基地外有两个升级工具箱",
                          children: []
                        },
                        {
                          text: "在任务一阶段，玩家部队从三处入口接近火箭发射基地时，将分别揭示对应入口前方的视野",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$75000",
                          children: []
                        },
                        {
                          text: "苏联部队的反击强度中等",
                          children: []
                        },
                        {
                          text: "苏军会使用放射装甲贝塔和冷却间隔有延长的辐射空袭技能",
                          children: []
                        },
                        {
                          text: "敌方会使用铁幕装置为三座火箭发射台持续附加铁幕力场，间隔为65秒一次",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                },
                {
                  title: "终结",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$65000",
                          children: []
                        },
                        {
                          text: "苏联部队的反击强度最高",
                          children: []
                        },
                        {
                          text: "科技机械维修车间和科技医院初始归敌方所有",
                          children: []
                        },
                        {
                          text: "苏军开局会派出2组恐怖机器人突袭",
                          children: []
                        },
                        {
                          text: "玩家在防守第一座火箭发射台期间不会获得斯大林之拳增援",
                          children: []
                        },
                        {
                          text: "侧面的两支敌军会各获得一台斯大林之拳",
                          children: []
                        },
                        {
                          text: "苏军会使用放射装甲贝塔和辐射空袭技能",
                          children: []
                        },
                        {
                          text: "敌方会使用铁幕装置为三座火箭发射台持续附加永续的铁幕力场，意味着玩家在占领火箭发射台前必须先解除铁幕保护",
                          children: []
                        },
                        {
                          text: "地图扩展后，苏联将会建造核弹发射井",
                          children: []
                        }
                      ]
                    }
                  ],
                  sections: []
                }
              ]
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:E12B.png",
                      caption: "任务的载入界面"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "第一座发射台以南的高地上有一辆旧自爆卡车，占领它可以获得钱箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "花絮",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.0版本中，玩家提取完第一座火箭发射台后赶到的援军中没有机动建设车，只有一辆斯大林之拳；不过当时玩家也可以通过苏联兵营训练破坏者渗透敌方基地获取优势。",
                      children: []
                    },
                    {
                      text: "在3.0版本中有部分地锤防御装置守卫苏联基地。由于剧情上苏俄在第二幕中期才开始使用地锤防御装置，因此它们在之后的更新中被移除。",
                      children: []
                    },
                    {
                      text: "3.0版本中钻地运输车的提取速度比现版本要慢。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "细节",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务的地点列宁斯克航天区是现实中拜科努尔航天区的旧称，该地名使用于1966-1995年。",
                      children: []
                    },
                    {
                      text: "本任务中玩家扮演的心灵军团此时已经将新兵作为自己的基础步兵，然而由于弓箭手此时还没有正式登场，所以如果玩家占领地图上的科技机场的话，部署的伞兵支援不会是常规的新兵 + 弓箭手，而是新兵 + 防空步兵。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "地图右上角的科技航空学院的位置有所变化",
                          children: []
                        },
                        {
                          text: "敌军不再会攻击尚未占领的科技矿厂",
                          children: []
                        },
                        {
                          text: "地图上增加一座科技钻油井",
                          children: []
                        },
                        {
                          text: "延长了敌军空军攻击的时间间隔",
                          children: []
                        },
                        {
                          text: "普通与终结难度下，由于科技树改动，苏俄会使用放射装甲贝塔和辐射空袭，普通难度下辐射空袭的冷却时间会延长",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.5",
                      children: [
                        {
                          text: "美化了地形，对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "三座火箭发射基地的所属色现在有所不同",
                          children: []
                        },
                        {
                          text: "所有难度下的苏俄主力增援的到达时间现在皆为2小时30分钟",
                          children: []
                        },
                        {
                          text: "为所有敌方基地都增加了空军基地",
                          children: []
                        },
                        {
                          text: "锁定了敌我双方的空降坦克、恐怖降临和磁能过载支援技能",
                          children: []
                        },
                        {
                          text: "占领科技机场所部署空降兵中的弓箭手被修正为防空步兵",
                          children: []
                        },
                        {
                          text: "移除了西南侧橙色基地与北侧深红色基地的建造场",
                          children: []
                        },
                        {
                          text: "任务目标三完成后，侧边两座前线苏俄基地将变卖全部建筑发起冲锋",
                          children: []
                        },
                        {
                          text: "玩家能正常建造宫殿了，并解锁了心灵探测器",
                          children: []
                        },
                        {
                          text: "增加了中立的增援平台、重机械厂、步兵学院、卫星侵入中心和一个扩张前哨站",
                          children: []
                        },
                        {
                          text: "第二阶段会解锁部分SC的科技（病毒狙击手、劫持者、极速三轮摩托车、瘟疫投石机）",
                          children: []
                        },
                        {
                          text: "主力部队增加了渗透者",
                          children: []
                        },
                        {
                          text: "基地附近的高地增加共四个油井，并增加了更多科技防御建筑",
                          children: []
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "敌方的铁幕装置现在不再提供普通铁幕支援技能，这是为了与其他任务的永久铁幕对应",
                          children: []
                        },
                        {
                          text: "三个AI现在都有科技机场",
                          children: []
                        },
                        {
                          text: "锁定了斯大林之拳",
                          children: []
                        },
                        {
                          text: "开启了AI多生产线",
                          children: []
                        },
                        {
                          text: "增加了一个地图彩蛋",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.0",
                      children: [
                        {
                          text: "为适应3.3做了调整，比如删除了所有地锤防御装置、将为玩家派出的斯大林之拳改为了机动建设车、增改一些科技建筑",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.0 被添加",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            }
          ],
          references: []
        }
      ]
    }
  ]
};
