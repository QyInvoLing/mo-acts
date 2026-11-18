/**
 * 第二幕（心灵终结战役剧情）的任务数据，按该幕页面中的阵营分组。
 *
 * 来源：https://moapyr.miraheze.org/wiki/第二幕 及各任务详情页，抓取日期 2026-11-17。
 * 文字保持原文，未作翻译或改写；HTML 结构已转换为下方的类型化数据。
 * 未保存的内容：页面导航模板、“编辑”链接、引文框的引号符号（以 quote 类型表示）。
 * 阵营“焚风反抗军”的任务列表来自“焚风起源”页面。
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

export const act2: Act = {
  title: "第二幕",
  description: "下面列出了所有第二幕：厄普西隆纪元的主线任务。盟军、苏联、厄普西隆每个阵营各拥有12个任务，总计36个任务。每个阵营的前五个任务首次发布于3.3.0版本，剩余的任务都更新于后来的扩展包中，并在3.3.6版本全部完成更新并发布。",
  factions: [
    {
      name: "同盟国联军",
      description: null,
      missions: [
        {
          order: 1,
          name: "美人鱼",
          image: "File:Allied 13 TheMermaid.png",
          summary: "苏联持续两年的统治动摇了，而“超时空背包”也已经完成，这创造了一个绝佳的机会。欧洲联盟军队和西格弗里德将用一套新装备将谭雅从已经要塞化的华沙城中的苏联监狱内救出。",
          detailPage: {
            title: "美人鱼",
            url: "https://moapyr.miraheze.org/wiki/%E7%BE%8E%E4%BA%BA%E9%B1%BC"
          },
          infobox: {
            title: "美人鱼",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "曙光"
                  },
                  {
                    label: "下一个",
                    value: "傀儡师"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年9月5日"
                  },
                  {
                    label: "地点",
                    value: "波兰，华沙"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n成功解救被苏联部队囚禁的谭雅\n西格弗里德开始组建超时空军团"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国\n欧洲联盟"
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
                    value: "解救谭雅"
                  },
                  {
                    label: null,
                    value: "确保监狱设施安全"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "西格弗里德\n谭雅"
                  },
                  {
                    label: null,
                    value: "大量苏俄军备\n旋翼飞行兵"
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
              text: "苏联持续两年的统治动摇了，而“超时空背包”也已经完成，这创造了一个绝佳的机会。欧洲联盟军队和西格弗里德将用一套新装备将谭雅从已经要塞化的华沙城中的苏联监狱内救出。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 美人鱼是同盟国联军第二幕中的首个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "指挥官，看来时机终于成熟了。我们最近发现，大量的异常信号正在全球范围内扩散，而最强的扩散源竟然是莫斯科。似乎因为某些原因，苏联在欧洲的占领军已经开始大规模地重新部署，而且他们之间的通讯已经陷入了一片混乱。这也许正是我们长期以来一直等待的机会。你应该知道，在德国掩护命运科技大学进行转移的行动后不久，特工谭雅未能成功通过超时空技术撤离。她因而被苏联俘虏，至少在之前的很长一段时间内我们未能查明她被关押的地点。但最近的情报显示，她被囚禁在苏联控制下的、并已经要塞化的华沙之中。这个要塞也是苏联在波兰的军事、政治中心，因此必定被重兵把守，这意味着我们不可能使用常规部队将其突破。幸运的是，我们现在有了一张随时可以打出的王牌。"
                },
                {
                  type: "paragraph",
                  text: "西格弗里德开发了一种新装备“超时空背包”的原型，并愿意亲自传送至华沙进行援救。一旦谭雅重获自由，西格弗里德和谭雅都必须要及时到达位于维斯瓦河右岸的撤离点，这样他们就可以顺利逃离这里。切记：要避免触发警报或是陷入无意义的小规模冲突之中，因为我们不能让谭雅或者西格弗里德陷入险境。我们无法在这座城市中部署援军，因此一定要在苏联发觉事态有变之前，尽快将他们撤离！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 让谭雅靠近一座供电建筑\n任务目标二： 让谭雅进入一辆盟军载具\n任务目标三： 谭雅和西格弗里德都必须存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "特工谭雅和西格弗里德现在已经安全返回伦敦要塞。在确认新技术的有效性后，西格弗里德现在可以开始组建一个超时空军团，我们会将藉此对我们的敌人发动毁灭性打击。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "盟军主力退守英国两年后，趁着苏俄的混乱采取了果断行动，谭雅这位大名鼎鼎的英雄重新返回了盟军的战斗部队，也宣告了盟军走出了两年前黑森林事件的阴影，成功恢复了超时空技术并将其投入实战。但对于盟军来说，挑战才刚刚开始。厄普西隆军，这个比苏维埃联盟更加阴险且恐怖的敌人逐渐从阴影中显现，并且使用各种诡异的技术向整个世界挑起战火。"
                },
                {
                  type: "paragraph",
                  text: "不久之后，盟军注意到心灵军团在罗马修建了一座心灵控制增幅器。一旦这座增幅器启动，尤里将可以不费吹灰之力地占领伦敦，这是盟军绝对不可能容忍的。于是，刚刚休整不久的谭雅很快便与西格弗里德以及盟军指挥官一同前往罗马拔除这台邪恶的装置。"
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
                          text: "指定撤离点的位置会在小地图上标记出来。",
                          children: []
                        },
                        {
                          text: "地图上有更多三轮安排的油桶",
                          children: []
                        },
                        {
                          text: "通向初始位置南部水域的捷径不再会被混凝土墙封锁",
                          children: []
                        },
                        {
                          text: "地图上巡逻的敌军部队最少。",
                          children: []
                        },
                        {
                          text: "谭雅和西格弗里德的血量有所增加。",
                          children: []
                        },
                        {
                          text: "地图上有更多工具箱",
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
                          text: "地图上的狗屋在被玩家摧毁前会持续刷出军犬追击玩家。",
                          children: []
                        },
                        {
                          text: "通向初始位置南部水域的捷径不再会被混凝土墙封锁。",
                          children: []
                        },
                        {
                          text: "地图上巡逻的敌军部队中等。",
                          children: []
                        },
                        {
                          text: "谭雅和西格弗里德的血量有所增加。",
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
                          text: "狗屋被摧毁前有更多刷出的军犬。",
                          children: []
                        },
                        {
                          text: "玩家在接近初始点附近的闸门时，会赶来一批喷火工兵进攻玩家。",
                          children: []
                        },
                        {
                          text: "玩家的必经之路上会有额外一名旋翼飞行兵驻守。",
                          children: []
                        },
                        {
                          text: "地图上巡逻的敌军军队最多。",
                          children: []
                        },
                        {
                          text: "通向初始位置南部水域的捷径会被混凝土墙封锁，但会有速度提升箱和医疗箱各一个作为补偿。",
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
                      file: "File:A13B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission mermaid1.jpg",
                      caption: "任务预告图"
                    },
                    {
                      file: "File:MermaidNew.png",
                      caption: "3.3.5版本中重置的此任务截图，留意医疗碉堡和西格弗里德的特殊模式的新造型（后者使用了旧版本冷冻军团的形象）"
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
                          text: "让西格弗里德杀死位于地图中部城堡废墟处的喷火工兵，可以获得两个防御强化工具箱和一个火力强化工具箱。",
                          children: []
                        },
                        {
                          text: "让谭雅先后5次摧毁混在地图西部大量黑色加长轿车中间的一辆会在遭到攻击后瞬移逃窜的马列赫小车，可以在于地图右下角处摧毁它后获得一个揭示全图的工具箱，该工具箱由谭雅获取才能生效。",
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
                      text: "本任务的命名和地图中出现的华沙美人鱼雕像有关。而在早期开发阶段，本关的名字叫The Siren，该曾用名是三轮把华沙的此雕像错认为是一座塞壬的雕像而取的。",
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
                  text: "是你把苏军引到这里来的，指挥官？你真的认为消灭这个物体不会引起注意？",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务中出现了波兰下议院等标志性建筑。考虑到华沙要塞的重要性，如果玩家摧毁它们和苏军非防御建筑会受到嘲讽，之后猎狼犬直升机进入战场的倒计时会直接开始。",
                      children: [
                        {
                          text: "前半句嘲讽在英文版中仅一句“Great call, Commander. ”。中文版对此句的翻译很可能是借鉴了小品《主角与配角》中的经典台词“是你把鬼子引到这来的？”。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务中有一处牢房关押了8名在战争中俘虏的中国士兵，如果将其解放，他们不会攻击任何一方。",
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
                          text: "在地图上应用了两种新式墙体并替代原有的克里姆林风格围墙",
                          children: []
                        },
                        {
                          text: "更正了西格弗里德的武器特效和射程，和超时空军团兵武器射程于3.3.5版本获得的增强同步",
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
                          text: "对地形进行了美化，对各级难度进行调整",
                          children: []
                        },
                        {
                          text: "优化了各所属方的颜色",
                          children: []
                        },
                        {
                          text: "增加了一个不应攻击包括平民建筑物在内的建筑的提示，攻击一些苏军建筑也会触发警报",
                          children: []
                        },
                        {
                          text: "增加一条从出生点通往乌亚兹多夫大楼方向的捷径，但要面对密集的防御",
                          children: []
                        },
                        {
                          text: "西格弗里德在此任务的形象现在为3.0冷冻军团模型",
                          children: []
                        },
                        {
                          text: "修复了谭雅不能使用移动攻击命令的问题",
                          children: []
                        },
                        {
                          text: "增加了地图彩蛋",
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
                          text: "堵了一条捷径",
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
                          text: "西格弗里德不再会被德拉库夫捕获",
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
                      text: "Version 3.3.0 被添加",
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
          name: "傀儡师",
          image: "File:Allied 14 Puppetmaster.png",
          summary: "尤里从阴影中归来，并且重启了心灵控制增幅器项目，这种装置对位于伦敦要塞内的欧洲联盟军队构成了巨大威胁。刚刚康复不久的特工谭雅以及西格弗里德被派遣执行增援反击的任务。",
          detailPage: {
            title: "傀儡师",
            url: "https://moapyr.miraheze.org/wiki/%E5%82%80%E5%84%A1%E5%B8%88"
          },
          infobox: {
            title: "傀儡师",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "美人鱼"
                  },
                  {
                    label: "下一个",
                    value: "冷面狂人"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "红衣主教"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "意大利，罗马"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n摧毁了位于罗马的心灵控制增幅器\n欧洲联盟重新在欧洲大陆建立立足点"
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
                    value: "心灵军团"
                  },
                  {
                    label: null,
                    value: "苏维埃俄罗斯（一开始被心控，一段时间后解除心灵控制，但有可能会被再次控制）"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁心灵控制增幅器\n占领控制苏联部队的心灵信标\n消灭所有敌军"
                  },
                  {
                    label: null,
                    value: "保护心灵信标与心灵控制增幅器"
                  },
                  {
                    label: null,
                    value: "消灭所有敌军"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "谭雅和西格弗里德\n大量欧盟军备"
                  },
                  {
                    label: null,
                    value: "大量心灵军团军备\n少量欧盟军备"
                  },
                  {
                    label: null,
                    value: "大量苏俄军备"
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
              text: "尤里从阴影中归来，并且重启了心灵控制增幅器项目，这种装置对位于伦敦要塞内的欧洲联盟军队构成了巨大威胁。刚刚康复不久的特工谭雅以及西格弗里德被派遣执行增援反击的任务。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 傀儡师是同盟国联军第二幕中的第二个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我们的情报部门已经确认了苏联最近的奇怪行动的原因：看来尤里已经背叛了苏联，并利用他自己的“厄普西隆军”在世界各地来进攻苏联基地。苏联的心脏莫斯科已被尤里的心灵军团攻破，总理罗曼诺夫也死于这场混乱。看来我们获得的关于苏俄仍然保留有心灵部门的情报是错误的，尤里所做的一切都是在制造苏联仍然具有心灵科技的假象。出于某些原因，他也抢走了苏俄新制造的白杨M发射台，我们相信它们曾是苏俄用来震慑中国的。我们现在也已经基本确认：在库页岛的奇袭之后，苏俄并没有搜集到足够多的原材料来建造MIDAS弹头，而现在也最多只有一枚MIDAS炸弹存在了。尤里制造假象的原因也许是：他也不想让中国军队干扰他的计划。"
                },
                {
                  type: "paragraph",
                  text: "所有信息都指向了一点：虽然苏联已经跌下了他们雄踞已久的权力宝座，但尤里的军队却在马不停蹄地行动着，我们的悖论计划也会陷入重大的危机中。更糟的是，尤里重启了他那恶毒的心灵控制增幅器计划，并且已经在罗马部署了一座增幅器，同时还在欧洲各地部署了多座独立运作的心灵信标。如果增幅器成功启动，将会给伦敦要塞带来巨大的灾难：他们甚至不需要亲自踏上不列颠岛，就能兵不血刃地击败我们。一个在罗马当地的盟军基地已经被其中一座心灵信标控制了，但如果我们能占领这座信标，这座基地也应该会重归我们所有。请务必保证这座信标的完好，我们需要它来保护我们的军队不受增幅器的影响。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁心灵控制增幅器\n任务目标二： 摧毁敌军的基地"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "尤里那部署在意大利的，用于在一整片大陆播撒心灵控制的邪恶装置——心灵控制增幅器，已经被摧毁了，你为悖论计划的最后阶段争取到了额外的时间。虽然尤里已经崛起，但我们也已拥有了反击的策略。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "美利坚的心控灾难依然历历在目，相比于苏维埃联盟坚实强悍的钢铁洪流，厄普西隆军诡异狡诈的心灵控制技术更让盟军感到不安。为了伦敦要塞和悖论计划的安全，盟军需要主动出击，借助超时空技术，大量盟军部队离开了伦敦要塞，前往欧洲大陆打击厄普西隆军。而盟军指挥官在解除了目前伦敦要塞的最主要威胁后，也立刻指挥赶往遥远的北欧的突击队，要抢在尤里之前回收一项关乎英伦三岛安危的科技……"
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
                          text: "敌方AI的进攻强度最低。",
                          children: []
                        },
                        {
                          text: "玩家开局会获得由4辆骑士中型坦克，4辆光棱坦克，4辆幻影坦克组成的增援。并且在任务期间会获得额外3批光棱坦克增援。",
                          children: []
                        },
                        {
                          text: "敌方的科技导弹发射井会被移除。",
                          children: []
                        },
                        {
                          text: "部分敌方的防御设施会被移除。",
                          children: []
                        },
                        {
                          text: "减少了敌方兵营和战争工厂的数量，并移除了所有的敌方克隆缸。",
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
                          text: "初始资金：$40000",
                          children: []
                        },
                        {
                          text: "敌方AI的进攻强度中等。",
                          children: []
                        },
                        {
                          text: "敌方初始占有地图上的科技医院。",
                          children: []
                        },
                        {
                          text: "玩家开局会获得由4辆骑士中型坦克，4辆光棱坦克，4辆幻影坦克组成的增援。并且在任务期间会获得额外2批光棱坦克增援。",
                          children: []
                        },
                        {
                          text: "敌方会生产许多进攻信标的部队。",
                          children: []
                        },
                        {
                          text: "移除了所有的敌方克隆缸。",
                          children: []
                        },
                        {
                          text: "如果玩家的心灵信标被摧毁时拥有资金超过$44000，玩家将不会获得金钱工具箱补给。",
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
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "敌方AI的进攻强度最高。",
                          children: []
                        },
                        {
                          text: "敌方初始占有地图上的科技医院。",
                          children: []
                        },
                        {
                          text: "敌方会生产许多进攻信标的部队。",
                          children: []
                        },
                        {
                          text: "如果玩家的心灵信标被摧毁时拥有资金超过$44000，玩家将不会获得金钱工具箱补给。",
                          children: []
                        },
                        {
                          text: "玩家基地的几座科技混凝土碉堡会被摧毁。",
                          children: []
                        },
                        {
                          text: "敌方将派出大量运载部队的钻地运输车偷袭玩家的心灵信标。",
                          children: []
                        },
                        {
                          text: "敌方会将玩家的心灵信标锁定为其攻击性支援技能首选目标。",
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
                      file: "File:A14B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission puppetmaster1.jpg",
                      caption: "预告图1"
                    },
                    {
                      file: "File:Mission puppetmaster2.jpg",
                      caption: "预告图2"
                    },
                    {
                      file: "File:Mission puppetmaster3.jpg",
                      caption: "预告图3"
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
                      text: "修复盟军基地附近的罗马斗兽场和地图北部的圣天使堡后可以各获得一个钱箱。"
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
                      text: "此任务命名的灵感可能来源于心灵支配仪概念图中的一条备注。",
                      children: []
                    },
                    {
                      text: "虽然没有与其相关的任务目标，这是阿库拉导弹潜艇首次在战役中亮相。",
                      children: []
                    },
                    {
                      text: "尽管有一些难度，但玩家确实可以在阿库拉导弹潜艇出现之前占领苏俄基地的心灵信标。占领后虽然不会获得苏俄单位的控制权，但可以在心灵信标被摧毁时获得额外的一辆机动建设车增援和金钱工具箱。",
                      children: []
                    },
                    {
                      text: "尽管本关的敌军会训练毒爆虱攻击玩家，但情报员在本关中并不会提供任何有关毒爆虱的信息，甚至到了下一关冷面狂人中，毒爆虱仍然被情报员称为“奇怪的生物”。直到幽灵狩猎中，情报员才提供了它们是“活体毒气炸弹”的信息。",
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
                      text: "如果设法让厄普西隆工程师占领玩家基地内的心灵信标，则该心灵信标会被视为失去作用，并开始盟军被心灵控制的倒计时。然而，即使玩家派遣工程师重新占领该心灵信标，倒计时并不会停止且盟军仍然会被心灵控制，从而导致任务失败。",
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
                          text: "修复了无法维修地图北部的圣天使堡的问题",
                          children: []
                        },
                        {
                          text: "由于科技树改动，苏军现在会使用放射装甲贝塔和辐射空袭",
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
                          text: "略微美化了地形，对各级难度进行调整",
                          children: []
                        },
                        {
                          text: "增加了循环任务提示",
                          children: []
                        },
                        {
                          text: "修正了地图左下角一辆毒刺载具的错误所属",
                          children: []
                        },
                        {
                          text: "解除控制的苏俄颜色由黄色变为红色",
                          children: []
                        },
                        {
                          text: "地图上增加卫星侵入中心和增援平台各一座",
                          children: []
                        },
                        {
                          text: "西格弗里德会参加战斗",
                          children: []
                        },
                        {
                          text: "增幅器旁边的钱箱取消；但相对的，在摧毁增幅器后会获得原本失去信标的奖励（同样数量的钱箱+间谍援军）",
                          children: []
                        },
                        {
                          text: "摧毁粉碎机后会产生钱箱",
                          children: []
                        },
                        {
                          text: "移除了AI生产加成",
                          children: []
                        },
                        {
                          text: "地图上的弓箭手数量减少，敌方的心灵精英全部变为心灵专家",
                          children: []
                        },
                        {
                          text: "开启了多生产线",
                          children: []
                        },
                        {
                          text: "为苏俄基地增加并解锁了空军基地",
                          children: []
                        },
                        {
                          text: "被控制的苏俄基地也会重建建筑",
                          children: []
                        },
                        {
                          text: "厄普西隆军增加一座科技空军学院",
                          children: []
                        },
                        {
                          text: "恢复了基地附近水池里的巨型乌贼",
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
                          text: "清理了盟军基地的杂物，删除了基地附近水池里的巨型乌贼",
                          children: []
                        },
                        {
                          text: "谭雅的生命值由450调整到了400",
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
                          text: "盟军基地中多了一座防御指挥部和战争工厂",
                          children: []
                        },
                        {
                          text: "受坦克杀手被移除的全局修改影响，本任务的所有坦克杀手也全部消失",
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
                      text: "Version 3.3.0 被添加",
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
          name: "冷面狂人",
          image: "File:Allied 15 Stonecoldcrazy.png",
          summary: "情报指出，尤里的军队设法使用心灵控制技术掌控了一座原先被苏联控制的盟军研究设施。苏俄曾经尝试去完成那里的盟军原型机，这些原型机是梭鱼轰炸机计划的一部分。现在，盟军计划回收这些原型机。",
          detailPage: {
            title: "冷面狂人",
            url: "https://moapyr.miraheze.org/wiki/%E5%86%B7%E9%9D%A2%E7%8B%82%E4%BA%BA"
          },
          infobox: {
            title: "冷面狂人",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "傀儡师"
                  },
                  {
                    label: "下一个",
                    value: "幽灵狩猎"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "顽疾"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "挪威，敦讷尔兰河谷"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n盟军成功回收梭鱼轰炸机科技"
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
                    value: "心灵军团\n被心控的欧盟部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "拦截尤里所有的载有窃取科技的卡玛兹卡车"
                  },
                  {
                    label: null,
                    value: "护送载有梭鱼轰炸机原型机科技的卡玛兹安全通过这片区域"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规欧盟军备\n蜂鸟支援机"
                  },
                  {
                    label: null,
                    value: "仅作为援军出现的少量心灵军团部队\n大量欧盟军备\n天火坦克"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "陌若阡椋"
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
              text: "情报指出，尤里的军队设法使用心灵控制技术掌控了一座原先被苏联控制的盟军研究设施。苏俄曾经尝试去完成那里的盟军原型机，这些原型机是梭鱼轰炸机计划的一部分。现在，盟军计划回收这些原型机。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 冷面狂人是同盟国联军第二幕中的第三个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "在苏联开战并占领挪威前，这里曾经有一座研究设施在研究一种能在隐蔽自身的同时对敌军设施进行精确打击的实验型轰炸机，不幸的是，这个代号为“梭鱼”的研究计划在苏联占领这座基地后便搁浅了...而现在，这座基地又落入了尤里手中。如果他的技术人员有能力装配并完成这种原型机，并再用他那恶毒的科技加以强化的话，就会给保护着英吉利海峡的短剑防御系统带来灾难，甚至保卫短剑系统的神盾巡洋舰和雷神炮艇都难以阻止它。不言而喻，我们自己也应该最大化地利用“梭鱼”计划的成果来奇袭尤里将来在欧洲大陆上部署的各种心灵控制装置。"
                },
                {
                  type: "paragraph",
                  text: "我们正计划在挪威空降一支突击队去重新占领那里的研究基地。一旦这座基地重归我们控制，马上利用这座基地重新组织部队，去拦截运输着这些重要科技的护卫队。尤里的部队企图利用隧道入口从地下带走这些科技，到那时候他们会逃出我们的视线。我们不仅会失去夺回原型机的最佳机会，也会失去对伦敦要塞的保障。我们不知道运输队会从哪里来，也不清楚隧道入口位于何处，所以你得保持专注，主动去侦查这片区域。祝你好运，指挥官。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 拦截尤里所有的载有窃取科技的卡玛兹卡车"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们已经成功地回收了梭鱼轰炸机的技术。这将让尤里的科研进度与我们的进程此消彼长。到目前为止，我们的超时空攻击都被证明是成功的。现在，我们必须打击一个尤里正在建设的、地理位置更远的心灵控制增幅器。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "盟军的及时行动再次阻止了尤里的计划，并成功回收了梭鱼轰炸机的科技，盟军再次开始了对它的研究。同时，盟军在解放戛纳的行动中收集到了一些情报——一座心灵控制增幅器伫立在摩洛哥，虽然这座增幅器不会对盟军造成致命威胁，但若是放任不管，盟军的光复计划必将会被它所影响，盟军指挥官为了伦敦要塞的安全再次行动起来，他将在摩洛哥，也就是美军折戟沉沙的地方重新组织部队进行反击。但谁都没想到随着盟军指挥官的离开，盟军在欧洲大陆上的反攻计划彻底破产，而盟军主力也将不得不离开英国..."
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
                          text: "初始资金: $45000",
                          children: []
                        },
                        {
                          text: "AI的进攻强度最小。",
                          children: []
                        },
                        {
                          text: "占领初始位置附近的空军指挥部后，右方科技机场的位置以及附近的视野会被揭示出来。",
                          children: []
                        },
                        {
                          text: "部分防御设施和所有黑幕产生器会被移除。",
                          children: []
                        },
                        {
                          text: "玩家可以掌握所有卡玛兹的行动轨迹。",
                          children: []
                        },
                        {
                          text: "初始部队有额外的雷神炮艇、执政官装甲步兵车和步兵。",
                          children: []
                        },
                        {
                          text: "只有三个毒爆虱巢穴会不断生成毒爆虱。",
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
                          text: "AI的进攻强度中等。",
                          children: []
                        },
                        {
                          text: "比休闲难度少的部分防御设施和部分黑幕产生器会被移除。",
                          children: []
                        },
                        {
                          text: "在地图上会有额外的巡逻队。",
                          children: []
                        },
                        {
                          text: "护送第一辆卡玛兹的部队数量会增加。",
                          children: []
                        },
                        {
                          text: "一段时间后会有额外的三辆执政官装甲步兵车从下方进入地图。",
                          children: []
                        },
                        {
                          text: "厄普西隆派出的援军数量会增加；",
                          children: []
                        },
                        {
                          text: "有五个毒爆虱巢穴会不断生成毒爆虱。",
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
                          text: "AI的进攻强度最高。",
                          children: []
                        },
                        {
                          text: "护送第一辆卡玛兹的部队数量会增加。",
                          children: []
                        },
                        {
                          text: "在地图上会有更多的巡逻队。",
                          children: []
                        },
                        {
                          text: "一段时间后会有额外的三辆执政官装甲步兵车从下方进入地图。",
                          children: []
                        },
                        {
                          text: "所有的七个毒爆虱巢穴都会不断生成毒爆虱。",
                          children: []
                        },
                        {
                          text: "厄普西隆派出的援军数量更多，最后还会有额外的入侵飞碟。",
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
                      file: "File:A15B.png",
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
                      text: "地图上有两座封闭的池塘，通过千里马运输直升机将步兵分别送入两个池塘中央的小岛可以各获得一个隐藏钱箱。"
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
                      text: "假如卡玛兹刚进入地图就被过快地摧毁，游戏不会判定任务完成，也不会刷新下一辆卡车，导致卡关。玩家需要等卡车至少到达第一个路径点后再摧毁它们。",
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
                          text: "任务简报内容有少量扩充",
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
                          text: "略微调亮了光照，美化了地图右上角的地形,对各级难度进行了调整。",
                          children: []
                        },
                        {
                          text: "卡玛兹颜色由黄色改为深紫色，遭心控的欧盟部队颜色则变为浅紫色",
                          children: []
                        },
                        {
                          text: "去除了左上角前哨站的兵营",
                          children: []
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "第一座前哨站处的敌方单位数量减少",
                          children: []
                        },
                        {
                          text: "敌军增加科技步兵学院",
                          children: []
                        },
                        {
                          text: "地图右上工具箱群处增加2名军犬，以防止玩家能通过间谍伪装轻松地获得它们",
                          children: []
                        },
                        {
                          text: "增加一个地图彩蛋",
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
                          text: "被心控的盟军将正常使用欧盟AI，而不是美国AI",
                          children: []
                        },
                        {
                          text: "地图东部增加一个科技医院，而东北部前哨站原有的科技医院变成了科技重机械厂；同时地图东南部多余的一座科技机场被替换为科技航空学院",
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
                      text: "Version 3.3.0 被添加",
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
          name: "幽灵狩猎",
          image: "File:Allied 16 Ghosthunt.png",
          summary: "在天蝎组织和心灵幻象科技的帮助下，尤里在非洲北部建造了另一座心灵控制增幅器，这可能会威胁到伦敦要塞的安全。一支盟军特种部队被派去重启附近的一座旧美军基地，以此来摧毁心灵控制增幅器。",
          detailPage: {
            title: "幽灵狩猎",
            url: "https://moapyr.miraheze.org/wiki/%E5%B9%BD%E7%81%B5%E7%8B%A9%E7%8C%8E"
          },
          infobox: {
            title: "幽灵狩猎",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "冷面狂人"
                  },
                  {
                    label: "下一个",
                    value: "瓶颈"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "顽疾"
                  },
                  {
                    label: "平行",
                    value: "天赐"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "摩洛哥，布赖德"
                  },
                  {
                    label: "结果",
                    value: "盟军战术性胜利\n重建摩洛哥盟军基地的联络\n厄普西隆军战略性胜利\n调虎离山之计成功。盟军指挥官被调离伦敦，同时盟军的注意力被分散，造成了突袭伦敦的可乘之机"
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
                    value: "天蝎组织"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁受损的心灵控制增幅器"
                  },
                  {
                    label: null,
                    value: "分散盟军注意力以便厄普西隆总部守卫对伦敦要塞发动突袭"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量美国军备"
                  },
                  {
                    label: null,
                    value: "大量天蝎组织军备\n一批魔影坦克\n部分缴获的美军军备"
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
              text: "在天蝎组织和心灵幻象科技的帮助下，尤里在非洲北部建造了另一座心灵控制增幅器，这可能会威胁到伦敦要塞的安全。一支盟军特种部队被派去重启附近的一座旧美军基地，以此来摧毁心灵控制增幅器。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 幽灵狩猎是同盟国联军第二幕中的第四个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我们刚刚收到了关于尤里的部队所建立的另一座心灵控制增幅器的情报，这次的地点是在摩洛哥。虽然这座增幅器与伦敦要塞的距离还不足以让它直接控制伦敦，但一旦它启动了，就能够让尤里组织更大规模的军力来侵略英国。现在我们要尽可能地抓紧一切时间并利用手中的一切资源，去完成启动悖论计划所需要的所有准备工作。而显而易见的是，如果尤里的计划得逞了，他将不费吹灰之力拿下伦敦。"
                },
                {
                  type: "paragraph",
                  text: "距离心灵控制增幅器部署区域不远处有一个美军在很久之前建立的前哨站，目前正被天蝎组织，一支现在完全站在尤里那边的恐怖组织部队占领着。我们的雷达确认这片地区有一辆我们的机动建设车，这辆机动建设车极有可能是天蝎组织的首领拉什迪用来进行逆向工程的。夺回这辆机动建设车会让我们再次在这个地区建立据点，并可以借此来对增幅器发动奇袭。一支小队将会通过一个地下隧道到达这个前哨站，并协助你完成这个任务。不出所料的是，这个地区还有一座心灵信标，它控制着曾经掌管着这座前哨站的美军特遣部队，如果你能摧毁它，这些美军士兵也许会重新加入我们并帮助我们完成这场战斗。在这之后，将天蝎组织的部队彻底消灭。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领盟军机动建设车并部署建造场\n任务目标二： 摧毁心灵控制增幅器\n任务目标三： 消灭天蝎组织的部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "指挥官，增幅器，信标，这一切都是诱饵！尤里促使我们将你派到远离伦敦要塞的地方执行任务，这正是调虎离山之计！我们将在锡利群岛见面，一支超时空军团已在那里待命。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "盟军借此机会重建了自己位于非洲的据点，同时还恢复了墨丘利卫星的系统连线。尽管前来突袭的魔影坦克以及那些“被心灵控制的美军部队”打了盟军一个措手不及，但好在行动的部队及时响应解决了这些麻烦，然而正当最后一批突袭的魔影坦克化为废铁的同时，盟军指挥官却收到紧急通知：伦敦要塞遭到突袭，盟军只能提前启动了悖论计划。悖论引擎的安危关系着盟军未来的命运，盟军指挥官再次临危受命，指挥最精锐的突击小队抹除所有对悖论引擎的威胁，尤里已经在锡利群岛布下了重兵企图彻底消灭盟军，而盟军将士必须阻止尤里，为了盟军的未来而战。"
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
                          text: "初始资金: $75000",
                          children: []
                        },
                        {
                          text: "开局就有坦克的坦克碉堡与驻军数量最少。",
                          children: []
                        },
                        {
                          text: "额外移除了更多的敌军物件和巡逻部队。",
                          children: []
                        },
                        {
                          text: "地图上增加更多工具箱以及视野揭示。",
                          children: []
                        },
                        {
                          text: "地图上的所有科技防御建筑均为中立状态。",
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
                          text: "初始资金：$60000",
                          children: []
                        },
                        {
                          text: "开局就有坦克的坦克碉堡与驻军数量较终结难度少",
                          children: []
                        },
                        {
                          text: "玩家通过右侧铁丝网时，会收到附近有加特林坦克的警告，并且会揭示加特林坦克附近的视野。",
                          children: []
                        },
                        {
                          text: "地图上的科技防御建筑开局就会被天蝎组织占领。",
                          children: []
                        },
                        {
                          text: "天蝎组织会定期生成一些向玩家基地攻击的部队，生成的部队数量较终结难度少。",
                          children: []
                        },
                        {
                          text: "在一段时间后会有两辆加特林坦克沿开局门前的道路经过。",
                          children: []
                        },
                        {
                          text: "在一定时间后，会有一名新兵和一只精怪从后方出现，共计两次。",
                          children: []
                        },
                        {
                          text: "在玩家向机动建设车前进的途中，背后会出现一些追击小队。",
                          children: []
                        },
                        {
                          text: "当玩家的单位进入某些区域后，会出现装载着狂兽人的钻地车。",
                          children: []
                        },
                        {
                          text: "在任务最后出现的魔影坦克的数量会大幅度增加。",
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
                          text: "初始资金：$50000",
                          children: []
                        },
                        {
                          text: "玩家初始小队内的一名军医被移除。",
                          children: []
                        },
                        {
                          text: "右上前哨站会有额外三座加特林机炮。",
                          children: []
                        },
                        {
                          text: "在玩家向机动建设车前进的途中，背后会出现一些追击小队；在该难度下，会有一支额外的规模较大的小队。",
                          children: []
                        },
                        {
                          text: "在一定时间后，会有一名新兵和一只精怪从后方出现，共计四次。",
                          children: []
                        },
                        {
                          text: "沿开局门前道路的两辆加特林坦克会比普通难度更早到达。",
                          children: []
                        },
                        {
                          text: "前哨站内有两架巡逻的飞碟，同时还多了一支由一名狂兽人与一只精怪组成的巡逻小队。",
                          children: []
                        },
                        {
                          text: "假如玩家没有摧毁机动建设车附近的狗窝，在玩家接近机动建设车时，狗窝内会钻出一只精怪。",
                          children: []
                        },
                        {
                          text: "地图上的科技防御建筑开局就会被天蝎组织占领。",
                          children: []
                        },
                        {
                          text: "天蝎组织会定期生成较普通难度更多的向玩家基地攻击的部队。",
                          children: []
                        },
                        {
                          text: "当玩家的单位进入较普通难度更多的区域后，会出现装载着狂兽人的钻地车。",
                          children: []
                        },
                        {
                          text: "地图上有额外的两座克隆缸。",
                          children: []
                        },
                        {
                          text: "右上前哨站中其中一座，圆顶研究室旁、右下科技扩张前哨站旁、地图中下部某处会有额外的幻象核心。",
                          children: []
                        },
                        {
                          text: "在任务最后出现的魔影坦克的数量会大幅度增加。",
                          children: []
                        },
                        {
                          text: "科技机械维修车间初始归属天蝎组织。",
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
                      file: "File:A16B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission ghosthunt1sm.jpg",
                      caption: "预告图"
                    },
                    {
                      file: "File:Research Dome.png",
                      caption: "本任务中的圆顶研究室，它位于战场西北边缘。占领它后会获得雅典娜炮的建造权。"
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
                      text: "向友军开炮？指挥官，你没吃错药吧？",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "如果让海豹突击队立刻使用强制攻击杀死任务开局时前来占领雷达球的工程师，就会被副官如此吐槽，并获得一个防御强化工具箱。",
                          children: []
                        },
                        {
                          text: "盟军基地旧址内藏有三名可以救出的狙击手。",
                          children: []
                        },
                        {
                          text: "地图上有一只会在地图左下半部几个特定地点逗留的幽灵，只有光学武器（激光或光棱武器）能有效伤害到它（事实上战鹰直升机的导弹对其也有1%的刮痧伤害）。",
                          children: [
                            {
                              text: "当玩家找到并消灭它后，基地附近的坟地处会生成一个揭示全图黑幕的工具箱。这个彩蛋也正契合了本任务的名称“幽灵狩猎”。",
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
                  type: "quote",
                  text: "心灵信标被摧毁（占领）了，被控制的士兵现在应该会加入我们（我们应该能让被控制的士兵恢复正常）。\n警告 - 我们搞错了！这些部队完全没有被心灵信标控制！这些士兵不是因为心灵控制，而是凭自身意愿在为天蝎组织而战！",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "本任务中敌军队伍里美军士兵实际上是使用美国军备的天蝎组织士兵，地图右侧的心灵信标也仅仅是用于掩人耳目的空壳而已。盟军情报员会根据这些现象做出错误的判断，建议玩家摧毁或占领心灵信标，若玩家照做将招致这些“被心控的美军士兵”全体向玩家的部队冲锋的后果。因此，若要摧毁或占领心灵信标，最好先把这些“被心灵控制的盟军部队”全部消灭。",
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
                          text: "修复了MCV会被玩家单位自动攻击和无端移动的问题",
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
                          text: "在地图上摆放了一些枯树并优化了地图左侧空地的地形。对各级难度进行调整。",
                          children: []
                        },
                        {
                          text: "由于与地图右下角油井群功能冲突，地图左上角的油井由7个减为2个，但作为补偿增加了机械维修车间",
                          children: []
                        },
                        {
                          text: "将地图左上角的精英级斗牛犬坦克替换为布拉提诺和灾厄坦克，并在接近后有提示",
                          children: []
                        },
                        {
                          text: "解锁了冰枪的支援权限",
                          children: []
                        },
                        {
                          text: "美军基地的空载具将不再会遭到自动攻击",
                          children: []
                        },
                        {
                          text: "地图上增加卫星侵入中心、增援平台和扩张前哨站各一座",
                          children: []
                        },
                        {
                          text: "地图上增加更多可占领的美军空载具",
                          children: []
                        },
                        {
                          text: "敌方的心灵精英全部恢复为心灵专家",
                          children: []
                        },
                        {
                          text: "敌军坦克碉堡的数量在原基础上随难度降低而减少",
                          children: []
                        },
                        {
                          text: "开启了AI多生产线",
                          children: []
                        },
                        {
                          text: "为天蝎组织增加并解锁了停机坪",
                          children: []
                        },
                        {
                          text: "恢复了部分防御建筑的基地节点",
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
                          text: "地图中多出了一些粉碎机",
                          children: []
                        },
                        {
                          text: "地图中的心灵专家变成了心灵精英，而心灵专家本身在占领天蝎组织基地后也不再能被训练",
                          children: []
                        },
                        {
                          text: "地图东南部多出了一座科技重机械厂",
                          children: []
                        },
                        {
                          text: "优化了敌人AI，加入了更多进攻部队",
                          children: []
                        },
                        {
                          text: "占领天蝎组织基地能正确得到螳螂坦克，而不是鞭打者坦克",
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
                          text: "地图西北部的四个太阳能板布景变成了科技钻油井",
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
                          text: "解锁了墨丘利打击和目标锁定支援技能，并调整了相关任务文本说明",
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
                      text: "Version 3.3.0 被添加",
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
          name: "瓶颈",
          image: "File:Allied 17 Bottleneck.png",
          summary: "尤里使用调虎离山之计来分散盟军的部队，然后对伦敦要塞发动突然袭击，盟军被迫撤离英国。由于悖论引擎提前启动，撤离的幸存者不得不改变航线并且在锡利群岛重新集结。",
          detailPage: {
            title: "瓶颈",
            url: "https://moapyr.miraheze.org/wiki/%E7%93%B6%E9%A2%88"
          },
          infobox: {
            title: "瓶颈",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "幽灵狩猎"
                  },
                  {
                    label: "下一个",
                    value: "歇斯底里"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "生存本能"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "英国，锡利群岛"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n悖论引擎安全撤离"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "欧洲联盟\n美利坚合众国"
                  },
                  {
                    label: null,
                    value: "心灵军团\n被心控的苏俄部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "清除群岛周围的防空威胁\n护送悖论引擎安全通过这片区域"
                  },
                  {
                    label: null,
                    value: "摧毁悖论引擎并消灭盟军幸存者"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "悖论引擎\n一支超时空军团兵小队\n盟军海军与空军部队"
                  },
                  {
                    label: null,
                    value: "包含一些炼狱防空平台在内的常规心灵军团&苏俄地面与空军部队\n厄普西隆&苏联海军部队\n一名顽固的旋翼飞行兵"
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
              text: "尤里使用调虎离山之计来分散盟军的部队，然后对伦敦要塞发动突然袭击，盟军被迫撤离英国。由于悖论引擎提前启动，撤离的幸存者不得不改变航线并且在锡利群岛重新集结。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 瓶颈是同盟国联军第二幕中的第五个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "情况已经糟糕到无以复加的地步了，指挥官！当你外出执行任务时，尤里的军队对伦敦发动了突袭。他的部队设法渗透进了要塞内部，在这种情况下我们别无选择，只能提前启动悖论计划。虽然它最初的目标是终结莫斯科高压控制下的苏联政权，但心灵军团已经一手造成了苏联的崩溃，因此我们对莫斯科的突袭计划已然毫无意义。目前我们还不知道尤里的总部位于何处，也不知道他计划在苏俄的首都做些什么。现在，我们所能做的就是撤离到广阔的大洋中，在那里我们将拥有更多生存的机会，这也要归功于我们现有的先进技术。"
                },
                {
                  type: "paragraph",
                  text: "我们的大部分军队已经成为了远征军的一部分，而其余的部队仍在为保卫英国而坚守自己的阵地，但他们坚持不了多久。一旦防线被攻破，远征军将会是我们硕果仅存的军队。如果尤里现在拥有MIDAS弹头，那他很有可能在短剑防御系统陷落之后，将它向伦敦要塞的其余部分或者远征军发射。如果真的发生这种情况，那我们注定无力回天，但我们现在必须向前推进。悖论引擎将会在不久后驶过锡利群岛，但尤里已经在那里设置了防空封锁区。一批精英突击队，“超时空军团”，即将到达那里。请指挥他们在悖论引擎到达之前肃清群岛。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 在伦敦的幸存者到来前守卫群岛\n任务目标二： 保护护送目标直至其离开此区域\n任务目标三： 消灭追击的心灵军团部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们能够摆脱这次的险情，全靠悖论引擎完好并且完全运转。然而现状很难维持太长的时间，由于装置是紧急起飞的，所以还没有完全充能。我们必须对下一步的计划精打细算。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "多亏了盟军指挥官的出色指挥、超时空军团兵的及时行动和盟军各部的团结协作，悖论引擎安全地离开了锡利群岛，所有远征军将士可以暂时松一口气了，由于盟军掌握着绝对的制海权，他们虽然不知道尤里是否掌握有MIDAS炸弹，但最起码暂时不用担心厄普西隆军的直接攻击了。"
                },
                {
                  type: "paragraph",
                  text: "悖论远征军的远征之路才刚刚开始，还有许多未知的挑战在等待着他们，但他们坚信在悖论引擎的帮助下会赢得最终的胜利，但由于撤离得十分匆忙，且盟军在此之后发动了多次的打击行动，悖论引擎自身的电力已经严重不足，盟军需要立刻找到一个相对安全并且能够提供足够电力的地区为悖论引擎充能。"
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
                          text: "所有超时空军团兵获得医院的自我恢复效果。",
                          children: []
                        },
                        {
                          text: "巡逻的食人鱼潜艇的数量最少并移除了地图中所有巡逻的入侵飞碟。",
                          children: []
                        },
                        {
                          text: "被移除的防御部队较普通难度更多。大部分苏俄部队也会被移除，比如开场介绍情况时高亮显示的恐怖机器人，以及包括所有猎狼犬直升机在内的大部分追击悖论引擎的待命部队。",
                          children: []
                        },
                        {
                          text: "一段时间后会有四名支援的超时空军团兵出现在初始位置。",
                          children: []
                        },
                        {
                          text: "地图上的驻军和追击悖论引擎的军队数量最少。",
                          children: []
                        },
                        {
                          text: "有额外的一支由地平线驱逐舰和海豚组成的海军编队。",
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
                          text: "少量防御部队会被移除。地图上有少量心灵精英驻守。",
                          children: []
                        },
                        {
                          text: "巡逻的食人鱼潜艇的数量中等，地图中部分地区有入侵飞碟巡逻。",
                          children: []
                        },
                        {
                          text: "一段时间后会有两名支援超时空军团兵出现在初始位置。",
                          children: []
                        },
                        {
                          text: "地图上的驻军数量较休闲多，追击悖论引擎的军队数量大幅度增加。",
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
                          text: "巡逻的食人鱼潜艇的数量最多，地图中绝大多数炼狱平台驻扎的区域均有入侵飞碟巡逻。",
                          children: []
                        },
                        {
                          text: "地图上有大量心灵精英驻扎，地图南部还有一名额外的心灵精英。",
                          children: []
                        },
                        {
                          text: "地图上的驻军最多，追击悖论引擎的军队数量与普通难度大致相同。",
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
                      file: "File:A17B.png",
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
                      text: "看来你更喜欢利用这宝贵的时间和图腾守护神一起玩，是吧？指挥官？",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "在悖论引擎抵达前，如果玩家摧毁地图西北角的一个图腾，就会被副官如此吐槽，并揭示一座放有攻击和护甲加成工具箱的小岛的位置，以及获得一艘附近的库兹涅佐夫无畏舰的控制权。"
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
                      text: "任务后期使用的背景音乐是XJMatt创作的Stranded in Space外部链接。",
                      children: []
                    },
                    {
                      text: "任务后期一支鹞式战机编队到达后有一句任务文本\"这是鹞式战机驾驶员冒着生命危险得到的信息。\"这可能出自星球大战6: 绝地大反击中一句相似的台词。",
                      children: []
                    },
                    {
                      text: "值得一提的是，本关初期的超时空军团兵抵达群岛时发出的传送音效，是原作中的超时空军团兵的传送音效。",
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
                          text: "如果玩家有一名超时空军团兵遭到了心灵精英控制，他会被转移到地图南部的一处孤岛，并出现留意心灵精英的警告",
                          children: []
                        },
                        {
                          text: "更正了超时空军团兵的武器特效和射程，与335版本获得的增强同步",
                          children: []
                        },
                        {
                          text: "普通和终结难度下恐怖机器人所在岛屿附近增加了一座小岛，意味着超时空军团兵现在有零伤亡攻下该岛的机会",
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
                          text: "锁住了运输艇以防止可能的AI爆运输艇现象",
                          children: []
                        },
                        {
                          text: "如果玩家提前消灭了所有炼狱防空平台，则会得到攻击敌方海军船坞的提示",
                          children: []
                        },
                        {
                          text: "超时空军团兵和悖论引擎的血量有所增加",
                          children: []
                        },
                        {
                          text: "敌方增加一名会追逐超时空军团兵的旋翼飞行兵，一段时间后会坠毁",
                          children: []
                        },
                        {
                          text: "重置了地图彩蛋",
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
                          text: "为第一阶段添加了提醒剩余时间的语音",
                          children: []
                        },
                        {
                          text: "时间静止的效果做了以下改动，以与极昼相符合：",
                          children: [
                            {
                              text: "光照从变为紫色改为变得更暗",
                              children: []
                            },
                            {
                              text: "被冻结的敌人周围出现的动画变为了半透明的，防御力也会降低",
                              children: []
                            },
                            {
                              text: "非喷气机的飞行器不会立刻坠毁，只会被冻结在空中",
                              children: []
                            },
                            {
                              text: "持续时间由8分钟缩短到了2分钟",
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
                      text: "Version 3.3.0 被添加",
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
          name: "歇斯底里",
          image: "File:Allied 18 Hysteria.png",
          summary: "盟军终于为远征的提前启程付出了代价，由于盟军的关键武器能量不足，因此必须在继续飞行之前进行完全充能。加那利群岛的特内里费岛上有一座厄普西隆的大型基地，那里大量的生化反应室使其成为了一个潜在的供电源。",
          detailPage: {
            title: "歇斯底里",
            url: "https://moapyr.miraheze.org/wiki/%E6%AD%87%E6%96%AF%E5%BA%95%E9%87%8C"
          },
          infobox: {
            title: "歇斯底里",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "瓶颈"
                  },
                  {
                    label: "下一个",
                    value: "风暴使者"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "生存本能"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "加那利群岛，特内里费岛"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n盟军占领加那利群岛\n悖论引擎的电池充能完毕"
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
                    value: "心灵军团\n被心控的中国部队（可解放）"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "占领雷达旋塔以确定生化反应室的位置\n占领生化反应室以获取为悖论电池充能的足够电力\n消灭厄普西隆部队"
                  },
                  {
                    label: null,
                    value: "确保基地与心灵信标的安全\n切断盟军的电力供应使悖论电池自毁"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量欧盟军备\n河童悬浮坦克\n战鹰直升机"
                  },
                  {
                    label: null,
                    value: "大量心灵军团军备\n部分天蝎组织军备\n部分中国军备"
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
                    value: "Speeder"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "盟军终于为远征的提前启程付出了代价，由于盟军的关键武器能量不足，因此必须在继续飞行之前进行完全充能。加那利群岛的特内里费岛上有一座厄普西隆的大型基地，那里大量的生化反应室使其成为了一个潜在的供电源。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 歇斯底里是同盟国联军第二幕中的第六个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "指挥官，看来形势已经开始逆转了：我们对大西洋沿岸的心灵军团基地进行的战略性打击，以及这几周以来对位于北非的多座天蝎组织基地的进攻接连取得胜利。然而，重复使用时间静止使得本就是提前启动的悖论引擎失去了大量的能量。看来我们不用担心尤里使用MIDAS导弹进行攻击了，因为他的部队早已发现了悖论引擎，即使他只有一枚MIDAS弹头，也应该已经向我们发射了。但我们不能浪费时间，因为引擎的能量已经不足了。"
                },
                {
                  type: "paragraph",
                  text: "由于悖论引擎是我军有生力量的最后保障，我们不能冒险让它在非洲内陆进行充能。幸运的是，似乎有一座岛屿能够满足我们的需求。心灵军团在这里建造了大量的生化反应室，这是一种能够利用进驻到它里面的活人产生电力的发电设施。虽然这样并不符合人道主义，但这些生化反应室无疑是目前我们为悖论引擎充能的最佳选择。我们需要迅速行动，定位并占领它们。在我们计划登陆的海岸上，有一座雷达旋塔。如果占领了它，我们就能找到生化反应室的位置。一支特遣部队将会被派遣到那里，一旦他们占领了这些发电设施，悖论引擎就会前往岛上进行充能。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领雷达旋塔以定位生化反应室\n任务目标二： 用生化反应室生成4000电力\n任务目标三： 保持电力充足直至电池充能完毕\n注意：发电量必须要保持在4000电力以上"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "心灵军团被冻结在了时空之中，由梭鱼轰炸机原型机组成的强大中队已经毫不费力地夷平了特内里费岛的整个基地。悖论引擎将在岛上补充能量，之后我们将策划并执行下一步行动方案，我们在向胜利迈进！",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "在时间静止的作用下，梭鱼轰炸机中队毫不费力的将特内里费岛上的心灵军团基地夷为平地。在此次行动中做出重要支援的冷冻直升机和梭鱼轰炸机的出现表明了即使盟军失去了英国和伦敦要塞，他们的科研也没有就此停止，为了对付厄普西隆军，科研人员们可能还需要投入更多的时间和精力去研究新式武器。"
                },
                {
                  type: "paragraph",
                  text: "而缓解了燃眉之急的盟军主力也在特内里费岛驻扎了下来，开始规划下一步的计划。这段时间盟军没有投入太多的战斗，但他们还是在不断地为之前留在非洲和欧洲的一些盟军部队提供支援并进行收编整合，他们甚至还与美国本土的反抗军部队取得了联系，并给予其中一支部队许多新式武器来支援他们的行动，可惜这支美军部队没能成功与远征军部队会合。几个星期后，他们收到了来自亚太地区太平洋阵线的求救信号并立刻组织营救，并随后派遣包括盟军指挥官和西格弗里德的小队投入到位于中美洲的太平洋阵线基地的防御战中，他们尤其要重点保护基地内的一个关键装置……"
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
                          text: "初始资金: $45000",
                          children: []
                        },
                        {
                          text: "玩家开局有一支额外的援军。",
                          children: []
                        },
                        {
                          text: "移除了部分敌军物件并在海滩上增加了额外的油桶。",
                          children: []
                        },
                        {
                          text: "部分防御部队会被移除，例如东南海滩上的所有磁控坦克和更多的氧化者防空支援车。",
                          children: []
                        },
                        {
                          text: "防御电源时进攻的厄普西隆部队最少。",
                          children: []
                        },
                        {
                          text: "心灵军团基地内有少量心灵之主驻守。",
                          children: []
                        },
                        {
                          text: "科技医院和科技机械维修车间为中立状态。",
                          children: []
                        },
                        {
                          text: "若获得机动建设车时资金大于$40000，则不会得到钱箱。",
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
                          text: "较休闲难度下更少的防御部队会被移除，例如东南海滩上的部分磁控坦克。",
                          children: []
                        },
                        {
                          text: "较休闲难度下敌方会有额外的巡逻队和驻军。",
                          children: []
                        },
                        {
                          text: "较休闲难度下防御电源时敌方派遣的进攻部队更多。",
                          children: []
                        },
                        {
                          text: "心灵军团基地内有更多的心灵之主驻守。",
                          children: []
                        },
                        {
                          text: "敌方开局占有科技医院和机械维修车间。",
                          children: []
                        },
                        {
                          text: "若获得机动建设车时资金大于$40000，则不会得到钱箱。",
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
                          text: "玩家开局移除两组河童悬浮坦克和机器人坦克与一艘雷神炮艇。",
                          children: []
                        },
                        {
                          text: "较普通难度敌方会有更多的巡逻队和驻军。",
                          children: []
                        },
                        {
                          text: "防御电源时敌方派遣的进攻部队最多。",
                          children: []
                        },
                        {
                          text: "心灵军团基地内有大量心灵之主驻守。",
                          children: [
                            {
                              text: "基地每个入口处有四辆心灵之主驻守。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "进入陆地一段时间后被心控的中国军队会建造一座电磁脉冲控制站。",
                          children: []
                        },
                        {
                          text: "敌方开局占有科技医院和机械维修车间。",
                          children: []
                        },
                        {
                          text: "若获得机动建设车时资金大于$30000，则不会得到钱箱。",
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
                      file: "File:A18B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:HysteriaNew1.jpg",
                      caption: "3.3.5版本中使用沙漠主题重置了地形的本任务截图"
                    },
                    {
                      file: "File:HysteriaNew2.jpg",
                      caption: "3.3.5版本中使用沙漠主题重置了地形的本任务截图"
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
                      text: "这片水域下似乎藏着什么东西，这艘渔船会设法将其打捞上来。\n水下有一口老棺材。看起来这口棺材只能从内部打开...",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "修复特内里费歌剧院可以获得钱箱和升级工具箱各一个。",
                          children: []
                        },
                        {
                          text: "本任务还有一个流程较复杂的彩蛋，玩家需要进行以下操作：",
                          children: [
                            {
                              text: "使用超时空军团兵抹除地图北部的一个“石鬼面”，可以获得一次性超时空传送技能；",
                              children: []
                            },
                            {
                              text: "使用该技能将地图中部的一艘渔船传送至地图东南部的月牙状小岛旁，可以获得一个持续时间9秒的特殊时间静止技能；",
                              children: []
                            },
                            {
                              text: "在发动该时间静止期间选中一辆压路机，可以获得其控制权。这辆压路机具有一种近身攻击能力，但是会被心灵控制。",
                              children: []
                            },
                            {
                              text: "这个彩蛋是对著名漫画系列JoJo的奇妙冒险的引申，具体引申的是1984年（歇斯底里发生的年份）一艘船（这里是渔船）在海中（JOJO第一部中乔纳森和迪奥·布兰度一起沉入了大西洋，而特内里费岛就在大西洋）打捞出刻有“DIO”（即迪奥的英文）的上锁棺材和迪奥·布兰度发动时间停止然后花7秒去找一台压路机来砸空条承太郎的名场面。这台压路机甚至直接采用了迪奥的一种连续战吼词“無駄（むだ）”作为武器攻击音效。而且其名称是迪奥用压路机砸承太郎时说出的一句日式英语名台词：ロードローラーだッ！（食我压路机！！！）的空耳译名“罗德罗拉哒！”。",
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
                      text: "在3.3.6版本以前，玩家可以无限制的部署来自悖论引擎内部的超时空援军，并能够借此和占领的厄普西隆生产设施在防御战开始前积累大量的援军。这违反了本关悖论引擎电量不足的设定。",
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
                  text: "干得漂亮指挥官！你直接摧毁了心灵军团的基地，确保了我们充电过程的安全！",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "如果玩家在悖论电池充能完毕前直接摧毁厄普西隆基地，就会出现以上文本并直接宣布任务完成，不会触发剧情中的时间静止和梭鱼轰炸机的轰炸。但战后报告中依然为悖论引擎发动了时间静止由梭鱼轰炸机摧毁了厄普西隆基地。",
                      children: []
                    },
                    {
                      text: "在玩家占领雷达旋塔后，由于海岸线上的敌军按理来说已经被清理完毕，因此企业航空母舰会在接下来一段时间内会陆续由盟友接管并撤离战场。",
                      children: []
                    },
                    {
                      text: "任务目标二的实际条件是发电量大于负载量。考虑到玩家必须占领雷达旋塔，还可能占领厄普西隆军的其它建筑，以及在机动建设车到达后建造自己的建筑，需要的发电量一般会大于4000。",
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
                      text: "用来提示超时空传送停止运作的文本颜色错误显示为紫色，而非蓝色或浅蓝色。",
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
                          text: "修复了一处地形错误",
                          children: []
                        },
                        {
                          text: "盟军发电厂的耐久度降低",
                          children: []
                        },
                        {
                          text: "防御海岸的敌军单位数量减少",
                          children: []
                        },
                        {
                          text: "防御电池所需时间由25分钟减为20分钟",
                          children: []
                        },
                        {
                          text: "终结难度下初始资金-2000",
                          children: []
                        },
                        {
                          text: "更改了超时空援军的设定，现在占领雷达旋塔后仅限在18分钟内可部署超时空增援",
                          children: []
                        },
                        {
                          text: "地图右侧的宝石矿全部变为金矿，但增加了一座可占领的矿厂",
                          children: []
                        },
                        {
                          text: "MCV就位后，如果玩家资金大于40000，则不再会提供钱箱；终结难度下资金大于30000即不提供",
                          children: []
                        },
                        {
                          text: "敌军侵略部队的出现频率和数量略有增加",
                          children: []
                        },
                        {
                          text: "强化了厄普西隆主基地的防御",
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
                          text: "使用沙漠主题重制了全图地形并美化了城市布局。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "倒计时系统改进。停电的时候，主倒计时会停止并出现一个一分钟的次倒计时，倒计时结束时仍然没电则任务失败",
                          children: []
                        },
                        {
                          text: "增加了生化反应炉的计数器",
                          children: []
                        },
                        {
                          text: "增加了完成任务的新方法：在倒计时结束前摧毁心灵军团基地",
                          children: []
                        },
                        {
                          text: "中国军队颜色由红色变为棕色",
                          children: []
                        },
                        {
                          text: "玩家在占领雷达旋塔之前无法进入城区，入口处会有路障阻挡",
                          children: []
                        },
                        {
                          text: "玩家的一些飞行兵被替换为战鹰（用于治疗飞行兵）；每一艘驱逐舰都被替换成了河童坦克+机器人坦克的组合",
                          children: []
                        },
                        {
                          text: "增加了一系列秘密彩蛋",
                          children: []
                        },
                        {
                          text: "特内里费歌剧院现在可以维修并获得钱箱，而不是一定会被毒爆虱群摧毁",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下提高了$6000，终结难度下提高$3000",
                          children: []
                        },
                        {
                          text: "进入陆地一段时间后，玩家会从右上角获得4名精英级狙击手增援",
                          children: []
                        },
                        {
                          text: "MCV到来后，玩家能获得4名超时空军团兵",
                          children: []
                        },
                        {
                          text: "生化反应室和发电厂的血量增加",
                          children: []
                        },
                        {
                          text: "玩家基地处增加2座损坏的混凝土碉堡",
                          children: []
                        },
                        {
                          text: "地图上增加了一些可供占领的中国空载具",
                          children: []
                        },
                        {
                          text: "为厄普西隆军增加并解锁了停机坪",
                          children: []
                        },
                        {
                          text: "地图上增加了一些天蝎组织单位",
                          children: []
                        },
                        {
                          text: "中国军队会在解除控制后发起冲锋并生产步兵",
                          children: []
                        },
                        {
                          text: "如果心灵信标在任务目标三前仍未被摧毁，则心控的中国军队也会生产单位进攻",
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
                          text: "修复了被玩家提前占领的生化反应室在占领雷达旋塔后又重归厄普西隆方的bug",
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
                      text: "Version 3.3.1 被添加",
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
          name: "风暴使者",
          image: "File:Allied 19 Stormbringer.png",
          summary: "一座位于中美洲的太平洋阵线幸存基地发出了求救信号，请求协助保护一座他们一直在建造的装置，作为报答，他们会提供丰富的军械和新技术。西格弗里德的特别行动小组将通过超时空传送前去提供支援。",
          detailPage: {
            title: "风暴使者",
            url: "https://moapyr.miraheze.org/wiki/%E9%A3%8E%E6%9A%B4%E4%BD%BF%E8%80%85"
          },
          infobox: {
            title: "风暴使者",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "歇斯底里"
                  },
                  {
                    label: "下一个",
                    value: "偏执狂"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "殊途同归"
                  },
                  {
                    label: "之后",
                    value: "低温"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年，特内里费岛战役的几周之后"
                  },
                  {
                    label: "地点",
                    value: "美属维尔京群岛[注 1]"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n第一座天气控制机投入战斗\n北美的太平洋阵线部队加入悖论远征军"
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
                    value: "心灵军团\n被心控的苏俄部队（可解放）\n被心控的美国部队（可解放）"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "保护天气控制机\n占领宫殿获取核弹发射井位置信息\n摧毁核弹发射井\n消灭敌军部队"
                  },
                  {
                    label: null,
                    value: "摧毁天气控制机"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量太平洋阵线军备\n西格弗里德和友川纪夫\n一部分高级欧盟军备\n天气控制机"
                  },
                  {
                    label: null,
                    value: "大量苏俄&心灵军团军备\n部分拉丁同盟军备\n常规美国军备"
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
              text: "一座位于中美洲的太平洋阵线幸存基地发出了求救信号，请求协助保护一座他们一直在建造的装置，作为报答，他们会提供丰富的军械和新技术。西格弗里德的特别行动小组将通过超时空传送前去提供支援。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 风暴使者是同盟国联军第二幕中的第七个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "在悖论引擎于特内里费岛再次充能完毕后不久，我们收到了一条来自中美洲的太平洋阵线幸存者的求救信号，他们位于维尔京群岛的研究基地正在遭受被心灵控制的苏军的猛烈进攻。似乎从战争早期开始，在命运科技与金川工业的合资计划初步确立时，这座复合研究基地就一直在命运科技的帮助下研究某种天气控制技术。既然现在这项研究已经告一段落了，研究基地也应将科研成果与我们共享，以对抗尤里的军队。然而，他们的防线已经濒临崩溃，因此，在共享这项技术之前，他们要求我们先帮助他们解决附近几个岛屿上的敌军部队，否则第一台能完全运行的天气控制机会被摧毁甚至占领。"
                },
                {
                  type: "paragraph",
                  text: "由于悖论远征军正忙于摧毁位于非洲的厄普西隆基地，我们不能让全体远征军前往维尔京群岛，西格弗里德决定往那里派遣一支分队，他与你将作为这支分队中的一分子，去暂时接管那座基地并保卫那台装置直到它准备就绪。除此之外，从亚洲和澳大利亚逃出来的其他太平洋阵线幸存者，以及他们的英雄友川纪夫，也会为这次行动提供帮助。另外，友川也为之前太平洋阵线的部队在美国本土窃取科技的无耻行为表示抱歉...就目前来说，我们愿意接受他的歉意：眼下还有更为要紧的事要处理。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 保护天气控制机\n任务目标二： 消灭敌军部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "尤里和被他控制的苏联部队将不再会威胁到坚守这片区域的太平洋阵线了，这也为我们提供了一个有用的根据地。有了这种新型的科技，我们就可以逐步摧毁厄普西隆的据点，并夺回它们的控制权。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "在悖论远征军和友川纪夫流亡部队的支援下，太平洋阵线的部队成功将心灵军团赶出了维尔京群岛，盟军也成功得到了天气控制机的技术并在内部共享，盟军终于获得了与核弹发射井相抗衡的大规模杀伤性战术武器，使盟军将来即使没有悖论引擎的支援也能更从容的面对他们的敌人。同时，太平洋阵线的部队也加入了悖论远征军，准备南下和远征军主力一道向位于南非的厄普西隆大型要塞进军，但在此之前，他们要前往圣胡安解救一批发出了求救信号的美军。"
                },
                {
                  type: "paragraph",
                  text: "虽然对维尔京群岛的直接进攻失败了，但尤里不会轻易放过夺取盟军科技并攻击悖论引擎的机会。盟军随后侦测到位于亚马逊雨林的异动，为了悖论引擎和维尔京群岛的安全，在盟军指挥官的指导下，谭雅和友川纪夫两位英雄将会前往亚马逊雨林并发动一场突击行动。"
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
                          text: "心灵军团和被心控的军队进攻强度最低。",
                          children: []
                        },
                        {
                          text: "苏军的大量防御建筑和驻军，尤其是下方三个岛屿上的防御建筑，以及所有的水雷、钢铁守卫、鹦鹉螺磁力潜艇和一些台风潜艇及地图右下方的厄普西隆海军船坞会被移除。",
                          children: []
                        },
                        {
                          text: "第一阶段玩家会获得额外一支由海豚和地平线驱逐舰组成的援军。",
                          children: []
                        },
                        {
                          text: "玩家会额外获得两批塞壬护卫舰。",
                          children: []
                        },
                        {
                          text: "当玩家的资金小于$1000时，友军会建造六辆河童坦克前往玩家基地，并将他们的指挥权赋予玩家。",
                          children: []
                        },
                        {
                          text: "第一阶段失去建造场后，太平洋友军AI在第二阶段会重新得到一个建造场。",
                          children: []
                        },
                        {
                          text: "当玩家失去下方的建造场后，友军会立刻从基地内派遣一艘装载着一辆机动建设车的旅行者运输艇前往玩家所在的岛屿，并将机动建设车的指挥权赋予玩家。",
                          children: []
                        },
                        {
                          text: "玩家第二阶段会得到8个钱箱的支援。",
                          children: []
                        },
                        {
                          text: "占领宫殿会得到全图视野。",
                          children: []
                        },
                        {
                          text: "心灵信标的视野被揭示后在重新取得作战控制后予以保留。",
                          children: []
                        },
                        {
                          text: "第三阶段会有额外的海军增援。",
                          children: []
                        },
                        {
                          text: "心灵军团只有一座战术核弹发射井，倒计时30分钟。",
                          children: []
                        },
                        {
                          text: "地图右下角有一座科技医院。",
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
                          text: "较休闲难度心灵军团和被心控的军队进攻强度更高。",
                          children: []
                        },
                        {
                          text: "较休闲难度更少的防御建筑和驻军会被移除。",
                          children: []
                        },
                        {
                          text: "第一阶段玩家会获得额外一支由海豚和地平线驱逐舰组成的援军。",
                          children: []
                        },
                        {
                          text: "一阶段中，被心控苏军会额外部署一次空降步兵和一次恐怖机器人降临。",
                          children: []
                        },
                        {
                          text: "玩家会额外获得一批塞壬护卫舰。",
                          children: []
                        },
                        {
                          text: "玩家第二阶段会得到六个钱箱的支援。",
                          children: []
                        },
                        {
                          text: "在占领宫殿前，每隔一段时间，会有一艘额外的装载着两辆自爆吉普车的野牛运输艇从右侧进入地图，并试图从玩家所在岛屿的右下滩头登陆。",
                          children: []
                        },
                        {
                          text: "心灵信标的视野揭示会在重新取得作战控制后保留。",
                          children: []
                        },
                        {
                          text: "心灵军团会尝试将部队运输到玩家所在的岛屿上。",
                          children: []
                        },
                        {
                          text: "被心控的苏军会使用拉丁同盟的支援技能，占领宫殿后才会停止。",
                          children: []
                        },
                        {
                          text: "第三阶段会有额外的海军增援。",
                          children: []
                        },
                        {
                          text: "心灵军团有两座战术核弹发射井，倒计时均为30分钟。",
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
                          text: "心灵军团和被心控的军队进攻强度最高。",
                          children: []
                        },
                        {
                          text: "第一阶段苏军会使用烈蚊自爆快艇攻击玩家。",
                          children: []
                        },
                        {
                          text: "一阶段中，被心控苏军会额外部署一次空降坦克、恐怖机器人降临、辐射空袭和火炮机车突袭。",
                          children: []
                        },
                        {
                          text: "友军不会提供西风火炮超远程打击支援。",
                          children: []
                        },
                        {
                          text: "玩家第二阶段会得到四个钱箱的支援。",
                          children: []
                        },
                        {
                          text: "在占领宫殿前，每隔一段时间，会有一艘额外的装载着两辆自爆吉普车的野牛运输艇从右侧进入地图，并试图从玩家所在岛屿的右下滩头登陆。",
                          children: []
                        },
                        {
                          text: "心灵军团会尝试将更多的部队运输到玩家所在的岛屿上。",
                          children: []
                        },
                        {
                          text: "地图外定期刷出的厄普西隆援军中有额外的五辆磁控坦克。",
                          children: []
                        },
                        {
                          text: "被心控的苏军会使用拉丁同盟的支援技能，占领宫殿后才会停止。",
                          children: []
                        },
                        {
                          text: "心灵军团基地受幻象核心保护并且电量几乎无限。",
                          children: []
                        },
                        {
                          text: "心灵军团有两座战术核弹发射井，倒计时均为20分钟。",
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
                      file: "File:A19B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission stormbringer1.jpg",
                      caption: "预告图"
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
                      text: "也许我们可以帮得上忙！",
                      attribution: "- 镇暴部队"
                    },
                    {
                      type: "paragraph",
                      text: "在地图第一次扩张后，接近东部岛屿上的一座营帐会得到4名镇暴部队增援。"
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "这个彩蛋致敬了红色警戒2原任务残兵败将中一个隐藏心灵突击队的彩蛋，镇暴部队被找到后的文本台词和原任务里心灵突击队的语音台词都是相似的。",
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
                  type: "image",
                  file: "File:MO3 Stormbringer Yuri.png",
                  caption: "3.3.5版本以前出现于此任务中的尤里"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.3.5版本以前，尤里会出现在此任务中。他会在玩家摧毁苏俄基地后出现于地图左下角，卖掉心灵信标后离开。",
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
                      text: "本任务是红色警戒2中苏联战役的第十个任务残兵败将的反向复刻。3.3.5版本改动中需要占领苏俄宫殿以定位核弹发射井、核弹攻击能够一击摧毁天气控制机这两点也是对原战役的致敬。",
                      children: []
                    },
                    {
                      text: "本任务的英文原名（Stormbringer）与焚风反抗军的一首音乐名称相同。巧合的是，将军中美国战役的第四个任务风暴前夕的英文名也叫Stormbringer。",
                      children: []
                    },
                    {
                      text: "本关中闪电风暴只会持续150帧，相比遭遇战缩短了2/7。",
                      children: []
                    },
                    {
                      text: "在玩家成功保护天气控制机后，太平洋阵线会使用一次闪电风暴一击摧毁下方的拉丁同盟建造场。然而本关的闪电风暴伤害并没有增加，仅仅是该建造场的护甲得到了削弱；因此玩家不能用相同的方法摧毁核弹发射井、右侧的拉丁同盟建造场或厄普西隆建造场。",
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
                      text: "由于地图设计时的一些疏忽，玩家可以在心灵军团主基地所在岛屿正下方的海域建造海军船坞。",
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
                          text: "改写了简报的部分内容",
                          children: []
                        },
                        {
                          text: "天气控制机基地增加了少量布景建筑",
                          children: []
                        },
                        {
                          text: "第一阶段给予的塞壬护卫舰现在难度越高数量越少",
                          children: []
                        },
                        {
                          text: "核弹不再会秒杀天气控制机了",
                          children: []
                        },
                        {
                          text: "由于科技树改动，苏军现在会使用放射装甲贝塔和辐射空袭，终结难度下在一阶段还会使用一次辐射空袭",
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
                          text: "调整并美化了地形。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "时间线上本关进入1985年，增加了任务所处时间的提示。",
                          children: []
                        },
                        {
                          text: "修复了一些逻辑和触发错误",
                          children: []
                        },
                        {
                          text: "修改了任务流程：",
                          children: [
                            {
                              text: "玩家需要占领苏俄的宫殿以定位战术核弹发射井",
                              children: []
                            },
                            {
                              text: "添加了第二座核弹发射井，它位于地图左下，老版本中心灵信标所在地",
                              children: []
                            },
                            {
                              text: "心灵信标不再会在任务目标三开始时被卖掉，它被移动到了心灵军团主基地的中心，老版本中一个核子反应炉所在地",
                              children: []
                            },
                            {
                              text: "增加了一批被心灵控制的美军，玩家可以在摧毁心灵信标后解放他们，同时尚未被玩家消灭的苏俄部队也会被解放，但仍然与玩家为敌",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "西格弗里德和友川纪夫的血量有所增加",
                          children: []
                        },
                        {
                          text: "调整了初始资金，全难度增加$5000",
                          children: []
                        },
                        {
                          text: "玩家在任务目标二开始时获得的光棱坦克被替换为幻影坦克，但科技升至T3后会获得光棱坦克的建造权",
                          children: []
                        },
                        {
                          text: "在部署新基地时给予的其中一支增援中增加了狙击手",
                          children: []
                        },
                        {
                          text: "本关解锁休伯利安炮和塞壬护卫舰的建造权限",
                          children: []
                        },
                        {
                          text: "增加了协助轰炸玩家放置的西风定位机器人的友军西风火炮",
                          children: []
                        },
                        {
                          text: "考虑到地理位置因素，被心控的苏军会使用部分拉丁同盟军备",
                          children: []
                        },
                        {
                          text: "对心灵军团建筑有所调整，增加了狂暴发生器",
                          children: []
                        },
                        {
                          text: "闪电风暴的持续时间由120帧延长到了150帧",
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
                          text: "敌方不会再大量生产运输艇了",
                          children: []
                        },
                        {
                          text: "修复了深蓝色核弹和新兵问题",
                          children: []
                        },
                        {
                          text: "为苏俄和心灵军团分别添加了属于他们的机场，此外苏俄多了侦测塔，厄普西隆多了炼狱平台",
                          children: []
                        },
                        {
                          text: "苏俄基地东部增加了一座钻油井",
                          children: []
                        },
                        {
                          text: "第三阶段开始后，玩家会获得一批海军增援",
                          children: []
                        },
                        {
                          text: "将第二阶段开始的长剑步兵装甲增援改为光棱坦克，友川纪夫会在任务进入第二阶段时前往玩家的新基地处",
                          children: []
                        },
                        {
                          text: "将通往苏俄基地道路上的EMP地雷都换成了怒焰地雷无人机",
                          children: []
                        },
                        {
                          text: "第一阶段中每一轮苏俄的进攻都会显示倒计时",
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
                          text: "任务开头提示难度的文本会正常出现了",
                          children: []
                        },
                        {
                          text: "玩家不再能将超时空军团兵送进占领的战地情报局以获得其训练权了",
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
                      text: "Version 3.3.1 被添加",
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
                    "早于3.3.5的版本注明了此处为美属维尔京群岛，而非英属；现在这一点也能根据副官在任务开头的信息“再一次踏上我们的国土感觉真好，即使是在这种紧急状况下。”判断得出。"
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
          name: "偏执狂",
          image: "File:Allied 20 Paranoia.png",
          summary: "为了对付藏身于大西洋的悖论引擎，尤里部署了一个心灵控制增幅器，以控制在美洲的太平洋阵线部队，窃取天气控制机并用它来摧毁悖论引擎。特工谭雅将与一个不寻常的盟友合作，他们被传送到增幅器附近执行摧毁任务。",
          detailPage: {
            title: "偏执狂",
            url: "https://moapyr.miraheze.org/wiki/%E5%81%8F%E6%89%A7%E7%8B%82"
          },
          infobox: {
            title: "偏执狂",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "风暴使者"
                  },
                  {
                    label: "下一个",
                    value: "毫不留情"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "金属盛宴"
                  },
                  {
                    label: "之后",
                    value: "交通管制"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "亚马逊热带雨林"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n保证了天气控制机的安全\n暂时解除了对悖论引擎的威胁"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "美利坚合众国\n太平洋阵线"
                  },
                  {
                    label: null,
                    value: "心灵军团\n被心控的拉丁同盟部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "在心灵控制增幅器启动或核弹发射井发射核弹前解决威胁"
                  },
                  {
                    label: null,
                    value: "启动心灵控制增幅器\n如遇紧急情况，发射核弹摧毁悖论引擎/天气控制机"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "谭雅和友川纪夫"
                  },
                  {
                    label: null,
                    value: "大量心灵军团军备\n梦魇行者\n恶灵毒气投放机\n部分拉丁同盟军备"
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
              text: "为了对付藏身于大西洋的悖论引擎，尤里部署了一个心灵控制增幅器，以控制在美洲的太平洋阵线部队，窃取天气控制机并用它来摧毁悖论引擎。特工谭雅将与一个不寻常的盟友合作，他们被传送到增幅器附近执行摧毁任务。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 偏执狂是同盟国联军第二幕中的第八个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尽管你在维尔京群岛保护天气控制机的行动大获成功，但是我们似乎还是没有摆脱险境。在对我们所有部队所收集的情报进行分析之后，我们发现位于开普敦的大型基地似乎是厄普西隆的重要的军事枢纽。如果我们可以占领这里，我们就可以锁定并获悉尤里所有的行动基地的位置。然而，尤里在巴西的亚马逊热带雨林里建立了一座心灵控制增幅器，他很有可能会计划利用它来控制包括天气控制机在内的太平洋阵线前哨基地。即使心灵控制的计划失败了，尤里也计划了下一步的应对措施——两座战术核弹发射井，也被部署在了附近。如果心灵控制增幅器没能成功启动，他极有可能会将核弹瞄准天气控制机，并将整座基地炸的灰飞烟灭。而且，两座发射井很大可能上必须同时被摧毁，以防止出现其中一座被摧毁后另一座会立即发射核弹的即时响应。"
                },
                {
                  type: "paragraph",
                  text: "诚然，派出超时空军团兵到那里去，可以轻而易举地将这两个目标同时抹除，但西格弗里德还是很担心超时空背包的技术会因为心灵控制而落入尤里的手中。因此，在派遣超时空军团兵的计划被否决以后，由重新加入盟军并投入战斗的太平洋阵线部队组成的“回旋镖军团”的英雄友川纪夫和特工谭雅一同主动请缨来应对这次威胁。保持警惕，指挥官，在丛林里，任何危险都可能是致命的。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 同时摧毁两座战术核弹发射井\n任务目标二： 摧毁心灵控制增幅器\n任务目标三： 两名英雄必须存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "失去了这个增幅器，尤里就无法再窃取天气控制机，并用它来对付悖论引擎了。我们很快就会在美洲展开反击，但同时我们也要将注意力放在厄普西隆位于开普敦的要塞上。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "在谭雅和友川纪夫的默契协作下，心灵控制增幅器和战术核弹发射井全部化为了瓦砾，盟军暂时解除了尤里对悖论引擎和维尔京群岛的威胁。但尤里不会轻易善罢甘休，他在巴西的圣路易斯改装了一枚火箭并准备填充核燃料向悖论引擎发射，两位英雄将配合从维尔京群岛赶来的太平洋阵线军队和从圣胡安撤出的美军一起阻止尤里的阴谋。"
                },
                {
                  type: "paragraph",
                  text: "在两位英雄奋战的同时，悖论远征军对非洲厄普西隆军的打击也在持续进行中，他们发现本为盟友的心灵军团和天蝎组织此时却开始交战，一支部队趁着双方混战前往安哥拉去获取远征必备的资源。同时悖论引擎在南下路上摧毁了比绍的心灵控制增幅器，并派遣一支欧洲联盟和太平洋阵线的混合部队前往扎伊尔试图摧毁非洲大陆最后的心灵控制增幅器。"
                },
                {
                  type: "paragraph",
                  text: "开普敦已近在眼前，盟军绝大多数军队已经逼近，盟军指挥官将指挥军队和南十字军联合行动去摧毁这个大型要塞，盟军相信，在开普敦要塞里他们将得知尤里最重要的秘密…"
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
                          text: "心灵控制增幅器启动倒计时：1小时30分钟",
                          children: []
                        },
                        {
                          text: "本难度中全图共有22个医疗工具箱。其中两个位于玩家初始位置，六个位于心灵控制增幅器附近。",
                          children: []
                        },
                        {
                          text: "玩家初始位置会有火力强化和防御强化工具箱各一个。",
                          children: []
                        },
                        {
                          text: "玩家的所有步兵单位能获得医院的自我回复效果。",
                          children: []
                        },
                        {
                          text: "大量的防御建筑被移除，例如所有的幻象核心。",
                          children: []
                        },
                        {
                          text: "地图上的驻军、巡逻队和援军数量最少，例如一批病毒狙击手和大部分入侵飞碟会被移除。",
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
                          text: "心灵控制增幅器启动倒计时：1小时15分钟",
                          children: []
                        },
                        {
                          text: "本难度中全图共有18个医疗工具箱，其中四个位于心灵控制增幅器附近。",
                          children: []
                        },
                        {
                          text: "玩家无法使用侦查卫星支援技能。",
                          children: []
                        },
                        {
                          text: "玩家初始位置有火力强化和防御强化工具箱各一个。",
                          children: []
                        },
                        {
                          text: "较休闲难度下更少的防御建筑被移除，但仍包括所有幻象核心。",
                          children: []
                        },
                        {
                          text: "较休闲难度下地图上的驻军、巡逻队和援军有所增加。",
                          children: []
                        },
                        {
                          text: "敌方增加梦魇行者、烈焰炮塔和烟雾炮台。",
                          children: []
                        },
                        {
                          text: "在玩家摧毁两座核弹发射井后，敌方会空降一批狂兽人和毒爆虱在附近反击玩家。",
                          children: []
                        },
                        {
                          text: "地图上会有大量毒蜥空中战舰巡逻。",
                          children: []
                        },
                        {
                          text: "友川纪夫在飞越地图上部分悬崖时，会有敌方的弓箭手小队降落在附近。",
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
                          text: "心灵控制增幅器启动倒计时：1小时",
                          children: []
                        },
                        {
                          text: "本难度中全图共有13个医疗工具箱，其中三个位于心灵控制增幅器附近。",
                          children: []
                        },
                        {
                          text: "地图上的驻军、巡逻队和援军数量最多。",
                          children: []
                        },
                        {
                          text: "玩家无法使用侦查卫星和冰枪支援技能。",
                          children: []
                        },
                        {
                          text: "地图上增加了一些障碍",
                          children: []
                        },
                        {
                          text: "敌方在普通难度增加梦魇行者、烈焰炮塔和烟雾炮台的基础上还会额外增加载有喷火工兵的灾厄坦克和更多烈焰炮塔，以及一座侦测塔。",
                          children: []
                        },
                        {
                          text: "地图上会有更多毒蜥空中战舰巡逻。",
                          children: []
                        },
                        {
                          text: "在玩家摧毁两座核弹发射井后，敌方会空降一批狂兽人和毒爆虱在附近反击玩家。",
                          children: []
                        },
                        {
                          text: "友川纪夫在飞越更多的悬崖时，会有敌方的弓箭手小队降落在附近。",
                          children: []
                        },
                        {
                          text: "开局6分40秒到20分钟之间会有2名病毒狙击手空降至初始地点并追击玩家，玩家会收到警告信息。",
                          children: []
                        },
                        {
                          text: "敌方拥有剧毒空袭支援技能。",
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
                      file: "File:A20B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Operparanoia.png",
                      caption: "预告图1"
                    },
                    {
                      file: "File:Mission paranoia2.jpg",
                      caption: "预告图2"
                    },
                    {
                      file: "File:Mission paranoia3.jpg",
                      caption: "预告图3"
                    },
                    {
                      file: "File:CIA.png",
                      caption: "任务的CIA彩蛋"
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
                          text: "地图中部被巨石封锁的区域内有一名CIA特工，谭雅找到他后可以获得一个揭示全图视野的工具箱。同时附近的悬崖下虽然会生成另一个工具箱，但它实际上位于不可通行的格子上而无法获取。此处是对蝙蝠侠：黑暗骑士崛起开幕场景的致敬。",
                          children: []
                        },
                        {
                          text: "地图中部还有一处被巨石封锁的隧道入口，谭雅在进入被封锁的区域后可以获得一辆斯特瑞克步兵战车。",
                          children: []
                        },
                        {
                          text: "地图南部有一个被三辆魔影坦克守卫的帐篷，谭雅在接近该帐篷后会有一名藏在这里的狙击手加入队伍。",
                          children: []
                        },
                        {
                          text: "摧毁增幅器附近池塘边的一辆货车可以获得一个隐形工具箱，此处是对2.0版本同名任务的少数能轻松通关的其中一种办法的致敬。",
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
                      text: "此任务的地图地形复刻并扩增了泰伯利亚之日中Nod战役的第九个任务伪善外衣的地形。2.0版本的偏执狂的地形则完全参照了伪善外衣的地形复刻而来。",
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
                      text: "本任务是对2.0版本中的同名任务的复刻。虽然两者的中文译名的确是同名，但实际上英文版两者的名字还是有一点区别：2.0版本的偏执狂叫Paranoiac。3.3版本的偏执狂叫Paranoia（前者是形容词，后者是名词）。",
                      children: [
                        {
                          text: "此外两个任务还存在两个密切相关的设计：心灵控制增幅器南方有一座敌军的盟军兵营和两名海豹突击队，他们是2.0版本的同名任务中玩家初始部队的一部分。另一设计的细节详见地图彩蛋部分。",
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
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "核弹发射井不再会在残血时被直接卖掉",
                          children: []
                        },
                        {
                          text: "摧毁货车获得的隐形工具箱现在被算作彩蛋内容",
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
                          text: "增加了间歇下雨效果，光照也略有调整。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "厄普西隆准备发射核弹的倒计时由1分钟增长为5分钟，且会显示在右下角了",
                          children: []
                        },
                        {
                          text: "悬崖上弓箭手以外的敌方援军现在不会被友川纪夫触发",
                          children: []
                        },
                        {
                          text: "对英雄们的数据有所调整并且初始精英级",
                          children: []
                        },
                        {
                          text: "摧毁彩蛋小货车后固定产生隐形箱，并取消了原本藏在附近水草深处的隐形箱",
                          children: []
                        },
                        {
                          text: "移除了除右上核弹发射井旁之外的所有EMP地雷",
                          children: []
                        },
                        {
                          text: "侦察卫星的冷却时间缩短为3分钟",
                          children: []
                        },
                        {
                          text: "敌军现在不再会被断电",
                          children: []
                        },
                        {
                          text: "将心灵军团拥有的科技步兵学院改为科技医院，同时增加了机械维修车间",
                          children: []
                        },
                        {
                          text: "敌军生化反应室现在自带新兵和弓箭手总计5人",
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
                      text: "Version 3.3.2 被添加",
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
          name: "毫不留情",
          image: "File:Allied 21 Relentless.png",
          summary: "尤里通过一个大型的海军基地来控制大西洋的绝大部分，这对悖论引擎构成了威胁。同时，这里也是用来联络厄普西隆在世界各地部队的枢纽。盟军试图发起一次大规模进攻，来一石二鸟地解决这两个问题。",
          detailPage: {
            title: "毫不留情",
            url: "https://moapyr.miraheze.org/wiki/%E6%AF%AB%E4%B8%8D%E7%95%99%E6%83%85"
          },
          infobox: {
            title: "毫不留情",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "偏执狂"
                  },
                  {
                    label: "下一个",
                    value: "极昼"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "夜行者"
                  },
                  {
                    label: "平行",
                    value: "背刺"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "南非，开普敦"
                  },
                  {
                    label: "结果",
                    value: "决定性的盟军胜利\n获得了厄普西隆南极洲总基地的位置\n盟军察觉了尤里在南极的秘密装置，并展开行动"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "欧洲联盟\n太平洋阵线"
                  },
                  {
                    label: null,
                    value: "厄普西隆军\n被心控的天蝎组织部队\n被心控的太平洋阵线部队（后恢复自由）"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁太平洋阵线前哨站内的心灵信标\n摧毁厄普西隆的海军基地\n占领所有厄普西隆主控旋塔"
                  },
                  {
                    label: null,
                    value: "防御基地"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "包含圣骑士猎杀坦克在内的全欧盟&太平洋军备"
                  },
                  {
                    label: null,
                    value: "大量厄普西隆军备\n3辆天启坦克和一些海狼炮艇\n少量太平洋阵线军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman & 陌若阡椋"
                  },
                  {
                    label: "触发",
                    value: "Sandman"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "尤里通过一个大型的海军基地来控制大西洋的绝大部分，这对悖论引擎构成了威胁。同时，这里也是用来联络厄普西隆在世界各地部队的枢纽。盟军试图发起一次大规模进攻，来一石二鸟地解决这两个问题。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 毫不留情是同盟国联军第二幕中的第九个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我们到了，距离厄普西隆的军事枢纽只有一步之遥了。既然现在天气控制机已经安全了，我们就可以集中注意力对尤里的基地发动突袭。在拥有天气控制机的情况下，即使没有悖论引擎的支援，我们也应在理论上拥有了更从容地面对厄普西隆基地的能力。尽管如此，我们最初派遣去建立前哨站的突击部队被很快地击溃了，并被一座心灵信标控制着。"
                },
                {
                  type: "paragraph",
                  text: "整支远征军部队，即我们横跨大西洋沿岸聚集到的所有同盟国联军的联合部队，已经在赶来的路上了。而其中半数的登陆部队将由你来指挥。请务必夺回那座被控制的前哨站并保护好它，在总攻开始前，还要给我们争取足够的时间在那里建造一台天气控制机。悖论引擎已经在赶来的路上并随时恭候你的捷报，与此同时它的备用电池也正在阿森松岛充能。保持警惕，指挥官。在悖论引擎与非洲的心灵军团和天蝎组织的基地作战时，我们发现了一个极具威胁性的东西，那是一种可以通过心灵能量撕裂基地设施的全新装置。这种装置也可能会被用于对付悖论引擎，并让它在顷刻间坠毁。当我军到达这里时，你可能也需要面对这样的一台装置，如果你发现它的话，请将它列为你的首要目标。我们的突击部队已经进行了重组，欧洲联盟旗下最新的“南十字军”将会在这场行动中协助你。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一：摧毁前哨站内的心灵信标\n任务目标二：在敌军的攻击中保护前哨站\n任务目标三：保护天气控制机直至充能完成\n任务目标四：摧毁厄普西隆基地\n任务目标五：占领所有主控旋塔"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们找到了！尤里最大的基地位于南极洲，他正在那里建造些什么。而尤里最近又摧毁了悖论引擎备用的电池，我们似乎没有更多的选择了：我们只能尽快给悖论引擎充能，并直击敌人的心脏。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "尽管盟军付出了惨痛的伤亡，但是在盟军部队的两面夹击下，开普敦最终还是被盟军占领，盟军得以解析厄普西隆基地内主控旋塔的情报，情报显示厄普西隆军的总部位于南极洲，尤里似乎在南极点建造着什么。另一方面，阿森松岛方面传来了坏消息，尽管西格弗里德亲自驻守，但两支厄普西隆的突击队还是击败了当地的卫戍部队，赶在盟军将备用电池传送走之前将其摧毁。悖论引擎的续航力因此大幅下降，盟军的行动受到了极大的限制，但他们已经别无他法，只能在开普敦充能完毕后全军向南极洲进发。"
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
                          text: "初始资金：$70000",
                          children: []
                        },
                        {
                          text: "玩家在第一阶段防守时来袭的敌军部队规模最少。",
                          children: []
                        },
                        {
                          text: "玩家在第一阶段进攻信标时会获得更多的空降部队。",
                          children: []
                        },
                        {
                          text: "玩家在第一阶段可以使用一次力场护盾。",
                          children: []
                        },
                        {
                          text: "玩家在第二阶段不会在展开MCV后立刻遭到一波攻击。",
                          children: []
                        },
                        {
                          text: "厄普西隆军在第二阶段的攻击规模最小。",
                          children: []
                        },
                        {
                          text: "厄普西隆军不会占有科技导弹发射井，也不会使用厄普西隆子阵营的各种专属支援技能。",
                          children: []
                        },
                        {
                          text: "第二阶段会额外得到南十字军的一波超时空支援。",
                          children: []
                        },
                        {
                          text: "与南十字军对阵的厄普西隆AI将在第二阶段开始15分钟后停止生产心灵控制单位。",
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
                          text: "初始资金：$50000",
                          children: []
                        },
                        {
                          text: "玩家自开局登陆后会遭受较休闲难度更多厄普西隆部队的反击，作为补偿，玩家获得的部分空降援军由步兵换为了老兵级的骑士中型坦克和执政官装甲步兵车。",
                          children: []
                        },
                        {
                          text: "较休闲难度下玩家在第一阶段防守时来袭的敌军部队规模大幅增加。",
                          children: []
                        },
                        {
                          text: "玩家在第一阶段可以使用一次力场护盾。",
                          children: []
                        },
                        {
                          text: "当玩家尝试探索地图左上侧的区域时，敌方会派来4艘入侵飞碟攻击玩家。",
                          children: []
                        },
                        {
                          text: "在第一阶段玩家夺回前哨站后不久，玩家会受到一支由魔影坦克和入侵飞碟组成的小队偷袭，玩家会收到警告信息。",
                          children: []
                        },
                        {
                          text: "第一阶段防守结束时，会有一批暴君偷袭玩家。",
                          children: []
                        },
                        {
                          text: "第二阶段海战时，敌方会派出两艘停泊在港口的瘟神潜艇偷袭位于太平洋阵线前哨站内的天气控制机。",
                          children: []
                        },
                        {
                          text: "第二阶段会有一艘额外的瘟神潜艇偷袭玩家机动建设车部署区域的建筑设施。",
                          children: []
                        },
                        {
                          text: "位于中部的厄普西隆AI会占据一座导弹发射井以及科技机械维修车间",
                          children: []
                        },
                        {
                          text: "厄普西隆军在第二阶段的攻击规模大幅上升。位于中部的厄普西隆AI会在第二阶段开始43分20秒后开始大规模生产心灵之主、磁控坦克和梦魇行者。",
                          children: []
                        },
                        {
                          text: "与南十字军对阵的厄普西隆AI将在第二阶段开始28分20秒后停止生产心灵控制单位。",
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
                          text: "初始资金：$35000",
                          children: []
                        },
                        {
                          text: "玩家自开局登陆后会遭受大量厄普西隆部队的反击，作为补偿，玩家获得的部分空降援军由步兵换为了老兵级的骑士中型坦克和执政官装甲步兵车。",
                          children: []
                        },
                        {
                          text: "玩家在第一阶段防守时来袭的敌军部队数量最多。",
                          children: []
                        },
                        {
                          text: "当玩家尝试探索地图左上侧的区域时，敌方会派来4艘入侵飞碟攻击玩家。",
                          children: []
                        },
                        {
                          text: "在第一阶段玩家夺回前哨站后不久，玩家会受到一支由魔影坦克和入侵飞碟组成的小队偷袭（玩家会收到警告信息）。",
                          children: []
                        },
                        {
                          text: "第一阶段防守结束时，会有一批暴君偷袭玩家。",
                          children: []
                        },
                        {
                          text: "第二阶段海战时，敌方会派出两艘停泊在港口的瘟神潜艇偷袭位于太平洋阵线前哨站内的天气控制机。",
                          children: []
                        },
                        {
                          text: "第二阶段会有一艘额外的瘟神潜艇偷袭玩家机动建设车部署区域的建筑设施。",
                          children: []
                        },
                        {
                          text: "与玩家对阵的厄普西隆AI会得到天蝎组织的支援技能与另一座导弹发射井，与南十字军对阵的AI会得到总部守卫的支援技能，而位于中部的AI会获得占有科技步兵学院、医院、维修车间。",
                          children: []
                        },
                        {
                          text: "厄普西隆军在第二阶段的攻击规模最大。位于中部的厄普西隆AI会在第二阶段开始26分40秒后开始大规模生产心灵之主、磁控坦克和梦魇行者。",
                          children: []
                        },
                        {
                          text: "与南十字军对阵的厄普西隆AI将在第二阶段开始28分20秒后停止生产心灵控制单位。",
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
                      file: "File:A21B.png",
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
                      text: "占领并同时保留地图上的5座灯塔，可以获得一次性的战术核弹攻击。"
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
                      text: "在3.3.5之前的版本中，玩家要占领的目标是三座雷达旋塔，而不是现在的主控旋塔。",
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
                  text: "过度依靠一两个单位进行作战？你这个思路可真是让我们摸不着头脑。\n这种战术怕是在将来的战斗中起不了分毫作用的...",
                  attribution: "- 副官对指挥官的吐槽"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "如果玩家在战场上部署了25辆光棱坦克，便会触发上述吐槽。",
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
                      text: "进入本关时，有小概率出现开局对滩头进行攻击的海军和空军没有触发的现象，即使重新开始任务也没用，只能退出并从客户端重新进入游戏。",
                      children: []
                    },
                    {
                      text: "由于所属方问题，如果玩家尝试在南十字军基地附近部署部队支援，南十字军的西风火炮集群和雷神炮艇将会主动攻击玩家。",
                      children: []
                    },
                    {
                      text: "如果玩家提前摧毁中央厄普西隆基地的建造场，可以让厄普西隆敌军只建造一座心灵支配仪，但是这唯一的支配仪建成时，文本仍然是侦测到另一座不明建筑。同时还会导致南十字军不会建造天气控制机。以及当最上方厄普西隆基地被摧毁时，南十字军的机动建设车在该位置部署后只会造一座发电厂，还会出现原本应该造出第一座心灵支配仪的位置处南十字军的机动建设车无法部署的现象。",
                      children: []
                    },
                    {
                      text: "本任务中当玩家陆军单位接近厄普西隆主基地时，部分敌军将会发起冲锋，同时有文本提示“厄普西隆将他们所有的部队都动员起来”。但由于触发条件的设定疏忽，通常玩家能够激活该触发时敌人已经十不存一了，这反倒使该文本具有一定的幽默和不明意味。",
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
                          text: "更正了摧毁厄普西隆派出的天启坦克后出现的语句",
                          children: []
                        },
                        {
                          text: "现在玩家在本任务中使用的战机类型改为黑鹰战机",
                          children: []
                        },
                        {
                          text: "休闲与普通难度下初始资金+10000，终结难度下+5000",
                          children: []
                        },
                        {
                          text: "当一支敌人过早失去建造场时，该敌人将不再建造心灵支配仪",
                          children: []
                        },
                        {
                          text: "弱化了南十字军的攻击频率",
                          children: []
                        },
                        {
                          text: "南十字军登场后BGM不再切换为Act on instinct",
                          children: []
                        },
                        {
                          text: "当摧毁所有厄普西隆基地后，友军和剩余敌军会降低行动频率",
                          children: []
                        },
                        {
                          text: "新增当玩家大量建造光棱坦克时关于副官吐槽的文本",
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
                          text: "对一些地形和触发问题进行了调整。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "本任务的雷达旋塔改为一种叫主控旋塔的专有版本。",
                          children: []
                        },
                        {
                          text: "地图上增加了科技步兵学院、医院和机械维修车间各一座，去除了南十字军基地西侧多余的扩张前哨站和医院，并将增援平台的位置改至东部城区且去除了提示",
                          children: []
                        },
                        {
                          text: "遭心控的前哨站内的狙击手改为反转士",
                          children: []
                        },
                        {
                          text: "左下的心控海军基地获得了独立所属，且欧洲联盟的单位也改为太平洋阵线的。",
                          children: []
                        },
                        {
                          text: "由于科技树调整，太平洋阵线前哨站新增军械库，收回前哨站后可以使用冰锥技能、训练光棱兵和军医。",
                          children: []
                        },
                        {
                          text: "玩家可以建造机器人控制中心，海军恢复为正常数值并可以制造战列舰，当冰雹平台援军到来后也会解锁冰雹平台。",
                          children: []
                        },
                        {
                          text: "西侧天蝎组织颜色由浅紫色改为粉色，并将他们的心灵专家替换为天灾突袭兵",
                          children: []
                        },
                        {
                          text: "全面细化了南十字军队友和敌人的AI",
                          children: [
                            {
                              text: "大幅强化了南十字军和厄普西隆军的进攻力度。难度越低，队友越强；难度越高，敌人越强",
                              children: []
                            },
                            {
                              text: "增加了保险机制以避免南十字军的MCV部署失败",
                              children: []
                            },
                            {
                              text: "南十字军队友现在会随机在包括右下角空地的位置建造最多3座前进基地",
                              children: []
                            },
                            {
                              text: "如果玩家的建造场被摧毁了，能够从南十字军处获得新的，并可以选择多个基地重建位置",
                              children: []
                            },
                            {
                              text: "第一阶段增加西风机器人支援技能，队友的西风火炮也会轰炸玩家部署的西风机器人",
                              children: []
                            },
                            {
                              text: "当玩家资金不足时能获得超时空采矿车增援",
                              children: []
                            },
                            {
                              text: "基地战斗阶段，玩家能获得南十字军的超时空增援",
                              children: []
                            },
                            {
                              text: "厄普西隆军现在拥有不同的枢纽组件，并会生产不同厄普西隆子阵营的军备",
                              children: []
                            },
                            {
                              text: "厄普西隆军生产速度加快",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "传送平台解锁超时空加速技能而不是传送采矿车，同时建造传送平台后会得到一支超时空军团兵的支援",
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
                      text: "Version 3.3.3",
                      children: [
                        {
                          text: "心灵信标的形象正确地以厄普西隆风格出现",
                          children: []
                        },
                        {
                          text: "遭心控的天蝎组织部队的颜色由绿色变成了淡紫色",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+5000",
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
                      text: "Version 3.3.2 被添加",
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
          name: "极昼",
          image: "File:Allied 22 Insomnia.png",
          summary: "时机已经成熟，尤里的主基地——厄普西隆总部已经现身，那也是他在世界上最大的根据地。齐心协力的同盟国联军开始了他们的任务：借助悖论引擎的力量摧毁厄普西隆，并阻止狂人尤里启动他那恶魔般的装置。否则，自由世界将万劫不复。",
          detailPage: {
            title: "极昼",
            url: "https://moapyr.miraheze.org/wiki/%E6%9E%81%E6%98%BC"
          },
          infobox: {
            title: "极昼",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "毫不留情"
                  },
                  {
                    label: "下一个",
                    value: "逆流而上"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "永眠"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "南极洲，威德尔海"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n摧毁了最外侧的总部守卫基地防御\n盟军向南极深处推进"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "同盟国联军"
                  },
                  {
                    label: null,
                    value: "厄普西隆军"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁厄普西隆基地\n确保悖论引擎的安全"
                  },
                  {
                    label: null,
                    value: "抵御盟军的进攻"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "全盟军军备\n盟军三英雄\n圣骑士猎杀坦克\n悖论引擎"
                  },
                  {
                    label: null,
                    value: "大量厄普西隆军备\n拉恩\n大量苏俄军备（后期增援）"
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
                    value: "Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "时机已经成熟，尤里的主基地——厄普西隆总部已经现身，那也是他在世界上最大的根据地。齐心协力的同盟国联军开始了他们的任务：借助悖论引擎的力量摧毁厄普西隆，并阻止狂人尤里启动他那恶魔般的装置。否则，自由世界将万劫不复。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 极昼是同盟国联军第二幕中的第十个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "指挥官，好消息！多亏了我们在开普敦占领的主控旋塔，我们已经发现了尤里建立在南极洲的大本营和军事总部。但不幸的是，在得到这个情报的过程中，我们也付出了高昂的代价。当我们在开普敦作战时，位于阿森松岛的悖论引擎备用电池已经被厄普西隆的一支突击部队摧毁。这意味着我们不能再频繁地使用时间静止了，因为只有完全关闭悖论引擎的电源，我们才能为它进行充能，而这无疑会让悖论引擎以及我们大半的军队毫无防备。我们没有多余的时间了，所以这场行动将是孤注一掷的；我们目前能集结起来的所有盟军部队现在已经全部走在了赶往南极洲的路上。如果尤里拥有更为强大的心灵控制武器，那我们在各地建立的新据点用不了太久就会全部沦陷。对登陆地区的初步分析显示，由于南极洲相当一部分的冰层正在融化并开始解体，我们应该可以让我们的海军部队深入南极洲内部。"
                },
                {
                  type: "paragraph",
                  text: "一支突击部队将会在威德尔海沿岸登陆，然后我们会从那里向内陆深处进军，直到我们到达厄普西隆的总部。对战场的扫描显示这里还存在着两台“心灵支配仪”，一种你在开普敦就已经见识过的超级武器。它们的心灵波对我军部队构成了直接威胁，对悖论引擎也同样如此，因此我们必须采取合适的措施来应对它。悖论引擎在登陆行动后不久就会向这片海域驶来，它是这场行动成功的重要保障，请善用它的能力，绝对不要让它坠毁。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁区域内的所有总部守卫基地\n任务目标二： 摧毁雷达旋塔和心灵感应器以关闭恶灵巢\n任务目标三： 悖论引擎不能被摧毁"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们正在向厄普西隆的最核心基地推进，那个基地内有一座谜一般的建筑。假如它的能力比心灵控制增幅器以及心灵支配仪更加强大，我们就必须在束手无策之前尽快摧毁它。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "南极洲的会战正式打响，借助悖论引擎的力量，盟军成功消灭了威德尔海的所有厄普西隆部队，并继续向南极洲深处进发。盟军发现在厄普西隆的核心基地中有一座巨大的巨塔型建筑，他们推测这个装置要拥有比心灵控制增幅器还要强大的影响力，因此盟军必须要尽快进军并将其摧毁。"
                },
                {
                  type: "paragraph",
                  text: "但是，接下来的战斗对于盟军只会更为困难，对厄普西隆军来说，南极洲是他们的主场。而且在盟军发动总攻后不久，位于南半球的绝大部分厄普西隆部队都开始回援南极总部。为了确保盟军的推进不会受到影响，他们不得不分开进行行动，友川纪夫率领一部分部队在南极外围展开防守反击，阻止南半球的厄普西隆援军推进。而西格弗里德和谭雅则展开了对彭萨科拉山防线的打击，以确保悖论引擎和其他部队可以向内陆地带安全进军。而盟军指挥官将会在之后的战斗中率领部队对厄普西隆的核心发起总攻..."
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
                          text: "厄普西隆军AI的进攻力度最低。",
                          children: []
                        },
                        {
                          text: "大量厄普西隆守军和防御设施会被移除。",
                          children: []
                        },
                        {
                          text: "地图上会有更多的钱箱。",
                          children: []
                        },
                        {
                          text: "三座科技导弹发射井会被移除。",
                          children: []
                        },
                        {
                          text: "在悖论引擎舰队抵达后，盟军会对高地上的狂暴激发器附近释放一次闪电风暴。",
                          children: []
                        },
                        {
                          text: "友军每波援军多了额外两辆圣骑士猎杀坦克与8名守卫大兵。",
                          children: []
                        },
                        {
                          text: "西部和东部的两座恶灵防空巢会在悖论引擎到达后被一队海豹突击队摧毁。",
                          children: []
                        },
                        {
                          text: "五座厄普西隆兵营只会生成新兵，弓箭手，狂兽人，毒爆虱和沙丘骑兵。",
                          children: []
                        },
                        {
                          text: "四座克隆缸只会生成新兵和弓箭手。",
                          children: []
                        },
                        {
                          text: "在对应恶灵防空巢没被摧毁的情况下，每隔一段时间都会有飞行器从中飞出。所有恶灵防空巢会生成入侵飞碟，只有南部的两座恶灵防空巢还会生成毒蜥空中战舰。",
                          children: []
                        },
                        {
                          text: "当厄普西隆海军船坞存在时，每隔一段时间其旁边便会刷出一艘装有6名新兵与6名弓箭手的神舟运输艇试图登陆玩家基地的南岸。",
                          children: []
                        },
                        {
                          text: "在游戏开始50分钟后，玩家会得到苏俄部队来袭的警告，再经过10分钟苏俄部队便会进入战场。",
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
                          text: "初始资金：$80000",
                          children: []
                        },
                        {
                          text: "厄普西隆军AI的进攻力度中等。",
                          children: []
                        },
                        {
                          text: "友军每波援军多了额外两辆圣骑士猎杀坦克与8名守卫大兵。",
                          children: []
                        },
                        {
                          text: "只有西部的恶灵防空巢会被海豹突击队摧毁",
                          children: []
                        },
                        {
                          text: "每隔一段时间厄普西隆会生产一定数量的掠夺者坦克，分别从玩家基地前方海上与后方海上攻击玩家。",
                          children: []
                        },
                        {
                          text: "每隔一段时间会有两辆装载着步兵的钻地运输车从玩家基地附近的矿区内出现。",
                          children: []
                        },
                        {
                          text: "攻击特定位置的三座生化反应室之后，厄普西隆会从地图下方派出大量飞行器发动攻击。",
                          children: []
                        },
                        {
                          text: "所有恶灵防空巢被摧毁前会生成入侵飞碟和毒蜥空中战舰，南部的两座恶灵防空巢会生成恶灵基因升腾者。",
                          children: []
                        },
                        {
                          text: "较休闲难度下厄普西隆兵营还会额外生成心灵精英、病毒狙击手和梦魇行者。",
                          children: []
                        },
                        {
                          text: "较休闲难度下四座克隆缸还会生成狂兽人、沙丘骑兵、毒爆虱和心灵精英。",
                          children: []
                        },
                        {
                          text: "较休闲难度下，当厄普西隆海军船坞存在时，每隔一段时间其旁边还可能刷出一艘装有4辆奥普斯定制坦克的神舟运输艇试图登陆玩家基地的南岸，两种运输艇的生成是独立的。",
                          children: []
                        },
                        {
                          text: "在游戏开始33分20秒后，玩家会得到苏俄部队来袭的警告，再经过10分钟苏俄部队便会进入战场。",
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
                          text: "厄普西隆军进攻力度最大。",
                          children: []
                        },
                        {
                          text: "玩家只能自己动手让四座恶灵防空巢停止运作。",
                          children: []
                        },
                        {
                          text: "每隔一段时间厄普西隆会生产一定数量的掠夺者坦克，分别从玩家基地前方海上与后方海上攻击玩家。",
                          children: []
                        },
                        {
                          text: "每隔一段时间会有两辆装载着步兵的钻地运输车从玩家基地附近的矿区内出现。",
                          children: []
                        },
                        {
                          text: "攻击特定位置的三座生化反应室之后，厄普西隆会从地图下方派出大量飞行器发动攻击。",
                          children: []
                        },
                        {
                          text: "在玩家获得悖论引擎的控制权后，会有三辆装载着步兵的钻地运输车从其北方的冰山上出现。",
                          children: []
                        },
                        {
                          text: "每隔一段时间会有一艘瘟神弹道潜艇从西部恶灵防空巢附近的冰洞里驶出并进攻玩家的基地。",
                          children: []
                        },
                        {
                          text: "所有恶灵防空巢被摧毁前会都生成入侵飞碟、毒蜥空中战舰和恶灵基因升腾者。",
                          children: []
                        },
                        {
                          text: "较休闲难度下厄普西隆兵营还会额外生成心灵精英、病毒狙击手和梦魇行者。",
                          children: []
                        },
                        {
                          text: "较普通难度下四座克隆缸还会额外生成病毒狙击手和梦魇行者。",
                          children: []
                        },
                        {
                          text: "较休闲与普通难度下，当厄普西隆海军船坞存在时，每隔一段时间其旁边还可能刷出一艘装有8名狂兽人和4只毒爆虱的神舟运输艇试图登陆玩家基地的南岸，三种运输艇的生成是独立的。",
                          children: []
                        },
                        {
                          text: "在游戏开始16分40秒后，玩家会得到苏俄部队来袭的警告，再经过10分钟苏俄部队便会进入战场。",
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
                      file: "File:A22B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Ares trailer screencap1.png",
                      caption: "任务截图。可以看到图中厄普西隆部队正被悖论引擎的时停影响"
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
                      text: "指挥官， 我们认为这些海豹不是尤里的士兵...",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "杀死地图上所有的海豹，就会被副官如此吐槽，并获得升级工具箱和钱箱各一个。",
                          children: []
                        },
                        {
                          text: "地图上有3具船只残骸，如果玩家修复它们会获得战场全视野。",
                          children: []
                        },
                        {
                          text: "任务中可以看到一个蜻蜓无人机不定期在地图边缘“监视”战场。它仅作为彩蛋出现，尚不清楚其是否有任何实际意义。",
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
                      text: "在3.3.3版本以前，一张要塞模式遭遇战地图失眠和这个任务有着相同的英文名称，都叫做Insomnia。因本任务加入游戏后与该地图名称含义相同的缘故，这张地图在3.3.3版本被更名为了失心（Insurgence），以作区分。",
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
                      text: "任务中使用的背景音乐是由Frank Klepacki创作的\"Virus\"。",
                      children: []
                    },
                    {
                      text: "本任务中的心灵支配经过特殊修改，只会准确锁定悖论引擎并以固定的伤害值攻击它。注意：即使是在空中发动的，也照样会对悖论引擎下方地面一定范围内的建筑造成巨大破坏，而且AI发动心灵支配时不会考虑到下面的是哪一方的建筑。",
                      children: []
                    },
                    {
                      text: "这是唯一一个盟军三英雄全部出场且都受玩家指挥的任务。",
                      children: [
                        {
                          text: "西格弗里德",
                          children: []
                        },
                        {
                          text: "谭雅",
                          children: []
                        },
                        {
                          text: "友川纪夫",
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
                      text: "如果心灵之主在尚未离开战争工厂时便被时间静止，它将可以心灵控制外面的单位，且不会因为时间静止断开控制。",
                      children: []
                    },
                    {
                      text: "在进入结尾过场时，会错误地出现提示悖论引擎严重受损的文本。",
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
                          text: "修复了可以在心灵支配仪附近建造的问题",
                          children: []
                        },
                        {
                          text: "英雄不再会有相同的两名一并存在的可能",
                          children: []
                        },
                        {
                          text: "简报内容有少量改写",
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
                          text: "美化了地形。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "对部分建筑有所调整。",
                          children: [
                            {
                              text: "扩大了基地入口并移除了大量闸门",
                              children: []
                            },
                            {
                              text: "西侧恶灵防空巢现在需要摧毁两个额外的感应器停止",
                              children: []
                            },
                            {
                              text: "主恶灵防空巢现在需要摧毁一个额外的感应器停止",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "调整了初始资金，中等难度下+5000",
                          children: []
                        },
                        {
                          text: "优化了敌人卖家冲锋的条件",
                          children: []
                        },
                        {
                          text: "悖论引擎启动时停时会出现动画特效",
                          children: []
                        },
                        {
                          text: "悖论引擎的护甲现在是重甲",
                          children: []
                        },
                        {
                          text: "对友军和厄普西隆军的AI进行了一系列的调整",
                          children: [
                            {
                              text: "美国副指挥官颜色由绿色变为深蓝色对其AI进行了强化并会把建造的建筑向前进一步延伸",
                              children: []
                            },
                            {
                              text: "时停开启时，盟友所有部队都会出动进攻厄普西隆军",
                              children: []
                            },
                            {
                              text: "盟友现在初始会有更多建筑，并会使用回溯",
                              children: []
                            },
                            {
                              text: "太平洋阵线盟友防御力增强",
                              children: []
                            },
                            {
                              text: "当玩家的资金首次低于5000时会得到15000的队友资助",
                              children: []
                            },
                            {
                              text: "敌方会在第二次时停前派出一次精英级拉恩带队发起反攻",
                              children: []
                            },
                            {
                              text: "敌军基地规模略有提升，三家都有船坞",
                              children: []
                            },
                            {
                              text: "敌军不再会出无用的劫持者",
                              children: []
                            },
                            {
                              text: "修正了本关支配仪的瞄准，只攻击悖论引擎",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "心灵支配仪的提示文本改回紫色",
                          children: []
                        },
                        {
                          text: "占领厄普西隆建造场后可以建造潘多拉枢纽了",
                          children: []
                        },
                        {
                          text: "幻影坦克在本关的伪装对象变为路牌，不再是树",
                          children: []
                        },
                        {
                          text: "移除并锁定了迷雾机车，敌军也不会再使用磁力射线",
                          children: []
                        },
                        {
                          text: "黑寡妇α取代黑寡妇",
                          children: []
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "摧毁粉碎机会提供钱箱",
                          children: []
                        },
                        {
                          text: "狂暴的作用范围缩小",
                          children: []
                        },
                        {
                          text: "地图上增加钱箱",
                          children: []
                        },
                        {
                          text: "略增强了谭雅和纪夫",
                          children: []
                        },
                        {
                          text: "悖论引擎的血量下降，生命回复速度和上限稍有提升作为补偿",
                          children: []
                        },
                        {
                          text: "由于剧情需要，锁定了超时空军团兵",
                          children: []
                        },
                        {
                          text: "修正了结局的各种穿帮",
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
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "敌方部队不会在第二波时停结束后大冲锋了",
                          children: []
                        },
                        {
                          text: "调整了初始资金：由90000/65000/50000变为100,000/75000/65000。",
                          children: []
                        },
                        {
                          text: "美国副指挥官部队的颜色由霓虹蓝变为绿色",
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
                      text: "Version 3.3.3 被添加",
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
          name: "逆流而上",
          image: "File:Allied 23 Withershins.png",
          summary: "一切都无法抹杀悖论引擎创造的伟大奇迹，只要它航行于天空的身姿依然存在，盟军便可以进军厄普西隆南极要塞绝深处。在经历了无数的战斗和牺牲之后，盟军的目标——尤里的巨塔已经近在咫尺。然而，尤里本人却踪影皆无。",
          detailPage: {
            title: "逆流而上",
            url: "https://moapyr.miraheze.org/wiki/%E9%80%86%E6%B5%81%E8%80%8C%E4%B8%8A"
          },
          infobox: {
            title: "逆流而上",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "极昼"
                  },
                  {
                    label: "下一个",
                    value: "罪与罚"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "永眠"
                  },
                  {
                    label: "平行",
                    value: "现实与真实"
                  },
                  {
                    label: "之后",
                    value: "通天之塔"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "南极洲，南极点"
                  },
                  {
                    label: "结果",
                    value: "盟军阶段性胜利\n盟军摧毁了总部守卫的所有非核心区域部署\n谭雅和西格弗里德深入地下摧毁最后一座保护心灵终结仪的心灵能量源和恶灵巢工厂\n悖论引擎能量几乎耗尽，不得不降落进行充能维护"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "同盟国联军"
                  },
                  {
                    label: null,
                    value: "厄普西隆军"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁外围厄普西隆基地以建立立足点\n瘫痪所有非核心区域的恶灵防空巢\n护送悖论引擎进入战场并保护其安全\n摧毁所有地面上保护心灵终结仪的心灵能量源\n摧毁心灵终结仪"
                  },
                  {
                    label: null,
                    value: "击退盟军部队\n保护心灵终结仪"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "全盟军军备\n谭雅\n西格弗里德\n悖论引擎\n狮心王轰炸机\n超时空监狱"
                  },
                  {
                    label: null,
                    value: "全厄普西隆军备\n一些天启坦克\n冥府守护神\n恶灵摄魂师\n核弹发射井"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman & Hanxi & Gigacore"
                  },
                  {
                    label: "触发",
                    value: "Sandman & Fortranm"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "一切都无法抹杀悖论引擎创造的伟大奇迹，只要它航行于天空的身姿依然存在，盟军便可以进军厄普西隆南极要塞绝深处。在经历了无数的战斗和牺牲之后，盟军的目标——尤里的巨塔已经近在咫尺。然而，尤里本人却踪影皆无。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 逆流而上是同盟国联军第二幕中的第十一个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "指挥官，命运和我们开了一个天大的玩笑，我们终于解开了尤里奇袭伦敦之谜——这让西格弗里德都大为震惊，尤里设法从黑森林战场回收了被命运科技用作新一代超时空传送仪基础模板的老式超时空传送仪，而所有人都以为它早在黑森林战役中就被MIDAS彻底摧毁。所幸我们对厄普西隆总部发动的持续打击使西格弗里德顺利回收了该装置。它的功能显然无法与悖论引擎相骈，但我们也可以确信尤里不会再有利用这台装置的机会了。这些装置是为了对抗苏联而制造的，但尤里则是更为恐怖的敌人。"
                },
                {
                  type: "paragraph",
                  text: "我们现在已经包围了尤里的巨塔。它正在强烈干扰我们派往南极大陆不同区域的部队间的信息交流。我们已经失去了友川纪夫率领的分队以及跟随他部一起行动的超时空军团的联络。我们不能被眼前的优势蒙蔽双眼——尤里研发的更为先进的心灵科技已经远远超出我们能够理解的范围。我们甚至尽可能地在进攻他的核心据点之路上修建前哨基地进行研究，但依然一无所获。即使我们可以使用时间静止，他缴获的我们或是苏联的军备也一样武装起了一支不可小觑的军队。无论如何，尤里那恶魔一般的邪恶装置必须被摧毁，否则我们将永无夺回属于我们的自由和家园的机会。你将与欧洲联盟的南十字军和太平洋阵线的回旋镖军团共同行动，用尽一切所能，在巨塔完全运作之前摧毁它。你要注意巨塔周围的防御网，它们由我们从未见过的设备组成，我们的墨丘利卫星对其收效甚微。当他们的防御被瓦解之时，我们的部队将完成合围，你便可以在时间静止的帮助下一举摧毁巨塔。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 为总攻行动肃清周边区域\n任务目标二： 摧毁心灵终结仪"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "还没有结束，尚有深埋地下的最后一座心灵能量源与恶灵巢一起拱卫着尤里的巨塔。我们牺牲了太多部队，浪费了太多时间，但没有回头路了。坚守阵地直至我们优秀的特工连根拔除这最后的防护！",
                  attribution: "- 战场报告"
                },
                {
                  type: "paragraph",
                  text: "在盟军各部的联合打击下，他们成功地在南极点站稳了脚跟。在这场战役中，双方均投入了大量“压箱底”的新式武器并进行了激烈的混战，但最终他们成功扫除了所有厄普西隆军的外围据点和地面上的心灵能量源。虽然心灵终结仪和核心基地仍处于心灵能量的保护下，但谭雅和西格弗里德将前往地下冰洞，以此来摧毁保护巨塔的最后一座心灵能量源和威胁悖论引擎的恶灵巢工厂，盟军希望他们二人的行动能够使悖论引擎和天气控制机完成对巨塔的最后一击，以此来捍卫自由世界的意志。"
                },
                {
                  type: "paragraph",
                  text: "因为漫长的跋涉和时间静止，悖论引擎必须降落并进行维护和充能，巨塔对通讯的干扰仍在，深入极点的部队仍然无法和其他区域的盟军顺畅地取得联系。盟军将士们坚信悖论引擎会带领他们走向最后的胜利，但他们没想到真正的威胁已经完成了蜕变并准备从外围向盟军发动致命一击。这是最后的对决，也是一场与时间的赛跑。"
                }
              ],
              sections: []
            },
            {
              title: "难度区别",
              blocks: [
                {
                  type: "paragraph",
                  text: "休闲"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "初始资金：$140000",
                      children: []
                    },
                    {
                      text: "厄普西隆军全阶段反击力度最低。",
                      children: []
                    },
                    {
                      text: "南十字军和回旋镖军团进攻力度最大。",
                      children: []
                    },
                    {
                      text: "移除了大量恶灵巢和心灵能量源周围的防御建筑。",
                      children: []
                    },
                    {
                      text: "移除了袭击天气控制机的空降部队。",
                      children: []
                    },
                    {
                      text: "悖论引擎会累计传送四辆超时空监狱支援玩家战斗。",
                      children: []
                    },
                    {
                      text: "防御阶段中厄普西隆军只会派遣三座空中要塞伊利卡拉进攻玩家基地。",
                      children: []
                    },
                    {
                      text: "厄普西隆军初始建造的两座核弹发射井只针对友军的战争工厂。",
                      children: []
                    },
                    {
                      text: "厄普西隆军会在地图右下角的空军基地建立一座核弹发射井。",
                      children: []
                    },
                    {
                      text: "打击悖论引擎的心灵支配仪充能倒计时：15分钟",
                      children: []
                    },
                    {
                      text: "摧毁三座心灵能量源后解除非核心区域的冥府守护神的心灵护盾。",
                      children: []
                    }
                  ]
                },
                {
                  type: "paragraph",
                  text: "普通"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "初始资金：$110000",
                      children: []
                    },
                    {
                      text: "较休闲难度下厄普西隆军的反击力度更高。",
                      children: []
                    },
                    {
                      text: "南十字军和回旋镖军团进攻力度有所下降。",
                      children: []
                    },
                    {
                      text: "悖论引擎会累计传送两辆超时空监狱支援玩家战斗。",
                      children: []
                    },
                    {
                      text: "厄普西隆军会派遣额外的空中要塞伊利卡拉进攻玩家基地。",
                      children: []
                    },
                    {
                      text: "厄普西隆军初始建造的两座核弹发射井只针对友军的战争工厂。",
                      children: []
                    },
                    {
                      text: "厄普西隆军会在地图右下角的空军基地建立两座核弹发射井。",
                      children: []
                    },
                    {
                      text: "打击悖论引擎的心灵支配仪充能倒计时：15分钟",
                      children: []
                    },
                    {
                      text: "摧毁四座心灵能量源后解除非核心区域的冥府守护神的心灵护盾。",
                      children: []
                    }
                  ]
                },
                {
                  type: "paragraph",
                  text: "终结"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "初始资金：$80000",
                      children: []
                    },
                    {
                      text: "移除了肃清前哨站阶段的回溯技能。",
                      children: []
                    },
                    {
                      text: "厄普西隆军反击力度最大。",
                      children: []
                    },
                    {
                      text: "南十字军和回旋镖军团进攻力度最低。",
                      children: []
                    },
                    {
                      text: "我方能获得的精英坦克支援最少。",
                      children: []
                    },
                    {
                      text: "悖论引擎会累计传送两辆超时空监狱支援玩家战斗。",
                      children: []
                    },
                    {
                      text: "防御阶段中厄普西隆军会派遣大量空中要塞伊利卡拉进攻玩家基地。",
                      children: []
                    },
                    {
                      text: "厄普西隆军初始建造的两座核弹发射井只针对玩家基地。",
                      children: []
                    },
                    {
                      text: "厄普西隆军会在地图右下角的空军基地建立三座核弹发射井。",
                      children: []
                    },
                    {
                      text: "打击悖论引擎的心灵支配仪充能倒计时：10分钟，并且玩家会收到相应的警告信息。",
                      children: []
                    },
                    {
                      text: "摧毁五座心灵能量源后解除非核心区域的冥府守护神的心灵护盾。",
                      children: []
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:A23B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Promo withershins.png",
                      caption: "本任务的预告图"
                    },
                    {
                      file: "File:MO3 Withershins Outro.png",
                      caption: "盟军在结束摧毁心灵能量源的行动后发动了时停，并派出了两名英雄进入地下一探究竟"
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
                      text: "我们掌握了更多有关这片战场的情报。无须多言了，我们必须要让超时空传送仪以双倍的效率运作起来！",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "占领玩家基地右侧的一座无线电塔可以获得一个钱箱；",
                          children: []
                        },
                        {
                          text: "在不拾取该钱箱的条件下，找到并占领地图上的其他四座无线电塔（分别位于：玩家基地下方、右侧厄普西隆军基地中央、右下角厄普西隆军空军基地的左侧和右侧）后能够获得与第一发同时存在的第二发超时空传送超级武器的使用权。",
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
                      text: "在厄普西隆基地的科技建筑群附近有4个并排放置的油桶架，将其摧毁会触发副官的一句文本“咦？他们终于学会如何妥善保管油桶了。这可真是出乎意料呀…”。这句话对应了金属盛宴中副官的一句台词。",
                      children: []
                    },
                    {
                      text: "从整体目标上来说，本任务以及之后的罪与罚毫无疑问是对2.0版本的盟军的最终任务紫色黄昏的致敬。只不过除了要摧毁心灵终结仪这一目标相同之外，其他的设计则完全是天差地别。",
                      children: [
                        {
                          text: "与当前版本不同的是，2.0版本中，苏联与厄普西隆的最终任务——亚当末日和心灵终结以及盟军的最终任务紫色黄昏一样，目标最终都是摧毁心灵终结仪。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务开头使用的背景音乐出自Frank Klepacki的曲目Militant Funk；任务中期揭示心灵终结仪时的背景音乐出自Black Ice 9的曲目The Mor'Shadan，和通天之塔的前期背景音乐一样。",
                      children: []
                    },
                    {
                      text: "若玩家的狮心王轰炸仍处于准备阶段，可以利用本关己方运输机免疫敌方伤害的特点，使用空降部队和猎犬小队代替狮心王轰炸机“贴脸”将冥府守护神摧毁，因为冥府守护神的武器最小射程高达8格，无法攻击这些被“贴脸”的单位，所以可以使用该方式解决冥府守护神。",
                      children: []
                    },
                    {
                      text: "本任务中的部分炼狱防空平台和所有防空模式的巨像是专属于AI的特殊单位，玩家无法通过心灵控制或是超时空监狱绑架的方式将它们收归己有。",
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
                      text: "如果玩家在悖论引擎抵达基地并转交指挥权前摧毁了足够数量乃至全部心灵能量源，非核心区域的冥府守护神依然不会解除心灵护盾，直到悖论引擎转交指挥权后其护盾才消失，并触发盟友的狮心王中队空袭。",
                      children: []
                    },
                    {
                      text: "可能是触发原因，在任务的第二阶段，玩家的基地车会有较小的概率无法部署。",
                      children: []
                    },
                    {
                      text: "由于路径点原因，悖论引擎在抵达第一个恶灵巢的路径点时，会有小概率不会前往下一个路径点，而是呆在原地不会有任何新动作，也不会抵达玩家基地。",
                      children: []
                    },
                    {
                      text: "悖论引擎成功抵达玩家基地时，如果其正下方有其他单位，那么它便会卡住，下一步剧情也无法触发。只要将“挡住”它的单位移走便可解决这个问题。",
                      children: []
                    },
                    {
                      text: "悖论引擎成功抵达玩家基地一段时间后，副官会提到：没有了冥府守护神， 南十字军可以更为安全地扩张自己的前线基地了。同时还会将用小地图提示玩家的基地右方。但实际上，该区域并未部署任何冥府守护神，这应该属于触发或文本上的错误。",
                      children: []
                    },
                    {
                      text: "由于结盟错误，玩家能够在瞄准悖论引擎的那座心灵支配仪附近建造建筑。",
                      children: []
                    },
                    {
                      text: "第二阶段开始时，回旋镖军团有概率不会建造建筑。",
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
                      text: "Version 3.3.6 被添加",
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
          name: "罪与罚",
          image: "File:Allied 24 Hamartia.png",
          summary: "这是转瞬即逝的机会，盟军亟待已久的终极时刻终于到来了。没有悖论引擎，盟军根本无法走到如今的地步，但是要抓住这最后的机会，还是要依靠指挥官们和众多士兵们的智慧与能力，一劳永逸地摧毁尤里的巨塔。",
          detailPage: {
            title: "罪与罚",
            url: "https://moapyr.miraheze.org/wiki/%E7%BD%AA%E4%B8%8E%E7%BD%9A"
          },
          infobox: {
            title: "罪与罚",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "逆流而上"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "现实与真实"
                  },
                  {
                    label: "平行",
                    value: "通天之塔\n天涯海角"
                  },
                  {
                    label: "之后",
                    value: "传承者"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "南极洲，厄普西隆总部"
                  },
                  {
                    label: "结果",
                    value: "决定性的厄普西隆军胜利\n盟军摧毁心灵终结仪的计划失败\n悖论引擎被击落，但坠毁前通过撞击重创了心灵终结仪\n盟军指挥官牺牲"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "同盟国联军"
                  },
                  {
                    label: null,
                    value: "厄普西隆军\n被心控的盟军部队\n被心控的苏俄与拉丁同盟部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁位于地下的最后一座心灵能量源和恶灵巢\n设法摧毁心灵终结仪"
                  },
                  {
                    label: null,
                    value: "在心灵终结仪被摧毁前摧毁所有天气控制机\n渗透并破坏悖论引擎\n摧毁悖论引擎"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "谭雅和西格弗里德（初期）\n全盟军军备\n悖论引擎\n狮心王轰炸机（后失去指挥权）\n超时空监狱"
                  },
                  {
                    label: null,
                    value: "全厄普西隆军备\n天秤\n拉恩\n恶灵摄魂师\n包含狮心王轰炸机在内的全盟军军备\n全苏俄与拉丁同盟军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman & Hanxi & Gigacore"
                  },
                  {
                    label: "触发",
                    value: "Gigacore & Ollerus"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "这是转瞬即逝的机会，盟军亟待已久的终极时刻终于到来了。没有悖论引擎，盟军根本无法走到如今的地步，但是要抓住这最后的机会，还是要依靠指挥官们和众多士兵们的智慧与能力，一劳永逸地摧毁尤里的巨塔。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动：罪与罚是同盟国联军第二幕中的第十二个任务，也是盟军在第二幕的结局任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "悖论引擎的强大实力可能令我们陷入了盲目自信的泥潭。尤里无论是在谋略还是科技上都走得比我们的预期更远。他的恶灵巢网络巨大到匪夷所思，我们必须要彻底粉碎它的核心，而且最后一座心灵能量源似乎也深埋在南极基地底层。当我们在尤里的巨塔周围坚守阵线的同时，谭雅和西格弗里德将从隧道渗透到地下将之一举拔除。我们与他们的通讯很有可能会在他们重返地面之前失效：巨塔一直在干扰我们的通讯，甚至造成了一种“我们其他的部队正从地球另一端发起联络”的错觉。在巨塔的防御瘫痪且我军之间的通讯稳定之前，我们还不能借助时间静止对厄普西隆的阵地发动协同攻击。"
                },
                {
                  type: "paragraph",
                  text: "指挥官，一切都将我们引导到了这最后的时刻。在我们与斯大林统治下的苏联奋战的时候，正是爱因斯坦的超时空技术为我们铺平了迈向胜利的道路。从那以后，我们便一直坚信操纵时间和空间便可以平息一切冲突，“世界守护者”的宝座也将无可争议地永远属于我们。我们一直以来都愚昧地认为这就是科技发展的巅峰，认为这就是令和平永存的关键，而没有考虑到有朝一日如尤里这样的不可预测的力量会登上舞台。这就是为什么尽管我们在科技进步且万众一心的情况下却依然几乎蹈于绝境。承平日久使我们忽视了前方道路上的危险，这份危险将置我们的国家乃至整个世界的自由于万劫不复；很遗憾我们无法重现过去的伟大胜利，而如今是时候来纠正我们的错误了。指挥官，你必须要在尤里的巨塔启动之前摧毁它，不惜一切代价。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一A： 找到并摧毁最后一座心灵能量源\n任务目标一B： 找到并摧毁恶灵巢核心工厂\n任务目标二： 摧毁心灵终结仪"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "尤里的巨塔已经严重受损，无论他到底在期望什么，至少暂时不会实现了。你为我们争取的时间或许会带来逆转局势的契机，更多的盟友已同我们连线。指挥官，世界绝不会忘记你今日所做的一切。",
                  attribution: "- 战场报告"
                },
                {
                  type: "paragraph",
                  text: "面对着如同潮水一般涌来的敌军，位于极点的盟军节节败退，最终退守在高地上进行反击。盟军认为，即使无法彻底摧毁巨塔，也可以借助西格弗里德提出的方法——将时间静止系统全面过载并释放时停屏障让南极点彻底与世隔绝。随着之后悖论引擎的主要武器光棱炮因为异教的渗透破坏而失去作用，盟军指挥官最终决定亲自实行西格弗里德的计划，他命令其他的将士们离舰，自己指挥悖论引擎靠近心灵终结仪来完成这一拯救世界的最后机会。但是这一次，命运之神并没有祝福盟军，在悖论引擎开启过载之前，天秤击毁了悖论引擎，包括谭雅和西格弗里德在内所有在地上奋战的盟军将士们看到了他们最不想看到的结果——悖论引擎狠狠地撞向了巨塔，随后由于巨大的冲击和惯性而被弹飞并坠毁，而他们最优秀的指挥官也在这场撞击中不幸身亡。"
                },
                {
                  type: "paragraph",
                  text: "在绝望之中，此前来自希望角的通讯成为了最后一线希望，借助成功回收的老式传送仪，西格弗里德牺牲自己换得悖论引擎残骸和包括谭雅在内的少数幸存者们前往希望角，尽管他们还不知道远方是敌是友，但他们已准备好带着所有逝者的寄托继续战斗到最后一刻..."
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
                          text: "冰洞阶段厄普西隆军刷兵速度最慢。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段厄普西隆军进攻力度最低。",
                          children: []
                        },
                        {
                          text: "遭遇战初始资金：$110,000",
                          children: []
                        },
                        {
                          text: "冰洞入口处有两个防御强化工具箱和一个攻击强化工具箱。",
                          children: []
                        },
                        {
                          text: "移除了冰洞内所有病毒狙击手和磁控坦克。",
                          children: []
                        },
                        {
                          text: "移除了冰洞内大量幻象核心。",
                          children: []
                        },
                        {
                          text: "电梯中不会刷出梦魇行者攻击玩家。",
                          children: []
                        },
                        {
                          text: "冰洞内有更多的医疗碉堡和医疗工具箱。",
                          children: []
                        },
                        {
                          text: "厄普西隆军会先后建造3座心灵支配仪。",
                          children: []
                        },
                        {
                          text: "天秤会进行一次进攻，全部击退以后天秤会在巨塔旁待命。",
                          children: []
                        },
                        {
                          text: "悖论引擎会提供四座超时空监狱支援玩家。",
                          children: []
                        },
                        {
                          text: "厄普西隆军将不会在地图中下重建前哨基地。",
                          children: []
                        },
                        {
                          text: "移除了守卫空军基地的空中要塞伊利卡拉。",
                          children: []
                        },
                        {
                          text: "悖论引擎转移到高地时无论剩余资金多少都会提供钱箱支援。",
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
                          text: "冰洞阶段厄普西隆军刷兵速度有所提升。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段厄普西隆军进攻力度有所提高。",
                          children: []
                        },
                        {
                          text: "遭遇战初始资金：$90,000",
                          children: []
                        },
                        {
                          text: "冰洞入口处有一个防御强化工具箱。",
                          children: []
                        },
                        {
                          text: "移除了冰洞内绝大多数病毒狙击手和恶灵巢入口处的磁控坦克。",
                          children: []
                        },
                        {
                          text: "冰洞内部分幻象核心会被移除",
                          children: []
                        },
                        {
                          text: "冰洞内有更多的医疗碉堡和医疗工具箱。",
                          children: []
                        },
                        {
                          text: "厄普西隆军会先后建造5座心灵支配仪。",
                          children: []
                        },
                        {
                          text: "悖论引擎会提供四座超时空监狱支援玩家。",
                          children: []
                        },
                        {
                          text: "天秤会进行两次进攻，全部击退以后天秤会在巨塔旁待命。",
                          children: []
                        },
                        {
                          text: "异教会获得更多厄普西隆支援技能。",
                          children: []
                        },
                        {
                          text: "厄普西隆空军基地的科技防御阵地开局归敌方所有。",
                          children: []
                        },
                        {
                          text: "悖论引擎转移到高地时若剩余资金大于$80,000则不提供钱箱支援。",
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
                          text: "冰洞阶段厄普西隆军刷兵速度最快。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段厄普西隆军进攻力度最大。",
                          children: []
                        },
                        {
                          text: "遭遇战初始资金：$80,000",
                          children: []
                        },
                        {
                          text: "冰洞内有病毒狙击手驻守。",
                          children: []
                        },
                        {
                          text: "冰洞内移除了部分医疗碉堡和所有医疗工具箱。",
                          children: []
                        },
                        {
                          text: "悖论引擎会提供两座超时空监狱支援玩家。",
                          children: []
                        },
                        {
                          text: "厄普西隆军会先后建造7座心灵支配仪。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段，异教会在拉恩基地下方空地拓展新的空军基地。",
                          children: []
                        },
                        {
                          text: "天秤会进行四次进攻，全部击退以后天秤会在巨塔旁待命。",
                          children: []
                        },
                        {
                          text: "厄普西隆空军基地的科技防御阵地开局归敌方所有。",
                          children: []
                        },
                        {
                          text: "异教会派遣大量毒蜥空中战舰从地图上方偷袭玩家的基地。",
                          children: []
                        },
                        {
                          text: "异教会在玩家使用超时空传送后从基地中派出四辆心灵之主进行反击。",
                          children: []
                        },
                        {
                          text: "悖论引擎转移到高地时若剩余资金大于$80,000则不提供钱箱支援。",
                          children: []
                        },
                        {
                          text: "防守高地阶段，敌军会使用狮心王轰炸机持续轰炸悖论引擎所在的高地。",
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
                      file: "File:A24B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Promo hamartia.png",
                      caption: "本任务的预告图"
                    },
                    {
                      file: "File:MO3 Hamartia The Nexus.png",
                      caption: "悖论引擎同厄普西隆的“王牌”，天秤的第一场对决"
                    },
                    {
                      file: "File:MO3 Hamartia Paradox Recharge.png",
                      caption: "悖论引擎停放在回旋镖军团的基地重新充能"
                    },
                    {
                      file: "File:MO3 Hamartia Final Rush.png",
                      caption: "悖论引擎即将前去同天秤率领的厄普西隆军进行第二次交锋"
                    },
                    {
                      file: "File:MO3 Hamartia Impacting.png",
                      caption: "在盟军指挥官的命令下，悖论引擎在坠毁前撞向了厄普西隆的巨塔"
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
                      text: "你似乎真的想把所有预备队都部署到战斗中？那我们得为你准备个其他玩意了。",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "在悖论引擎开始最后的冲锋前部署全部的后备超时空增援，就会触发上述文本并获得一次性传送油桶的支援技能。",
                          children: []
                        },
                        {
                          text: "地下区域的恶灵巢洞口附近有一片被路障封锁的隐藏区域。摧毁路障向此处深入可以发现一台早已废弃的时间机器，并获得两个强化工具箱。不过值得一提的是，西格弗里德说过他对这个机器有印象却想不起来。",
                          children: []
                        },
                        {
                          text: "用任意单位攻击心灵终结仪共计50次可以获得一次性心灵支配。",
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
                      text: "本任务的英文名称“Hamartia”源于古希腊语ἁμαρτία，后来在古希腊悲剧文学中也指代故事主人公犯下的一个改变其命运方向的致命错误。同时在新约圣经中指代的是人类思想或是性格上的自私、冷漠等一系列促成恶的根源。",
                      children: []
                    },
                    {
                      text: "本任务开头使用的背景音乐出自Frank Klepacki的曲目Machines Collide；任务最后使用的背景音乐出自World Beyond的曲目It's Happening。",
                      children: []
                    },
                    {
                      text: "本任务和通天之塔是目前全游戏中唯一一组地点和发生时间几乎同步的任务组合。也就是说，在这两个任务中，盟军指挥官和异教会同对方正面交锋。",
                      children: []
                    },
                    {
                      text: "本任务的第一阶段中，玩家扮演的角色其实是谭雅和西格弗里德本人。在逆流而上的过场阶段中，盟军指挥官被安排在地表指挥包围巨塔的正面部队，而谭雅和西格弗里德则在进入地下后被隔绝了与指挥官的联系，因此本任务开始时没有EVA的“Establishing battlefield control, standby”和“Battle control online”的播报。但是如果谭雅或者西格弗里德倒下，依旧会播报“Unit lost”和“You have lost”的EVA语音。",
                      children: []
                    },
                    {
                      text: "本任务的第一阶段中，当谭雅和西格弗里德在冰洞中前行一段时间后，冰洞会突然剧烈震动，像是发生了地震一样，所幸冰洞没有因此坍塌。根据时间线推断，这次震动对应的应该是通天之塔的开头，即天秤从恶灵运输机上降落，随后发动终结风暴重创了南十字军的基地。",
                      children: []
                    },
                    {
                      text: "和沉醉中的火车类似，本任务第一阶段中出现的火车也有直接碾毙谭雅或西格弗里德的可能性。",
                      children: []
                    },
                    {
                      text: "本任务第一阶段的设计与星际争霸2自由之翼战役中的野兽之腹有一些相似之处：都是派出一队精英突击队员深入地下断绝敌军的某种优势；都有顶着感染者前进的桥段。但不同之处也很明显：雷诺的突击队拥有各样的技能度过难关，谭雅和西格弗里德则比较依靠普通攻击；地下冰洞没有遭难的友军部队；任务的最后也没有高强度的boss战，同时也略过了逃跑阶段。",
                      children: []
                    },
                    {
                      text: "偷袭回旋镖军团的心控苏军会不断派出直升机、空降兵和装甲部队进攻直到基地建设完成为止。但在心控盟军登场之后则只会派出猎狼犬直升机和空降部队。",
                      children: []
                    },
                    {
                      text: "包括异教和心控敌军在内的所有敌军基地都可以被完全摧毁，援军也可以被不断阻挡。做到后会导致后续阶段防守压力下降，但不会有任何剧情上的影响。",
                      children: [
                        {
                          text: "心控盟军和心控苏军的机动建设车虽然是无限刷出的，且速度和耐久度都有显著提升，不过玩家仍然可以部署大量部队强行将它们拦下。而厄普西隆则完全没有机动建设车援军。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "厄普西隆核心基地中建筑物的防御力有永久的大幅提升，其建造场甚至可以吃下一发谭雅的C4而不被秒杀；同时该基地中生产的所有单位初始便是精英级，因此与他们正面交锋会更加困难，但如果玩家善用超时空监狱和捕获的心灵之主，就能收编一支强大的部队。",
                      children: []
                    },
                    {
                      text: "本任务是唯一的西格弗里德会先后呈现出驾驶“时代精神”装置和穿上超时空背包两种形态的任务。后者只在最终决战中悖论引擎向心灵终结仪冲锋时出现，他将穿上超时空背包协助战斗。如果被打倒后，由于超时空背包被摧毁，他将返回悖论引擎治疗并在一段时间后使用“时代精神”装置重返战场。",
                      children: []
                    },
                    {
                      text: "本任务是当前版本中唯一的结束后显示战场报告的画面时没有背景音乐的任务。",
                      children: []
                    },
                    {
                      text: "即使玩家通过各种手段在天秤和厄普西隆军摧毁深度充能的天气控制机前将其击退，但在天气控制机深度充能完成前的5分钟内，地图外会不间断刷出防御力大幅强化的梭鱼轰炸机或基洛夫空艇空袭天气控制机直到将其摧毁。",
                      children: [
                        {
                          text: "即使玩家使用某些方法强行使天气控制机完成了深度充能，它们也会因剧情需要一直保持在倒计时归零状态而不会真的制造出闪电风暴。",
                          children: []
                        },
                        {
                          text: "而且在所有天气控制机都被摧毁之后，玩家和友军的基地会被强制打包传送回悖论引擎，并且遭心控的盟军会从玩家的基地背后出现发动突袭。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "如果眼尖的玩家仔细观察战场的话，会发现一些渗透者成功渗透进盟军建造场的场面，这对应了通天之塔中三名渗透者需要渗透三座盟军建造场到“口袋空间”内关闭悖论引擎光棱炮的阶段。由于剧情需要，即使玩家给自己的建造场围上围墙也无法阻止这些渗透者完成任务。",
                      children: []
                    },
                    {
                      text: "在保护高地悖论引擎的阶段时，敌方会使用狮心王轰炸来袭击玩家。不过敌方AI使用该技能的瞄准处是玩家单位最大的聚集处，因此如果想减少损失，玩家可以在一个空旷的区域部署大量的单位诱导AI使用狮心王轰炸到这个区域轰炸来减少损失。",
                      children: []
                    },
                    {
                      text: "由于游戏机制问题，在本关的向高地转移的阶段中，如果玩家把右下角高地的敌军建筑清理干净后又迟迟不派悖论引擎前往右下角，则随着时间推移，高地上的金矿面积会越来越大，最后甚至会将整个高地全部铺满。这些金矿会对玩家下一阶段的进程造成极大阻碍，极端情况下会导致玩家无法用超时空起重机将任何建筑移上高地，也无法进行任何基地建设，导致过关难度陡升。若想解决这些多余的金矿，除了传送大量矿车进行采矿工作外，一个更有效率的方法是传送可以摧毁围墙的单位到高地上，并强制攻击这些金矿将其销毁。雷神炮艇与西风火炮这类具有散射能力的单位效率还会更高。",
                      children: []
                    },
                    {
                      text: "本任务中的多数AI都会使用建筑维护支援技能来维修自己的建筑，即使它们并未拥有科技建筑维护中心。这是考虑到AI不会自行维修新建造的建筑采用的权宜之计，在部分其他战役中也有出现。",
                      children: []
                    },
                    {
                      text: "在本任务最后阶段时，悖论引擎充能完毕起飞后不久，老式超时空传送仪将会被传送到高地右下角的空地上。然而如果该地点有任何单位（包括金矿）挡路，就会导致无法传送。此外，玩家还可以手动将该老式超时空传送仪摧毁甚至直接变卖。但以上情况都完全不会有剧情上的影响。",
                      children: []
                    },
                    {
                      text: "本任务最后阶段的心灵终结仪其实并非不可摧毁。本关的终结仪不仅耐久度极高，而且当血量降到一半以下时会获得极为离谱的防御力加成，以至于绝大多数攻击事实上无法造成伤害。但只要玩家在清理终结仪周围的敌军并设法控制住天秤后派遣海量特定部队持续攻击终结仪，耐心花上极长时间后就可达成“摧毁心灵终结仪”的伟业。不过即使成功摧毁心灵终结仪也不会有剧情上的影响。如果玩家继续任务流程的话，就会看到悖论引擎“撞向虚空”的滑稽场景，之后正常通关。",
                      children: [
                        {
                          text: "此外还有另一种简单的方法可以摧毁心灵终结仪，不过需要抓好时机：那就是在悖论引擎撞上心灵终结仪后，有至少一枚梭鱼轰炸机的导弹处于飞向心灵终结仪的中途，那么心灵终结仪便会被其摧毁，无论其剩余血量多少。当然这样做也不会有剧情上的影响。",
                          children: []
                        },
                        {
                          text: "但是在之前的阶段中，所有针对心灵终结仪的攻击都会被看不见的屏障挡住并产生天秤普通攻击时的爆炸，完全无法造成任何伤害。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务中天秤受到的各种减益状态时长都会减半，导致数量不多的反转士，以及其他具有伤害反转能力的单位无法无缝将她控制住。不过数量较多时仍然可以做到。",
                      children: []
                    },
                    {
                      text: "本任务中冷冻直升机不能将天秤完全冻结，只能将其大幅减速，也完全无法降低其火力。不过防御力降低的效果不受任何影响。",
                      children: []
                    },
                    {
                      text: "本任务中的冰锥与冰枪在生效前有一定延迟，因此使用它们对付天秤时可能需要一定预判。",
                      children: []
                    },
                    {
                      text: "本任务的遭遇战阶段中，天秤的出击次数是有限的，在击败她三次后她便不会继续出击。这点与通天之塔中天秤只能战斗有限时间，之后会强制返回巨塔的设定一致。",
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
                      text: "第一阶段中的部分幻象核心会错误地给谭雅和西格弗里德隐形。而各个阶段的所有幻象核心默认都是关闭的状态，直到受到攻击或者玩家的部队接近时才会启动。",
                      children: [
                        {
                          text: "终结难度下，异教用于反制玩家超时空传送的心灵之主是在其基地的右侧矿区中，本应被幻象核心覆盖的范围内直接刷出的，结合幻象核心并不启动的bug便会导致穿帮。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "第一阶段结尾时，谭雅和西格弗里德可能因被敌军挡住等原因而无法登上负责撤离的火车，导致卡关，此时只能读档或重开。",
                      children: []
                    },
                    {
                      text: "心控苏军的机动建设车可能会因为各种原因被卡住而不进行部署。",
                      children: []
                    },
                    {
                      text: "即使心控盟军入场对玩家主基地大肆进攻，但如果玩家不将悖论引擎转移到高地触发下一阶段的话，依然拥有狮心王轰炸机的指挥权，这显然不符合剧情设定。",
                      children: []
                    },
                    {
                      text: "如果玩家设法在天秤第一次突袭欧盟基地前将其打倒，天秤将不再返回巨塔前待命，也不再触发后续的出击行动。而且如果此时玩家选择让悖论引擎停在自己的基地里充能的话，引擎将不会起飞。",
                      children: []
                    },
                    {
                      text: "“碉堡将军”使用的是与欧洲联盟相同的浅蓝色。考虑到通天之塔中该指挥官使用的是深蓝色，这点可能是地图师的疏忽。",
                      children: []
                    },
                    {
                      text: "遭遇战阶段中，若部分支援技能的发动建筑到目标点的连线经过了巨塔，那么它们可能会被“吞掉”，这是它们的机制共同作用导致的。已知的例子包括墨丘利激光打击和冰枪系列技能。",
                      children: []
                    },
                    {
                      text: "由于不明原因，悖论引擎起飞后充能倒计时可能会继续，甚至消失。在守卫空军基地阶段，可以通过释放超时空援军刷新倒计时。但这也导致倒计时仅为因释放援军而延长的12秒，从而出现“速通”该阶段的滑稽现象。如果玩家提前用尽了预备队，会导致卡关，只能读档或重开。该现象基本只在普通难度出现。",
                      children: []
                    },
                    {
                      text: "在高地保护悖论引擎阶段，心控盟军会正常使用墨丘利打击和目标锁定，这在剧情上有一定的不合理性，其实这可能只是地图师的设置疏忽导致的。",
                      children: []
                    },
                    {
                      text: "由于触发失误，如果玩家在转移悖论引擎到高地阶段的话，顺便将谭雅和西格弗里德通过超时空运输或乘坐千里马运输直升机的方式一同送到高地的话。那么下一悖论引擎冲锋阶段将会有两个谭雅和两个西格弗里德。这两个西格弗里德还会一个是穿着超时空背包，另一个驾驶原本的“时代精神”装置。",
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
                      text: "Version 3.3.6 被添加",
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
      name: "苏维埃联盟",
      description: null,
      missions: [
        {
          order: 1,
          name: "暗鸦",
          image: "File:Soviet 13 TheRaven.png",
          summary: "在几个月的和平以及宁静后，苏维埃美利坚再次拉响警报，苏联相信盟军的残余部队正打算利用他们所拥有的一切反攻斯大林顿。",
          detailPage: {
            title: "暗鸦",
            url: "https://moapyr.miraheze.org/wiki/%E6%9A%97%E9%B8%A6"
          },
          infobox: {
            title: "暗鸦",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "巨龙风暴"
                  },
                  {
                    label: "下一个",
                    value: "复苏"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "征服者\n灰飞烟灭"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年9月1日"
                  },
                  {
                    label: "地点",
                    value: "苏维埃美利坚，斯大林顿"
                  },
                  {
                    label: "结果",
                    value: "决定性的厄普西隆军胜利\n厄普西隆军渔翁得利，控制了包括大部分苏俄军队和美国反抗军在内的苏维埃美利坚"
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
                  },
                  {
                    label: null,
                    value: "心灵军团"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "联络失联的基地\n抵御反抗军的进攻直到援军到达\n消灭美国反抗军"
                  },
                  {
                    label: null,
                    value: "收复被苏俄军队占领的城市\n消灭苏俄军队"
                  },
                  {
                    label: null,
                    value: "暗中观察\n控制整座城市"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量苏俄军备\n部分美国军备"
                  },
                  {
                    label: null,
                    value: "大量美国军备"
                  },
                  {
                    label: null,
                    value: "一只侦察乌鸦"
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
                    value: "Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在几个月的和平以及宁静后，苏维埃美利坚再次拉响警报，苏联相信盟军的残余部队正打算利用他们所拥有的一切反攻斯大林顿。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "临时行动: 暗鸦是苏维埃联盟第二幕中的首个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "欢迎回来，将军同志。看来你听从了我的建议，已经在荣耀的苏维埃美利坚联邦安顿下来，并成为了那里的长官之一。但即便如此，也不要掉以轻心，因为现在你有一项新的任务。在此之前，还有一个消息：最高指挥部进行的调查陷入了僵局。他们现在认为可能是叛徒尤里操纵着之前发生的一切，因此你的名字暂时从嫌疑名单上被划去，尽管他们花了相当长的一段时间才勉强得出这个结果。而且不知为何，叛徒的部队在这两年来仍然在帮助苏联来对抗反抗势力，这让他的目的更加扑朔迷离。看起来他是想让我们共同的敌人认为：他仍然与苏联是一道的。"
                },
                {
                  type: "paragraph",
                  text: "由于调查一直在进行着，而我们又要守卫战争期间征服的所有领土，我们很难将我们领土中发生的每一件事都了解清楚，甚至包括我们的祖国俄罗斯。即使是总理也开始怀疑：我们的统治无法维持太久。但目前，你必须专注于你的新任务：有消息称有大批反抗军聚集在斯大林顿附近预谋发动起义，很明显，这是由未被俘虏的美国将军卡维利主导策划的行动。当地的指挥官，库可夫和雷泽诺夫，请求你出面去查清潜在的威胁。你需要留意他们的请求，调查并镇压你遭遇到的任何敌对势力。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 完成任务过程中出现的目标"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "paragraph",
                  text: "虽然援军成功抵达，但整个斯大林顿在一瞬间就失去了所有联络，将军同志的作战系统也被中断。知道大事不妙的两位上校决定前去营救他们的同志...."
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
                          text: "反抗军的进攻力度最低。",
                          children: []
                        },
                        {
                          text: "敌方生产单位与建筑的速度变慢。",
                          children: []
                        },
                        {
                          text: "玩家会得到额外一支无畏舰小队增援。",
                          children: []
                        },
                        {
                          text: "反抗军只会建造少量海军支援其行动。",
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
                          text: "较休闲难度下反抗军的进攻力度大幅提高。",
                          children: []
                        },
                        {
                          text: "玩家会得到额外一支无畏舰小队增援。",
                          children: []
                        },
                        {
                          text: "敌方会派遣大量步兵驻守平民建筑物。",
                          children: []
                        },
                        {
                          text: "敌方会派遣工程师占领科技医院。",
                          children: []
                        },
                        {
                          text: "反抗军会建造更多海军支援其行动。",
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
                          text: "反抗军的进攻力度最大。",
                          children: []
                        },
                        {
                          text: "敌方会派遣大量步兵驻守平民建筑物。",
                          children: []
                        },
                        {
                          text: "敌方会派遣工程师占领科技医院。",
                          children: []
                        },
                        {
                          text: "敌方会派遣工程师占领科技机械维修车间。",
                          children: []
                        },
                        {
                          text: "玩家盟友生产单位与建筑的速度变慢。",
                          children: []
                        },
                        {
                          text: "反抗军会使用空降部队技能。",
                          children: []
                        },
                        {
                          text: "玩家需要与额外的一个敌方AI作战。",
                          children: []
                        },
                        {
                          text: "反抗军会建造包括航空母舰在内的大量海军支援其行动。",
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
                      file: "File:S13B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Sovietamerica.2.png",
                      caption: "预告图"
                    },
                    {
                      file: "File:The Raven v6.png",
                      caption: "2022年1月的本任务宣传图"
                    },
                    {
                      file: "File:MO3 The Raven Scout.png",
                      caption: "任务结尾出现的侦察乌鸦"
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
                      text: "这么长时间过去了，我们居然都没有注意到这面旗子？好眼力啊，同志。",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "修复地图上的六座地标性建筑可以各获得一些工具箱。",
                          children: []
                        },
                        {
                          text: "找到并摧毁地图右下角的一面混在苏维埃美利坚旗帜中间的美国旗帜可以获得一个金钱箱。",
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
                      text: "本任务和天涯海角是目前版本为止仅有的没有战后结算界面的任务。",
                      children: []
                    },
                    {
                      text: "本任务的流程可以视为红色警戒2盟军任务第六关“自由”的反向复刻。在“自由”中，玩家需指挥盟军击退苏军防守，收复五角大楼和白宫，也没有被其他势力干扰的情节；而在本关中，玩家需要指挥苏军防守美军对五角大楼和白宫的奇袭，而且还会被厄普西隆搅局。",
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
                      text: "占领任意美军基地可以获得光棱塔的建造权限，这与美国本土部队的科技设定不符。",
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
                          text: "部分苏俄旗帜被替换为新增的苏维埃美利坚旗帜，并再增加一个彩蛋",
                          children: []
                        },
                        {
                          text: "增加了使用工程师修复白宫和五角大楼的提示",
                          children: []
                        },
                        {
                          text: "现在玩家基地开局自带空军基地、含核能转换器的核子反应炉和宫殿",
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
                          text: "美化了地形并与其他华盛顿特区地图一同作了调整以使布局大致同步。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "优化了本关各所属方的颜色，现在玩家能接管的建筑在接管前也全部为红色了",
                          children: []
                        },
                        {
                          text: "大幅强化了本关的敌军AI。现在反抗军会使用和建造大量先进军备进行攻击",
                          children: []
                        },
                        {
                          text: "任务结束时会隐藏无敌超武的倒计时",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "本任务的狙击手全部替换为镇暴部队",
                              children: []
                            },
                            {
                              text: "盟军不再会去尝试修复通往白宫侧的桥梁",
                              children: []
                            },
                            {
                              text: "战斗开始后白宫基地会在白宫周围修筑铁栅栏",
                              children: []
                            },
                            {
                              text: "现在无法在白宫侧建造",
                              children: []
                            },
                            {
                              text: "解锁了磁能过载、精英预备队和台风潜艇的磁爆鱼雷",
                              children: []
                            },
                            {
                              text: "锁定了斯大林之拳和侦测塔",
                              children: []
                            },
                            {
                              text: "敌方会从五角大楼下方新增的入口进行攻击",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "修复了在取得基地控制前摧毁基地建筑出现新兵的问题",
                          children: []
                        },
                        {
                          text: "对部分建筑进行了调整",
                          children: [
                            {
                              text: "白宫侧基地现在会重建更多建筑",
                              children: []
                            },
                            {
                              text: "五角大楼旁的基地失去了建造场，也失去了重建建筑的能力",
                              children: []
                            },
                            {
                              text: "白宫外雷泽诺夫的铁幕装置不会再被交给玩家使用，而是仅为玩家提供该铁幕装置的无敌超武使用权",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "去除了占回被盟军占领的战地情报局群获得的援军",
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
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "锁定了恐怖降临和德拉库夫机动监狱",
                          children: []
                        },
                        {
                          text: "优化了五角大楼的模型",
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
                      text: "Version 3.3.0 被添加",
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
          name: "复苏",
          image: "File:Soviet 14 Awakeandalive.png",
          summary: "反对苏维埃统治的起义仍在继续，但事情发生了意想不到的变化，留给红军的机会不多了。为了力挽狂澜，两位英勇的苏军上校已抵达战场并营救他们的同志。",
          detailPage: {
            title: "复苏",
            url: "https://moapyr.miraheze.org/wiki/%E5%A4%8D%E8%8B%8F"
          },
          infobox: {
            title: "复苏",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "暗鸦"
                  },
                  {
                    label: "下一个",
                    value: "逃出生天"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "征服者"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "苏维埃美利坚，斯大林顿"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n苏联将军安全撤离\n雷泽诺夫与库可夫留下搜寻并重组该地区的苏联部队"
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
                    value: "心灵军团\n被心控的苏俄部队\n被心控的美国部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "安全撤离苏联将军"
                  },
                  {
                    label: null,
                    value: "解决苏联将军"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "苏联将军自己\n雷泽诺夫和库可夫\n其他幸存的苏联同志们\n部分愿意与苏军并肩作战的美军部队"
                  },
                  {
                    label: null,
                    value: "常规心灵军团军备\n大量苏俄&美国军备"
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
                    value: "Lovalmidas"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "反对苏维埃统治的起义仍在继续，但事情发生了意想不到的变化，留给红军的机会不多了。为了力挽狂澜，两位英勇的苏军上校已抵达战场并营救他们的同志。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "临时行动: 复苏是苏维埃联盟第二幕中的第二个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "没时间解释了，你必须活下来，逃出这座城市！"
                },
                {
                  type: "paragraph",
                  text: "两位救出你的上校也不能牺牲，他们是让你存活下来的关键。"
                },
                {
                  type: "paragraph",
                  text: "任务目标： 逃！"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "你已经安全归来，尤里无法再控制你了。尤里自我们入侵美国以来就一直在破坏我们本就不十分牢靠的统治，现在看来垮台只是一个时间问题。但无论如何，我们必须继续战斗，寻求机会重掌局势。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "在两位上校和其他同志们的营救下，将军同志安全地从斯大林顿撤离，并在苏维埃美利坚东海岸一带与接应的支援部队会合。在会合之后，将军同志从其他战友那里得知了更多可怕的情报：莫斯科已经被厄普西隆占领，罗曼诺夫总理已经牺牲。拉丁同盟在欧洲的总部以及位于非洲的行动基地也都被尽数摧毁。局势对于苏维埃联盟来说已是不容乐观，不过好在祖国没有彻底沦陷，其他各地的幸存者们都在奋勇抵抗，苏联还有反击的余地。"
                },
                {
                  type: "paragraph",
                  text: "然而紧接着将军同志就收到了一个坏消息，尤里决定要将苏联阵营内所有优秀的领导人、指挥员还有强大的战士们逐个赶尽杀绝，而他们选中的目标，便是拉丁同盟的战斗英雄——莫拉莱斯上校。莫拉莱斯现在正在里约与心灵军团周旋，但如果不快点将他撤离的话，他很有可能就和他的老战友鲍里斯一样命丧黄泉了。双方很快取得了联系，并决定就在里约当地部署部队展开营救，护送莫拉莱斯安全撤离。"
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
                          text: "初始资金: $8000",
                          children: []
                        },
                        {
                          text: "厄普西隆军的进攻力度最低。",
                          children: []
                        },
                        {
                          text: "开局追击玩家的部队数量最少。病毒狙击手小队的出发时间最慢。",
                          children: []
                        },
                        {
                          text: "移除了大量驻军与巡逻队。",
                          children: []
                        },
                        {
                          text: "第二座桥对岸的油桶会延伸至悬崖下方。",
                          children: []
                        },
                        {
                          text: "在占领小基地一段时间后，会有八名喷火工兵的增援从左侧出现。（无效）",
                          children: []
                        },
                        {
                          text: "有额外的一支增援小队。",
                          children: []
                        },
                        {
                          text: "除第一座桥下小舰队以外的所有海军与河道上的海豹突击队均会被移除。",
                          children: []
                        },
                        {
                          text: "消灭小基地内的所有敌军后，会有一波追击玩家的部队进入地图，其数量最少。",
                          children: []
                        },
                        {
                          text: "玩家在占领小基地一段时间后会获得附近的科技医院，以及揭示大量地点的视野。",
                          children: []
                        },
                        {
                          text: "地图上有更多的工具箱。",
                          children: []
                        },
                        {
                          text: "无损失情况下，抵达小基地后库可夫会评价道“这太容易了，将军同志。在夜间进攻有它的优势”。",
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
                          text: "初始资金: $5500",
                          children: []
                        },
                        {
                          text: "较休闲难度下厄普西隆军的进攻力度有所提升。",
                          children: []
                        },
                        {
                          text: "开局追击玩家的部队数量有所增加。病毒狙击手小队的出发时间有所提前。",
                          children: []
                        },
                        {
                          text: "在占领小基地一段时间后，会有六名喷火工兵的增援从左侧出现。（无效）",
                          children: []
                        },
                        {
                          text: "除了第一座桥附近的小舰队，其余所有海军与河道上的海豹突击队均会被移除。",
                          children: []
                        },
                        {
                          text: "第二座桥右上会有一支由三名新兵及一名心灵专家组成的巡逻队，桥对岸会有一架巡逻的战鹰直升机。",
                          children: []
                        },
                        {
                          text: "攻击左上角厄普西隆基地以及左下苏军基地后，对应基地的生产设施会开始生产单位。",
                          children: []
                        },
                        {
                          text: "玩家在占领小基地一段时间后会获得附近的科技医院，以及揭示大量地点的视野。",
                          children: []
                        },
                        {
                          text: "在雷达旋塔未被全部摧毁的情况下，夺回前哨站后过去很长一段时间且被探照灯发现时，或是基洛夫指挥艇前进一段路程后，敌军会出动一些防空单位。两辆额外的天火防空坦克将出现在小基地附近的防空巡逻部队中。",
                          children: []
                        },
                        {
                          text: "丢失少于六个单位的情况下，抵达小基地后雷泽诺夫会评价道“我们的部队仍然在奋战，应该可以阻挡这里的敌军”。",
                          children: []
                        },
                        {
                          text: "丢失多于六个单位的情况下，抵达小基地后雷泽诺夫会评价道“我们已经承受了太多伤亡，现在需要任何能够找到的帮手”。",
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
                          text: "初始资金: $3000",
                          children: []
                        },
                        {
                          text: "厄普西隆军进攻力度最大。",
                          children: []
                        },
                        {
                          text: "开局追击玩家的部队数量最多。病毒狙击手小队的出发时间最早。",
                          children: []
                        },
                        {
                          text: "在占领小基地一段时间后，会有四名喷火工兵的增援从左侧出现。（无效）",
                          children: []
                        },
                        {
                          text: "第二座桥右上会有一支由三名新兵及一名心灵专家组成的巡逻队，桥对岸会有一架巡逻的战鹰直升机。",
                          children: []
                        },
                        {
                          text: "桥下会有一艘巡逻的海狼炮艇。",
                          children: []
                        },
                        {
                          text: "攻击左上角厄普西隆基地以及左下苏军基地后，对应基地的生产设施会开始生产单位。",
                          children: []
                        },
                        {
                          text: "在雷达旋塔未被全部摧毁的情况下，夺回前哨站后过去很长一段时间且被探照灯发现时，或是基洛夫指挥艇前进一段路程后，敌军会出动一些防空单位。除天火坦克外，还会有两架猎狼犬直升机向小基地发动进攻。",
                          children: []
                        },
                        {
                          text: "在第二座桥附近的瞭望塔以及桥对岸的加特林机炮被摧毁后，分别会有两名火箭飞行兵开始追击玩家。",
                          children: []
                        },
                        {
                          text: "在占领小基地一段时间后，会有一辆载有病毒狙击手的斯特瑞克步兵战车进入地图，并在下方盟军兵营附近巡逻。",
                          children: []
                        },
                        {
                          text: "无损失情况下，抵达小基地后雷泽诺夫会评价道“这次危险的追击没有任何同志牺牲？向你致敬，将军同志，你拯救了我们所有人”。",
                          children: []
                        },
                        {
                          text: "丢失少于六个单位的情况下，抵达小基地后雷泽诺夫会评价道“我们失去了一些优秀的士兵，他们的牺牲不能被浪费。保卫基地！”。",
                          children: []
                        },
                        {
                          text: "丢失多于六个单位的情况下，抵达小基地后雷泽诺夫会评价道“尤里正如传闻中的那样残暴，我们必须与那些仍然可以战斗的人并肩作战”。",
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
                      file: "File:S14B.png",
                      caption: "任务的载入界面，注意崩坏的视觉效果，就好像界面出现错误或崩溃一样"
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
                      text: "你个魔鬼，居然猎杀野生动物！",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "设法杀死位于地图左上角孤立区域的一只大象可以揭示全图视野和获得载具自动修复，并触发上述语句。",
                          children: []
                        },
                        {
                          text: "摧毁地图上的四座地标建筑可以各获得一些包括医疗箱在内的工具箱。",
                          children: []
                        },
                        {
                          text: "摧毁位于地图东南部角落的任意一座酒吧或旅店建筑会导致其余四座建筑被一起摧毁，使玩家能够看到隐藏在五座建筑后的各一个钱箱。",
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
                      text: "此任务载入界面使用了一首也在任务原型、合作任务沉醉中使用过的特殊背景音乐，Sewers。",
                      children: []
                    },
                    {
                      text: "基洛夫指挥艇会在耐久度低于50%时强制起飞。",
                      children: []
                    },
                    {
                      text: "在设定上，本关的苏联一方尚不了解厄普西隆军的军备，因此雷达旋塔会被标注为“敌军建筑”；但是，在任务进行的过程中却会出现提示文本称摧毁雷达旋塔可以让敌方无法呼叫援军。",
                      children: []
                    },
                    {
                      text: "由于所属原因，雷泽诺夫和库可夫拾取医疗工具箱不会回复其他单位和建筑的生命值，其他单位拾取医疗工具箱也不会回复雷泽诺夫和库可夫的生命值，这是因为库可夫和雷泽诺夫与玩家并不是同一阵营。这种现象在其他关卡也时有发生。",
                      children: []
                    },
                    {
                      text: "虽然苏俄战争工厂中曾出现过鞭打者坦克的废案，但由于心灵部门的介入抑或是其他种种因素，本任务中将军同志并不认识新鞭打者坦克，因此它的名称也被显示为敌军载具。",
                      children: []
                    },
                    {
                      text: "可能是由于3.3.6中科技炮台被提高了0.5射程，现在前哨站内的科技炮台会主动攻击其上方的加特林机炮。若不加以干预，科技炮台很可能会将前哨站的围墙打破，进而导致加特林机炮能够攻击苏联空军基地上的狐步舞者战机，持续攻击甚至能直接拆掉空军基地。如果雷泽诺夫或库可夫离机炮一侧的围墙过近，机炮甚至可能直接将其击杀，导致任务失败。",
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
                      text: "由于关联的单元标记丢失，盟军前哨站内有关超能力部队的警告、地图左侧的喷火工兵增援及对应提示无法触发。",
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
                          text: "前哨站的机场现在无法变卖",
                          children: []
                        },
                        {
                          text: "一座不会被断电的加特林机炮现在能被正常地断电了",
                          children: []
                        },
                        {
                          text: "基洛夫指挥艇不再会在低耐久度以外的情况下强制起飞",
                          children: []
                        },
                        {
                          text: "一名闪流步兵现在会正确地为磁爆线圈充能",
                          children: []
                        },
                        {
                          text: "现在合成缸会正确使用“敌军建筑”作为本任务的名称",
                          children: []
                        },
                        {
                          text: "本关所有心灵专家的名称显示变更为超能力部队",
                          children: []
                        },
                        {
                          text: "调整了一部分区域的局部光照",
                          children: []
                        },
                        {
                          text: "疯狂伊文不再可能因玩家操作失误向基洛夫指挥舰安置炸弹",
                          children: []
                        },
                        {
                          text: "玩家抵达前哨站之前的那座布满油桶的桥梁现在用围墙挡住了入口，玩家必须借助伊文渡河来打破封锁",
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
                          text: "美化了地形并与其他华盛顿特区地图一同作了调整以使布局大致同步。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "略微调亮了本任务的光照",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "改写了对厄普西隆单位建筑的表述，因为苏军在下一个任务逃出生天才得到相关情报。",
                              children: []
                            },
                            {
                              text: "狙击手IFV变成病狙IFV，剩余的狙击手全部改为镇暴部队；五角大楼处的心灵精英替换为心灵专家",
                              children: []
                            },
                            {
                              text: "摧毁电厂现在只会让对应的防空设施停止，不会影响其他建筑",
                              children: []
                            },
                            {
                              text: "西侧战俘处与五角大楼旁美军基地处各增加两名镇暴部队",
                              children: []
                            },
                            {
                              text: "将军同志获得了对心灵控制与辐射的免疫力",
                              children: []
                            },
                            {
                              text: "左上美国基地的战俘中的捷豹坦克改为磁能坦克",
                              children: []
                            },
                            {
                              text: "摧毁敌方的雷达旋塔现在能正确停止对应增援的出现",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "现在控制对空防御建筑的基地所属分别使用不同的颜色",
                          children: []
                        },
                        {
                          text: "左上角前哨站处增加一座医疗碉堡",
                          children: []
                        },
                        {
                          text: "增加秘密彩蛋",
                          children: []
                        },
                        {
                          text: "错误地删除了一个触发左侧喷火工兵增援和针对心灵专家警告的标记",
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
                          text: "心灵信标的形象正确地以厄普西隆风格出现",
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
                          text: "将心灵控制塔替换为磁爆线圈以保证剧情上的合理性",
                          children: []
                        },
                        {
                          text: "疯狂伊文的生命值由180提升到300",
                          children: []
                        },
                        {
                          text: "狐步舞者现在可以正常建造了",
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
                          text: "修正了一个有关工具箱的bug",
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
                      text: "Version 3.3.0 被添加",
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
          name: "逃出生天",
          image: "File:Soviet 15 Existtoexit.png",
          summary: "莫拉莱斯成为了尤里暗杀部队的目标，他在里约热内卢发出求救信号，试图将他所面对的情况告知苏维埃美利坚指挥部的残部。苏联部署了有限的部队来保护他从当地撤离。",
          detailPage: {
            title: "逃出生天",
            url: "https://moapyr.miraheze.org/wiki/%E9%80%83%E5%87%BA%E7%94%9F%E5%A4%A9"
          },
          infobox: {
            title: "逃出生天",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "复苏"
                  },
                  {
                    label: "下一个",
                    value: "赴汤蹈火"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "巴西，里约热内卢"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n莫拉莱斯安全撤离\n厄普西隆的克隆缸被摧毁"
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
                    value: "心灵军团"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "撤离莫拉莱斯\n摧毁克隆缸"
                  },
                  {
                    label: null,
                    value: "刺杀莫拉莱斯\n保护克隆缸"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量拉丁同盟军备\n莫拉莱斯（后撤离）"
                  },
                  {
                    label: null,
                    value: "常规心灵军团军备\n部分缴获的拉丁同盟军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Toveena"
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
              text: "莫拉莱斯成为了尤里暗杀部队的目标，他在里约热内卢发出求救信号，试图将他所面对的情况告知苏维埃美利坚指挥部的残部。苏联部署了有限的部队来保护他从当地撤离。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 逃出生天是苏维埃联盟第二幕中的第三个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，情况万分紧急！尤里已经归来，并用他新型的强大武器进攻了我们最重要的一些战略要地。首都沦陷了，总理牺牲了，最高指挥部也毁灭了！我们反击的必要前提是快速聚集起最优秀的部队。在动荡之中，我们收到了在南美行动的莫拉莱斯的通讯，他怀疑敌军在那里建立了根据地，并进行了调查。他声称在上一次战争结束后，鲍里斯的死亡让他心神不宁，这影响到了他的行动，使得他在之前的很长时间内没有任何进展。但最终，他追踪到了里约热内卢的尤里部队。不幸的是，莫拉莱斯发现他自己已经被尤里的部队逼得走投无路，直到最近我们才收到了求救信号。尤里很有可能正在瞄准我们的领导人还有最优秀的战士，比如莫拉莱斯，想让他们与鲍里斯一道命赴黄泉。只不过这次不是偷偷下毒，而是直接动用武力绞杀。我们不能让这样的事再次发生了！"
                },
                {
                  type: "paragraph",
                  text: "我们已经派出了一支小分队解救莫拉莱斯，但看起来他们也被尤里的部队包围了。我们不得不动用我们最新的米格X喷气机和富尔顿地对空回收系统，来保证莫拉莱斯安全撤离，但首先我们需要准备好它们。在你出发之前，还需要提醒你一件事：莫拉莱斯在报告中提到，他目击到一些以当地居民为对象的奇怪实验，而这些实验涉及到了克隆缸。或许你应该在尤里给我们又一个“惊喜”之前破坏这些实验。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 保护莫拉莱斯直至撤离路线准备完成\n任务目标二： 摧毁心灵军团的所有克隆缸"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "莫拉莱斯现在已安全地抵达一个就目前而言尤里鞭长莫及的基地。在他的报告中提及，他目击到心灵军团将一名女性锁在胶囊中，我们确认这枚胶囊已经被里约热内卢的核爆炸摧毁。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "这次营救行动可谓是千钧一发，但莫拉莱斯还是安全撤离并抵达了安全的地方。而随后，负责支援的部队也将里约当地的所有克隆缸尽数销毁。在安顿妥当之后，莫拉莱斯提交了自己的战场报告：其中提到了一名关在生化罐中的女性。不过由于这个生化罐被摧毁了，苏联也无从调查更多的细节。"
                },
                {
                  type: "paragraph",
                  text: "在此之后，苏联开始整合自己的部队，大部分保有自由意识的拉丁同盟部队基本都从南美洲撤离，与其他苏联部队一同准备下一步行动。不久之后，苏联收到了有关芝加哥的情报：在第三次世界大战中芝加哥被MIDAS导弹夷为平地，但要说它彻底变成了“死城废土”也明显不恰当。显然，尤里之前隐藏了芝加哥真实情况的报告，并计划在这里修建起另一座心灵控制增幅器。为了确保位于苏维埃美利坚当地其他苏联部队的安危并重夺战场主动权，将军同志率领部队前往芝加哥废土来夺取这台心灵控制增幅器，而巧合的是，当地的一些美国反抗军也正打算抢夺这台增幅器来恢复美军对本土的控制。三方势力曾经都在芝加哥这片土地上付出了惨痛的代价，而这一次，他们将再次在这里上演一场你死我活的血战。"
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
                          text: "初始资金: $60000",
                          children: []
                        },
                        {
                          text: "心灵军团的进攻力度最低",
                          children: []
                        },
                        {
                          text: "移除了左上与右下两座心灵军团基地内的幻象核心",
                          children: []
                        },
                        {
                          text: "移除了一批驻守敌方基地的布拉提诺火箭车和火炮机车",
                          children: []
                        },
                        {
                          text: "心灵军团会从三个方向分别空投两名病毒狙击手，共计一波",
                          children: []
                        },
                        {
                          text: "右上方心灵军团部队的机动建设车将在开局15分钟后到达",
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
                          text: "初始资金: $45000",
                          children: []
                        },
                        {
                          text: "较休闲难度下心灵军团的进攻力度有所提升",
                          children: []
                        },
                        {
                          text: "每隔一段时间，厄普西隆会从三个方向分别空投两名病毒狙击手。共计两波",
                          children: []
                        },
                        {
                          text: "右上方心灵军团部队的机动建设车将在开局10分钟后到达",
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
                          text: "初始资金: $40000",
                          children: []
                        },
                        {
                          text: "心灵军团的进攻力度最高",
                          children: []
                        },
                        {
                          text: "每隔一段时间，厄普西隆会从三个方向分别空投两名病毒狙击手。共计四波",
                          children: []
                        },
                        {
                          text: "右上和左下方两处路口的共四座科技加农炮阵地初始归敌方所有",
                          children: []
                        },
                        {
                          text: "右上方心灵军团部队的机动建设车将在开局约7分钟后到达",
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
                      file: "File:S15B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission exist1.jpg",
                      caption: "预告图1"
                    },
                    {
                      file: "File:Mission exist2.jpg",
                      caption: "预告图2"
                    },
                    {
                      file: "File:Mission exist3.jpg",
                      caption: "预告图3"
                    },
                    {
                      file: "File:Mission exist4.jpg",
                      caption: "预告图4"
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
                      text: "我们进行了全城广播， 战士们的士气提高了 - 他们会更加拼命的战斗 ！",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "占领玩家基地附近的四个平民无线电塔会使玩家的单位获得永久的攻击力与防御力的20%加成。这个彩蛋是对凯恩之怒中战役第一个任务里约暴动的一个额外任务目标的致敬。"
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
                      text: "本任务的地图布局与设计可以看作是对凯恩之怒中战役第一个任务里约暴动的致敬。本地图的地形同时也基于一张遭遇战地图莫拉莱斯的避难所（Morales' Sanctuary）。",
                      children: []
                    },
                    {
                      text: "本关左上和右下的厄普西隆建造场都是假货，只有右上后来开进来的那个是真的。然而就算玩家试图去占领那座真建造场，当工程师接近时该建造场也会自毁阻止玩家占领。",
                      children: []
                    },
                    {
                      text: "在地图右上方有一艘被心控野牛运输艇，其实这个野牛运输艇正是运输机动建设车和布拉提诺火箭车的运输工具，只不过正要撤离时却正好被一名心灵精英抓了个正着。杀死心灵精英可以解放该野牛运输艇，但一只巨型乌贼将立刻前来攻击运输艇。使用破坏神载具或疯狂伊文分散巨型乌贼的注意力可以使该运输艇逃脱。",
                      children: []
                    },
                    {
                      text: "战役简报中提到的“富尔顿地对空回收系统”在现实中是由美国CIA、美国空军和美国海军使用的一套回收地面人员的系统，以开发者“小罗伯特·爱迪生·富尔顿”的名字命名。本战役中莫拉莱斯撤离时出现的红色气球，就是该套系统中辅助回收的氢气球，能将地面系统的绳索拉直，便于飞机勾住目标进而回收。",
                      children: []
                    },
                    {
                      text: "如果玩家设法在莫拉莱斯撤离前令其进入运输载具，则莫拉莱斯在撤离时仍会在载具内，但会在其退出该载具的一瞬间释放红色气球并凭空消失，尽管此时并没有米格运输机飞过。",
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
                          text: "修复了AI出兵问题以及右下的假建造场。对各级任务难度进行了调整。",
                          children: []
                        },
                        {
                          text: "左上角的敌军颜色改为深紫色，右上角敌军改为紫色",
                          children: []
                        },
                        {
                          text: "基地附近增加一个油井，替换3.3.2时增加的矿钻",
                          children: []
                        },
                        {
                          text: "莫拉莱斯的射速增加",
                          children: []
                        },
                        {
                          text: "敌方的心灵精英除右上角的一名外全部变为心灵专家",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+5000",
                          children: []
                        },
                        {
                          text: "将地图左下角的4座地狱热能塔换为科技机枪塔",
                          children: []
                        },
                        {
                          text: "地图右侧增加一座科技医院",
                          children: []
                        },
                        {
                          text: "莫拉莱斯的血量降低",
                          children: []
                        },
                        {
                          text: "锁定了烈焰炮塔和机车突袭",
                          children: []
                        },
                        {
                          text: "右上心灵军团敌军会将建筑延伸建造到玩家基地右上出口附近",
                          children: []
                        },
                        {
                          text: "莫拉莱斯撤离后，玩家会获得一支由辐射工兵和破坏者组成的步兵增援",
                          children: []
                        },
                        {
                          text: "克隆缸血量提升，无法被核弹一击摧毁",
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
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "地图上增加一座科技钻油井，玩家基地旁增加一个矿钻",
                          children: []
                        },
                        {
                          text: "莫拉莱斯撤离后，玩家会获得四艘基洛夫飞艇增援",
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
                          text: "第一阶段结束后不需要保证莫拉莱斯的存活了，因为他此时已经撤离",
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
                      text: "Version 3.3.0 被添加",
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
          name: "赴汤蹈火",
          image: "File:Soviet 16 Firewalking.png",
          summary: "尤里想要重启心灵控制增幅器项目，其中一座新的装置被部署在芝加哥无人区。苏联军队已经别无其它选择，但美国反抗军也和苏联一样计划在心灵控制增幅器启动并控制各自的占领区之前夺取它。",
          detailPage: {
            title: "赴汤蹈火",
            url: "https://moapyr.miraheze.org/wiki/%E8%B5%B4%E6%B1%A4%E8%B9%88%E7%81%AB"
          },
          infobox: {
            title: "赴汤蹈火",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "逃出生天"
                  },
                  {
                    label: "下一个",
                    value: "主宰"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "唯心主义"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "苏维埃美利坚，伊利诺伊州，芝加哥废墟"
                  },
                  {
                    label: "结果",
                    value: "决定性的苏联胜利\n拉丁同盟占领了位于芝加哥的心灵控制增幅器\n苏联暂时恢复了对美国本土的控制\n苏联重组了美洲部队，并从美国西海岸撤离"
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
                  },
                  {
                    label: null,
                    value: "心灵军团\n被心控的苏俄部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "抢在美军之前占领心灵控制增幅器以控制美国反抗军和心灵军团"
                  },
                  {
                    label: null,
                    value: "抢在苏军之前占领心灵控制增幅器以控制苏军和心灵军团"
                  },
                  {
                    label: null,
                    value: "保护心灵控制增幅器至其启动以控制美国反抗军和苏军"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量拉丁同盟军备"
                  },
                  {
                    label: null,
                    value: "大量美国军备"
                  },
                  {
                    label: null,
                    value: "大量心灵军团军备\n部分常规苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare & Sandman"
                  },
                  {
                    label: "触发",
                    value: "Sandman"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "尤里想要重启心灵控制增幅器项目，其中一座新的装置被部署在芝加哥无人区。苏联军队已经别无其它选择，但美国反抗军也和苏联一样计划在心灵控制增幅器启动并控制各自的占领区之前夺取它。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 赴汤蹈火是苏维埃联盟第二幕中的第四个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，你在里约的行动真的十分出色。我们现在已经将莫拉莱斯转移到了一个尤里鞭长莫及的安全地点。在报告中，莫拉莱斯提到他曾目睹到尤里手下的一名女性士兵被封存在研究设施内长达几周之久，而那里的众多工作人员一直在说：他们\"错过了她的期限\"，因此尤里不会对他们满意的。不幸的是，封存她的生化罐已被一枚核弹头炸毁，因此我们无法再深入调查此事。与此同时，拉丁同盟也已经从南美洲尽可能地撤离了大量的部队，显而易见，在这里坚守阵地无疑是自寻死路。"
                },
                {
                  type: "paragraph",
                  text: "你应该还记得，在第三次世界大战期间，我们在北美部署了三座心灵信标，并在芝加哥部署了一座心灵控制增幅器以增强它们的能量来控制美国的民众。但是后来那里的心灵信标和心灵控制增幅器都被美军摧毁了，也正因如此，我们朝芝加哥发射了一枚MIDAS导弹，彻底歼灭了聚集在当地的盟军，并使整座城市彻底变成了无人区，或者说，我们被告知\"结果是这样的\"。但实际上是尤里为了对我们隐藏他真正的计划而篡改了关于危险区的调查报告，而这个计划就是重建心灵控制增幅器。"
                },
                {
                  type: "paragraph",
                  text: "这台装置威胁到了我们在美国所剩无几的控制权，因此为了维持我们的统治，你需要前去占领它。不幸的是，盟军反抗军似乎也得知了尤里的骗局以及他的计划，而且也开始准备去夺取这台装置。虽然这些反抗军是一个威胁，但你的首要任务是占领那台心灵控制增幅器，确保我们的另一块重要领土不会被尤里夺取。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 肃清旧拉丁同盟基地的周围区域\n任务目标二： 占领心灵控制增幅器"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "芝加哥的心灵控制增幅器已落入我手，我们可以延迟尤里侵占美国领土的脚步，并重组军队和评估战损，以制定反击的计划。同时，随着我们丢失我们的家园，我们可能需要来自意想不到的盟友的帮助。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "芝加哥的心灵控制增幅器落入了苏联的手中，苏联借此暂时恢复了对苏维埃美利坚的控制。这次行动给苏联获得了足够的喘息空间，也同时打击了厄普西隆军在北美洲的行动。鉴于在增幅器启动之后，不少心灵军团的部队都受到了苏联控制的增幅器的影响，在苏维埃美利坚作战的心灵军团部队不得不展开自己对应的“反制措施”以阻挡苏联的反击。"
                },
                {
                  type: "paragraph",
                  text: "另一边，尽管苏联暂时在北美洲战场上取得了一定的优势，但纵观大局，苏联依旧丧失了自己大部分的领地与部队。在临时指挥部的领导人经过商议后，苏俄决定与曾经的盟友展开重新合作的计划。在初步交涉之后，苏俄先释放了一部分之前战斗中俘虏的战俘。几个星期后，双方在新加坡展开了重建共产国际的会谈。"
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
                          text: "初始资金: $65000",
                          children: []
                        },
                        {
                          text: "敌军的进攻强度最低",
                          children: []
                        },
                        {
                          text: "玩家在各阶段获得的援军数量最多",
                          children: []
                        },
                        {
                          text: "心灵控制增幅器启动时间：1小时25分钟",
                          children: []
                        },
                        {
                          text: "玩家部队登陆位置有护甲强化和升级工具箱各一个",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段，美国反抗军会向玩家基地定期空投伞兵攻击",
                          children: []
                        },
                        {
                          text: "厄普西隆主基地外围的科技航空学院和科技防御设施初始归属中立方",
                          children: []
                        },
                        {
                          text: "移除了遭遇战阶段偷袭玩家的一架搭乘海豹突击队的千里马运输直升机",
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
                          text: "初始资金: $50000",
                          children: []
                        },
                        {
                          text: "敌军的进攻强度中等",
                          children: []
                        },
                        {
                          text: "玩家在各阶段获得的援军数量中等",
                          children: []
                        },
                        {
                          text: "心灵控制增幅器启动时间：1小时20分钟",
                          children: []
                        },
                        {
                          text: "厄普西隆部队初始占有主基地外围的科技航空学院和科技防御设施",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段，美国反抗军和厄普西隆部队会向玩家基地定期空投伞兵攻击",
                          children: []
                        },
                        {
                          text: "玩家在进入右上方遭心控苏联部队占领的工业区时，会遭遇几辆搭乘厄普西隆步兵的钻地运输车突袭",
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
                          text: "初始资金: $45000",
                          children: []
                        },
                        {
                          text: "敌军的进攻强度最高",
                          children: []
                        },
                        {
                          text: "玩家在各阶段获得的援军数量最少",
                          children: []
                        },
                        {
                          text: "心灵控制增幅器启动时间：1小时10分钟",
                          children: []
                        },
                        {
                          text: "厄普西隆部队初始占有主基地外围的科技航空学院和科技防御设施",
                          children: []
                        },
                        {
                          text: "在遭遇战阶段，美国反抗军、厄普西隆部队和被心控的苏联部队都会向玩家基地定期空投伞兵攻击",
                          children: []
                        },
                        {
                          text: "玩家在进入右上方遭心控苏联部队占领的工业区时，会遭遇几辆搭乘厄普西隆步兵的钻地运输车突袭",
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
                      file: "File:S16B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:MO3 Firewalking Opening Battle.png",
                      caption: "美国部队正与心灵军团部队交战"
                    },
                    {
                      file: "File:MO3 Firewalking US Base.png",
                      caption: "美国反抗军在前苏俄基地旧址建立的基地一角"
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
                          text: "占领美国基地并生产一架千里马运输直升机，载一名工程师前往地图右侧断桥处并占领那里的摄影车；",
                          children: []
                        },
                        {
                          text: "将摄影车载入直升机内并带它前往地图右下角登陆点附近的一座小岛上，可以获得工具箱和额外增援。",
                          children: [
                            {
                              text: "然而，由于该平民摄影车无法进入千里马运输直升机，本任务的彩蛋内容目前无法完成。",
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
              title: "BUG汇总",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "由于未知原因，非休闲难度下偷袭玩家的千里马运输直升机在卸载步兵后一定不会返回。",
                      children: []
                    },
                    {
                      text: "由于疏忽，本任务的彩蛋事件目前无法完成。具体见地图彩蛋部分。",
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
                          text: "初始音乐变为Magnafried。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "对地图上的建筑进行了调整",
                          children: []
                        },
                        {
                          text: "移除了部分物件以减少寻路问题",
                          children: []
                        },
                        {
                          text: "倒计时开始时增加了警告音效",
                          children: []
                        },
                        {
                          text: "去除了MCV到来时的视角跟踪",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行调整",
                          children: [
                            {
                              text: "如果玩家的MCV被摧毁，则直接宣告任务失败",
                              children: []
                            },
                            {
                              text: "增加了一些永久的小型辐射区域",
                              children: []
                            },
                            {
                              text: "一支火炮机车增援改为4名破坏者增援，且玩家在建造战地情报局和雷达站后还能直接得到一辆德拉库夫增援",
                              children: []
                            },
                            {
                              text: "移除了雷达干扰器，美国反抗军没有这项科技",
                              children: []
                            },
                            {
                              text: "大部分敌方的心灵精英变为心灵专家，只保留了2名心灵精英",
                              children: []
                            },
                            {
                              text: "PC增加并解锁了停机坪，并放置了幻象核心",
                              children: []
                            },
                            {
                              text: "锁定了烈焰炮塔和机车突袭",
                              children: []
                            },
                            {
                              text: "美军会重建部分建筑物",
                              children: []
                            },
                            {
                              text: "增加一个心控苏俄哨站并移除了对应的扩张前哨站，会出T1和T2单位进攻玩家",
                              children: []
                            },
                            {
                              text: "本关核弹不再能建造，而是像苏15那样由触发给一枚",
                              children: []
                            },
                            {
                              text: "增幅器现在不再无敌，如果被摧毁则任务失败",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "调整了初始资金，休闲难度下-5000，中等和终结难度下-15000",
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
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "增加了更多前来摧毁废弃核子反应炉的风暴之子战机",
                          children: []
                        },
                        {
                          text: "清理了旧拉丁同盟基地的杂物",
                          children: []
                        },
                        {
                          text: "占领美国基地能正确得到斗牛犬坦克和风暴之子战机，而不是骑士坦克和鹞式战机",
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
                          text: "锁定/删除了掠夺者坦克和冷冻直升机以保证剧情上的合理性",
                          children: []
                        },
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
                      text: "Version 3.3.0 被添加",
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
          name: "主宰",
          image: "File:Soviet 17 Juggernaut.png",
          summary: "苏俄接受了中国政府的提议——将他们的军队联合起来，在欧亚大陆对抗尤里的军队，以此来实现两国关系重新正常化。会议在新加坡举行，但心灵军团的军队悄然出现在附近并准备发动攻击。",
          detailPage: {
            title: "主宰",
            url: "https://moapyr.miraheze.org/wiki/%E4%B8%BB%E5%AE%B0"
          },
          infobox: {
            title: "主宰",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "赴汤蹈火"
                  },
                  {
                    label: "下一个",
                    value: "心血结晶"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "杂音"
                  },
                  {
                    label: "平行",
                    value: "钢骨"
                  },
                  {
                    label: "之后",
                    value: "隐喻"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年，占领芝加哥的心灵控制增幅器的几周后"
                  },
                  {
                    label: "地点",
                    value: "新加坡"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n成功保卫新加坡国会，确保参加谈判的各方领导人的安全\n谈判失败，双方没能达成一致"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n中国"
                  },
                  {
                    label: null,
                    value: "心灵军团\n被心控的太平洋阵线部队\n被心控的苏俄部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "保护新加坡国会"
                  },
                  {
                    label: null,
                    value: "阻止会议进行"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量苏俄军备\n大量中国军备\n部分拉丁同盟军备\n莫拉莱斯\n沃尔科夫和契特卡伊"
                  },
                  {
                    label: null,
                    value: "大量心灵军团&太平洋阵线&苏俄军备\n拉恩"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman"
                  },
                  {
                    label: "触发",
                    value: "Sandman"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "苏俄接受了中国政府的提议——将他们的军队联合起来，在欧亚大陆对抗尤里的军队，以此来实现两国关系重新正常化。会议在新加坡举行，但心灵军团的军队悄然出现在附近并准备发动攻击。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 主宰是苏维埃联盟第二幕中的第五个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，也许命运有时候就是这么滑稽，由于你和最高指挥部一向不和，你最终选择在美国落脚，而没有在最高指挥部中获得一席之地，然而这也无意中挽救了你的性命，你现在成为了我们指挥部中的重要成员之一。值此生死关头，我们必须要采取非常措施。在罗曼诺夫总理身亡后，我们在世界各地的军队几乎都是损失惨重，而尤里的军队仍在尽可能多地控制着我们的部队。我们没有任何选择，只能与中国重新结盟，把他们过去的背叛放在一边，毕竟到目前为止，他们在尤里的一系列行动中受影响最小。我们目前处于困境，因此即使这个联盟可能只是暂时的，我们还是必须把所有的分歧抛在脑后，一同对抗我们共同的敌人。"
                },
                {
                  type: "paragraph",
                  text: "在与中国人进行初步交涉后。我们决定在新加坡的中立地区举行这场谈判。为了促成联盟，我们已经释放了一部分中国战俘，同时共享我们的技术研究和情报。与之相对的，我们希望他们也会交换一部分技术。而你，同志，被安排负责新加坡国会的防卫工作。很遗憾，我们不得不寻求中国人的帮助，但为了确保我们的生存，这至关重要。"
                },
                {
                  type: "paragraph",
                  text: "情报显示，在我们和中国人交涉时，尤里的军队已经开始向新加坡集结。在中国军队封锁这座城市所有的出入口时，你的部队将被部署在新加坡国会附近。援军也正在赶来，莫拉莱斯、沃尔科夫和契特卡伊会在不久后前来增援。不惜一切代价保护国会！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 建造基地并准备防御\n任务目标二： 保护新加坡国会"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我很抱歉打断你获得胜利的喜悦，同志。尽管你尽了最大努力去保护国会，但由于中国提出的条件过于苛刻，我们最终没能达成一致。雪上加霜的是，雷泽诺夫和库可夫发现了一些令人担忧的东西。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "苏维埃的联合部队展现出了无比惊人的战斗力，心灵军团使出了浑身解数也终究没能够摧毁国会，而随着其他援军的抵达，心灵军团的进攻最终被击退，确保了各方领导人的安全，战斗也终于结束了。"
                },
                {
                  type: "paragraph",
                  text: "遗憾的是，尽管在战场上各方部队表现出了强大的勇气与决心，十分默契共同御敌。谈判桌上却并没有那么顺利，因为科技分享与领地控制权等因素影响，双方一直无法达成一致，最终导致了谈判的失败，这次试图重新联合的行动终究没有按照苏俄预想的一般进行下去。不过，借着这次接触的机会，双方的关系至少有了些许缓和，也算是在名义上使得共产国际的成员们齐聚一堂。苏俄也认为谈判虽然没能成功，但当前状况下也不该再与中国爆发全面的冲突了。"
                },
                {
                  type: "paragraph",
                  text: "然而与此同时，雷泽诺夫与库可夫却带来了一个坏消息：两位上校原本是在中国边境一带调查心灵军团对中国的渗透踪迹，但没想到却借此机会查到了一个位于新疆的秘密研究基地。而这座基地中研发的新科技使得本来就对谈判失败心怀芥蒂的苏俄对中国有了更深的不满和猜忌。借此机会，将军同志很快与两位上校会合，并率领一支突击队前往新疆展开调查。"
                },
                {
                  type: "paragraph",
                  text: "另一方面，尤里一直认为中国将会是自己征服世界的道路上最大的阻碍，由于这次行动失败，尤里更清楚地意识到了这一点。随着各方势力都在用不同的方式来抵抗尤里的进攻，尤里也决定要设法削弱这条红色巨龙的力量。因此，他命令拉恩和一支行动小队前往中国位于莱特湾的海军基地进行渗透行动，并借此调查中国的情报。"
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
                          text: "初始资金: $90000",
                          children: []
                        },
                        {
                          text: "厄普西隆军进攻倒计时：19分钟50秒",
                          children: []
                        },
                        {
                          text: "厄普西隆军进攻力度最低，我方获得援军最多。",
                          children: []
                        },
                        {
                          text: "距玩家基地较近的部分科技建筑初始由玩家占有。",
                          children: []
                        },
                        {
                          text: "国会门前的两名动员兵与两辆麒麟坦克归玩家指挥。",
                          children: []
                        },
                        {
                          text: "摧毁国会附近的两个广告牌会分别产生一个金钱工具箱和一个升级工具箱。",
                          children: []
                        },
                        {
                          text: "移除了从侧面偷袭国会的两艘基洛夫飞艇。",
                          children: []
                        },
                        {
                          text: "没有延迟解锁猎狼犬直升机事件。",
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
                          text: "初始资金: $65000",
                          children: []
                        },
                        {
                          text: "厄普西隆军进攻倒计时：18分钟20秒",
                          children: []
                        },
                        {
                          text: "较休闲难度下厄普西隆军进攻力度大幅提高，我方获得援军有所减少。",
                          children: []
                        },
                        {
                          text: "摧毁国会附近的两个广告牌会分别产生一个金钱工具箱和一个升级工具箱。",
                          children: []
                        },
                        {
                          text: "建造战争工厂和宫殿后猎狼犬直升机的解锁会被延迟。",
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
                          text: "初始资金: $60000",
                          children: []
                        },
                        {
                          text: "厄普西隆军进攻倒计时：17分钟40秒",
                          children: []
                        },
                        {
                          text: "厄普西隆军进攻力度最高，我方获得援军最少。",
                          children: []
                        },
                        {
                          text: "较普通难度下在建造战争工厂和宫殿后猎狼犬直升机解锁的延迟时间更长。",
                          children: []
                        },
                        {
                          text: "厄普西隆军会使用伞兵、动能屏障、治疗剂和速成方尖碑技能。",
                          children: []
                        },
                        {
                          text: "敌方所有单位拥有科技医院的自我治疗和科技机械维修车间的自我修复。",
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
                      file: "File:S17B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission juggernaut1.jpg",
                      caption: "预告图1"
                    },
                    {
                      file: "File:Mission juggernaut2.jpg",
                      caption: "预告图2"
                    },
                    {
                      file: "File:Mission juggernaut3.jpg",
                      caption: "预告图3，实际上过了很多个版本都没人发现这是官方对彩蛋的暗示"
                    },
                    {
                      file: "File:Mission juggernaut4.jpg",
                      caption: "预告图4"
                    },
                    {
                      file: "File:Mission juggernaut5.jpg",
                      caption: "预告图5"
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
                          text: "地图上有一座免疫伤害的平民建筑（见相关图片）。如果玩家摧毁它周围所有深色的沙滩小屋，玩家会获得一名半机械特种兵。这个半机械特种兵与剧情毫无关系。",
                          children: []
                        },
                        {
                          text: "杀死位于该平民建筑附近的两座独立的小岛上的鳄鱼可以在它们附近产生金钱工具箱。",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "quote",
                      text: "啥？你该不会认为这种火炮能把尤里的战舰送进地狱吧？",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "地图中部有一座大炮建筑。接近它能触发一句隐藏任务文本并获得升级工具箱。",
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
                  type: "quote",
                  text: "我们对尤里袭击新加坡的行动的成功反击，已经证明了我们与中国重建的共产国际的力量。让我们团结一心，粉碎尤里的叛乱，夺回我们的家园。叛徒的死期指日可待了！",
                  attribution: "- 3.3.5版本以前的战后报告"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "在3.3.5版本之前，此任务以中俄谈判成功并重建联盟结束。然而讽刺的是，这个试图重组的脆弱联盟即使成功了，也照样没有持续超过两个任务的长度（主宰 → 杂音/钢骨）。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本之前，敌人的进攻部队中只有心灵军团和被控制的苏俄部队，且苏俄傀儡部队中使用的基本上都是苏联阵营通用装备而没有太多苏俄独有单位。考虑到新加坡所处的地理位置以及剧情设定，在3.3.5版本翻新过程中敌方阵容加入了太平洋阵线的傀儡部队，而苏俄傀儡部队也开始大量使用闪流步兵、磁能巡航坦克以及飞毛腿导弹发射车等苏俄独有军备。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本之前，从地图右侧偷袭国会的基洛夫飞艇只有一艘，但是出场时没有任何警告。",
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
                      text: "本任务的英文名“Juggernaut”原意指“不可抗拒的强大力量”。这一用法起源于19世纪中叶，由梵文“Jagannath”改写而来，而这一词原本是婆罗门教-印度教最重要的神祇之一“黑天神”（又译为“奎师那”，印度教中认为其是主神毗湿奴或那罗延的化身）的头衔，意为“世界之主”。",
                      children: [
                        {
                          text: "同时，Juggernaut也是漫威系列登场的超级反派“红坦克”的名字。在电脑游戏《DOTA2》中，名为“Juggernaut”的英雄在国服中也被翻译为“主宰”。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务与尤里的复仇中盟军第六个任务万圣节有相似之处，二者都要求玩家保护一座进行国际谈判的重要会议场所。不同的是，万圣节中从始至终只有玩家一方在进行防守，而本任务中玩家有多处中国前哨站协助防御；万圣节中玩家只需防守来自北部的进攻，而本任务中玩家则要应对敌方来自多方向的包围。",
                      children: []
                    }
                  ]
                },
                {
                  type: "quote",
                  text: "不要攻击市民！我们是来为和平谈判的，不要引起另一场战争！",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "强制攻击平民将会触发以上语句。",
                      children: []
                    },
                    {
                      text: "除了较高难度下的延迟解锁外，本任务中的猎狼犬直升机的建造时间还比遭遇战中长25%，这同样是为了防止玩家过度依靠一种单位挂机通关的手段。",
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
                      text: "由于地图师的疏忽，敌方的长剑步兵装甲会不合常理地装载河童悬浮坦克。",
                      children: []
                    },
                    {
                      text: "如果玩家设法将鼠标指针长时间悬停在从地图外飞来的中国狐步舞者战机上，显示的名字会是风暴之子战机。",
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
                          text: "强制攻击平民将触发一条提示语句",
                          children: []
                        },
                        {
                          text: "玩家生产的基洛夫飞艇现在为标准飞行速度，不再和敌军的慢速版一致",
                          children: []
                        },
                        {
                          text: "简报和战场报告的内容有少量改写",
                          children: []
                        },
                        {
                          text: "取消了辐射工兵不能部署的限制",
                          children: []
                        },
                        {
                          text: "玩家的初始部队中增加数辆九头蛇炮和坦克歼击车",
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
                          text: "对建筑进行了调整，对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "增加了任务所处时间的提示",
                          children: []
                        },
                        {
                          text: "玩家的狐步舞者改回了正常的视野和载弹量",
                          children: []
                        },
                        {
                          text: "重新安排了一部分敌军的构成，现在他们会使用遭心控的太平洋阵线单位和真正的苏俄专属单位",
                          children: []
                        },
                        {
                          text: "去除了莫拉莱斯到来时的视角切换",
                          children: []
                        },
                        {
                          text: "任务完成后国会会被覆盖上铁幕，不再有被意外摧毁的可能",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+5000，中等和终结难度下-5000",
                          children: []
                        },
                        {
                          text: "玩家现在能训练旋翼飞行兵",
                          children: []
                        },
                        {
                          text: "玩家可以攻击敌方派出的无畏导弹舰了，新代替它们一部分的航母也是",
                          children: []
                        },
                        {
                          text: "移除了全局生产加速（现在由玩家建筑加速取代）",
                          children: []
                        },
                        {
                          text: "锁定了斯大林之拳",
                          children: []
                        },
                        {
                          text: "拉恩会发动一次进攻",
                          children: []
                        },
                        {
                          text: "玩家初始拥有的天启坦克由3辆减为2辆",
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
                          text: "中国和苏俄的破坏神载具全部都替换为了犰狳载具",
                          children: []
                        },
                        {
                          text: "莫拉莱斯的生命值由360提升到400",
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
                          text: "契特卡伊的生命值增加到700，沃尔科夫的生命值增加到800，莫拉莱斯的生命值增加到360",
                          children: []
                        },
                        {
                          text: "调整了任务完成界面的平均通关时间",
                          children: []
                        },
                        {
                          text: "现在玩家能在国会附近建造建筑物了",
                          children: []
                        },
                        {
                          text: "调整了初始资金：由70000/65000/60000改为85000/70000/65000",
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
                          text: "略微调整了任务光照",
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
                          text: "移除了天启坦克和斯大林之拳增援",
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
                      text: "Version 3.3.0 被添加",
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
          name: "心血结晶",
          image: "File:Soviet 18 Heartwork.png",
          summary: "新获得的情报指出了一座研究设施的存在，中国正在参照重生英雄沃尔科夫的身体框架研究一种新武器，这对与尤里作战的计划产生了威胁，苏俄已渗透到这个设施附近并派遣部队进行调查。",
          detailPage: {
            title: "心血结晶",
            url: "https://moapyr.miraheze.org/wiki/%E5%BF%83%E8%A1%80%E7%BB%93%E6%99%B6"
          },
          infobox: {
            title: "心血结晶",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "主宰"
                  },
                  {
                    label: "下一个",
                    value: "力量嗜欲"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "钢骨"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "中国，新疆"
                  },
                  {
                    label: "结果",
                    value: "苏俄胜利\n摧毁了中国的半机械研究设施"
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
                    value: "中国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "调查中国部队的活动\n摧毁所有纳米离心机、半机械人先驱和其它原型机"
                  },
                  {
                    label: null,
                    value: "保护纳米离心机、半机械人先驱和其它原型机并击退苏俄部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "库可夫和雷泽诺夫\n包括辐射根除者和火炮机车在内的苏联步兵\n麒麟坦克和犰狳载具等窃取的中国载具\n布拉提诺火箭车\n磁能巡航坦克\n维修无人机\n德拉库夫机动监狱"
                  },
                  {
                    label: null,
                    value: "大量中国军备\n重装部队\n半机械人先驱\n半机械人原型"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman & Terumasa"
                  },
                  {
                    label: "触发",
                    value: "Sandman"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "新获得的情报指出了一座研究设施的存在，中国正在参照重生英雄沃尔科夫的身体框架研究一种新武器，这对与尤里作战的计划产生了威胁，苏俄已渗透到这个设施附近并派遣部队进行调查。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 心血结晶是苏维埃联盟第二幕中的第六个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尽管你竭尽全力去保护新加坡国会，但我的朋友，事态可能并没有往我们所期望的方向发展。不仅我们在新加坡的谈判失败了，位于芝加哥的心灵控制增幅器也终被摧毁，而雷泽诺夫和库可夫也给我们带来了坏消息：在追捕尤里的过程中，他们追查到了一座位于新疆的秘密武器设施，这座设施正在生产基于中国对沃尔科夫和契特卡伊的研究而诞生的新技术的新式武器，而这些技术并没有在谈判中被公开。有证据表明，该计划已经开展了一段时间，也许早在他们的科学家云茹于滨海边疆区的战斗中成功控制住了我们的半机械英雄时就开始进行了。事实上，他们可能早已达到了大量生产新式武器的程度，而这些新式武器本可以在新加坡防卫战期间被部署并投入使用。如果他们这么做了，在那时你也不会遭受如此惨重的损失。"
                },
                {
                  type: "paragraph",
                  text: "这些情报表明了两件事：首先，他们压根就没打算推诚不饰的与我们分享他们的先进科技，其次，更糟的是，中国一直以来都把我们视为主要敌人，在假意与我们并肩作战对抗尤里的同时，他们也在准备通过在边境附近生产新武器来挑战我们。而且谁也不知道，如果我们最终能够击败尤里的话，他们是否会趁我们稳定局势之前再次袭击我们，进而登上共产国际的新领袖的宝座呢？最糟糕的情况就是：即使我们收复了领土，也会在第二次巨龙风暴下再次失去它。一支小规模突击部队将被派往这片区域，窃取中国的研究。在此之后，再将关于研究设施的一切痕迹以及这些原型机彻底销毁！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁第一座中国离心机\n任务目标二： 渗透原子核心以定位剩余的离心机\n任务目标三： 摧毁剩余的离心机"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "中国组建半机械人军队的愿望即使没有被完全阻止，也将会被推迟，这正是我们所期望的。多亏了雷泽诺夫和库可夫，我们获取了研究复合基地里的资料，我们得到了一个对抗尤里的可行方法。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "这场行动的成功使得苏俄获得了“半机械人先驱”这种半机械步兵的设计资料，同时随着这些设施的摧毁，中国研发自己的半机械人武器的计划也就此落空了。苏联借助这些设施内的资料也因此想到了一个对抗尤里的方法。"
                },
                {
                  type: "paragraph",
                  text: "不久之后，苏俄发现中国的太平洋舰队朝着斐济群岛的方向全军开拔，而大部分位于北美洲的苏联部队也在美国重新被厄普西隆军掌控之前成功逃离了美洲大陆。苏联虽然已经获得了一定的数据，但这还远远不够，要想对抗尤里，就需要设法获得更多中国的新式科技，因此他们接下来决定对位于上海的军事司令部展开行动。然而苏俄也不想因为这件事导致与中国的关系再次恶化到全面开战那样的状态，因此，苏联决定将自己的部队涂装全部改为紫色，伪装成“被心灵控制的苏联部队”向上海发起攻击..."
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
                          text: "移除了大量中国驻军和防御建筑。",
                          children: []
                        },
                        {
                          text: "随着时间流逝，光照会变得越来越暗。最低亮度在游戏内时间的五十分钟后达到。",
                          children: []
                        },
                        {
                          text: "第一座纳米离心机左侧的杂物堆中有一个医疗工具箱。",
                          children: []
                        },
                        {
                          text: "地图上有更多医疗工具箱。",
                          children: []
                        },
                        {
                          text: "开局不久会有一支额外的由三辆麒麟坦克组成的增援部队。",
                          children: []
                        },
                        {
                          text: "第一座纳米离心机附近的四辆麒麟坦克与破坏者前进道路上的两只军犬会被移除。",
                          children: []
                        },
                        {
                          text: "原子核心附近的一只军犬会被移除。",
                          children: []
                        },
                        {
                          text: "渗透原子核心后，会有一架额外的维修无人机的增援。",
                          children: []
                        },
                        {
                          text: "当破坏者接近时，第一座纳米离心机右侧的视野会被揭示出来。",
                          children: []
                        },
                        {
                          text: "玩家拥有侦察机技能。",
                          children: []
                        },
                        {
                          text: "增加一支额外的布拉提诺火箭车增援。",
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
                          text: "较休闲难度下移除了更少的中国驻军和防御建筑。",
                          children: []
                        },
                        {
                          text: "最低亮度在游戏内时间的五十分钟后达到。",
                          children: []
                        },
                        {
                          text: "地图中会有额外的四个医疗工具箱。",
                          children: []
                        },
                        {
                          text: "开局不久会有一支额外的由三辆麒麟坦克组成的增援部队。",
                          children: []
                        },
                        {
                          text: "原子核心附近的一只军犬会被移除。",
                          children: []
                        },
                        {
                          text: "渗透原子核心后，会有一架额外的维修无人机的增援。",
                          children: []
                        },
                        {
                          text: "原子核心附近会额外有一名巡逻的动员兵和一只巡逻的军犬。",
                          children: []
                        },
                        {
                          text: "玩家接近左下角的纳米离心机时，中国会在附近额外空投一支伞兵部队。",
                          children: []
                        },
                        {
                          text: "玩家前往左上角的纳米离心机的路程中，有一枚无法侦测到的EMP地雷。",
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
                          text: "地图上中国驻军和防御战建筑最多。",
                          children: []
                        },
                        {
                          text: "在游戏内的六十分钟后，光照会变得更暗一些。",
                          children: []
                        },
                        {
                          text: "不为玩家提供磁能过载技能。",
                          children: []
                        },
                        {
                          text: "原子核心附近会额外有一名巡逻的动员兵和一只巡逻的军犬。",
                          children: []
                        },
                        {
                          text: "敌军会在玩家渗透原子核心后建造电磁脉冲控制站。",
                          children: []
                        },
                        {
                          text: "玩家接近左下角的纳米离心机时，中国会在附近额外空投一支伞兵部队。",
                          children: []
                        },
                        {
                          text: "玩家前往左上角的纳米离心机的路程中，有一枚无法侦测到的EMP地雷。",
                          children: []
                        },
                        {
                          text: "地图中某些地方会有防卫的蜻蜓无人机。",
                          children: []
                        },
                        {
                          text: "任务后期需要摧毁的三座纳米离心机附近有辐射根除者守卫。",
                          children: []
                        },
                        {
                          text: "敌军步兵拥有自我回血且敌方载具拥有自我修复效果。",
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
                      file: "File:S18B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:China heartwork.png",
                      caption: "预告图1。图中的工业工厂现被纳米离心机替换"
                    },
                    {
                      file: "File:Acttwocontinues reznovkrukov.png",
                      caption: "预告图2"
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
                          text: "地图上有两座废弃的前哨站。找到这两处前哨站后可以获得那里的载具的使用权。",
                          children: []
                        },
                        {
                          text: "西南方纳米离心机所在位置附近的雷达球旁有两名工程师。玩家可以使用德拉库夫机动监狱绑架他们，同时地图中会生成两个钱箱，一处在地图右侧中部的高地，另一处在地图右下角哨站右侧的高地。这将允许玩家占领地图右上方的中国基地并量产部队。",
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
                      text: "在任务开发阶段，此任务的主要目标曾是工业工厂，因为当时焚风反抗军还未出现在游戏中。之后当焚风反抗军被加入游戏后，任务目标改为纳米离心机。",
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
                      text: "地图上侧的一排巨石并没有完全起到阻挡单位通过的作用，单位可以从巨石的左侧一格缝隙绕过阻挡。",
                      children: []
                    },
                    {
                      text: "若玩家设法在地图扩展前揭示了半机械人原型所在区域的黑幕，可以将散射模式的布拉提诺火箭车派至第一座离心机区域的部分悬崖角落处攻击半机械人原型周围的围墙，让溅射的火箭弹对他造成损伤，持续的溅射甚至可以将他杀死。提前杀死半机械人原型后将无法触发他逃跑的事件，使任务无法继续进行。",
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
                          text: "大幅美化了地形",
                          children: []
                        },
                        {
                          text: "剩余两支通过空降部署的增援现在从地面道路出现，并有加强",
                          children: []
                        },
                        {
                          text: "接近第一座离心机时，惊叹的动员兵将出现对话气泡并回到离心机附近。提前杀死该动员兵将不发生此事件",
                          children: []
                        },
                        {
                          text: "地图上增加两辆未运转状态的旧M.A.D.坦克（仅剧情作用）",
                          children: []
                        },
                        {
                          text: "现在用德拉库夫抓捕工程师被视为彩蛋，且在抓捕工程师后地图右侧两个区域会出现钱箱，并调整了一些CN基地建筑的科技限制",
                          children: []
                        },
                        {
                          text: "地图左上角增加两个油井，占领油井是获得CN基地后维持资金来源的另一个方法",
                          children: []
                        },
                        {
                          text: "地图西侧增加一条直接通往中部离心机的道路，有巨石阻挡",
                          children: []
                        },
                        {
                          text: "玩家现在在任何难度下都可以使用放射装甲贝塔技能",
                          children: []
                        },
                        {
                          text: "终结难度下，敌军会在玩家渗透原子核心后建造电磁脉冲控制站",
                          children: []
                        },
                        {
                          text: "终结难度下，后三座纳米离心机附近有根除者守卫",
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
                          text: "地图上的一些树变为针叶树和枯树，并略微改动了部分区域的地形。对任务各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行调整",
                          children: [
                            {
                              text: "增加了保险措施以应对长枪和卡玛兹提前被击杀的情况",
                              children: []
                            },
                            {
                              text: "破坏者不再能渗透除原子核心和电厂外的其他建筑",
                              children: []
                            },
                            {
                              text: "一些玩家小队中的部分单位改为火炮机车",
                              children: []
                            },
                            {
                              text: "长枪战士逃跑时出现的中国援军中的破坏神更正为犰狳载具",
                              children: []
                            },
                            {
                              text: "玩家的辐射工兵被替换为根除者",
                              children: []
                            },
                            {
                              text: "玩家会得到德拉库夫增援，但无法逮捕半机械人",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "玩家除布拉提诺外的载具速度全部提升至6",
                          children: []
                        },
                        {
                          text: "军犬的移动速度减慢，只会影响敌方",
                          children: []
                        },
                        {
                          text: "本关敌方只有在所有电厂被摧毁的情况下才会断电",
                          children: []
                        },
                        {
                          text: "调整了秘密彩蛋",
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
                      text: "Version 3.3.1 被添加",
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
          name: "力量嗜欲",
          image: "File:Soviet 19 Powerhunger.png",
          summary: "在一系列意想不到的转折后，苏联认为他们需要大量的机械化武器和先进的EMP技术来反击尤里。为了获得它们，苏俄决定假装被尤里心灵控制，并攻占位于上海的中国军事复合基地。",
          detailPage: {
            title: "力量嗜欲",
            url: "https://moapyr.miraheze.org/wiki/%E5%8A%9B%E9%87%8F%E5%97%9C%E6%AC%B2"
          },
          infobox: {
            title: "力量嗜欲",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "心血结晶"
                  },
                  {
                    label: "下一个",
                    value: "惧之路"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "血舞"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "中国，上海"
                  },
                  {
                    label: "结果",
                    value: "苏俄和拉丁同盟胜利\n夺得了中国的部分先进科技\n获悉了云茹基地的具体位置"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃俄罗斯\n拉丁同盟"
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
                    value: "获取中国先进科技的相关情报\n把这次入侵行动甩锅给厄普西隆军"
                  },
                  {
                    label: null,
                    value: "保护战场情报免被“厄普西隆”部队获取"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "莫拉莱斯（先锋，后撤离）\n大量苏俄军备\n大量拉丁同盟军备\n天启坦克"
                  },
                  {
                    label: null,
                    value: "大量中国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman"
                  },
                  {
                    label: "触发",
                    value: "Sandman"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在一系列意想不到的转折后，苏联认为他们需要大量的机械化武器和先进的EMP技术来反击尤里。为了获得它们，苏俄决定假装被尤里心灵控制，并攻占位于上海的中国军事复合基地。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 力量嗜欲是苏维埃联盟第二幕中的第七个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，位于北太平洋的中国主力舰队似乎开始向南推进了，他们的目的地很可能是所罗门或斐济群岛。虽然我们并不知道他们为何会这么行动，但这给了我们发动奇袭的绝佳机会。尽管我们对北美的控制只是昙花一现，但多亏了我们在芝加哥占领的心灵控制增幅器，我们可以相对安全地重整部队并转移到了美国西海岸，他们中的大部分人正在北太平洋上待命。远在太平洋彼端的上海，这座位于沿海的城市，是中国军事司令部的所在地。这座司令部很可能是中国陆军的指挥中枢并贮藏着所有的军事技术。为了能够获得他们拒绝分享给我们的先进EMP技术和半机械人技术，我们必须要占领司令部。"
                },
                {
                  type: "paragraph",
                  text: "虽然中国海军中的绝大部分可能已经离开这里了，中国东海以及城市周围仍然存在着严密的军事防线，阻挡着任何军队的入侵。如果我们要向这里派遣海军或两栖部队，我们就必须要应对他们的EMP以及保护着这片海岸的地锤防御装置。莫拉莱斯会在你的指挥下解决它们。在防线被摧毀后，请务必肃清登陆区域，随后我们便能交予你一辆机动建设车。为了让中国相信他们所受到的攻击都是尤里精心安排的，我们使用了一个简单而有效的计策：这次行动中，我们的军队全程都会身披紫色的涂装，因为我们不想和中国再次发生全面冲突。不过，为了让伪装看起来更可信，莫拉莱斯必须在主力军发动攻击之前撤离这个区域。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一：摧毁核子反应炉和电磁脉冲控制站\n任务目标二：让莫拉莱斯到达撤离点\n任务目标三：摧毁地锤防御装置和蜻蜓无人机\n任务目标四：占领中国军事司令部\n任务目标五：莫拉莱斯必须存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "通过占领军事司令部并审讯了武秀荣将军后所获得的情报，我们发现了关于中国军备的秘密：云茹，他们首要的科学家，很久以来就一直在研发各种武器以打造一个独特的中国军备库。而不是与苏联共享科技。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "从军事司令部中获得的情报使得苏俄获知了更多有关中国科技的情况：中国的科学家云茹一直以来在致力于研发新式武器，甚至是开发出了不少独立于苏联传统武器的新式装备。而随后苏俄也借此定位到了云茹位于克什米尔地区的研究基地。鉴于伪装成傀儡的苏联部队无法在上海坚持太久，大部队需要撤离进行整合，苏联只能派出将军同志与一支拉丁同盟的精锐主力部队尽快前往克什米尔展开行动。只是这场行动的后果，出乎了所有人的意料..."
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
                          text: "初始资金：$80000",
                          children: []
                        },
                        {
                          text: "第一阶段移除了地图上的大量驻军、巡逻队和驻扎在建筑内的步兵小队。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段中国军队进攻力度最低。",
                          children: []
                        },
                        {
                          text: "移除了所有在街道上巡逻的女娲加农炮和旋翼飞行兵。",
                          children: []
                        },
                        {
                          text: "莫拉莱斯初始位置有1个护甲工具箱和2个升级工具箱。",
                          children: []
                        },
                        {
                          text: "地图上有大量额外的医疗工具箱。",
                          children: []
                        },
                        {
                          text: "拉丁同盟会派遣大量军队攻击驻守右下角小岛（南浦）的中国军队。",
                          children: []
                        },
                        {
                          text: "地图上的4艘敌方精英级台风潜艇会被移除。",
                          children: []
                        },
                        {
                          text: "在第二阶段玩家登陆时会额外获得一支海军部队。",
                          children: []
                        },
                        {
                          text: "在玩家的机动建设车展开后，玩家会获得两次伞兵支援技能。",
                          children: []
                        },
                        {
                          text: "中国援军抵达前，会得到三架精英级猎狼犬直升机的支援。",
                          children: []
                        },
                        {
                          text: "玩家会得到额外两辆天启坦克的支援。",
                          children: []
                        },
                        {
                          text: "敌军基地的高射炮和侦测塔会大幅减少。",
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
                          text: "初始资金：$55000",
                          children: []
                        },
                        {
                          text: "较休闲难度，第一阶段移除地图上的驻军、巡逻队和驻扎在建筑内的步兵小队更少。",
                          children: []
                        },
                        {
                          text: "较休闲难度，遭遇战阶段中国军队进攻力度大幅增加。",
                          children: []
                        },
                        {
                          text: "莫拉莱斯初始位置仅有1个护甲工具箱。",
                          children: []
                        },
                        {
                          text: "较休闲难度，地图上有更少的医疗工具箱。",
                          children: []
                        },
                        {
                          text: "地图上的4艘精英级台风潜艇会被移除。",
                          children: []
                        },
                        {
                          text: "在第二阶段玩家登陆时会额外获得一支海军部队。",
                          children: []
                        },
                        {
                          text: "在第二阶段玩家登陆后会有更多尝试将玩家推下海的敌军部队。",
                          children: []
                        },
                        {
                          text: "在玩家的机动建设车展开后只有一次伞兵增援技能。",
                          children: []
                        },
                        {
                          text: "中国援军抵达前，会得到三架精英级猎狼犬直升机的支援。",
                          children: []
                        },
                        {
                          text: "在玩家登陆后，敌方会在附近空降一支步兵小队，他们会迅速驻扎附近的平民建筑。",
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
                          text: "初始资金：$45000",
                          children: []
                        },
                        {
                          text: "第一阶段地图上有大量驻军、巡逻队和驻扎在建筑内的步兵小队。",
                          children: []
                        },
                        {
                          text: "遭遇战阶段中国军队进攻力度最大。",
                          children: []
                        },
                        {
                          text: "莫拉莱斯初始位置无工具箱。",
                          children: []
                        },
                        {
                          text: "地图上的医疗工具箱最少。",
                          children: []
                        },
                        {
                          text: "地图左边会定时刷出恐怖机器人去猎杀莫拉莱斯，玩家会收到相关警告。",
                          children: []
                        },
                        {
                          text: "在第二阶段玩家登陆后会有更多尝试将玩家推下海的敌军部队。",
                          children: []
                        },
                        {
                          text: "在玩家登陆后，敌方会在附近空降一支步兵小队，他们会迅速驻扎附近的平民建筑。",
                          children: []
                        },
                        {
                          text: "中国军队初始占有地图上的科技机械维修车间，科技医院，科技扩张前哨站，科技航空学院和科技建筑维护中心。",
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
                      file: "File:S19B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Reddragon.1.png",
                      caption: "预告图1"
                    },
                    {
                      file: "File:Mission powerhunger2.jpg",
                      caption: "预告图2。可以看到不同于正式发布的版本，图中拉丁同盟部队为橙色"
                    },
                    {
                      file: "File:Mission powerhunger3.jpg",
                      caption: "预告图3"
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
                      text: "她已经不在这里了！你们这些怪物要找的东西可不在这座城市里！",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "在地图靠左上方的位置有2名被中国部队保护的免疫任何伤害的平民，据开发者介绍他们是云茹的父母；另外云茹自己也在，在玩家发现她后她会搭乘一架千里马运输直升机离开。靠近他们后将触发上述语句以及武秀荣的嘲笑，同时可以获得两个金钱工具箱。"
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
                      text: "本任务在3.3版本的开发阶段曾叫Irenic Red Man，后来又改为了See Red，最后又变为了现在的力量嗜欲。",
                      children: []
                    },
                    {
                      text: "3.3.5版本以前，武秀荣将军没有在此任务中登场。然而根据任务作者Sandman曾公开的任务花絮来看，在任务的早期设计阶段作者就已经决定让武秀荣作为敌方指挥官登场了。但由于设计期间敌方AI过弱与作者想要展现的效果不符，便在3.3.2版本更新之前，也就是该任务正式发布之前取消了这一设定。直到3.3.5版本中对所有已有任务进行全面翻新过后，武秀荣担任敌方指挥官的设定才得到恢复。",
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
                      text: "虽然从实际的流程玩法上来说区别很大，但从一些细节和设定可以看出，本任务是2.0版本苏联战役的第五个任务赤红的“继承者”。在一开始都只有一位英雄进行先头行动，而之后的主要任务同样都包含占领军事司令部。尽管两者的发生地点并不相同（赤红在北京，本任务在上海）。",
                      children: []
                    },
                    {
                      text: "本关里莫拉莱斯不具备反隐能力，所以当其接近岸边时不能侦测到水中布放的水雷和潜艇。",
                      children: []
                    },
                    {
                      text: "本关里设定为重甲的载具和中甲的海军单位（如女娲加农炮、海狼炮艇等）均免疫莫拉莱斯狙击枪的伤害，但并不免疫狙击枪的贯穿伤害带来的仇恨值，虽然莫拉莱斯退到一定距离便会放弃追击。",
                      children: []
                    },
                    {
                      text: "本任务中的东方明珠塔可以被占领，玩家在占领它后获得全战场视野。即使它在之后被敌方占领或遭到摧毁，全图视野也不会丢失。",
                      children: [
                        {
                          text: "现实中，东方明珠塔是在1995年才投入使用的，而心灵终结世界中它在1984年就出现了，侧面说明了心灵终结世界的发展速度比现实世界快。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "为了体现“从军事司令部中获取情报与科技”的重要性和突出性，本关任务里即使玩家占领了原子核心也无法解锁地锤防御装置和电磁脉冲控制站的建造权，同时也无法使用壁垒杀手导弹。",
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
                      text: "在任务第二阶段，拉丁同盟AI队友和玩家所指挥的海军部队发起进攻时，队友的机动建设车护送部队会以极小的概率造成“堵车”现象。如果队友的MCV被“堵车”卡在原地，便无法到指定地方部署建造场，而这样一来玩家的MCV也不会到来支援玩家建设基地。此时只能一直读档并祈祷不会再次“堵车”，如果还不行的话就只能重开游戏了。",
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
                          text: "撤离用的破坏神载具旁的辐射工兵不再会被意外碾毙",
                          children: []
                        },
                        {
                          text: "由于科技树改动，CN现在会使用辐射四联空袭",
                          children: []
                        },
                        {
                          text: "修复了作为彩蛋出现的云茹和其父母能被斯大林之锤强行碾死",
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
                          text: "对地图上的一些建筑进行调整。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "通往北侧区域的闸门和所有平民建筑在任务目标一期间被摧毁都不再会导致任务失败",
                              children: []
                            },
                            {
                              text: "壁垒杀手不再会在任务目标一和二启动",
                              children: []
                            },
                            {
                              text: "占领中国基地后可以生产一些中国军备了",
                              children: []
                            },
                            {
                              text: "地图视野扩大的时机改为目标二完成而不是MCV部署，以防止可能的卡关",
                              children: []
                            },
                            {
                              text: "武秀荣会在本关担任敌对指挥官，并对玩家进行嘲讽",
                              children: []
                            },
                            {
                              text: "基地建设阶段中，当玩家没有生产设施和工程师时会任务失败",
                              children: []
                            },
                            {
                              text: "锁定了斯大林之拳",
                              children: []
                            },
                            {
                              text: "在防御阶段结束后，玩家可以建造铁幕和铁卫",
                              children: []
                            },
                            {
                              text: "老莫的血量增加，现在会狙击油桶而不是呼叫空袭摧毁它们",
                              children: []
                            },
                            {
                              text: "为玩家的舰队中增加了一些烈蚊自爆快艇",
                              children: []
                            },
                            {
                              text: "移除了敌军的生产速度下降debuff",
                              children: []
                            },
                            {
                              text: "敌军现在会使用铁幕",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "修正了一些所属以防止断电造成的问题",
                          children: []
                        },
                        {
                          text: "玩家可以生产正常版本的基洛夫",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+25000，中等难度下+15000，终结难度下+10000",
                          children: []
                        },
                        {
                          text: "增强了队友的AI",
                          children: []
                        },
                        {
                          text: "弱化了一些部署基地后的敌军攻击",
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
                          text: "移动了部分海狼护卫舰的位置并修改了莫拉莱斯的狙击步枪武器弹头，使他无法对其造成伤害",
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
                          text: "任务目标一期间摧毁大部分平民建筑后不再会触发任务失败",
                          children: []
                        },
                        {
                          text: "优化了拉丁同盟友军和中国敌军的AI",
                          children: []
                        },
                        {
                          text: "增加了更多难度区别",
                          children: []
                        },
                        {
                          text: "增加了云茹本人和云茹父母的一句话作为彩蛋",
                          children: []
                        },
                        {
                          text: "玩家登陆区旁增加两个科技钻油井",
                          children: []
                        },
                        {
                          text: "改造了一片城区的地形",
                          children: []
                        },
                        {
                          text: "调整了初始资金：由50000/35000/30000变为55000/40000/35000（增加了5000）",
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
                      text: "Version 3.3.2 被添加",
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
          name: "惧之路",
          image: "File:Soviet 20 Threadofdread.png",
          summary: "从上海的中国军事司令部获得的情报显示，中国科学家云茹开发了一种全自动的攻城机器，以及以铁幕技术为核心的一系列武器。苏联派遣部队到达这种机器所在的位置，却发现它已经被投入战场。",
          detailPage: {
            title: "惧之路",
            url: "https://moapyr.miraheze.org/wiki/%E6%83%A7%E4%B9%8B%E8%B7%AF"
          },
          infobox: {
            title: "惧之路",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "力量嗜欲"
                  },
                  {
                    label: "下一个",
                    value: "熔毁"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "机械首脑"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "克什米尔"
                  },
                  {
                    label: "结果",
                    value: "多败俱伤\nMIDAS弹头被云茹引爆，各方势力一同被消灭，莫拉莱斯死亡\n大反抗军的克什米尔基地被夷为平地\n云茹和百夫长攻城机甲安全撤离"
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
                    value: "中国\n大反抗军"
                  },
                  {
                    label: null,
                    value: "心灵军团\n厄普西隆总部守卫"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁百夫长攻城机甲\n杀死云茹\n获取中国相关的科技信息（但仍然得到了一小部分）"
                  },
                  {
                    label: null,
                    value: "击退入侵的所有敌军\n保卫中枢计算机\n保全大反抗军有生力量"
                  },
                  {
                    label: null,
                    value: "消灭敌军部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量拉丁同盟军备\n莫拉莱斯\n包括一辆斯大林之拳在内的部分高级苏俄军备"
                  },
                  {
                    label: null,
                    value: "大量中国军备\n铁龙坦克\n重装部队\n一枚MIDAS弹头"
                  },
                  {
                    label: null,
                    value: "大量心灵军团&厄普西隆总部军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Toveena"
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
              text: "从上海的中国军事司令部获得的情报显示，中国科学家云茹开发了一种全自动的攻城机器，以及以铁幕技术为核心的一系列武器。苏联派遣部队到达这种机器所在的位置，却发现它已经被投入战场。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 惧之路是苏维埃联盟第二幕中的第八个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "虽然我们没法在上海坚守太长时间，但从当地的中国军事司令部获得的情报还是让人眼前一亮。中国最优秀的科学家，云茹，似乎已经驻扎在克什米尔争议区并为中国军队研发大量武器。在这些武器中似乎存在一种全自动化的攻城机器，这种机器曾被计划用于征服我们东部的领土甚至是进攻莫斯科。根据我们回收的文件显示，这项分支研究将会被交给中国自己的，独立编制的高科技军队借此完全脱离我们的军备。不仅仅是EMP和半机械人技术，这支军队还十分依赖于我们曾经在新疆发现的实验型纳米技术以及中国通过被占领的金川工业获得并提供给云茹研究部门的天气控制技术。"
                },
                {
                  type: "paragraph",
                  text: "这些信息证实了我们对他们的怀疑，他们掩盖了研发这些科技的真实意图。由于我们的部队正驻扎在上海，你将率领拉丁同盟的军队前往克什米尔地区并重创云茹的研究设备。因为这里可能是他们所有研究的中心，所以如果我们想获取他们先进的技术，就必须要占领最核心的研究设施。这场行动必须要直接干净而利索。可是谁知道，云茹会用什么样的计策和科技来保卫她的基地呢？想必我们会遭到强烈的抵抗。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一：摧毁百夫长攻城机甲\n任务目标二：杀死云茹\n任务目标三：占领中枢计算机\n任务目标四：消灭敌军部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "最后一枚MIDAS弹头现身了：它没有被摧毁，而是被中国人偷走并藏在中枢计算机之下。云茹，莫拉莱斯和许多士兵的生命被这种自杀式攻击夺去，它还将先进的技术和百夫长攻城机甲埋入了尘土。我们付出的代价实在太过惨重了。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "这是一场无比惨痛的战斗，也是一场没有胜利者的战斗。在将军同志的指挥下，拉丁同盟的部队成功占领了中枢计算机，但出乎所有人意料的是，这实际上是云茹留下的陷阱——尽管苏俄始终没有查明具体的细节，但两年前在克麦罗沃州突袭行动中苏俄失去的最后一枚MIDAS弹头实际上并没有被中国摧毁，而是被某些人暗中夺取，后来交给了云茹。随着MIDAS引爆，战场上所有参战的部队顷刻之间便化为了尘土，莫拉莱斯上校本人当场阵亡，拉丁同盟的主力部队全灭。这也直接导致拉丁同盟元气大伤，兵力与士气遭受了致命打击，此后的诸多行动和战斗中，拉丁同盟部队的身影鲜有出现。苏俄也相信云茹本人也在这场核爆中死亡。在这场致命打击之后，苏俄便开始重新休整部队，并在之后离开了亚洲战场，返回了欧洲。"
                },
                {
                  type: "paragraph",
                  text: "另一方面，厄普西隆军虽然同样遭到了重大损失，但是他们却凭借心灵感应技术侦测到云茹本人并没有就此丧生，很快他们就发现云茹和百夫长攻城机甲与其他中国部队成功会合。为了解决掉云茹和她研发的那台强大的战争机器，尤里随即命令异教指挥一支突击队前去将云茹彻底埋葬..."
                },
                {
                  type: "paragraph",
                  text: "至于云茹，实际上她所做的一切都是为了实现自己的最终计划——做好万全准备，集中苏俄、拉丁和中国三方力量瓦解尤里可能布下的全球心灵控制网络。云茹原本是希望借由共产国际谈判合作从而将自己的计划分享给众人，并希望集合全世界各方势力的力量来反击尤里，但遗憾的是谈判并未成功，事情并没有朝着云茹希望的方向发展。而随着苏俄部队三番五次对中国发起袭击，中国对抗厄普西隆的意图也越来越低，这迫使云茹放弃对抗尤里的心灵控制网络，而是保全自己的有生力量，尽可能远离心灵控制的影响。这也是云茹将最后一颗MIDAS弹头埋藏在克什米尔基地的原因：当各方都将矛头指向自己的时候，大反抗军就必须与执迷不悟的中国决裂，寻找更安全的地方。核爆结束后，云茹赶在中国反应过来之前，集结了足够多愿意相信自己的战友和部下脱离祖国，并在实验型人工智能的帮助下设法逃离尤里的追捕，逐步壮大自己的势力，最终做好与厄普西隆军在未来战斗的准备......"
                },
                {
                  type: "paragraph",
                  text: "失去拉丁同盟的协助让苏俄实力大减。无法承受更多损失的苏俄草草结束了在中国的战役，带着之前在上海获得的大量先进科技以及克什米尔获得的部分信息撤出了亚洲，并开始准备收复莫斯科和剿杀尤里的计划。"
                },
                {
                  type: "paragraph",
                  text: "苏俄借助这些科技和数据成功恢复了卫星网络的通讯，并且定位到了尤里位于瑞典拉普兰的一座火箭发射基地。此前苏俄在中国的数据库中发现了一位心灵能力者的相关信息：这名心灵能力者曾在中国海军进攻厄普西隆位于托托亚岛的一处基地时通过太空舱降落在这座基地内，随后几乎凭借一己之力击退了中国海军的进攻。而且不知道是否是巧合，这名心灵能力者和莫拉莱斯在里约见到的封存在生化罐中的女性有着十分相似的外貌。苏俄决定以此作为突破口，来调查尤里的具体行踪。"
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
                          text: "敌军的进攻力度最低。",
                          children: []
                        },
                        {
                          text: "敌方的电磁脉冲支援技能冷却时间：14分钟。",
                          children: []
                        },
                        {
                          text: "大反抗军和中国使用的辐射四联空袭技能冷却间隔最长。",
                          children: []
                        },
                        {
                          text: "移除了大反抗军要塞内所有高射炮和侦测塔以及大量磁爆线圈。",
                          children: []
                        },
                        {
                          text: "移除了包括大部分铁龙坦克在内的大量大反抗军要塞驻军。",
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
                          text: "较休闲难度下敌军进攻力度大幅增加。",
                          children: []
                        },
                        {
                          text: "敌方的电磁脉冲支援技能冷却时间：12分钟。",
                          children: []
                        },
                        {
                          text: "大反抗军和中国使用的辐射四联空袭技能冷却间隔中等。",
                          children: []
                        },
                        {
                          text: "移除了大反抗军要塞内大量磁爆线圈。",
                          children: []
                        },
                        {
                          text: "中国部队会派遣更多蜻蜓无人机和恐怖机器人和麒麟坦克进攻。",
                          children: []
                        },
                        {
                          text: "大反抗军会派遣辐射根除者和铁龙坦克进攻。",
                          children: []
                        },
                        {
                          text: "开局20分钟后，中国部队会派遣附加铁幕的自爆卡车小队进攻。",
                          children: []
                        },
                        {
                          text: "云茹基地内会有更多蜻蜓无人机守卫。",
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
                          text: "初始资金：$60000",
                          children: []
                        },
                        {
                          text: "敌军进攻力度最大。",
                          children: []
                        },
                        {
                          text: "敌方的电磁脉冲支援技能冷却时间：10分钟。",
                          children: []
                        },
                        {
                          text: "大反抗军和中国使用的辐射四联空袭技能冷却间隔最短。",
                          children: []
                        },
                        {
                          text: "大反抗军会派遣大量辐射根除者和铁龙坦克尝试进攻玩家。",
                          children: []
                        },
                        {
                          text: "开局20分钟后，中国部队会派遣附加铁幕的自爆卡车小队进攻。",
                          children: []
                        },
                        {
                          text: "云茹基地内会有更多蜻蜓无人机守卫。",
                          children: []
                        },
                        {
                          text: "云茹基地会有更多铁龙坦克守卫。",
                          children: []
                        },
                        {
                          text: "中国部队会派遣大量基洛夫飞艇轰炸敌方生产设施。",
                          children: []
                        },
                        {
                          text: "开局85分钟后，中国部队会派遣8辆自爆卡车径直冲向玩家的建造场。",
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
                      file: "File:S20B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:MO3 Thread of Dread2.jpg",
                      caption: "3.3版本发布前的宣传视频中展示本任务部分的截图。可以看到左上方的乳齿象坦克原型机"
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
                      text: "让破坏者渗透被发电风带保护的小屋可以揭示全图视野。"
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
                      text: "在3.3.3版本之前的本关中，将俘获的重装部队送入战地情报局可以通过逆向工程获取其训练权。",
                      children: []
                    },
                    {
                      text: "在3.3.4版本之前的本关中，玩家可以通过占领中国守军的原子核心取得铁龙坦克的生产权限。",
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
                      text: "如果玩家采取非常规手段，可以看到百夫长攻城机甲只是佯装进攻，实际上在玩家的摄像机移开后它马上调头进入隧道撤离了，在接下来的战斗中完全没有出现。本关任务中可以在数个角落听到百夫长的脚步声，这其实是由一些高音喇叭发出的。玩家的部队探索了相应区域后，那些高音喇叭就会自毁，脚步声随之停止。此外在一段时间后，可以看到部分大反抗军的部队（包括中枢计算机前的机动建设车以及一些乳齿象坦克原型机）也跟着进入隧道。",
                      children: []
                    },
                    {
                      text: "本任务的布局以及部分流程设计可以看作是对泰伯利亚战争中GDI战役的第十一个任务突击大神宫的致敬。同时，本任务的地形也与要塞模式地图“大神堡”（Stronghold Prime）相似。",
                      children: []
                    },
                    {
                      text: "本任务中大反抗军的四座核弹发射井全部由其周围的发电风带供电。这些发电风带同时也各自为一座电磁脉冲控制站供电，摧毁它们同时能缓解烦人的电磁脉冲连击。不过本任务中的发电风带耐久度有所提升，使用一般方法，如壁垒杀手导弹很难将其一击摧毁。",
                      children: []
                    },
                    {
                      text: "在本任务中，最后一次在剧情上出场的莫拉莱斯在倒下第一次之后玩家还可以在兵营里让他再次出场；然而如果倒下第二次的话，莫拉莱斯就会失去战斗能力，只能在基地内部休整治疗。而且即使莫拉莱斯倒下两次从而不出现在战场上，MIDAS弹头爆炸时也没有直接出现他被炸死的画面，但战后报告里仍会提到莫拉莱斯已经死亡。",
                      children: []
                    },
                    {
                      text: "在本关中，中枢计算机会阻止玩家的战术核弹的发射。",
                      children: []
                    },
                    {
                      text: "在本任务末尾爆炸的MIDAS弹头能秒杀全图一切有血条的单位。即使是被无敌状态保护的单位也无法幸免。",
                      children: [
                        {
                          text: "这导致玩家无法用任何方式保住莫拉莱斯的性命，即使将他放入载具并用铁幕保护也不行。",
                          children: []
                        },
                        {
                          text: "不过，熟练的玩家可以采用开局速占厄普西隆军基地后派出钻地伊文、钻地工程师等方法来速占中枢计算机，从而快速通关。技术高超的玩家甚至可以在最后一批苏俄部队的增援到来前一刻完成占领并触发全图核平，从而达成“苏维埃军队仍屹立于核平后的战场上”这一壮举。",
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
                      text: "在中枢计算机后用于触发MIDAS爆炸的假建筑可以被工程师占领，尽管这样做不会有任何效果。",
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
                          text: "美化了左上起源基地的地形",
                          children: []
                        },
                        {
                          text: "尚未开始行动的破坏者们不再可能被基因震爆击杀",
                          children: []
                        },
                        {
                          text: "由于科技树改动，大反抗军和中国AI现在会陆续开始使用辐射四联空袭攻击玩家，难度越低冷却时间越长",
                          children: []
                        },
                        {
                          text: "发电风带的耐久度提高，不再会被壁垒杀手导弹秒杀",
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
                          text: "对部分建筑进行了调整。对任务各级难度进行调整",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了一定调整",
                          children: [
                            {
                              text: "飞毛腿增援被换成了更多种类的苏俄单位",
                              children: []
                            },
                            {
                              text: "厄普西隆敌军增加狂暴激发器",
                              children: []
                            },
                            {
                              text: "增加了一系列云茹亲卫队撤退的场景，包括一段时间后将建造场打包成MCV撤离",
                              children: []
                            },
                            {
                              text: "解锁了巨像并替换了总部守卫侧的炼狱防空平台",
                              children: []
                            },
                            {
                              text: "莫拉莱斯的座驾由德拉库夫机动监狱变为了破坏神载具，抵达以及被再训练出来的时候会直接以精英级出场。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "EMP的冷却时间现在会正确随难度而变化",
                          children: []
                        },
                        {
                          text: "修复了莫拉莱斯的射速问题",
                          children: []
                        },
                        {
                          text: "基洛夫的血量不再降低",
                          children: []
                        },
                        {
                          text: "中枢计算机的血量增加",
                          children: []
                        },
                        {
                          text: "每次出现的破坏者数量由5个变为4个",
                          children: []
                        },
                        {
                          text: "莫拉莱斯的血量降低",
                          children: []
                        },
                        {
                          text: "原子核心不再提供电力，但左下右上两个中国AI获得了额外的电力补给",
                          children: []
                        },
                        {
                          text: "取消了3.3.4版本的钻地运输车锁定",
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
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "锁定了铁龙坦克，玩家不能再通过占领原子核心建造它了",
                          children: []
                        },
                        {
                          text: "锁定了钻地运输车，玩家不能再通过占领厄普西隆基地建造它了",
                          children: []
                        },
                        {
                          text: "将总部守卫的部队由淡紫色改为暗紫色",
                          children: []
                        },
                        {
                          text: "地图西北方向的一座战术核弹发射井原先由云茹的基地供电，现在和其它三座发射井相同改为由自身周围的发电风带单独供电",
                          children: []
                        },
                        {
                          text: "云茹基地内的一座电磁脉冲控制站同上，改为由一座战术核弹发射井周围的发电风带供电",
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
                          text: "玩家不能再通过把抓来的重装部队送进战地情报局以获得其训练权了",
                          children: []
                        },
                        {
                          text: "在中枢计算机附近增加了一些巡逻的蜻蜓无人机",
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
                      text: "Version 3.3.2 被添加",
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
          name: "熔毁",
          image: "File:Soviet 21 Meltdown.png",
          summary: "被欺骗的苏联如今只剩下了最后一个可以让他们重新在这场战争中占得上风的机会。借助中国的科技，苏俄成功地让遍布欧洲的卫星网络重新连线，并定位了一座位于雪地中的、被尤里用来装配火箭并向太空发射的基地。",
          detailPage: {
            title: "熔毁",
            url: "https://moapyr.miraheze.org/wiki/%E7%86%94%E6%AF%81"
          },
          infobox: {
            title: "熔毁",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "惧之路"
                  },
                  {
                    label: "下一个",
                    value: "地出"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "沉醉"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年，克什米尔战役的几周后"
                  },
                  {
                    label: "地点",
                    value: "瑞典，拉普兰省"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n占领了厄普西隆的火箭发射台"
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
                    value: "心灵军团"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "使用契特卡伊劫持空中要塞伊利卡拉\n摧毁心灵支配仪\n占领所有火箭发射台"
                  },
                  {
                    label: null,
                    value: "抵御苏联的进攻"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规苏俄军备（包括一辆斯大林之拳）\n沃尔科夫和契特卡伊\n雷泽诺夫和库可夫\n包括半机械人先驱与电磁脉冲站在内的少量中国军备\n部分拉丁同盟军备"
                  },
                  {
                    label: null,
                    value: "大量心灵军团军备（包括一座心灵支配仪）\n部分厄普西隆总部守卫和天蝎组织军备\n部分缴获的欧洲联盟和苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "陌若阡椋"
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
              text: "被欺骗的苏联如今只剩下了最后一个可以让他们重新在这场战争中占得上风的机会。借助中国的科技，苏俄成功地让遍布欧洲的卫星网络重新连线，并定位了一座位于雪地中的、被尤里用来装配火箭并向太空发射的基地。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 熔毁是苏维埃联盟第二幕中的第九个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我希望这场“中国战役”没有彻底击垮你的意志，将军同志。没错，我们的损失十分惨重，而且从中国的设施中获取到的也许只是微不足道的小部分技术，但依靠它们，我们终归还是能继续向前迈进。不要忘记：我们的人民在等着我们光复祖国，而叛徒尤里必将被我们手刃。我们从克什米尔复合基地里恢复了一些信息，并利用中国的技术恢复了我们与卫星网络的通讯，通过这些，我们发现了一些有趣的东西。在遥远的瑞典北部，尤里建立了一座他自以为可以用来躲避我们眼线的航天站。毋庸置疑，这里的航天科技就是尤里几年前从列宁斯克窃取到的。"
                },
                {
                  type: "paragraph",
                  text: "很显然，伦敦要塞已经在厄普西隆的进攻下土崩瓦解。由于盟军的最后一座指挥核心已经消失，这使得我们可以不费吹灰之力的转移我们的部队，也让我们获得了一个来之不易的好机会。我们花了一些时间观察这座航天站，发现那些太空舱不断地升空然后返回，因此我们断定在最近几个月里，这座航天站或许成为了某个运输系统的一部分。在中国的数据库中发现的档案提到了一名强大的心灵能力者，巧合的是，她与莫拉莱斯在里约见到的那位女性士兵非常相似，在中国军队试图入侵一座建设有尤里基地的岛屿时，她借助太空舱降落在地球并击退了他们。我们必须弄清楚她是从哪里来的，以及这些被运输的东西到底是什么。或许这些太空舱的集散地对于尤里至关重要。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 取得空中要塞的控制权\n任务目标二： 摧毁心灵支配仪\n任务目标三： 占领两座火箭发射台\n注意：在心灵支配仪被摧毁之前，必须确保契特卡伊和空中要塞运作。"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "你所占领的太空舱与我们曾经在列宁斯克航天区所建造的相比，有着更高超的技术水平，尤里已经在使用它们在地月之间运输部队和资源。那么问题来了：为什么他要这样做？",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "凭借“契特卡拉”的力量与将军同志的出色指挥，苏联突击队成功摧毁了心灵支配仪并夺取了火箭发射台。苏联很快便确定了这些太空舱的终点站是月球，他们推测地域遥远、环境恶劣的月球是厄普西隆军的重要基地，并且很可能是尤里未来的“王座”。尤里本人或许就在那里，即使他不在，苏联也坚信能从这座基地中得知他身在何处。一段时间后，苏联将通过这个发射基地奔向月球，将军同志将指挥经过军备整合和特殊改装的机械化部队对厄普西隆在月球的基地发起进攻。"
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
                          text: "初始资金：$70000",
                          children: []
                        },
                        {
                          text: "移除了大量地图上的驻军、巡逻队和防御建筑。",
                          children: []
                        },
                        {
                          text: "移除了所有幻象核心和磁控坦克。",
                          children: []
                        },
                        {
                          text: "地图上有更多的油桶。",
                          children: []
                        },
                        {
                          text: "玩家会得到额外三支半机械人先驱小队的支援。",
                          children: []
                        },
                        {
                          text: "仅地图右上角处有一个入侵飞碟。",
                          children: []
                        },
                        {
                          text: "敌方心灵支配的冷却时间为游戏内的30分钟。",
                          children: []
                        },
                        {
                          text: "库可夫和雷泽诺夫两位上校到达战场的时间最快。",
                          children: []
                        },
                        {
                          text: "玩家共能获得3名破坏者。",
                          children: []
                        },
                        {
                          text: "玩家的初始阵地附近有一个升级工具箱、火力强化工具箱和防御强化工具箱。",
                          children: []
                        },
                        {
                          text: "地图上会出现总共4个医疗工具箱。",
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
                          text: "初始资金：$55000",
                          children: []
                        },
                        {
                          text: "较休闲难度下移除了更少的驻军、巡逻队和防御建筑。",
                          children: []
                        },
                        {
                          text: "玩家可以得到额外一支半机械人先驱小队支援。",
                          children: []
                        },
                        {
                          text: "敌方心灵支配的冷却时间为游戏内的20分钟。",
                          children: []
                        },
                        {
                          text: "玩家共能获得1名破坏者。",
                          children: []
                        },
                        {
                          text: "玩家的初始阵地附近有一个升级工具箱、火力强化工具箱和防御强化工具箱。",
                          children: []
                        },
                        {
                          text: "地图上有许多敌方的入侵飞碟巡逻。",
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
                          text: "地图上有大量驻军和巡逻队。",
                          children: []
                        },
                        {
                          text: "地图上有许多敌方的入侵飞碟巡逻。",
                          children: []
                        },
                        {
                          text: "移除了烟雾弹空袭支援技能。",
                          children: []
                        },
                        {
                          text: "敌方心灵支配的冷却时间为游戏内的20分钟。",
                          children: []
                        },
                        {
                          text: "敌军会使用剧毒空袭技能攻击玩家。",
                          children: []
                        },
                        {
                          text: "地图上的科技机场、科技医院、科技机械维修车间和科技建筑维护中心在开局就归敌方所有。",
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
                      file: "File:S21B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "",
                      caption: "预告图"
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
                      text: "同志，现在可不是让你放松喝“重制牌”咖啡的时候！我们得加紧行动！",
                      attribution: null
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "占领地图右上角的一个旧世代矿井可以获得金钱工具箱并触发上述语句。",
                          children: [
                            {
                              text: "这个实际上是来自于红色警戒1重制版的梗，因为重制版中储满矿物的矿井看起来就像一杯刚泡好的咖啡。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "占领地图右侧的废弃防御指挥部可以获得金钱工具箱。",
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
                      text: "本任务地图上唯一的厄普西隆建造场，也就是靠近空中要塞伊利卡拉附近的那座其实是假货。",
                      children: []
                    },
                    {
                      text: "本任务解除了地图上苏俄T1以上步兵和劫持者不可逆向工程的限制。",
                      children: []
                    },
                    {
                      text: "本任务地图上藏着许多渗透者和磁震恶徒，玩家可以使用德拉库夫机动监狱抓捕他们以供使用。",
                      children: []
                    },
                    {
                      text: "本任务是目前版本中唯二要求契特卡伊必须保持存活的任务，另一个是死神之手。",
                      children: []
                    },
                    {
                      text: "本任务是目前版本中唯一的玩家可以用工程师占领超级武器的任务：玩家可以用工程师占领右下侧的铁幕装置为己所用。",
                      children: []
                    },
                    {
                      text: "在契特卡伊进入空中要塞伊利卡拉后会播放一首特殊音乐，它是由Artificial Eye创作的The Babysitter。",
                      children: [
                        {
                          text: "↓↓在开发阶段中，契特卡伊进入空中要塞后曾使用另一首特殊音乐：由Mattashi创作的I Want To Save A Princess，由于音乐风格过于喜感，与游戏画风不符，最终被制作组砍掉。具体情况请在下方播放该音乐即可了解。↓↓",
                          children: [
                            {
                              text: "File:Chitzkalla.ogg",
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
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "对地形进行了少许改动，拓宽了部分斜坡宽度",
                          children: []
                        },
                        {
                          text: "地图上增加了一些磁震恶徒",
                          children: []
                        },
                        {
                          text: "简报内容有少量改写",
                          children: []
                        },
                        {
                          text: "为玩家在所有难度下提供了核能奔涌和放射性装甲伽马技能",
                          children: []
                        },
                        {
                          text: "敌军增加了迷彩机枪碉堡防御",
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
                          text: "地图右侧被扩张。对任务各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "考虑到逻辑上ACT2后期时间应是1985年，增加了任务所处时间的提示。",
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
                              text: "当玩家没有生产设施和工程师时会任务失败",
                              children: []
                            },
                            {
                              text: "在摧毁心灵支配仪后，契特卡拉被摧毁将不会造成任务失败",
                              children: []
                            },
                            {
                              text: "为玩家解锁了纵火狂，训练前提是雷达站",
                              children: []
                            },
                            {
                              text: "侦察机冷却时间缩短为3分钟，电磁脉冲冷却时间缩短为5分钟",
                              children: []
                            },
                            {
                              text: "移除了所有迷雾核心",
                              children: []
                            },
                            {
                              text: "玩家可以通过战地情报局发动精英预备队技能",
                              children: []
                            },
                            {
                              text: "将自爆摩托替换为其他单位，自爆摩托只有LC才有",
                              children: []
                            },
                            {
                              text: "开局增加一名动员兵被狙击手杀死的事件",
                              children: []
                            },
                            {
                              text: "增加了一个废弃的苏联哨站",
                              children: []
                            },
                            {
                              text: "增加了一个受损的防御指挥部，占领后解锁力场护盾和幻影坦克，并能获得钱箱",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "增加了一些中立载具供玩家占领",
                          children: []
                        },
                        {
                          text: "大碟子生命回复速度提升，但血量下降",
                          children: []
                        },
                        {
                          text: "在地图上增加了更多种类的敌人，但去除了部分步兵",
                          children: []
                        },
                        {
                          text: "两位上校的血量增加",
                          children: []
                        },
                        {
                          text: "占领潘多拉枢纽后，玩家能建造掠夺者坦克",
                          children: []
                        },
                        {
                          text: "玩家的初始前哨站增加雷达站，不影响侦察机技能的永久使用",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+20000，中等难度下+15000，终结难度下+10000",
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
                      text: "Version 3.3.3 被添加",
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
          name: "地出",
          image: "File:Soviet 22 Earthrise.png",
          summary: "通过从列宁斯克航天区偷来的火箭，尤里得以在月球的大地上建设一座指挥基地。在夺取了他的两架太空船后，苏联派出了一支部队来应对这一威胁，阻止这座基地的运作。但他们却发现了隐藏在这座基地背后的真实意图。",
          detailPage: {
            title: "地出",
            url: "https://moapyr.miraheze.org/wiki/%E5%9C%B0%E5%87%BA"
          },
          infobox: {
            title: "地出",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "熔毁"
                  },
                  {
                    label: "下一个",
                    value: "致命冲击"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "晴天霹雳"
                  },
                  {
                    label: "之后",
                    value: "破晓者\n战火兄弟连"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "月球"
                  },
                  {
                    label: "结果",
                    value: "苏联胜利\n摧毁了厄普西隆军的月球基地\n获取了尤里的具体位置"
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
                    value: "厄普西隆军"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "消灭厄普西隆部队\n确保至少一座火箭发射台处于控制之下"
                  },
                  {
                    label: null,
                    value: "防御月球基地"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "沃尔科夫和契特卡伊\n部分中国和拉丁同盟军备\n月球飞行兵\n半机械人先驱\n百夫长攻城机甲\n其他部分能在太空作战的苏联部队"
                  },
                  {
                    label: null,
                    value: "月球飞行兵\n恶灵摄魂师\n力神飞碟\n未知敌方步兵\n其他部分能在太空作战的厄普西隆部队"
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
              text: "通过从列宁斯克航天区偷来的火箭，尤里得以在月球的大地上建设一座指挥基地。在夺取了他的两架太空船后，苏联派出了一支部队来应对这一威胁，阻止这座基地的运作。但他们却发现了隐藏在这座基地背后的真实意图。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 地出是苏维埃联盟第二幕中的第十个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里曾经用来在地面与月球间运输货物的太空船如今已处于我们的控制之下，而距离我们知晓他在月球上做了什么也应该只是个时间问题。我们也无法告知在那里会有什么在等待着你，但我们必须做好最坏的打算。尤里的计划可能是：在他启动了全球各地建成的心灵控制增幅器网络，掌控了全世界之后，这座月球基地就将会成为他的\"王座\"。不过，我们有理由相信：即使尤里现在并不在月球上，这座重要却又偏远的基地也会包含着关于他和他遍布全球的部队的信息。当心了同志，我们需要确保用于登月的太空船的安全。如果没有它们，我们就无法返回地球，甚至是离开月面一步了。"
                },
                {
                  type: "paragraph",
                  text: "还有一件事也值得你去注意：我们正处于月球这个独特的战场状况之下，因此你只能使用常规部队里的一部分。你的大部分装甲连队仍然可以保持良好运作，但你的大部分步兵团则只会由装备了特殊的、用于应对太空中危险状况的装甲的步兵组成。所幸我们还有从中国基地里取得的科技，因此我们也可以为你提供一部分。虽然我们尝试恢复联盟的行动失败了，但无论中国打的是什么算盘，他们也终究会为这场与尤里的战争做出贡献。他们的先进武器会对我们起到很大的帮助，尤其是在这种不可预测的战场上，就把这些当作是中国“对于他们的背叛行为的补偿”吧。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 探索月球并消灭所有厄普西隆部队\n任务目标二： 保证至少有一个火箭发射台在你的控制之下"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "从尤里的指挥中心废墟中获得的数据一目了然：他现在就在莫斯科。月球基地已被我们控制，我们可以对地球的任何角落进行打击。只要杀死他，他的暴政就会土崩瓦解，所以这是我们现在的最首要任务。",
                  attribution: "- 战后报告"
                },
                {
                  type: "paragraph",
                  text: "尤里的月球基地被摧毁了，苏联分析研究了这座基地中的数据和科技，现在苏联拥有了对地球任何角落发动打击的能力，而根据从月球基地中获得的情报来看，尤里本人现在就在莫斯科。苏联立刻将进攻莫斯科确定为首要目标，一边向地球上的部队发送信息，一边在月球上整顿部队，准备向莫斯科发动总攻。"
                },
                {
                  type: "paragraph",
                  text: "而另一边，地球上的苏联部队在获悉了月球上的信息后也展开了自己的行动，处于远东和西伯利亚地区的苏联部队开始长途跋涉，前往乌拉尔山回收苏联曾经的天启坦克生产设施。而处于西亚和欧洲地区的苏联部队则召集部队前往斯大林格勒，意图摧毁部署在那里的另一台心灵控制增幅器和当地的生产设施。"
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
                          text: "初始资金：$180000",
                          children: []
                        },
                        {
                          text: "厄普西隆军进攻力度最低。",
                          children: []
                        },
                        {
                          text: "厄普西隆军不会使用支援技能。",
                          children: []
                        },
                        {
                          text: "移除了大量敌军驻军、巡逻队和防御建筑。",
                          children: []
                        },
                        {
                          text: "移除厄普西隆军的所有心灵控制塔和幻象核心。",
                          children: []
                        },
                        {
                          text: "玩家能初始多获得一座生化反应炉。",
                          children: []
                        },
                        {
                          text: "除非玩家的部队发现并且对其开火，太空特种兵不会游猎或者反击。",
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
                          text: "初始资金：$150000",
                          children: []
                        },
                        {
                          text: "较休闲难度下厄普西隆军进攻力度大幅提升。",
                          children: []
                        },
                        {
                          text: "玩家初始会多获得一座生化反应炉。",
                          children: []
                        },
                        {
                          text: "玩家在建造核弹发射井后，除去在所有难度下厄普西隆敌军会部署的心灵支配仪（如果厄普西隆建造场没被全数摧毁），厄普西隆敌军还会立即派遣一支毒蜥空中战舰编队进攻玩家。",
                          children: []
                        },
                        {
                          text: "太空特种兵会在被玩家发现一段时间后进入游猎状态。",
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
                          text: "初始资金：$125000",
                          children: []
                        },
                        {
                          text: "厄普西隆军进攻力度最大。",
                          children: []
                        },
                        {
                          text: "地图上有大量力神飞碟。",
                          children: []
                        },
                        {
                          text: "玩家在建造核弹发射井后，除去在所有难度下厄普西隆敌军会部署的心灵支配仪（如果厄普西隆建造场没被全数摧毁），厄普西隆敌军还会立即派遣一支毒蜥空中战舰编队进攻玩家。",
                          children: []
                        },
                        {
                          text: "太空特种兵进入游猎状态的时间更短。",
                          children: []
                        },
                        {
                          text: "敌方会更加频繁地派遣恶灵摄魂师进攻玩家。",
                          children: []
                        },
                        {
                          text: "玩家占有的克隆缸会减少一座。",
                          children: []
                        },
                        {
                          text: "地图上会有更多磁力射线。",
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
                      file: "File:S22B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission earthrise1.jpg",
                      caption: "预告图1。可以看到太空版狂兽人"
                    },
                    {
                      file: "File:Mission earthrise2.jpg",
                      caption: "预告图2。不同于尤里的复仇中的月球任务，本任务中玩家拥有磁爆步兵（现闪流步兵）"
                    },
                    {
                      file: "File:Mission earthrise3.jpg",
                      caption: "预告图3。可以看到图中特殊的炼狱平台"
                    },
                    {
                      file: "File:Mission earthrise4.jpg",
                      caption: "预告图4，厄普西隆主基地。有趣的是可以看到图中有一座停机坪，这意味着不同于苏联，厄普西隆能在月球上使用战机"
                    },
                    {
                      file: "File:Mission earthrise5.jpg",
                      caption: "预告图5"
                    },
                    {
                      file: "File:Mission earthrise6.jpg",
                      caption: "预告图6"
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
                          text: "美国的登月小艇里有一个火力升级工具箱，将在被摧毁后出现。",
                          children: []
                        },
                        {
                          text: "占领地图上的三座雷达旋塔会各获得一条有关尤里的信息。如果将其全部占领，就会有工具箱出现在玩家基地附近。",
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
                      text: "在3.3.5版本前，如果玩家摧毁油桶，它们是会爆炸的，并能对周围的单位与建筑造成高额爆炸伤害，很显然，在月面缺氧的环境下这非常反常理且不可思议。直到3.3.5版本更新后，这个滑稽的错误细节才被修正。",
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
                      text: "本任务可以看作是对尤里的复仇中苏联战役第六个任务飞向月球的复刻。",
                      children: []
                    },
                    {
                      text: "从太空特种兵出现并发动进攻，直至其被击败之前这段时间使用的背景音乐出自World Beyond的曲目Diesel Heart。",
                      children: []
                    },
                    {
                      text: "在本任务中，百夫长攻城机甲在出场时会有特殊警示音效。",
                      children: []
                    },
                    {
                      text: "本任务中的力神飞碟并不免疫心灵控制。因此玩家可以设法抢夺恶灵摄魂师来控制它们。",
                      children: []
                    },
                    {
                      text: "在沃尔科夫倒下后，玩家可以重建他一次，且其出场便为精英级；而契特卡伊无法被重建。",
                      children: []
                    },
                    {
                      text: "契特卡伊能秒杀太空特种兵，这是快速解决太空特种兵最好的办法。",
                      children: []
                    },
                    {
                      text: "由于月球的重力较小，各种爆炸都能不同程度地将附近的载具掀起，各种载具的速度也有不同程度的加快。所有发射实体抛射物的远程武器都拥有了更远的射程[详细]。",
                      children: []
                    },
                    {
                      text: "本任务中还有模拟月球环境的其它特殊设定：严重受损的建筑不会有起火的动画；油桶被摧毁后不会爆炸；钻地运输车和暴君挖出的泥土是灰白色的；从玩家的建筑中逃离的步兵为闪流步兵，而厄普西隆敌军的逃离步兵则为月球飞行兵。",
                      children: []
                    },
                    {
                      text: "在本关的厄普西隆基地中，有一处被围墙包围的区域，里面布满了损坏的生化罐（包括一个大生化罐），地上还可以看到血迹。在现实与真实任务第一阶段与第二阶段之间的过场动画中，这一场景的由来被揭晓了：早在拉丁同盟进攻里约热内卢的时候，厄普西隆军就为了防止苏联军队发现生化罐而用核弹摧毁了一座装有天秤复制人的生化罐，这也引起了当时还处在月球基地中的天秤本体（在大生化罐中被创造完成）的狂暴。在狂暴之中，她发现复制人是自己恐惧的来源，便发动终结风暴摧毁了大量生化罐，并杀死了其中的复制人。",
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
                          text: "沃尔科夫和契特卡伊的耐久度提升",
                          children: []
                        },
                        {
                          text: "现在沃尔科夫只允许被重新训练一次，并提升了重建的价格",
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
                          text: "略微改动了地形细节并调整了难度区分",
                          children: []
                        },
                        {
                          text: "对地图上的建筑进行了调整",
                          children: []
                        },
                        {
                          text: "现在只需要摧毁全部建筑+太空特种兵就能通关",
                          children: []
                        },
                        {
                          text: "厄普西隆AI现在会使用三个子阵营的大量军备发起攻击",
                          children: []
                        },
                        {
                          text: "厄普西隆新增战役专属单位力神飞碟，可以使用重力场减速大范围内的地面单位，掀翻载具并摧毁各种飞行器",
                          children: []
                        },
                        {
                          text: "增加了模拟月球环境的新设定，如载具速度提升、发射实体抛射物的远程武器射程提升、爆炸会导致载具被掀起、油桶不再会剧烈爆炸等",
                          children: []
                        },
                        {
                          text: "使用部分中国和拉丁同盟军备体现科技整合",
                          children: []
                        },
                        {
                          text: "调整了初始资金，中等难度下+10000，终结难度下+5000",
                          children: []
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "精英预备队在本任务还会作用于月球飞行兵和闪流步兵，并有提示",
                          children: []
                        },
                        {
                          text: "锁定了斯大林之拳",
                          children: []
                        },
                        {
                          text: "调整了一些敌军单位的耐久度",
                          children: []
                        },
                        {
                          text: "现在占领雷达球后可以使用侦察卫星技能",
                          children: []
                        },
                        {
                          text: "降低了回收步兵的资金",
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
                      text: "Version 3.3.3 被添加",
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
          name: "致命冲击",
          image: "File:Soviet 23 Fatalimpact.png",
          summary: "从尤里位于月球的指挥中心中所获得的情报昭然若揭：尤里本人就身处莫斯科。全世界所有的苏联部队已进行总动员，无论身处太空还是位于地球，他们都将对厄普西隆军侵占的每一寸苏俄领土发动全线总攻，目标只有一个：解放他们的祖国。",
          detailPage: {
            title: "致命冲击",
            url: "https://moapyr.miraheze.org/wiki/%E8%87%B4%E5%91%BD%E5%86%B2%E5%87%BB"
          },
          infobox: {
            title: "致命冲击",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "地出"
                  },
                  {
                    label: "下一个",
                    value: "死神之手"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "破晓者\n战火兄弟连"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，莫斯科郊外"
                  },
                  {
                    label: "结果",
                    value: "双方互有胜负\n苏联发射了行星际核导弹炸毁了莫斯科区域的尤里要塞和心灵控制增幅器\n然而沃尔科夫遭核导弹波及而瘫痪，后被尤里回收并控制"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃联盟"
                  },
                  {
                    label: null,
                    value: "厄普西隆军"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁所有天剑防御系统以让行星际导弹发射\n让沃尔科夫进入超能转换器获得加强"
                  },
                  {
                    label: null,
                    value: "保护天剑防御系统以阻止苏联的行星际核打击\n在核打击结束后回收被瘫痪的苏联单位"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "全苏联军备\n沃尔科夫和契特卡伊\n雷泽诺夫和库可夫\n轰鸣防空导弹和天启坦克"
                  },
                  {
                    label: null,
                    value: "包括数艘空中要塞伊利卡拉在内的全厄普西隆军备\n大量苏俄军备\n少量缴获的中国和欧洲联盟军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Hanxi"
                  },
                  {
                    label: "触发",
                    value: "Esther"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "从尤里位于月球的指挥中心中所获得的情报昭然若揭：尤里本人就身处莫斯科。全世界所有的苏联部队已进行总动员，无论身处太空还是位于地球，他们都将对厄普西隆军侵占的每一寸苏俄领土发动全线总攻，目标只有一个：解放他们的祖国。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动：致命冲击是苏维埃联盟第二幕中的第十一个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "同志，我们对尤里的心灵能力者的线索追查在月球基地上宣告破产。月球基地的早期情报显示这里曾发生了一场屠杀，但更多的真相已经永远失落。这个基地已经完成了我们所无从追查到的那个使命，且在这附近并没有发现心灵能力者，只有一个更为恐怖的存在：一名半机械士兵，尽管匪夷所思，但我们确信尤里在纽约战役后窃取了鲍里斯的遗体，并通过残忍的实验复刻了曾经用来创造沃尔科夫的控制技术。祖国母亲的英雄不该遭受如此亵渎，我们必将为其报仇雪恨，但这也同时引出了一个更为恐怖的问题：迄今为止，半机械人从未出现在厄普西隆的部队中。但尤里的实验是否真的失败了？无论如何，你们的努力终将指引我们走向回家的路。中国的先进武器和尤里强大的太空科技铸成了我们捣毁他在莫斯科周围布下的层层防御的利剑。"
                },
                {
                  type: "paragraph",
                  text: "多亏了我们技术精湛的工程师们，我们可以对他的火箭改做它用。但意想不到的是，这个疯子已经将伦敦要塞的科技据为己有，并很有可能在研究了我们的白杨M发射台之后，研发出了一种他自己的导弹拦截系统！我们留在祖国的部队已夺回了一些重要据点，并在我们对话的同时向莫斯科进军，所有准备工作都已在最短的时间内完成，我们需要做的，就是摧毁这个\"天剑防御系统\"。一旦七座装置都被摧毁，我们便可以向心灵控制增幅器倾泻火力。因为只要增幅器还在，我们的部队就无法接近莫斯科内城。如果苍天有眼，也许我们一发核弹打击就能直接将尤里化为齑粉。但是你必须尽快行动，这些匆忙准备好的核弹是附接在我们从中国的设施中重新激活的军事卫星上的。由于它在绕着地球公转，莫斯科只在眼下这段时间内才处于它的射程之内，而一旦卫星的具体方位暴露在尤里面前，他便可以轻而易举地摧毁它。"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 找到并摧毁全部七座天剑防御系统"
                },
                {
                  type: "paragraph",
                  text: "同志， 这将会是一场漫长的战斗， 请做好准备。"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我们付出的代价惨痛到无以复加，但笼罩着克里姆林宫的心灵控制增幅器已经化为瓦砾。尤里本人已然现身，我们将鼓起剩勇一劳永逸地翦除叛徒，现在，即使是沃尔科夫也救不了他了！",
                  attribution: "- 战场报告"
                },
                {
                  type: "paragraph",
                  text: "在将军同志的指挥之下，三个方向的部队在窗口期结束前摧毁了所有的天剑防御系统，使得苏俄能够发射行星际核导弹对整个莫斯科地区进行轰炸，轰炸的成果也很显著——除了克里姆林宫区域被神秘的阴影所阻挡未能波及外，厄普西隆军环绕着整个莫斯科的防御体系被彻底瓦解。但此次作战苏军也付出了惨痛的代价：由于核导弹未能被精确校准，这场轰炸在摧毁厄普西隆要塞的同时也造成了参战的苏俄突击队的巨大伤亡，除雷泽诺夫、库可夫和其他少量部队仅以身免外，其他参战部队几乎全部葬身在了核导弹之下；雪上加霜的是，沃尔科夫因为磁力射线的伏击未能及时撤出轰炸区，最终遭到核打击而瘫痪，并被尤里回收。"
                },
                {
                  type: "paragraph",
                  text: "尽管代价惨痛，但是随着厄普西隆防线被瓦解，以及心灵控制增幅器被炸毁，通往莫斯科的道路终于被打开。很快，苏俄主力部队将在将军同志的带领下，同来自乌拉尔山方面和斯大林格勒方面的友军部队一道，在月球部队的支援下，对躲藏在克里姆林宫中的叛徒尤里展开最后的审判。但让全体苏联部队都没想到的是，这场最后的决战将会是他们永生难忘的噩梦..."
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
                          text: "初始资金：$187500",
                          children: []
                        },
                        {
                          text: "壁垒杀手导弹支援技能冷却时间：6分钟",
                          children: []
                        },
                        {
                          text: "移除了大量敌方防御塔和幻象核心",
                          children: []
                        },
                        {
                          text: "移除了部分敌方占有的科技防御设施",
                          children: []
                        },
                        {
                          text: "移除了大量威胁较高的敌方单位",
                          children: []
                        },
                        {
                          text: "各路线上敌方巡逻小队的数量大幅减少",
                          children: []
                        },
                        {
                          text: "各路线玩家遭遇的伏击与敌方进攻强度最低",
                          children: []
                        },
                        {
                          text: "各路线上获得的轰鸣防空导弹支援数量增加一辆",
                          children: []
                        },
                        {
                          text: "多处区域的大面积视野将在玩家接近时直接揭示出来",
                          children: []
                        },
                        {
                          text: "摧毁科技核电站可以令敌方的苏俄基地设施断电3分钟30秒",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "沃尔科夫路线：",
                          children: [
                            {
                              text: "要塞中心位置仅有少数压制飞碟防守",
                              children: []
                            },
                            {
                              text: "移除了本路线上的另外三支敌方巡逻小队",
                              children: []
                            },
                            {
                              text: "要塞下的冰层区域沿路分布有两个医疗工具箱",
                              children: []
                            },
                            {
                              text: "初始位置有三个护甲强化工具箱和两个火力强化工具箱",
                              children: []
                            },
                            {
                              text: "路线上每座医疗碉堡处有护甲强化和火力强化工具箱各一个",
                              children: []
                            },
                            {
                              text: "当沃尔科夫处于低血量状态时，玩家会收到相应警告信息，最多可以触发10次此类型提示",
                              children: []
                            },
                            {
                              text: "在沃尔科夫进入超能转换器前、玩家拥有苏联建造场时，沃尔科夫第一次倒下会被营救，在60秒后重新空投至战场，空投位置取决于当前本路线的进度",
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
                          text: "雷泽诺夫路线：",
                          children: [
                            {
                              text: "玩家会额外获得两个维修无人机增援",
                              children: []
                            },
                            {
                              text: "玩家会额外获得两队磁能巡航坦克增援",
                              children: []
                            },
                            {
                              text: "玩家可以先后获得共八辆精英级天启坦克增援",
                              children: []
                            },
                            {
                              text: "任务开始夺回的前哨站内的科技混凝土碉堡有我方的三名动员兵和三名防空步兵驻守",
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
                          text: "库可夫路线：",
                          children: [
                            {
                              text: "玩家获得的哨兵防空车支援数量增加两辆",
                              children: []
                            },
                            {
                              text: "不会有空中要塞伊利卡拉从左下角偷袭玩家",
                              children: []
                            },
                            {
                              text: "在建造任意一座苏联高科建筑后，玩家会陆续获得大量单位增援",
                              children: []
                            },
                            {
                              text: "在修复地图下方天剑防御系统所在苏俄基地的桥梁后，玩家会立即获得一辆斯大林之拳增援",
                              children: []
                            },
                            {
                              text: "敌方仅会在玩家建造核弹发射井后相应建造核弹发射井，建造位置取决于当前本路线的进度：若玩家还没有进军至地图下方天剑防御系统所在的苏联基地时，核弹发射井将建造在该基地内；否则将建造于要塞内部的一处高台上",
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
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "初始资金：$150000",
                          children: []
                        },
                        {
                          text: "壁垒杀手导弹支援技能冷却时间：7分钟",
                          children: []
                        },
                        {
                          text: "移除了部分威胁较高的敌方单位",
                          children: []
                        },
                        {
                          text: "移除了部分敌方防御塔和幻象核心",
                          children: []
                        },
                        {
                          text: "在要塞内巡逻的特殊伊利卡拉（带有护盾特效、耐久度更高）数量增加三艘",
                          children: []
                        },
                        {
                          text: "各路线玩家遭遇的伏击与敌方进攻强度中等，敌方会额外空投大量伞兵骚扰玩家",
                          children: []
                        },
                        {
                          text: "摧毁科技核电站可以令敌方的苏俄基地设施敌方断电3分钟",
                          children: []
                        },
                        {
                          text: "增加两支由敌方猎狼犬直升机和雷神炮艇组成的巡逻小队",
                          children: []
                        },
                        {
                          text: "每当玩家摧毁一座外围的天剑防御系统时，一艘空中要塞伊利卡拉会从附近刷出攻击玩家",
                          children: []
                        },
                        {
                          text: "所有天剑防御系统处额外有一艘空中要塞伊利卡拉巡逻，其中守卫位于要塞核心天剑防御系统的为特殊伊利卡拉",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "沃尔科夫路线：",
                          children: [
                            {
                              text: "要塞下的冰层区域有一个医疗工具箱",
                              children: []
                            },
                            {
                              text: "初始位置有护甲强化和火力强化工具箱各一个",
                              children: []
                            },
                            {
                              text: "要塞中心位置有大量压制飞碟防守，玩家接近时会收到相应的警告信息",
                              children: []
                            },
                            {
                              text: "当沃尔科夫处于低血量状态时，玩家会收到相应警告信息，最多可以触发8次此类型提示",
                              children: []
                            },
                            {
                              text: "在沃尔科夫进入超能转换器前、玩家拥有苏联建造场时，沃尔科夫第一次倒下会被营救，在60秒后重新空投至战场，空投位置取决于当前本路线的进度",
                              children: []
                            },
                            {
                              text: "任务开始不久，一艘敌方的基洛夫飞艇会从地图左上角进入战场追击沃尔科夫",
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
                          text: "雷泽诺夫路线：",
                          children: [
                            {
                              text: "任务开始夺回的前哨站内的科技混凝土碉堡无步兵驻守",
                              children: []
                            },
                            {
                              text: "玩家可以先后获得共七辆精英级天启坦克增援",
                              children: []
                            },
                            {
                              text: "玩家会额外获得一个维修无人机增援",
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
                          text: "库可夫路线：",
                          children: [
                            {
                              text: "在修复地图下方天剑防御系统所在苏俄基地的桥梁2分钟后，玩家会获得一辆斯大林之拳增援",
                              children: []
                            },
                            {
                              text: "在建造任意一座苏联高科建筑后，玩家会陆续获得大量单位增援，但数量较休闲难度少",
                              children: []
                            },
                            {
                              text: "玩家基地车展开10分钟后，一艘空中要塞伊利卡拉会从左下角冰层位置进入战场偷袭玩家",
                              children: []
                            },
                            {
                              text: "在玩家建造任意一座苏联高科建筑后，敌方将建造核弹发射井，建造位置取决于当前本路线的进度：若玩家还没有进军至地图下方天剑防御系统所在的苏联基地时，核弹发射井将建造在该基地内；否则将建造于要塞内部的一处高台上。且在前者情况下，核弹发射井被摧毁后敌方将立即在后者位置处补建另一座核弹发射井",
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
                          text: "初始资金：$130000",
                          children: []
                        },
                        {
                          text: "壁垒杀手导弹支援技能冷却时间：8分钟30秒",
                          children: []
                        },
                        {
                          text: "所有特殊伊利卡拉的防御力提升25%",
                          children: []
                        },
                        {
                          text: "在要塞内巡逻的特殊伊利卡拉数量增加六艘",
                          children: []
                        },
                        {
                          text: "摧毁科技核电站可以令敌方的苏俄基地设施断电2分钟30秒",
                          children: []
                        },
                        {
                          text: "敌方猎狼犬直升机和雷神炮艇组成的巡逻小队数量大幅增加",
                          children: []
                        },
                        {
                          text: "各路线玩家遭遇的伏击与敌方进攻强度最高，敌方会额外空投大量伞兵骚扰玩家，数量较普通难度更多",
                          children: []
                        },
                        {
                          text: "每当玩家摧毁一座外围的天剑防御系统时，一艘空中要塞伊利卡拉会从附近刷出攻击玩家",
                          children: []
                        },
                        {
                          text: "所有天剑防御系统处额外有一艘空中要塞伊利卡拉巡逻，其中守卫位于要塞核心天剑防御系统的为特殊伊利卡拉",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "沃尔科夫路线：",
                          children: [
                            {
                              text: "要塞中心位置有大量压制飞碟防守，玩家接近时会收到相应的警告信息",
                              children: []
                            },
                            {
                              text: "沃尔科夫没有重返战场的机会，若在摧毁本路线的天剑防御装置前倒下任务将直接失败",
                              children: []
                            },
                            {
                              text: "当沃尔科夫处于低血量状态时，玩家会收到相应警告信息，最多可以触发6次此类型提示",
                              children: []
                            },
                            {
                              text: "任务开始不久，一艘敌方的基洛夫飞艇会从地图左上角进入战场追击沃尔科夫，时间比普通难度略晚",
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
                          text: "雷泽诺夫路线：",
                          children: [
                            {
                              text: "任务开始夺回的前哨站内的磁能巡航坦克数量减少三辆",
                              children: []
                            },
                            {
                              text: "任务开始夺回的前哨站内的科技混凝土碉堡被敌方的四名新兵和四名弓箭手驻守",
                              children: []
                            },
                            {
                              text: "玩家可以先后获得共五辆精英级天启坦克增援",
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
                          text: "库可夫路线：",
                          children: [
                            {
                              text: "在获得轰鸣防空导弹增援后，会遭遇一艘空中要塞伊利卡拉的攻击",
                              children: []
                            },
                            {
                              text: "在修复地图下方天剑防御系统所在苏俄基地的桥梁2分钟后，玩家会获得一辆斯大林之拳增援",
                              children: []
                            },
                            {
                              text: "玩家基地车展开10分钟后，一艘空中要塞伊利卡拉会从左下角冰层位置进入战场偷袭玩家，之后经过8分钟和16分钟时各会再来一艘偷袭玩家",
                              children: []
                            },
                            {
                              text: "当玩家持有全部三座苏联高科建筑或建造核弹发射井后，敌方将在沃尔科夫路线上要塞中心的电梯后侧额外建造一座心灵支配仪",
                              children: []
                            },
                            {
                              text: "在玩家建造任意一座苏联高科建筑后，敌方将建造核弹发射井，建造位置取决于当前本路线的进度：若玩家还没有进军至地图下方天剑防御系统所在的苏联基地时，核弹发射井将建造在该基地内；否则将建造于要塞内部的一处高台上。且在前者情况下，核弹发射井被摧毁后敌方将立即在后者位置处补建另一座核弹发射井",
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
                      file: "File:S23B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Promo fatalimpact.png",
                      caption: "本任务的预告图"
                    },
                    {
                      file: "File:MO3 Fatal Impact Drop.png",
                      caption: "沃尔科夫和契特卡伊的着陆仓正在降落"
                    },
                    {
                      file: "File:MO3 Fatal Impact Volkov Captured.png",
                      caption: "在轨道核打击作用影响下无法移动的沃尔科夫被尤里带走"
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
                      text: "本任务包含两个彩蛋内容，一个构成简单，一个构成复杂。"
                    },
                    {
                      type: "paragraph",
                      text: "A. 找到并摧毁地图上的7个红色信号灯，可以获得钱箱奖励。"
                    },
                    {
                      type: "paragraph",
                      text: "B. 彩蛋内容流程如下。"
                    },
                    {
                      type: "paragraph",
                      text: "准备阶段："
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "让契特卡伊进入地图左上角的一座民宅，以解除库可夫队伍活动区域的地图正下方钻地车旁边的隐形墙壁。",
                          children: []
                        },
                        {
                          text: "雷泽诺夫队伍活动区域和库可夫队伍活动区域各有两个隐形的城堡，进驻动员兵或者防空步兵后会有一个将军模样的人走出来。",
                          children: []
                        },
                        {
                          text: "雷泽诺夫队伍活动区域左上角有一台隐形的钻地运输车。让雷泽诺夫那边的神秘人进入钻地车后，钻地车会开到库可夫队伍隐形的城堡附近。让左下路线汇合的两个神秘人进入库可夫队伍活动区域右下角的隐形钻地车，钻地车会带神秘人前往右下角上方高地，同时开启一个从左下路线到右下角的隐形隧道。",
                          children: []
                        },
                        {
                          text: "之后时间增加一小时，开启解谜阶段（地点是右下角上方的高地）。注意不要让沃尔科夫进入超能转换器。如果玩家在激活彩蛋内容后让沃尔科夫进入超能转换器，则增加的倒计时会被扣除。",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "paragraph",
                      text: "解谜阶段："
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "根据右下区域七个建筑的剩余血量占比的不同，使用步兵依次进驻这些建筑（三个并排的小屋、先中后右再左，灯塔，购物中心，上面的建筑，大厦）。",
                          children: []
                        },
                        {
                          text: "到9个隐形地灯的旁边（大致位于废弃猛犸坦克的上方），打掉上、中、右三个地灯（有明显标记）。",
                          children: []
                        },
                        {
                          text: "到9个隐形水罐的旁边（位于隐形地灯右边），打掉和中间直接相邻的四个水罐。",
                          children: []
                        },
                        {
                          text: "到上方雕像处，让四个装甲单位前往雕像四角（部署空降坦克即可），若单位无法继续移动则部署成功。千万不能与雕像相邻，否则雕像爆炸解谜失败。",
                          children: []
                        },
                        {
                          text: "玩家会获得废弃猛犸坦克旁边一只幽灵的操作权。废弃猛犸坦克周围有7个绕成一圈的传送节点。让该幽灵攻击传送节点可以让该节点以及相邻两个改变状态（暗→亮，亮→暗，类似通天之塔中的操作传送导管解谜）。让所有传送节点变亮即可。传送节点每次受到攻击会损失1/3生命，操作同一个传送节点三次会导致传送节点摧毁解谜失败。",
                          children: []
                        },
                        {
                          text: "此时玩家又获得了两个神秘人的控制权，让他们进入废弃猛犸坦克，彩蛋解谜阶段结束，整个地图重置，进入隐藏关。",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "paragraph",
                      text: "拯救沃尔科夫阶段："
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "此时整个地图的色调变为暗色，所有厄普西隆基地的单位和建筑都处于严重受损的废弃状态，天剑系统也都已被摧毁。沃尔科夫在地图中央被三辆磁控坦克束缚，三辆磁控坦克刚好位于原先要塞内部三个天剑防御系统的位置。雷泽诺夫和库可夫将会依次从三个路线分别出击，摧毁这三辆磁控坦克。",
                          children: []
                        },
                        {
                          text: "随后整个地图重置，所有敌人和建筑回到任务开始时的状态。雷泽诺夫和库可夫来到沃尔科夫附近，此时目标是让三人顺箭头提示撤离至沃尔科夫线左上路线起点。雷泽诺夫和库可夫此时自带快速回血效果。途中会有大量敌军部队追猎，包括恐怖机器人和军犬。注意到三人行进到地图左侧位置时，会有敌对的契特卡伊袭击，他会秒杀我方英雄导致任务失败，可以让沃尔科夫暂时将其瘫痪并击杀。让三个英雄分别进入三辆猛虎装甲运输车，拯救沃尔科夫阶段结束。",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "paragraph",
                      text: "最后，整个地图的所有敌人和建筑也将再次重置，回到任务开始时的状态。强化雷泽诺夫、强化库可夫（强化雷泽诺夫的狙击枪改为核子炸弹，并可以呼叫导弹空袭；库可夫的辐射枪增加折射效果，并使用集束磁能炸弹攻击建筑；二人均自带快速回血能力）和超级沃尔科夫将分别从三条路线的起点出现（沃尔科夫会从超能转化器中出现）。玩家需要用他们重新找到并摧毁7座天剑防御系统，以另一种方式完成任务。三位英雄的数值会被大幅强化，且均免疫恐怖机器人的攻击。注意进入该阶段后会重新限时40分钟完成任务，且任务过程中不会开启小地图。"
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
                      text: "本任务为3.3.1版本后计划新加的主线任务，因为它的加入，原本作为苏联主线战役的杂音被移至特殊行动任务中。",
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
                      text: "本关的任务名FATAL IMPACT不仅包含字面的“致命的导弹袭击”，还可翻译成“某件事情的致命后果”，明确隐含“苏军惨重伤亡、沃尔科夫被俘”等一系列损失，兼具“物理冲击”和“负面影响”的双重含义。",
                      children: []
                    },
                    {
                      text: "本任务超级沃尔科夫登场期间使用的背景音乐出自World Beyond的曲目Renegade Radio。",
                      children: []
                    },
                    {
                      text: "在任务开场不久后副官称“厄普西隆已经将盟军和苏联的科技与自己的技术相结合了”，此文本可能是对尤里的复仇苏联最后一关首脑游戏的致敬。",
                      children: []
                    },
                    {
                      text: "如果玩家依靠作弊手段在沃尔科夫进入超能转换器升级前就摧毁了被铁幕保护的天剑防御系统，任务将直接失败。",
                      children: []
                    },
                    {
                      text: "敌方的部分建筑（包括厄普西隆战争工厂、克隆缸和潘多拉枢纽等）在被摧毁时逃出的步兵是以新兵姿态出现的渗透者。玩家可以使用德拉库夫机动监狱抓捕他们来使用。",
                      children: []
                    },
                    {
                      text: "本关用于守卫天剑的防空巨像大幅提高了输出能力（伤害16*2→45*2，射程12→17），并且他们全部是精英级。这使得玩家必须使用陆军逐步推进，而难以使用狐步舞者战机等空军进行空袭。",
                      children: []
                    },
                    {
                      text: "玩家在任务途中可能会突然遭到从核心区域飞来的空中要塞伊利卡拉的攻击。这主要是因为玩家的核武器或支援技能对它们造成了伤害吸引仇恨所导致的。",
                      children: []
                    },
                    {
                      text: "如果玩家派遣左下角的部队试图走捷径穿过一座桥梁直接袭击中心高地的天剑防御系统，则会触发一名乘坐钻地运输车的渗透者突然出现并试图炸毁桥梁(钻地运输车和渗透者免疫任何负面效果，包括恐怖无人机与契特卡伊的寄生，工程师也无法解除渗透者安装的炸弹)。需要指出的是，该炸弹会连桥梁维修小屋也一并炸毁，这也是无敌的桥梁维修小屋在全游戏唯一能被摧毁的情况。但玩家可以通过另一种方式阻止炸桥，方法如下：在触发范围之外派遣一辆精英级磁能坦克并部署核能奔涌与铁幕，强行通过桥梁，通过强制碾压来阻止试图炸桥的渗透者。钻地运输车也可以被集火摧毁。如果玩家成功阻止炸桥，可通过多种方式扫清该区域的防空巨像与防御塔，并直接威胁该区域的天剑防御系统。",
                      children: [
                        {
                          text: "不过玩家也可以在断桥前派遣部队冲刺过桥，如远程攻城武器，并令他们凭借射程优势直接威胁敌方的包括天剑防御系统和超级武器在内的核心基地。这也可以说是另一种逃课打法。",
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
                      text: "设定上，本关的天剑防御系统可以屏蔽敌人在其周围发动支援技能，但部分支援技能并未被屏蔽。",
                      children: []
                    },
                    {
                      text: "在任务已经完成后，副官仍会继续为玩家播报“任务目标一：摧毁七座天剑防御系统”。",
                      children: []
                    },
                    {
                      text: "在彩蛋部分，若玩家在双上校救出沃尔科夫并逃离的阶段进行读档，则二者的持续治疗效果会消失。这将极大增加三人对抗傀儡大军的难度。",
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
                      text: "Version 3.3.6 被添加",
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
          name: "死神之手",
          image: "File:Soviet 24 Deathshand.png",
          summary: "这场大规模袭击造就了不计其数的毁灭与死亡，但也同时为苏联军队铺就了进军莫斯科的康庄大道。尤里所藏身的克里姆林宫已近在眼前，但苏联也必须警惕他遍布在这片大地上的底牌和诡计。这是终焉的时刻，也是最终的决战。",
          detailPage: {
            title: "死神之手",
            url: "https://moapyr.miraheze.org/wiki/%E6%AD%BB%E7%A5%9E%E4%B9%8B%E6%89%8B"
          },
          infobox: {
            title: "死神之手",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "致命冲击"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "现实与真实"
                  },
                  {
                    label: "之后",
                    value: "通天之塔"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，莫斯科"
                  },
                  {
                    label: "结果",
                    value: "苏联暂时胜利\n收复了莫斯科\n杀死了尤里\n沃尔科夫牺牲"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "苏维埃联盟"
                  },
                  {
                    label: null,
                    value: "厄普西隆军\n被心控的苏俄黑卫队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "找到并摧毁所有铁幕装置瓦解护盾\n摧毁克里姆林宫和埃列什基伽勒之手\n杀死尤里"
                  },
                  {
                    label: null,
                    value: "击退进攻莫斯科的苏军\n平安将尤里撤离战场\n将苏军引入尤里设下的圈套"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "全苏联军备\n百夫长攻城机甲\n天启坦克\n轰鸣防空导弹\n半机械人先驱\n雷泽诺夫和库可夫\n契特卡伊"
                  },
                  {
                    label: null,
                    value: "全厄普西隆&苏俄军备\n恶灵摄魂师\n埃列什基伽勒之手\n佩龙旗舰\n被动能控制的超级沃尔科夫\n尤里"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Hanxi"
                  },
                  {
                    label: "触发",
                    value: "Esther"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "这场大规模袭击造就了不计其数的毁灭与死亡，但也同时为苏联军队铺就了进军莫斯科的康庄大道。尤里所藏身的克里姆林宫已近在眼前，但苏联也必须警惕他遍布在这片大地上的底牌和诡计。这是终焉的时刻，也是最终的决战。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动：死神之手是苏维埃联盟第二幕中的第十二个任务，也是苏联在第二幕的结局任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "我们早应该预料到这种情况，尤里并不诉求创建自己的半机械人大军：他制造了一个异常强大的半机械人，然后利用他将自己的心灵控制能力晋升到全新的层次。一直以来我们都很清楚，半机械大脑是无法被心灵控制所侵蚀的，但始料未及的是他居然会利用心灵动能把机械体当作傀儡一样操纵起来！如果他将这种邪恶的力量在心灵专家中普及的话，厄普西隆军将会无人能敌！而这场突如其来的变故，也意味着时隔数十年后，我们要再次与沃尔科夫兵戎相见，只是这次我们没有重新编程的机会，他也不再是能够恢复理智的暴走战士。我们之前亲手埋葬了鲍里斯，即使他的心灵可能依旧坚挺且对发生的一切心知肚明。现在我们别无选择，只有再一次埋葬沃尔科夫。"
                },
                {
                  type: "paragraph",
                  text: "我们遭受了无比惨痛的损失，而且情况在一步步恶化，由于我们无法精确校准卫星来发射这些未经测试的导弹，许多我们自己的同志也死在了这场太空轰炸中。诚然增幅器已经严重受损，不会再对我们的部队产生威胁。但是克里姆林宫周边一带依旧被神秘的阴影笼罩着。很明显，虽然这次轰炸成功地炸开了前往莫斯科心脏地带的道路，但庞大的铁幕装置网络在保护自身的同时也依旧在保护着尤里最后的藏身处。强化的磁能武器，庞大的铁幕护盾，一想到尤里将我们的科技强化到了如此地步便令人不寒而栗。尽管如此，将军同志，你必须要做个了断，使我们牺牲的同志能够瞑目。请铭记，世界革命的理想决不能就此消逝。杀死尤里，终结这场疯狂的闹剧！"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁尤里藏身的克里姆林宫"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "你成功了，同志。当我们以为一切努力都将付诸东流时，是你挺身而出成为中流砥柱，终结了尤里的阴谋。叛徒已被翦除，祖国已被光复。现在是时候重建世界革命的大业了，而你将会成为革命的新领袖。苏维埃万岁！",
                  attribution: "- 战场报告"
                },
                {
                  type: "paragraph",
                  text: "诡计多端的尤里尝试以庞大的厄普西隆军队和大量铁幕装置组成的迷魂阵来阻止苏军攻入克里姆林宫，甚至投入了秘密研发的埃列什基伽勒之手、建造完成的佩龙旗舰以及被心灵动能控制的超级沃尔科夫，意图进行最后的负隅顽抗。但这一切在将军同志的指挥面前都变得徒劳无功：克里姆林宫最终倒塌，尤里本人也在尝试撤离莫斯科的过程中被发现并杀死。"
                },
                {
                  type: "paragraph",
                  text: "叛徒尤里终于伏诛，祖国也终于光复。从斯大林顿到莫斯科，这场一年之久的复国战争终于以苏维埃俄罗斯的胜利而告终，而领导了这一场场胜利的将军同志，也自然而然地在万众支持下被选为了已故总理罗曼诺夫的继任者。尤里伏诛两天后，苏维埃俄罗斯在莫斯科举行了盛大的阅兵式，庆祝祖国光复和新总理的上任。"
                },
                {
                  type: "paragraph",
                  text: "但是，包括将军同志在内的所有人都未曾想到，尤里不过只是将他们引到莫斯科的诱饵，而一场真正能够造成他们在瞬间毁灭的灾难正悄然来临……"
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
                          text: "初始资金：$200000",
                          children: []
                        },
                        {
                          text: "敌方的进攻强度较低",
                          children: []
                        },
                        {
                          text: "玩家可以发动月球空投的次数：15次；冷却时间：5分钟",
                          children: []
                        },
                        {
                          text: "位于外城区隐形的铁幕装置数量：一座",
                          children: []
                        },
                        {
                          text: "玩家可以无限重新生产百夫长攻城机甲",
                          children: []
                        },
                        {
                          text: "玩家最多可以重新调遣库可夫与雷泽诺夫各三次",
                          children: []
                        },
                        {
                          text: "无干预情况下，敌方的超级武器只会将玩家盟友锁定为攻击目标",
                          children: []
                        },
                        {
                          text: "玩家剩余的机动建设车将在相应文本触发后约3分钟30秒到达战场，共六辆",
                          children: []
                        },
                        {
                          text: "契特卡伊第一次倒下后，可以在3分钟后重返战场",
                          children: []
                        },
                        {
                          text: "如果无其它因素影响，埃列什基伽勒之手将在任务开始约66分钟后升空",
                          children: []
                        },
                        {
                          text: "摧毁克里姆林宫3分钟30秒后，尤里会在地图边缘的5个随机地点之一现身，并尝试乘坐运输艇撤离",
                          children: []
                        },
                        {
                          text: "通往地图右下角铁幕装置所在区域的桥梁无需修复",
                          children: []
                        },
                        {
                          text: "敌方仅会派遣一辆机动建设车建立前哨站训练大量步兵压制玩家，且会有相应的视野提示",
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
                          text: "初始资金：$160000",
                          children: []
                        },
                        {
                          text: "敌方的进攻强度中等",
                          children: []
                        },
                        {
                          text: "玩家可以发动月球空投的次数：12次；冷却时间：6分钟",
                          children: []
                        },
                        {
                          text: "位于外城区隐形的铁幕装置数量：三座",
                          children: []
                        },
                        {
                          text: "玩家可以重新生产百夫长攻城机甲一次，且第二台百夫长的耐久度和生产速度有所提升",
                          children: []
                        },
                        {
                          text: "玩家最多可以重新调遣库可夫与雷泽诺夫各两次",
                          children: []
                        },
                        {
                          text: "无干预情况下，敌方的超级武器将玩家盟友和玩家锁定为攻击目标的概率相等",
                          children: []
                        },
                        {
                          text: "玩家剩余的机动建设车将在相应文本触发后约5分钟30秒到达战场，共四辆",
                          children: []
                        },
                        {
                          text: "契特卡伊第一次倒下后，可以在3分钟后重返战场",
                          children: []
                        },
                        {
                          text: "如果无其它因素影响，埃列什基伽勒之手将在任务开始约43分钟后升空",
                          children: []
                        },
                        {
                          text: "摧毁克里姆林宫3分钟20秒后，尤里会在地图边缘的7个随机地点之一现身，并尝试乘坐运输艇撤离",
                          children: []
                        },
                        {
                          text: "在玩家单位接近初始位置下方的废弃基地时，会有乘坐钻地运输车的敌方工程师尝试抢先占领并变卖该基地内的苏联兵营、苏联空军基地和战地情报局",
                          children: []
                        },
                        {
                          text: "位于地图右下角的铁幕装置处增加两辆魔影坦克防守",
                          children: []
                        },
                        {
                          text: "敌方会派遣两辆机动建设车分别建立前哨站训练大量步兵压制玩家",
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
                          text: "初始资金：$125000",
                          children: []
                        },
                        {
                          text: "敌方的进攻强度最高",
                          children: []
                        },
                        {
                          text: "玩家可以发动月球空投的次数：6次；冷却时间：7分钟",
                          children: []
                        },
                        {
                          text: "位于外城区隐形的铁幕装置数量：四座",
                          children: []
                        },
                        {
                          text: "玩家无法重新生产百夫长攻城机甲",
                          children: []
                        },
                        {
                          text: "玩家最多可以重新调遣库可夫与雷泽诺夫各一次",
                          children: []
                        },
                        {
                          text: "无干预情况下，敌方的超级武器只会将玩家锁定为攻击目标",
                          children: []
                        },
                        {
                          text: "玩家剩余的机动建设车将在相应文本触发后约9分钟到达战场，共三辆",
                          children: []
                        },
                        {
                          text: "契特卡伊无法重返战场，若在完成相应目标前倒下则任务将直接失败",
                          children: []
                        },
                        {
                          text: "如果无其它因素影响，埃列什基伽勒之手将在任务开始约35分钟后升空",
                          children: []
                        },
                        {
                          text: "摧毁克里姆林宫约3分钟后，尤里会在地图边缘的9个随机地点之一现身，并尝试乘坐运输艇撤离",
                          children: []
                        },
                        {
                          text: "在玩家单位接近初始位置下方的废弃基地时，会有乘坐钻地运输车的敌方工程师尝试抢先占领并变卖该基地内除磁能反应炉外的所有建筑",
                          children: []
                        },
                        {
                          text: "位于地图右下角的铁幕装置处增加两辆魔影坦克防守，且在玩家接近时会遭遇魔影坦克和暴君小队突袭",
                          children: []
                        },
                        {
                          text: "废弃基地旁的科技机械维修车间会被移除",
                          children: []
                        },
                        {
                          text: "任务中期，敌方会变卖黑色警卫队持有的宫殿，并在原位置建造一座核弹发射井",
                          children: []
                        },
                        {
                          text: "相比于前两个难度，尤里会更及时地根据玩家单位生产倾向采取反制措施",
                          children: []
                        },
                        {
                          text: "厄普西隆前线基地内的一座粉碎回收厂被铁幕装置替代，意味着玩家要多摧毁一座铁幕装置",
                          children: []
                        },
                        {
                          text: "敌方会派遣三辆机动建设车分别建立前哨站训练大量步兵压制玩家",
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
                      file: "File:S24B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Promo deathshand.png",
                      caption: "本任务的预告图"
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
                          text: "在佩龙旗舰出现后，找到并占领城内的两座高级雷达站，并同时保留这两座高级雷达站一小段时间，就可以通过骇入佩龙旗舰的系统以夺回其控制权。",
                          children: [
                            {
                              text: "注意：如果在副官提示前就提前派工程师进入高级雷达站，则只能对其进行维修，却无法占领。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "首先找到并占领玩家基地和两支友军基地附近的各三座雕像，然后再前往心灵军团基地前方的一个小型敌方基地附近找到一座隐形的人形小雕像，并派一名可驻扎建筑的步兵进驻。驻扎该雕像后，大量精英级动员兵和防空步兵将会陆续从天而降至此处。",
                          children: [
                            {
                              text: "该彩蛋的英文名称：'Spirits of Soviet Martyrs'，即“苏军阵亡将士的英灵”。因此他们不能被心灵控制，同时耐久度也小幅度提高。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "本任务还有一个仅能在终结难度触发的彩蛋，需要条件如下：",
                          children: [
                            {
                              text: "1. 保护克里姆林宫的铁幕效果已经解除。",
                              children: []
                            },
                            {
                              text: "2. 成功夺回佩龙旗舰的控制权。",
                              children: []
                            },
                            {
                              text: "3. 未因生产某种单位过量而导致尤里采取反制措施。",
                              children: []
                            },
                            {
                              text: "4. 玩家此时拥有的建造场和机动建设车两者数量相加起来不超过1个。",
                              children: []
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: "paragraph",
                      text: "以上条件满足后，“神秘人”会在克里姆林宫处乘坐钻地运输车离开，两只埃列什基伽勒之手会永久瘫痪。"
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
                      text: "本任务的名称有可能对应的三种含义：",
                      children: [
                        {
                          text: "取自现实中的死手系统，一种可以按照预定程序打击任何射程单位内国家的自动化核反击体系。由苏联在八十年代初建立，之后的五常有核国家也都建立了类似的核反击系统。在西木工作室出品的沙丘系列游戏中也有对应致敬的超级武器技能。",
                          children: []
                        },
                        {
                          text: "本任务中的“终级单位”——埃列什基伽勒之手。埃列什基伽勒（Ereshkigal，Эрешкигаль）是美索不达米亚神话中掌管冥界的女神，常与死亡联系在一起。正因为如此，埃列什基伽勒之手也被叫做“死神之手”。",
                          children: []
                        },
                        {
                          text: "在原先的设定中，本任务的终极单位是死神之手洲际导弹。该单位并没被运用在游戏中，现在它已被同样拥有死神之手之名的埃列什基伽勒之手替代。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务沿袭了红色警戒2、红色警戒3以及2.0版本中的数个任务的设计：",
                      children: [
                        {
                          text: "红色警戒2第十一个苏联任务红色革命中苏联前往莫斯科并摧毁克里姆林宫，消灭叛徒尤里的情节；",
                          children: []
                        },
                        {
                          text: "红色警戒3第九个盟军任务月亮永远无法到手中苏联使用连环铁幕保护的机制；",
                          children: []
                        },
                        {
                          text: "2.0版本第八个苏联任务机甲风暴中从中国获取的百夫长攻城机甲被用于收复莫斯科的情节。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务中的两个BOSS级单位——埃列什基伽勒之手和被心灵动能控制的超级沃尔科夫在游戏定位上类似于火线风暴中的核心守护者。他们所对应的都是战役中守卫敌军核心的最终底牌，且很难击破。相比于后者，埃列什基伽勒之手和超级沃尔科夫具有极高的耐久度和极高的自回复，在设定上不可能通过剧情以外的办法击杀。",
                      children: []
                    },
                    {
                      text: "无论玩家以何种方式攻击尚未罩上铁幕的克里姆林宫，克里姆林宫的血量都只能被削减到50%，超出的伤害会以极快的速率回复。这是一种防止玩家跳过剧情的保护措施。",
                      children: []
                    },
                    {
                      text: "本任务共有四种可能的情况导致两只埃列什基伽勒之手升空：",
                      children: [
                        {
                          text: "1. 任务开始后正常经过相应时间：休闲难度约66分钟，普通难度约43分钟，终结难度约35分钟；",
                          children: []
                        },
                        {
                          text: "2. 摧毁所有隐形铁幕（终结难度下还需摧毁厄普西隆前线基地内的一座铁幕后触发）后经过相应时间：休闲难度约42分钟，普通难度约18分钟，终结难度约10分钟；",
                          children: []
                        },
                        {
                          text: "3. 玩家或友军的任何地面单位（包括伪装后的单位）推进至接近克里姆林宫的区域；",
                          children: []
                        },
                        {
                          text: "4. 厄普西隆建造场数量仅剩不超过一座。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务开头使用的背景音乐出自Smiechu的曲目Annihilation March；埃列什基加勒之手升空后的BGM为Caerula Sanguis的曲目Mind Predator；同超级沃尔科夫战斗期间的背景音乐出自World Beyond的曲目Heavy Duty。",
                      children: []
                    },
                    {
                      text: "在第二次世界大战的西班牙事件中，盟军曾试图夺得沃尔科夫的控制权，结果使沃尔科夫进入狂暴状态，最终苏联部队不得不亲手把沃尔科夫摧毁。而在本任务中，沃尔科夫被心灵动能操控，而最后提出的方案是用沃尔科夫的爱犬——契特卡伊来摧毁他。不免讽刺的是，这也是苏联部队第二次亲手将沃尔科夫摧毁。值得一提的是，在原作中，虽然契特卡伊没有登场，但是倘若沃尔科夫陷入暴走后，玩家可以尝试训练军犬将其秒杀，某种意义上也是与本任务中的契特卡伊对应了。",
                      children: []
                    },
                    {
                      text: "本关中的恶灵防空巢释放的恶灵截击机对飞行单位的伤害很高，即使再坚固的飞行器也会被几发就击落。而且在杀死尤里前恶灵防空巢无法通过任何方式摧毁。",
                      children: [
                        {
                          text: "这也导致通过特殊手段获取的佩龙旗舰是玩家在本关唯一能在克里姆林宫及其右边的厄普西隆空军基地附近自由使用的空中战力。因为佩龙旗舰不会被恶灵防空巢视为攻击对象，而且就连炼狱防空平台的恶灵拦截机也只会围着佩龙旗舰乱飞，而无法开火。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本关任务中真正意义上被心灵控制的苏俄部队只有克里姆林宫周围的黑色警卫队。任务中出现的紫色苏俄军队是使用苏俄装备的厄普西隆部队，不过部分开发成员表示，这些部队是“主动归顺于厄普西隆的苏俄部队”也是一种可能的说法。",
                      children: []
                    },
                    {
                      text: "本关中尤里会与玩家展开多种互动。如果玩家开始建造基洛夫飞艇，尤里会用“现在都什么年代了”来嘲笑它的过时；当玩家开始建造任何其它空中装甲单位时，尤里又会嘲讽说玩家的一举一动都逃不过他的眼睛；如果玩家生产任意强力单位超过15个还会触怒尤里，导致其命令全部生产设施生产心灵控制单位作为反制措施。此外，如果玩家建造或占领了战争工厂，还会出现全地图的废弃厄普西隆军载具突然集体“诈尸”来袭击玩家的诡异事件。",
                      children: []
                    },
                    {
                      text: "本关中的铁幕装置自带的无敌状态其实不是无缝衔接的，因此玩家只要派遣部队持续攻击这些铁幕装置，就能在无敌状态的间隙中伤害甚至摧毁它们。这点使得玩家可以无视顺序地破坏铁幕装置，这算是破解“铁幕迷魂阵”的一种取巧方法。",
                      children: []
                    },
                    {
                      text: "和其他结局关一样，本关所有厄普西隆军建筑无法被占领。",
                      children: []
                    },
                    {
                      text: "在尤里试图撤退的阶段，玩家可以派遣通过“革命思想教育”获得的心灵精英前往埋伏点来控制尤里用于撤退的神舟运输艇，从而达成“俘虏尤里”的壮举。",
                      children: []
                    },
                    {
                      text: "本关可以实现一些比较特别的偏门套路，在下方表格中详细了解：",
                      children: []
                    }
                  ]
                },
                {
                  type: "paragraph",
                  text: "偏门套路"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "本关的超级沃尔科夫其实可以通过除契特卡伊以外的手段杀死：",
                      children: [
                        {
                          text: "1. 正常情况下超级沃尔科夫根本无法被常规武器击杀，但桥梁这类“地形杀”除外。",
                          children: []
                        },
                        {
                          text: "2. 因此，只要设法将沃尔科夫引向右下角的桥梁，并卡好时间在桥梁小屋上设置定时炸弹，这样当沃尔科夫走到桥上时桥梁被摧毁，沃尔科夫就会直接掉落死亡。",
                          children: []
                        },
                        {
                          text: "3. 然而，如果玩家是在契特卡伊出场之前就杀死了沃尔科夫，则会卡触发导致一直什么都不发生，克里姆林宫也不会自毁。直到玩家部署契特卡伊到战场上后，接下来的尤里逃亡的剧情才会触发。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本关的克里姆林宫其实可以被玩家通过非作弊手段摧毁：",
                      children: [
                        {
                          text: "1. 要做到这点，关键在于对时机的把握。一旦克里姆林宫被罩上铁幕，想不作弊摧毁它是不可能的。因此玩家进攻克里姆林宫的时间越早越好。",
                          children: []
                        },
                        {
                          text: "2. 在玩家准备好充足数量的自爆吉普车后，就可以放弃基地，全军出击从敌方薄弱处的右上角或左下角攻入。务必在铁幕迷魂阵形成之前攻到克里姆林宫下。",
                          children: []
                        },
                        {
                          text: "3. 在不计损失打到克里姆林宫处后，如果玩家将克里姆林宫打到半血以下，克里姆林宫就会以极快速度回复到半血。要想摧毁它，必须瞬间伤害值达到某个限度才行。此时命令所有自爆吉普车贴近后同时自爆，就会看到克里姆林宫瞬间被摧毁的场面（要想摧毁半血的克里姆林宫需要至少4辆自爆吉普车）。",
                          children: []
                        },
                        {
                          text: "4. 然而，在克里姆林宫被摧毁的瞬间，玩家就会任务失败。这是因为制作组设置只要克里姆林宫在沃尔科夫死前被摧毁，就会一律判定为作弊导致任务失败。而唯一能让克里姆林宫毁灭还不会导致任务失败的手段就只有杀死沃尔科夫。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本关的埃列什基伽勒之手其实可以被玩家通过非作弊手段来击落：",
                      children: [
                        {
                          text: "1. 要做到这点，关键在于两种单位：轰鸣防空导弹（高爆发）和氧化者防空支援车（可叠加的削弱BUFF）。因此玩家必须先准备好大量的轰鸣导弹。",
                          children: []
                        },
                        {
                          text: "2. 在两个友军被消灭后，用一辆部署后的轰鸣去吸引打建筑的埃列什基伽勒之手的仇恨（部署后的轰鸣本质上也是建筑），然后用任意防空单位去吸引打部队的埃列什基伽勒之手的仇恨。两只手的仇恨值不会消失，只要玩家操作得当便可以使两只手一直追击防空单位；如果玩家嫌操作麻烦也可以用十几个维修无人机持续维修被埃列什基伽勒之手攻击的单位，形成僵持局面。",
                          children: []
                        },
                        {
                          text: "3. 之后，通过“革命思想教育”逆向工程并训练出大量心灵精英前去控制大量天蝎组织基地的氧化者防空支援车。注意：必须给敌方基地留下必要的建筑，而且当AI造出一个氧化者就必须马上心灵控制，这样AI一直凑不齐小队所需的预定数量，就会源源不断地补充氧化者。",
                          children: []
                        },
                        {
                          text: "4. 准备完毕后，让大量轰鸣和氧化者摆出合理阵型，一旦将任意埃列什基伽勒之手引入氧化者的射程后，将所有轰鸣同时部署，之后就有概率可以看到“无敌”的埃列什基伽勒之手被瞬间击落的场面。如果玩家是在跟埃列什基伽勒之手僵持中的话，也可以派上述单位主动靠近埃列什基伽勒之手，并用同样手段击落之。",
                          children: []
                        },
                        {
                          text: "5. 然而，在任意埃列什基伽勒之手被击落的瞬间，玩家就会任务失败。这是因为制作组将埃列什基伽勒之手的触发设置成只要被任何外力摧毁，就会一律判定为作弊导致任务失败。而唯一能让埃列什基伽勒之手坠毁还不会导致任务失败的手段就只有杀死尤里本人。",
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "paragraph",
                  text: "以上能够实现的偏门套路，均为制作组没有考虑到一些专门研究游戏机制和代码的玩家所致。"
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
                      text: "本关里出现的佩龙旗舰虽然是史诗单位，却因为护甲类型并不免疫心控。因此当玩家获得恶灵摄魂师后，用铁幕保护它不受恶灵防空巢的攻击，然后就可以心控佩龙旗舰。这很明显是不合常理的。",
                      children: []
                    },
                    {
                      text: "由于某些原因本关无法训练火炮机车，只能通过火炮机车突袭来部署。",
                      children: []
                    },
                    {
                      text: "前来攻击玩家的大部分敌军都会优先前去攻击玩家初始基地下方的废弃基地，即使那里并未被玩家占领。",
                      children: []
                    },
                    {
                      text: "当玩家派遣纵火狂前往敌方基地时，有时会出现明明纵火狂处于伪装状态却仍会被敌方的非反伪装单位识破并攻击的莫名其妙现象。",
                      children: []
                    },
                    {
                      text: "由于未知原因，在本关结尾时，如果玩家让尤里成功逃出了地图外，之后也有一定概率会出现尤里已死的提示，即使玩家根本没杀死尤里；此外，还有极小概率什么都不会发生，既不提示尤里已死也不宣布任务失败，此时会导致卡关。",
                      children: []
                    },
                    {
                      text: "由于所属方问题，如果玩家的建造厂或其它生产建筑被解除控制前、黑色卫队一方的工程师占领，玩家将会观察到黑色卫队方开始建造美军军备的场景。",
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
                      text: "Version 3.3.6 被添加",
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
          name: "征服者",
          image: "File:Epsilon 13 TheConqueror.png",
          summary: "距列宁斯克航天区基地事件已经过去了两年。苏联举行了第二次阅兵，来纪念他们在第三次世界大战中取得的胜利。尤里从阴影中归来，并打算劫持整个莫斯科。",
          detailPage: {
            title: "征服者",
            url: "https://moapyr.miraheze.org/wiki/%E5%BE%81%E6%9C%8D%E8%80%85"
          },
          infobox: {
            title: "征服者",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "月光"
                  },
                  {
                    label: "下一个",
                    value: "狼群领袖"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "沉默是金"
                  },
                  {
                    label: "平行",
                    value: "暗鸦\n灰飞烟灭"
                  },
                  {
                    label: "之后",
                    value: "复苏"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年9月1日"
                  },
                  {
                    label: "地点",
                    value: "俄罗斯，莫斯科"
                  },
                  {
                    label: "结果",
                    value: "决定性的厄普西隆军胜利\n莫斯科被厄普西隆军占领\n苏俄总理亚历山大·罗曼诺夫被刺杀\n失去总理的苏俄陷入混乱之中"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "心灵军团\n天蝎组织"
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
                    value: "切断莫斯科的电力供应\n控制所有白杨M发射台\n杀死罗曼诺夫总理"
                  },
                  {
                    label: null,
                    value: "击退入侵者\n保护白杨M发射台\n保护并安全撤离总理（如果有需要）"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "魔影坦克\n基础心灵军团军备\n常规苏俄军备\n部分天蝎组织军备\n马尔翁"
                  },
                  {
                    label: null,
                    value: "大量苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Hanxi & Gigacore"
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
              text: "距列宁斯克航天区基地事件已经过去了两年。苏联举行了第二次阅兵，来纪念他们在第三次世界大战中取得的胜利。尤里从阴影中归来，并打算劫持整个莫斯科。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 征服者是厄普西隆军第二幕中的首个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，时机终于成熟了。自我们在列宁斯克航天区的胜利之后已经过了两年，我们已经做好准备了。我们终于要从阴影中浮现，而作为这一切的最好开端就是颠覆苏联的统治，不是吗？今天是苏联举办胜利二周年阅兵的日子，而阅兵的地点正是在莫斯科的中心地区。他们会在阅兵过程中展示几辆白杨M发射台，而虽然这些发射台显然没有武装，它们仍然对我们有用。这些发射台仅仅是一个警示：苏联的第一批MIDAS足足准备了十年之久，所以这短短的两年内苏联根本不可能准备更多的MIDAS炸弹，但却仍然将其作为威慑整个世界的工具。在芝加哥被毁灭后，人们生活在MIDAS可怕的核威慑之下，这就是苏联玩的手段，尽管他们实际上一枚MIDAS都没有，他们的权力结构完全建立在谎言编制的巨网之上。既然如此，你认为假如他们的谎言烟消云散之后，事态会如何发展呢？想必会是绝对的混乱，而这正是心灵军团活动的绝佳环境。"
                },
                {
                  type: "paragraph",
                  text: "是的，我知道莫斯科是货真价实的要塞，能抵挡得住来自外部的任何进攻。但是请相信我，异教，相信我们的新技术。我们将会派出魔影坦克，而你将会负责指挥它们进入莫斯科并在同一时间摧毁所有的核子反应炉，这样一来苏联就无法及时响应并撤离罗曼诺夫。在此之后，整个舞台就都会是我们的了！”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 同时摧毁五座核子反应炉\n任务目标二： 控制并护送所有白杨M发射台前往前哨站\n任务目标三： 在罗曼诺夫逃离这片区域前杀死他"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "苏俄拙劣的表演已经结束了，全世界都会发现他们已经没有MIDAS弹头了。而我们已经从这些升级的白杨M发射台里得到了一些有价值的科技。同时，我们很快就会开始‘死神之手’的建设。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "随着罗曼诺夫总理的死亡，尤里顺利地在克里姆林宫周围树立起了另一座心灵信标，并进入克里姆林宫，正式宣告自己成为了这座宫殿的新主人。莫斯科沦陷，苏维埃俄罗斯瞬间变成了一个“无头巨人”——虽然他的实力依然不可小觑，但没有一个统一的首脑和统帅指挥调度，这个巨人做出的任何反击举措看起来都只是张牙舞爪一般的挣扎而已。厄普西隆军借此也逐步稳固自己对苏俄的掌控，属于厄普西隆的纪元，正式开启。"
                },
                {
                  type: "paragraph",
                  text: "不久之后，异教被派往西班牙执行又一项打击苏联统治的任务：就在心灵军团的主力突袭莫斯科的同时，远在非洲的天蝎组织也积极响应，将位于卡萨布兰卡的拉丁同盟非洲远征军基地一举捣毁，而之前派往苏维埃美利坚的其他部队虽然遭受了一些挫折，但也基本完成了控制美国的任务。尽管苏联在世界各地的重要据点和城市都遭受了打击，但拉丁同盟位于欧洲大陆的行动总部依旧保持完好，不仅如此，他们还希望借由几座之前心灵部门留下的克隆缸来扩充自己的兵力，维护对西欧的控制，这种愚蠢的行为必将受到惩罚。而这次任务的目标也十分简单：使用之前心灵部门在恶魔岛上实验获得的“大地新星”病毒，并将它们植入在克隆缸中。夺回原本属于厄普西隆的东西，然后将这座行动总部彻底摧毁。"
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
                          text: "初始资金: $20000。",
                          children: []
                        },
                        {
                          text: "玩家初始拥有8辆魔影坦克",
                          children: []
                        },
                        {
                          text: "移除了大量驻军、巡逻队与防御建筑。",
                          children: []
                        },
                        {
                          text: "中部核子反应炉附近的一支带闪流步兵的巡逻队会被移除。",
                          children: []
                        },
                        {
                          text: "移除了除阅兵式外所有猎狼犬直升机。",
                          children: []
                        },
                        {
                          text: "第一阶段魔影坦克攻击克林姆林宫区域和精英卫队时才触发警报。",
                          children: []
                        },
                        {
                          text: "第二阶段苏军反击力度最低。",
                          children: []
                        },
                        {
                          text: "苏维埃宫右方的杂物堆中会有一个医疗工具箱。",
                          children: []
                        },
                        {
                          text: "苏军基地和前哨站电力恢复最晚，大约为我方控制的第一辆白杨M抵达左下撤离点。",
                          children: []
                        },
                        {
                          text: "米格X撤离总理倒计时：2分30秒。",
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
                          text: "初始资金: $15000",
                          children: []
                        },
                        {
                          text: "玩家初始拥有6辆魔影坦克",
                          children: []
                        },
                        {
                          text: "较休闲难度下更少的驻军、巡逻队和防御建筑被移除。",
                          children: []
                        },
                        {
                          text: "第一阶段魔影坦克杀死任何苏军部队便会触发警报。",
                          children: []
                        },
                        {
                          text: "第二阶段苏军反击力度大幅增加。",
                          children: []
                        },
                        {
                          text: "第二阶段的敌军出兵频率加快且会使用空降坦克",
                          children: []
                        },
                        {
                          text: "苏维埃宫右方的杂物堆中会有一个医疗工具箱。",
                          children: []
                        },
                        {
                          text: "苏军基地和前哨站电力恢复有所提前，大约为玩家接到白杨M即将逃离的警告时。",
                          children: []
                        },
                        {
                          text: "米格X撤离总理倒计时：2分钟。",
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
                          text: "玩家初始拥有4辆魔影坦克",
                          children: []
                        },
                        {
                          text: "地图上有大量驻军、巡逻队与防御建筑。",
                          children: []
                        },
                        {
                          text: "地图中会有一些额外的磁爆线圈，如开局闸门处。",
                          children: []
                        },
                        {
                          text: "第一阶段魔影坦克显形或被反隐单位探测到便立刻触发警报。",
                          children: []
                        },
                        {
                          text: "第二阶段苏军反击力度最大。",
                          children: []
                        },
                        {
                          text: "可供驻军的建筑物减少，尤其是基地右上角。",
                          children: []
                        },
                        {
                          text: "天蝎组织进攻力度较其它两个难度有所下降。",
                          children: []
                        },
                        {
                          text: "苏军基地和前哨站电力恢复最早，大约为玩家刚重新获得作战控制。",
                          children: []
                        },
                        {
                          text: "米格X撤离总理倒计时：1分30秒。",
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
                      file: "File:E13B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission nodilemma1.jpg",
                      caption: "任务预告图"
                    },
                    {
                      file: "File:Mission nodilemma2.jpg",
                      caption: "任务预告图。当时任务名为“进退两难”（No Dilemma）"
                    },
                    {
                      file: "File:Mission nodilemma3.jpg",
                      caption: "任务预告图。当时任务名为“进退两难”（No Dilemma）"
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
                      text: "有东西从那里出来了！时间问题，赶紧击落它！\n猎狼犬直升机并没有携带任何重要的东西，难道它是个诱饵？",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "摧毁最高指挥部苏维埃宫后会有一架猎狼犬直升机飞出，并生成升级工具箱和钱箱。"
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "该彩蛋是对红色警戒3中升阳帝国战役的第八个任务克里姆林宫的毁灭中片段的致敬。原任务中，当同一建筑被摧毁后，会出现一架运载时间机器的双刃直升机，玩家必须要将其击毁任务才宣告完成。",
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
                      text: "3.3.5版本以前本任务使用的地形是由Speeder制作的另一套更老的地形。",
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
                      text: "任务载入界面和第一阶段的背景音乐是红色警戒3中苏维埃进行曲的翻奏曲。",
                      children: []
                    },
                    {
                      text: "任务第二阶段的背景音乐为PrototypeRaptor制作的乐曲Premeditated Treachery (外部链接)",
                      children: []
                    },
                    {
                      text: "某种意义上来说，本任务是2.0版本中厄普西隆战役的第一个任务进退两难的“继承者”。实际上在开发阶段，本任务的英文名称使用的就是进退两难的英文名No Dilemma。",
                      children: []
                    },
                    {
                      text: "地图上有一座为纪念在血色蔓延中牺牲的鲍里斯而建造的鲍里斯雕像。如果玩家摧毁它会受到部分苏联支援部队的攻击。",
                      children: []
                    },
                    {
                      text: "如果玩家在任务第一阶段直接使用魔影坦克进入克里姆林宫区域，会被副官指责“异教你脑袋进水了？真以为进入这么重要的区域会不被发现吗？”但如果玩家突袭阅兵场或者第二阶段白杨M发射台全部撤离前强行突破克里姆林宫的防御杀死罗曼诺夫总理，会得到副官的称赞“提前一步杀死了罗曼诺夫总理，行啊异教，有两把刷子。”同时任务会在所有白杨M发射台被控制并安全撤离后直接宣告胜利。不过这种“速通方法”不建议在终结难度下进行尝试。",
                      children: []
                    },
                    {
                      text: "在地图的右下方，有一台尚处于开发中的轰鸣防空导弹。",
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
                          text: "地形对照该版本更新的死神之手进行了进一步小幅改动，并在地图上增加了苏联标志地形元素",
                          children: []
                        },
                        {
                          text: "任务简报内容有少量扩充",
                          children: []
                        },
                        {
                          text: "增加了让心灵专家控制白杨M发射车的提示",
                          children: []
                        },
                        {
                          text: "任务结束时，异教本人将与尤里一同出现，最后显示的一段文字也相应进行了改写",
                          children: []
                        },
                        {
                          text: "敌军不再可能生产犰狳重型载具",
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
                          text: "本关地形被重置。对任务各级难度进行了调整",
                          children: [
                            {
                              text: "五座核电站和敌军基地的相对位置发生了改变",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "白杨M的启动/停止所需时间缩短，意味着速度稍微变快",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "罗曼诺夫总理会通过米格X撤离",
                              children: []
                            },
                            {
                              text: "克林姆林宫区域防御大幅增强，因此刺杀队伍中加入马尔翁取代辐射工兵",
                              children: []
                            },
                            {
                              text: "进行了大量设置增加提前击杀罗曼诺夫的难度",
                              children: []
                            },
                            {
                              text: "开局和结尾时玩家的小地图会关闭，且结局建造的心灵信标现在为紫色",
                              children: []
                            },
                            {
                              text: "天蝎组织现在使用螳螂坦克",
                              children: []
                            },
                            {
                              text: "地图右下角增加一个装饰用的轰鸣原型机",
                              children: []
                            },
                            {
                              text: "克里姆林宫的猎狼犬巡逻现在不会波及到第三阶段钻地车钻出来的地方了，但因此巡逻圈子也有所收窄，会更快巡逻完一圈",
                              children: []
                            },
                            {
                              text: "由于科技树调整，坦克碉堡被锁定，但解锁弓箭手",
                              children: []
                            },
                            {
                              text: "黑色卫队现在均为精英级",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "心灵专家的血量和速度有所提升",
                          children: []
                        },
                        {
                          text: "调整了秘密彩蛋",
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
                          text: "魔影坦克现在初始以停火模式出场",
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
                          text: "心灵信标的形象正确地以厄普西隆风格出现",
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
                      text: "Version 3.3.0 被添加",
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
          name: "狼群领袖",
          image: "File:Epsilon 14 Huehuecoyotl.png",
          summary: "拉丁同盟的军队设法保护克隆缸的完好并使其正常工作。为了证明他们没有尤里的技术就一事无成，心灵军团决定夺回克隆缸，并利用基因技术来实现下一阶段的计划。",
          detailPage: {
            title: "狼群领袖",
            url: "https://moapyr.miraheze.org/wiki/%E7%8B%BC%E7%BE%A4%E9%A2%86%E8%A2%96"
          },
          infobox: {
            title: "狼群领袖",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "征服者"
                  },
                  {
                    label: "下一个",
                    value: "记忆之主"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "西班牙，萨拉戈萨"
                  },
                  {
                    label: "结果",
                    value: "厄普西隆军胜利\n拉恩诞生\n苏维埃联盟失去了最后一批克隆缸\n摧毁了拉丁同盟在欧洲的总部"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "厄普西隆总部守卫"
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
                    value: "渗透并保护拉丁同盟控制下的克隆缸\n利用克隆缸生产狂兽人并制造拉恩\n摧毁拉丁同盟基地"
                  },
                  {
                    label: null,
                    value: "保护克隆缸与基地"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "渗透者\n拉恩\n狂兽人\n新兵、弓箭手和病毒狙击手（援军）"
                  },
                  {
                    label: null,
                    value: "大量拉丁同盟军备\n劫掠者武装直升机（援军）\n少量欧洲联盟军备"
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
              text: "拉丁同盟的军队设法保护克隆缸的完好并使其正常工作。为了证明他们没有尤里的技术就一事无成，心灵军团决定夺回克隆缸，并利用基因技术来实现下一阶段的计划。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 狼群领袖是厄普西隆军第二幕中的第二个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“他们就如同多米诺骨牌一般倒下了...随着愚蠢的罗曼诺夫以及最高指挥部不复存在，苏俄的指挥系统瘫痪了，整个国家开始混乱地增强戒备，导致全世界范围内大量的军事调动。但他们对各个大陆的掌控力十分脆弱，所以这无关紧要，共产国际太过分裂，以至于他们都无法长期确保自己的领地免受我们的吞并，他们失败的结局已是必然。然而，我们还是不得不处理其中的一个事态。"
                },
                {
                  type: "paragraph",
                  text: "在入侵西欧之后，拉丁同盟在西班牙建立了基地。如今莫斯科已经陷落，他们看起来正在做接管西欧的准备，他们希望借助他们...不，是我们在萨拉戈萨的克隆设施完成这个“伟大”的目标。看起来渗入苏联的科技数据库还并不够，我们必须将他们军械库中残余的那些属于我的东西彻底销毁。"
                },
                {
                  type: "paragraph",
                  text: "夺回克隆设施的控制权还仅仅只是第一步，我们派出的渗透者携带着我通过对恶魔岛的囚犯进行人体研究得到的，在基因改造方面最新的成果：‘大地新星’病毒试剂。让我们的一名间谍进入克隆设施中，然后你就会亲眼看到‘大地新星’病毒所蕴含着的力量，很快我们就将会有更多的样本投入使用。祝你好运，异教，夺回属于我们的东西，然后彻底地毁灭这里。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 渗透克隆缸以使其感染基因病毒\n任务目标二： 保护克隆缸并摧毁苏联生产设施\n任务目标三： 等待进一步的指示"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "随着拉恩加入我们的军队，我们确立了在对抗残余的驻欧苏联部队时的优势。虽然还有苏联基地在反击，但他们成功的几率每分钟都在下降。无人可以阻挡我们统治世界的步伐。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "萨拉戈萨的行动使尤里大为欣喜。这一次行动不仅又一次对苏联的统治打出了一记重拳，同时也为厄普西隆军添加了一位重量级的战士——拉恩。在拉恩的协助下，厄普西隆军可以在之后的战斗中获得更多的优势，他们在欧洲大陆上的行动也更为畅通无阻。"
                },
                {
                  type: "paragraph",
                  text: "不过，苏联也在不断反击，很快尤里便收到了一个坏消息，一支苏俄的突击队成功突袭了心灵军团位于罗马尼亚的研究基地，这支突击队先是破坏了控制着当地的其他苏军的心灵信标，之后苏联将这座研究基地收为己有。这座研究基地中正在研发一种全新的心灵控制型武器，倘若提早落入苏军的手中，后果将不堪设想。好在第一台成品武器在基地被攻占之前安全逃出。因此，异教需要指挥这台“超级大脑”来夺回研究基地并击溃当地的苏联部队。"
                },
                {
                  type: "paragraph",
                  text: "战争经过一段时间后，因厄普西隆在伊比利亚半岛的军事部署遭到同盟国联军的悖论远征军的大规模攻击而几乎全部被放弃，这座被破坏的基地内的四座克隆缸在长期无人维护的状态下导致其中剩余的“大地新星”病毒发生了恶性变异，变异病毒的蔓延将整个萨拉戈萨都变为了“死城”。直到战争进入了后半部分时，重返欧洲的苏联部队才将这座城市爆发的“生化危机”彻底消除。"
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
                          text: "拉丁同盟的反击力度最低。",
                          children: []
                        },
                        {
                          text: "移除了大量巡逻队和驻军。",
                          children: []
                        },
                        {
                          text: "玩家开局拥有两名渗透者。",
                          children: []
                        },
                        {
                          text: "玩家拥有侦察乌鸦支援技能。",
                          children: []
                        },
                        {
                          text: "拉丁同盟所有的哨戒机炮和烟雾炮台会被移除。",
                          children: []
                        },
                        {
                          text: "在拉恩出场后，克隆缸附近会生成一个护甲加成的工具箱。",
                          children: []
                        },
                        {
                          text: "在拉恩出场一段时间后，苏军会开始生产单位。拉丁同盟的反应时间最慢。",
                          children: []
                        },
                        {
                          text: "在拉恩出场后，苏军会开始不断向城市内空投伞兵，其数量最少。",
                          children: []
                        },
                        {
                          text: "在拉恩出场一段时间后，苏军会发起一次大规模的反击，其强度最低。",
                          children: []
                        },
                        {
                          text: "摧毁克隆缸附近的两辆货车后会各生成一个医疗工具箱。",
                          children: []
                        },
                        {
                          text: "地图正下方有一个额外的医疗工具箱，右下角战地情报局后有一个额外的速度加成工具箱。",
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
                          text: "较休闲难度下拉丁同盟的反击力度大幅增加。",
                          children: []
                        },
                        {
                          text: "较休闲难度下移除了更少的驻军和巡逻队。",
                          children: []
                        },
                        {
                          text: "玩家开局拥有两名渗透者。",
                          children: []
                        },
                        {
                          text: "在拉恩出现一段时间后，苏军会开始生产单位。较休闲难度下拉丁同盟的反应时间有所下降。",
                          children: []
                        },
                        {
                          text: "在拉恩出现后，苏军会开始不断向城市内空投伞兵，其数量有所增加。",
                          children: []
                        },
                        {
                          text: "在拉恩出现一段时间后，苏军会发起一次大规模的反击，其强度有所增加。",
                          children: []
                        },
                        {
                          text: "玩家进入中间的前哨站时会触发拉丁同盟的一波支援。",
                          children: []
                        },
                        {
                          text: "摧毁克隆缸附近的两辆货车后会各生成一个医疗工具箱。",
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
                          text: "拉丁同盟的反击力度最大。",
                          children: []
                        },
                        {
                          text: "地图上有大量巡逻队和驻军。",
                          children: []
                        },
                        {
                          text: "敌方不会电力不足且所有敌军有自我治疗能力。",
                          children: []
                        },
                        {
                          text: "开局仅有一名渗透者。",
                          children: []
                        },
                        {
                          text: "当渗透者经过监狱门口时，门口的军犬会突然移动。",
                          children: []
                        },
                        {
                          text: "在拉恩出现一段时间后，苏军会开始生产单位。拉丁同盟的反应时间最快。",
                          children: []
                        },
                        {
                          text: "在拉恩出现后，苏军会开始不断向城市内空投伞兵，其数量最多。",
                          children: []
                        },
                        {
                          text: "在拉恩出现一段时间后，苏军会发起一次大规模的反击，其强度最大。",
                          children: []
                        },
                        {
                          text: "拉丁同盟军会有部署的辐射工兵进行区域封锁。",
                          children: []
                        },
                        {
                          text: "较普通难度下进入中间哨站敌方触发的援军还有精英级的执政官装甲步兵车。",
                          children: []
                        },
                        {
                          text: "地图中的工具箱数量最少。",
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
                      file: "File:E14B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Huehuecoyotl1.jpg",
                      caption: "预告图1"
                    },
                    {
                      file: "File:Huehuecoyotl2.jpg",
                      caption: "预告图2"
                    },
                    {
                      file: "File:Huehuecoyotl3.jpg",
                      caption: "预告图3"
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
                          text: "地图北部有一处被高水泥壁垒和巨石阻挡的死角区域。进入这里可以获得两个工具箱，休闲与中等难度为揭示全图工具箱和升级工具箱，终结难度为医疗工具箱和升级工具箱。",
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
                      text: "本任务的原名（Huehuecoyotl）是阿兹特克神话中的一位神灵的名字。",
                      children: []
                    },
                    {
                      text: "此任务中拉恩和大量狂兽人从克隆缸中不断生产的场景致敬了2.0版本厄普西隆战役第二个任务克隆源泉中“夺取敌方克隆缸，随后利用这些克隆缸生产更多的狂兽人并创造了拉恩”的设定。有趣的是，克隆源泉中敌方子阵营为古巴，而本关的敌方则是继承了古巴身份的拉丁同盟。",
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
                          text: "任务简报内容有少量改写",
                          children: []
                        },
                        {
                          text: "速度提升工具箱被替换为火力强化工具箱",
                          children: []
                        },
                        {
                          text: "克隆缸附近的区域不再可能在渗透前遭遇大量敌方单位聚集",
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
                          text: "对地形进行了美化。对任务各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "狂兽人群的颜色被替换为品红色",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "地图右下角的战俘营重新定义为“线人所在地”，并将“线人”颜色改为深红色",
                              children: []
                            },
                            {
                              text: "侦测塔被替换为烟雾炮台",
                              children: []
                            },
                            {
                              text: "玩家从阶段二起会获得恢复剂支援技能",
                              children: []
                            },
                            {
                              text: "逃跑的基地车在重新展开后会建造空军基地和作战实验室",
                              children: []
                            },
                            {
                              text: "敌方增加辐射灾厄和大量的欧盟单位",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "拉恩的血量提升，渗透者的血量、视野提升，狂兽人的速度提升",
                          children: []
                        },
                        {
                          text: "恐怖机器人的速度减慢",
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
                      text: "Version 3.3.0 被添加",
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
          name: "记忆之主",
          image: "File:Epsilon 15 Memorydealer.png",
          summary: "在一次意外事件中，控制着苏俄军队的心灵信标被破坏了，苏军还设法占领了一座心灵军团的研究设施：潘多拉枢纽。一辆幸存的新型机动心灵控制装置原型已返回该区域，以夺回基地的控制权。",
          detailPage: {
            title: "记忆之主",
            url: "https://moapyr.miraheze.org/wiki/%E8%AE%B0%E5%BF%86%E4%B9%8B%E4%B8%BB"
          },
          infobox: {
            title: "记忆之主",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "狼群领袖"
                  },
                  {
                    label: "下一个",
                    value: "十字路口"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之后",
                    value: "红衣主教"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "罗马尼亚，布兰"
                  },
                  {
                    label: "结果",
                    value: "厄普西隆军胜利\n夺回了布兰的研究基地\n心灵之主开始投入量产"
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
                    value: "夺回复合研究基地\n消灭苏联部队"
                  },
                  {
                    label: null,
                    value: "防御占领的研究基地\n摧毁心灵之主原型机"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规心灵军团军备\n心灵之主\n部分苏俄军备"
                  },
                  {
                    label: null,
                    value: "大量常规苏俄军备\n两辆天启坦克"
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
                    value: "Thear"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在一次意外事件中，控制着苏俄军队的心灵信标被破坏了，苏军还设法占领了一座心灵军团的研究设施：潘多拉枢纽。一辆幸存的新型机动心灵控制装置原型已返回该区域，以夺回基地的控制权。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动：记忆之主是厄普西隆军第二幕中的第三个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“就像谚语中说的那样：浪费大脑是一件很可怕的事，而苏联则开始猎杀我们之中拥有最强大脑的人。他们已经开始投入更多的时间与资源来针对我们的心灵专家，导致了大量的专家牺牲在战场上。这促使我开始研究一种能够控制心灵的新型载具。"
                },
                {
                  type: "paragraph",
                  text: "在罗马尼亚，我们已经建立了一座研究设施，它被用于开发这种‘装在轮子上的大脑’。这种载具被称为‘心灵之主’，它可以一次控制多个单位。不幸的是，一支行动小队破坏了控制附近苏联基地的心灵信标，因此在那里的苏联部队的心灵控制已被解除，恢复神智的苏军占领了我们的研究设施，还摧毁了几乎所有的心灵之主原型机。幸而有一辆原型机成功逃出并藏了起来。"
                },
                {
                  type: "paragraph",
                  text: "异教，你将会指挥我们投入实战的第一辆心灵之主，利用它夺回我们的研究设施。而其中最重要的部分就是潘多拉枢纽，一旦它被摧毁，我们的研究就必将无法继续。当研究设施被夺回后，组建一支军队然后消灭这个区域的苏联部队。看来这里的心灵信标是时候该被淘汰了。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 重新占领建造场以获得对基地的控制\n任务目标二： 消灭苏联军队\n任务目标三： 保护潘多拉枢纽\n任务目标四： 心灵之主必须在基地被夺回前保持存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "终极的心灵控制坦克，这就是心灵之主。类似于布兰研究基地的失败将不再发生。即使苏联可以针对我们的心灵专家和心灵精英，他们在大规模心灵技术面前也只会如蝼蚁般无能为力。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "这场胜利使得心灵军团可以更为安逸地研究自己的新式武器，并将心灵之主开始投入量产。尤里同时也在筹备接下来的计划——他决定将目前的重点方向聚集在欧洲战场上，盟军已经龟缩在伦敦要塞中很久了，要想设法消灭盟军这最后的立足之地，则必须要先让他们主动行动起来，等他们忙得不可开交之时，再发动突袭才能达到最佳效果。为了将盟军引出伦敦要塞，两支心灵军团的突击队前往目前处于苏俄控制之下的罗马并修建一座心灵控制增幅器。"
                },
                {
                  type: "paragraph",
                  text: "至于尤里最信任的异教，没过多久他便与两位“老朋友”——拉恩和马尔翁在德国博登湖会合，他们要前去抢夺苏联在黑森林战役后收缴的一个装置，这个装置也将会是厄普西隆军之后进攻伦敦要塞的关键..."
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
                          text: "移除了大量驻军、巡逻队和防御建筑。",
                          children: []
                        },
                        {
                          text: "苏军在机场、山道上以及河岸边的伏击力度最低。",
                          children: []
                        },
                        {
                          text: "玩家开局拥有两名工程师。",
                          children: []
                        },
                        {
                          text: "起始位置附近会有一个额外的护甲加成工具箱。",
                          children: []
                        },
                        {
                          text: "一段时间后，会有废弃前哨站内有工程师的提示信息，且附近视野会被揭示。",
                          children: []
                        },
                        {
                          text: "在摧毁机场区域守军后，会获得三辆毒刺无人载具及三名工程师的增援。",
                          children: []
                        },
                        {
                          text: "心灵之主必经之路上的所有EMP地雷被移除。",
                          children: []
                        },
                        {
                          text: "玩家夺回基地控制权后获得的援军最多。",
                          children: []
                        },
                        {
                          text: "苏军不会使用部分支援技能。",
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
                          text: "较休闲难度下移除了更少的驻军、巡逻队和防御建筑。",
                          children: []
                        },
                        {
                          text: "玩家开局拥有一名工程师。",
                          children: []
                        },
                        {
                          text: "废弃前哨站内的一名工程师会被移除。",
                          children: []
                        },
                        {
                          text: "苏军在机场、山道上以及河岸边的伏击力度中等。",
                          children: []
                        },
                        {
                          text: "一段时间后，苏军会在起始位置空降一名辐射工兵与两名闪流步兵攻击玩家。",
                          children: []
                        },
                        {
                          text: "在摧毁机场区域守军后，会获得两辆毒刺无人载具及两名工程师的增援。",
                          children: []
                        },
                        {
                          text: "较休闲难度下地图上会有更多EMP地雷。",
                          children: []
                        },
                        {
                          text: "夺回基地或提前进入敌方主基地后，苏军会在机场区域部署两辆斯大林之拳及建立一定防御工事，并会派遣工程师占领科技机械维修车间。",
                          children: []
                        },
                        {
                          text: "苏军使用的辐射空袭技能冷却间隔有延长。",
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
                          text: "地图上有大量驻军、巡逻队和防御建筑。",
                          children: []
                        },
                        {
                          text: "玩家开局没有工程师。",
                          children: []
                        },
                        {
                          text: "废弃前哨站内的两名工程师会被移除。",
                          children: []
                        },
                        {
                          text: "苏军在机场、山道上以及河岸边的伏击力度最高。",
                          children: []
                        },
                        {
                          text: "一段时间后，苏军会在起始位置空降一名辐射工兵与两名闪流步兵攻击玩家，再过一小段时间后还会再空投一次这样的小队。",
                          children: []
                        },
                        {
                          text: "在摧毁机场区域守军后，会获得一辆毒刺无人载具及一名工程师的增援，苏军也会从起始位置派出一只恐怖机器人。",
                          children: []
                        },
                        {
                          text: "猎狼犬直升机会在一些路口驻扎来阻挡玩家。",
                          children: []
                        },
                        {
                          text: "地图上有大量EMP地雷。",
                          children: []
                        },
                        {
                          text: "夺回基地或提前进入敌方主基地后，苏军会在机场区域部署两辆斯大林之拳及建立一定防御工事，并会派遣工程师占领科技机械维修车间。",
                          children: []
                        },
                        {
                          text: "玩家夺回基地控制权后获得的援军最少。",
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
                      file: "File:E15B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:MemoryDealerpv.png",
                      caption: "2014年1月放出的该战役预告图"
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
                      text: "哎呀妈呀！这都让你找到了！",
                      attribution: "- ？？？"
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "地图右上角被巨石阻挡的区域有5只毒爆虱和一名工程师。找到它们后可以解锁毒爆虱的训练权，且本任务也有对此的提示。",
                          children: []
                        },
                        {
                          text: "控制某辆特殊汽车并使其靠近地图西部的城堡，可以获得一次性导弹攻击技能并触发上述语句。",
                          children: [
                            {
                              text: "该彩蛋是对《Scooby Doo, Where Are You!》第十一集中某个场景的致敬。其中的特殊汽车造型正来源于该片中的the Mystery Machine。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "派兵驻守地图东部的三座地窖后，附近会出现钱箱，玩家也能获得一只额外的侦察乌鸦。",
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
                      text: "本任务在3.3版本的开发阶段曾叫Breed Insane，后来又改为了Creeping Brain，最后又变为了现在的记忆之主。",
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
                      text: "本任务与尤里的复仇中苏联战役的终章任务首脑游戏有一定联系，二者发生地点都在罗马尼亚的特兰西瓦尼亚地区且都涉及到苏联军队与忠于尤里的军队交战。巧合的是，首脑游戏之中要求苏联指挥官摧毁的尤里要塞，恰是以布兰城堡（又称德古拉城堡）为原型——本任务中该城堡出现在了苏俄基地旁的山头上。",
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
                      text: "由于所属方状态设置问题，无论哪个难度下玩家的初始资金都是$35000，不同难度下的初始资金变化并未实现。",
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
                          text: "现在厄普西隆建造场在被占回前遭摧毁会导致任务失败",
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
                          text: "对地形进行了美化和调整。对任务各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "对地图上的建筑进行了调整",
                          children: []
                        },
                        {
                          text: "任务目标一阶段靠近敌军基地时，AI会被开启",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "右下角空地处的苏俄部队颜色改为橙色",
                              children: []
                            },
                            {
                              text: "心灵精英被替换为心灵专家",
                              children: []
                            },
                            {
                              text: "为苏俄基地增加并解锁了空军基地",
                              children: []
                            },
                            {
                              text: "修正了介绍沙丘骑兵的触发",
                              children: []
                            },
                            {
                              text: "挡住一处道路的树丛被改为可破坏岩石",
                              children: []
                            },
                            {
                              text: "更改了苏军在PC基地处补造的哨戒炮的所属，使玩家在占回建造场后不再会获得它们",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "修正了任务目标一的雷达提示，现在会正确指向建造场而不是潘多拉枢纽",
                          children: []
                        },
                        {
                          text: "第一阶段增加小地图",
                          children: []
                        },
                        {
                          text: "初始资金+5000",
                          children: []
                        },
                        {
                          text: "现在只需要清理主基地就能胜利",
                          children: []
                        },
                        {
                          text: "增加并调整了秘密彩蛋",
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
                          text: "心灵军团基地的雷达旋塔不会在任务开局被卖掉了",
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
                          text: "地图东侧的简易跑道处增加一座科技机场",
                          children: []
                        },
                        {
                          text: "科技重机械厂附近增加两个飞毛腿导弹车",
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
                      text: "Version 3.3.0 被添加",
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
          name: "十字路口",
          image: "File:Epsilon 16 Divergence.png",
          summary: "一个虽然损坏但并没被摧毁的盟军装置被德国的苏联军队悄悄运走，并被带到了位于博登湖的新建的研究地点。一对强大的组合将协助当地的心灵军团部队，从苏俄军队那里夺取装置。",
          detailPage: {
            title: "十字路口",
            url: "https://moapyr.miraheze.org/wiki/%E5%8D%81%E5%AD%97%E8%B7%AF%E5%8F%A3"
          },
          infobox: {
            title: "十字路口",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "记忆之主"
                  },
                  {
                    label: "下一个",
                    value: "天赐"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "德国，博登湖"
                  },
                  {
                    label: "结果",
                    value: "厄普西隆军胜利\n获得了突袭伦敦要塞所需的超时空科技"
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
                    value: "苏维埃俄罗斯\n拉丁同盟"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "占领老式超时空传送仪\n消灭苏联部队"
                  },
                  {
                    label: null,
                    value: "保护老式超时空传送仪\n消灭厄普西隆部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "拉恩和马尔翁\n大量心灵军团军备\n劫持者"
                  },
                  {
                    label: null,
                    value: "大量苏俄&拉丁同盟军备\n部分缴获的欧洲联盟和中国军备"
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
              text: "一个虽然损坏但并没被摧毁的盟军装置被德国的苏联军队悄悄运走，并被带到了位于博登湖的新建的研究地点。一对强大的组合将协助当地的心灵军团部队，从苏俄军队那里夺取装置。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动：十字路口是厄普西隆军第二幕中的第四个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“在黑森林防御战的一片混乱中，盟军只来得及将金川工业科学家、西格弗里德以及少量爱因斯坦的遗产进行超时空传送。他们以为一切研究成果都随着MIDAS弹头炸毁命运科技实验室而不复存在了，然而事实并非如此，因为我向苏联透露出这枚弹头的存在之前，就已经调整并削弱了它。多亏了你之前在日本的行动，我从金川工业存储的内部资料中得知了命运科技实验室地下埋藏的神秘装置，我推断只要将弹头削弱，便可以将这座装置保存下来。遗憾的是，虽然部分研究如我所料得以幸存，但那时候我们没有能力去夺取它们。我计划为自己所用的初代超时空传送仪被埋在黑森林复合基地的废墟下，并且被苏联发现了。虽然它在许多方面的性能都不及命运科技建造的超时空传送仪，比如不能传送一个以上的物体，但是苏联人认为这台装置可以为他们所用。可以说自斯大林统治时期以来，他们就一直渴望夺取它并始终没有放弃过这个念头。"
                },
                {
                  type: "paragraph",
                  text: "我们必须马上夺取这台超时空传送仪。一支早些时候被派去执行这个任务的特遣部队失败了，尽管他们用尽了一切手段。拉恩和马尔翁正在被派去恢复与这座基地的联系。在此之后，占领这台装置，保护这台装置的拆除工作顺利完成并消灭苏联军队。拉什迪会用他的钻地运输车将这台装置转移到一个安全的地方。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 让你的部队到达心灵军团前哨站\n任务目标二： 从苏联手中夺回秘密装置\n任务目标三： 保护分解装置的行动\n任务目标四： 消灭敌军部队\n注意： 拉恩和马尔翁必须在到达前哨站前保持存活"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "超时空传送仪现在在我们手中。虽然我们还没有足够的技术和知识来增强它，让它比得上命运科技的第二代原型机，我们仍然可以用它来获得优势。盟军已经在他们的伦敦要塞里苟延残喘了太久。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "心灵军团成功夺取了老式超时空传送仪，这意味着厄普西隆军已经拥有了突袭伦敦要塞的一切必要的物件。没过多久，盟军那边传来了消息：之前解放戛纳的盟军部队收集的情报显示厄普西隆军在摩洛哥修建了另一座心灵控制增幅器，盟军指挥官在接到命令后也即刻动身前往摩洛哥执行任务。这其实就是尤里设计布下的一个诱饵，因为只有这位最强的盟军指挥官离开伦敦要塞，对伦敦要塞的突袭行动才能更为顺利。几乎就在盟军指挥官在摩洛哥指挥战斗的同时，在老式超时空传送仪的帮助下，异教指挥的一批精英突击队，包括一台强大无比的空中要塞神不知鬼不觉地传送到了伦敦...他们要将伦敦变成一片废墟，彻底将盟军最后的立足之地抹除。"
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
                          text: "初始资金：$75000",
                          children: []
                        },
                        {
                          text: "拉恩和马尔翁初始为精英级。",
                          children: []
                        },
                        {
                          text: "敌军反击力度最低。",
                          children: []
                        },
                        {
                          text: "移除了大量敌军驻军、巡逻队和防御建筑。",
                          children: []
                        },
                        {
                          text: "敌方的欧盟单位不会向玩家占领的旧传送仪冲锋。",
                          children: []
                        },
                        {
                          text: "敌方不会使用部分支援技能。",
                          children: []
                        },
                        {
                          text: "地图上有更多工具箱。",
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
                          text: "初始资金：$60000",
                          children: []
                        },
                        {
                          text: "拉恩和马尔翁初始为老兵级。",
                          children: []
                        },
                        {
                          text: "较休闲难度下敌军反击力度大幅增加。",
                          children: []
                        },
                        {
                          text: "较休闲难度下更少的驻军、巡逻队和防御建筑被移除。",
                          children: []
                        },
                        {
                          text: "欧盟军队初始拥有基地内科技建筑维护中心的控制权。",
                          children: []
                        },
                        {
                          text: "当玩家向欧盟前哨站发动进攻以后，敌方会空降大量伞兵并且会有一队由3名海豹突击队和1名疯狂伊文组成的小队从玩家初始位置附近发起背刺。",
                          children: []
                        },
                        {
                          text: "当玩家的单位被前往前哨站路上的一座瞭望塔发现后，会有三名疯狂伊文从地图右侧进入地图，攻击玩家；在通过瞭望塔下方后，苏军会在左侧空投一支步兵小队。",
                          children: []
                        },
                        {
                          text: "苏俄可以生产麒麟坦克并训练旋翼飞行兵。",
                          children: []
                        },
                        {
                          text: "苏俄使用的辐射空袭技能的冷却间隔有延长。",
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
                          text: "初始资金：$50000",
                          children: []
                        },
                        {
                          text: "拉恩和马尔翁初始为新兵级。",
                          children: []
                        },
                        {
                          text: "敌军反击力度最大。",
                          children: []
                        },
                        {
                          text: "地图上有大量的驻军、巡逻队和防御建筑。",
                          children: []
                        },
                        {
                          text: "欧盟军队初始拥有基地内科技建筑维护中心的控制权。",
                          children: []
                        },
                        {
                          text: "当玩家向欧盟前哨站发动进攻以后，敌方会空降大量伞兵并且会有一队由3名海豹突击队和1名疯狂伊文组成的小队从玩家初始位置附近发起背刺。",
                          children: []
                        },
                        {
                          text: "当玩家的单位被前往前哨站路上的一座瞭望塔发现后，会有三名疯狂伊文从地图右侧进入地图，攻击玩家；在通过瞭望塔下方后，苏军会在左侧空投一支步兵小队。",
                          children: []
                        },
                        {
                          text: "在进入前哨站的路口向左移动时，左方的光棱坦克会主动移动至拒马后方进行防御。",
                          children: []
                        },
                        {
                          text: "苏军有额外的两辆斯大林之拳生产坦克攻击玩家。",
                          children: []
                        },
                        {
                          text: "较普通难度下苏俄还可以生产女娲加农炮攻击玩家。",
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
                      file: "File:E16B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission divergence1.jpg",
                      caption: "预告图1"
                    },
                    {
                      file: "File:Mission divergence2.jpg",
                      caption: "预告图2"
                    },
                    {
                      file: "File:Mission divergence3.jpg",
                      caption: "预告图3"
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
                      text: "我们设法利用雷达球侵入了铁幕装置和自爆卡车，尽快行动。",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "从地图南部边缘的湖边进入西边的一处孤立区域并占领尽头处的老式雷达球，可以获得附近几辆自爆卡车的控制权，且会为这几辆自爆卡车提供一次性铁幕保护。"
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
                      text: "本任务的英文名“Divergence”一词通常被用于物理学，用于表示空间内矢量场的发散强度（存在向外辐射能量的源、存在向内吸收能量的源、或矢量之间平行从而无源）。",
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
                          text: "任务简报内容有少量改写",
                          children: []
                        },
                        {
                          text: "更正了苏俄生产CN单位的强度，休闲难度下完全不会生产",
                          children: []
                        },
                        {
                          text: "普通与终结难度下，由于科技树改动，苏俄会使用放射装甲贝塔和辐射空袭，普通难度下辐射空袭的冷却时间会延长",
                          children: []
                        },
                        {
                          text: "敌军增加了迷彩机枪碉堡防御",
                          children: []
                        },
                        {
                          text: "LC基地增加巡逻的劫掠者直升机",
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
                          text: "优化了地形和触发。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "对地图上的建筑和初始军队进行了调整",
                          children: []
                        },
                        {
                          text: "苏俄的颜色由深红改为红色",
                          children: []
                        },
                        {
                          text: "基地建设阶段中，当玩家没有生产设施和工程师时会任务失败",
                          children: []
                        },
                        {
                          text: "如果玩家在旧传送仪拆卸完成前消灭所有敌军，任务会提前完成",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "解锁了暗影环绕，但锁定了速成方尖碑",
                              children: []
                            },
                            {
                              text: "第一阶段增加小地图",
                              children: []
                            },
                            {
                              text: "玩家能在阶段二开始的一段时间后获得分别来自地图东南、西侧的各4辆魔影坦克增援",
                              children: []
                            },
                            {
                              text: "拉恩和马尔翁的初始等级随难度变化",
                              children: []
                            },
                            {
                              text: "第一阶段路上的光棱塔增加以阻止头铁打法",
                              children: []
                            },
                            {
                              text: "旧传送仪处的防守加强，增加了一些EA和CN单位，且其中一座地锤改为铁卫",
                              children: []
                            },
                            {
                              text: "心灵精英被替换为心灵专家",
                              children: []
                            },
                            {
                              text: "降低了步兵回收的价格以防止刷钱",
                              children: []
                            },
                            {
                              text: "地图西侧增加一些可供占领的CN载具，且玩家及AI的部队都不会再攻击空载具了",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "拉恩的射速加快",
                          children: []
                        },
                        {
                          text: "调整了秘密彩蛋",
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
                          text: "拉恩和马尔翁初始就为精英级",
                          children: []
                        },
                        {
                          text: "为心灵军团基地添加了两座地狱热能塔，并清理了部分杂物",
                          children: []
                        },
                        {
                          text: "拉丁同盟控制下的欧洲联盟不会在玩家试图占领盟军战争工厂时卖掉它了",
                          children: []
                        },
                        {
                          text: "苏俄前哨站增加了铁幕装置，原有的另一座战争工厂变为空军基地，拉丁同盟多余的战地情报局分别被换为空军基地和工业工厂",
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
                          text: "删除了大部分地锤防御装置，只留下了最深处的三座",
                          children: []
                        },
                        {
                          text: "地图东南部的废弃苏联矿石精炼厂变成了科技矿石精炼厂，并在初始位置西侧的悬崖上增加了两座额外的科技钻油井和一座科技建筑维护中心；东部的科技钻油井改为科技核电站",
                          children: []
                        },
                        {
                          text: "为心灵军团基地的部队中添加了两辆心灵之主",
                          children: []
                        },
                        {
                          text: "调整了初始资金：由60000/45000/40000变为65000/50000/45000（增加了5000）",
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
                      text: "Version 3.3.0 被添加",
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
          name: "天赐",
          image: "File:Epsilon 17 Godsend.png",
          summary: "欧洲联盟的伦敦要塞屹立的时间已经太长了，对于正在崛起的厄普西隆帝国来说这是无法容忍的，而且关于这颗眼中钉的坏消息已经越积越多了。为此，尤里安排了一场足以彻底终止欧洲联盟军队活动的入侵。",
          detailPage: {
            title: "天赐",
            url: "https://moapyr.miraheze.org/wiki/%E5%A4%A9%E8%B5%90"
          },
          infobox: {
            title: "天赐",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "十字路口"
                  },
                  {
                    label: "下一个",
                    value: "生存本能"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "幽灵狩猎"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "英国，伦敦要塞"
                  },
                  {
                    label: "结果",
                    value: "双方互有胜负\n厄普西隆军攻陷伦敦要塞\n盟军的终极武器悖论引擎得到了保护，但被迫提前升空"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "厄普西隆总部守卫"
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
                    value: "摧毁伦敦要塞\n消灭盟军部队\n摧毁命运科技机库"
                  },
                  {
                    label: null,
                    value: "防御伦敦要塞\n确保机库和悖论引擎的安全"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "空中要塞伊利卡拉\n新兵、弓箭手、心灵精英（与伊利卡拉一起抵达）\n魔影坦克、沙丘骑兵、病毒狙击手、磁震恶徒、劫持者（后续援军）"
                  },
                  {
                    label: null,
                    value: "大量欧盟军备\n部分美国和太平洋阵线军备\n悖论引擎"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Cesare & Beixya"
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
              text: "欧洲联盟的伦敦要塞屹立的时间已经太长了，对于正在崛起的厄普西隆帝国来说这是无法容忍的，而且关于这颗眼中钉的坏消息已经越积越多了。为此，尤里安排了一场足以彻底终止欧洲联盟军队活动的入侵。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 天赐是厄普西隆军第二幕中的第五个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，是时候将盟军最后的立足之处从世界上抹去了！他们那戒备森严的伦敦要塞已经屹立了太久。虽然苏联一直有意无意地无视伦敦要塞的存在，但我们比任何人都清楚，两年的时间足够预备大量武器与对策来为后续的战争做准备。苏联之前尝试占领不列颠群岛的行动失败了，而现在，随着位于德国的初代超时空传送仪归于我们掌控之下，再加上我们制造的新式武器，我们的计划已经准备就绪。而我也相信你可以胜任这样的任务。"
                },
                {
                  type: "paragraph",
                  text: "当沿岸盟军的注意力被我们的海军和空军部队吸引时，我们将在要塞内部亮出这次入侵的真正底牌。手握超时空传送技术后，我们将可以传送我们最新的科技结晶：空中要塞伊利卡拉。它搭载着由我们最忠诚且最精锐的信徒们组成的突击营。伊利卡拉对这次行动而言至关重要，因而它绝对不能被摧毁。在这些部队的配合下，我们将让伦敦要塞陷入火海之中。同时你要注意：盟军在这座城市建造了一个巨大的军事仓库，借以容纳他们大量的作战单位。摧毁它肯定能削弱他们的持续作战能力。因此它是这次任务的首要目标。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁保护命运科技机库的防御指挥部\n任务目标二： 摧毁命运科技机库和盟军部队\n注意： 空中要塞伊利卡拉不能被摧毁"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "我不知道他们到底是预见到了我们的行动，还是已经做好了我们从内部突袭的准备。但我们的确失算了。他们沉着冷静地组织反击以争取时间，并使得大部分主力部队同那台机器一起升空了。大事不妙了！",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "这场突袭行动最终取得了显著的成效：在盟军眼里，如果伦敦要塞都不再安全，那么继续坐困愁城只有死路一条。绝大多数的盟军部队就此开始了一路向南的远征，只有少数部队留守英国和爱尔兰继续与敌人血战。"
                },
                {
                  type: "paragraph",
                  text: "然而对于异教来说，这场行动绝对算不上是胜利，从命运科技机库中飞出的巨大战争机器仅在一瞬间就消灭了厄普西隆军的突击部队。随后这艘名为“悖论引擎”的超级飞船便带领大部分的盟军幸存者安全从英国撤离。尽管心灵军团在锡利群岛布下拦截网试图消灭盟军，但最终行动失败，锡利群岛的拦截部队也都被盟军清剿消灭。"
                },
                {
                  type: "paragraph",
                  text: "局势仿佛在一瞬间突然逆转。在悖论引擎的帮助下，盟军不仅成功与其他留在欧洲和非洲地区盟军部队取得联系并肩作战，还同时借助它那独特的能力对厄普西隆的诸多据点造成了毁灭性打击，其中又以伊比利亚半岛和北非地区尤甚，甚至还导致不少研究设施被彻底荒废。而当盟军朝着位于摩洛哥的另一座武器研究基地发起进攻时，尤里终于坐不住了：他明白，目前的厄普西隆军还无法直接与悖论引擎抗衡，但是这些仍然处于开发阶段的新式武器也绝对不能失去。因此他让异教前去执行这项“回收任务”——不惜一切代价确保武器原型机的安全。"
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
                          text: "初始资金：$10000",
                          children: []
                        },
                        {
                          text: "玩家可以使用暗影环绕技能",
                          children: []
                        },
                        {
                          text: "所有黑幕产生器，英国议会旁的四座光棱塔，命运科技机库旁的两座巨炮，两座爱国者导弹和两座休伯利安炮会被变卖。",
                          children: []
                        },
                        {
                          text: "游戏开始4分钟后玩家会直接获得两座火控穹顶的位置和相关警告。",
                          children: []
                        },
                        {
                          text: "最靠近初始位置的防御指挥部附近一处的视野会被直接揭示。",
                          children: []
                        },
                        {
                          text: "命运科技机库旁的部分天火坦克、英国议会前以及河北岸通讯塔附近的的数名狙击手、全地图的绝大多数幻影坦克、西风火炮、冥卫坦克、停泊的雷神炮艇和暴风雪坦克、所有镇暴部队和艾布拉姆斯坦克都会被移除。",
                          children: []
                        },
                        {
                          text: "全地图只有9支巡逻的部队，它们绝大多数是T1和T2单位，只有2艘雷神炮艇。",
                          children: []
                        },
                        {
                          text: "欧洲联盟不会派遣步兵进驻平民建筑物。",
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
                          text: "初始资金：$5000",
                          children: []
                        },
                        {
                          text: "玩家可以使用暗影环绕技能",
                          children: []
                        },
                        {
                          text: "防御建筑只有巨炮会被变卖。",
                          children: []
                        },
                        {
                          text: "空中要塞伊利卡拉的防御倍率会变为0.8倍，等效耐久度为4320。",
                          children: []
                        },
                        {
                          text: "玩家只有在发现了其中一座火控穹顶时才会得到警告。",
                          children: []
                        },
                        {
                          text: "城区内巡逻的部队暴涨到了35支，其中包括5名狙击手、10艘雷神炮艇和2辆光棱坦克，在命运科技机库旁还有6架警戒的战鹰直升机。",
                          children: []
                        },
                        {
                          text: "欧盟军队则会进驻共14座平民建筑物。",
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
                          text: "初始资金：$0",
                          children: []
                        },
                        {
                          text: "所有防御建筑都会被保留。",
                          children: []
                        },
                        {
                          text: "空中要塞伊利卡拉的防御倍率会变为0.64倍，等效耐久度为3456。",
                          children: []
                        },
                        {
                          text: "玩家只有在发现了其中一座火控穹顶时才会得到警告。",
                          children: []
                        },
                        {
                          text: "较普通难度下驻军和巡逻队还会多出3队巡逻的超时空军团兵、1辆冥卫坦克和4艘雷神炮艇。",
                          children: []
                        },
                        {
                          text: "较普通难度下欧盟军队还会额外进驻8座建筑物。",
                          children: []
                        },
                        {
                          text: "欧洲联盟初始时便拥有科技机械维修车间与科技医院。",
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
                      file: "File:E17B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Godsend2.jpg",
                      caption: "任务预告图，图中可见火控节点的旧模型"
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
                      text: "摧毁大本钟可以获得两个升级工具箱。"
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
                      text: "任务全程使用了一首特殊的背景音乐。由于该音乐在晴天霹雳中伊利卡拉出场时也会播放，因此也被看作伊利卡拉的专属音乐。",
                      children: [
                        {
                          text: "任务结尾还使用了另一首特殊的背景音乐，作者Per Kiilstofte：End Game。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务的地图上出现了几乎所有的与同盟国联军有关的子阵营和国家旗帜。",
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
                          text: "命运科技机库区域的地形有所调整，并在机库前的路口增加了盟军标志地形元素",
                          children: []
                        },
                        {
                          text: "修复了一条没有出现的任务文本",
                          children: []
                        },
                        {
                          text: "结局过场期间的悖论引擎不再会被玩家心灵控制的超时空军团兵或冥卫坦克攻击",
                          children: []
                        },
                        {
                          text: "任务简报内容有少量改写",
                          children: []
                        },
                        {
                          text: "从右侧出现的增援中增加磁震恶徒",
                          children: []
                        },
                        {
                          text: "敌军增加了迷彩机枪碉堡防御",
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
                          text: "空中要塞伊利卡拉的耐久度由4000提升至5400，溶解射线每发威力由24降低回20，但内爆弹每发威力由26提升到30",
                          children: []
                        },
                        {
                          text: "空中要塞伊利卡拉的防御力会在普通和终结难度下受到不同幅度的削弱",
                          children: []
                        },
                        {
                          text: "新增了各种元素，例如更多美国和太平洋阵线的单位，以及盟军国家的旗帜，以体现伦敦要塞聚集了全球各地盟军的设定",
                          children: []
                        },
                        {
                          text: "新增了各种其他难度区别，让休闲难度更简单，终结难度更困难",
                          children: []
                        },
                        {
                          text: "取消了玩家步兵耐久度的提升",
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
                          text: "空中要塞伊利卡拉的耐久度由3000提升到4000，速度由12提升到14，视野增至12；溶解射线每发威力由20提升到24，内爆弹每发威力由24提升到26",
                          children: []
                        },
                        {
                          text: "玩家步兵的耐久度倍率由全局设定的1.3变为1.5，也就是提升了~15%",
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
                      text: "Version 3.3.0 被添加",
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
          name: "生存本能",
          image: "File:Epsilon 18 Lizardbrain.png",
          summary: "在盟军启动他们的秘密武器后的几天内，数十座位于西欧的心灵军团基地被摧毁，众多尤里的渗透者也已被消灭掉了。因为惧怕他的武器生产设施可能会成为欧洲联盟的下一个目标，拉什迪也开始变得小心翼翼起来。",
          detailPage: {
            title: "生存本能",
            url: "https://moapyr.miraheze.org/wiki/%E7%94%9F%E5%AD%98%E6%9C%AC%E8%83%BD"
          },
          infobox: {
            title: "生存本能",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "天赐"
                  },
                  {
                    label: "下一个",
                    value: "血舞"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "瓶颈"
                  },
                  {
                    label: "之后",
                    value: "歇斯底里"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年，悖论引擎升空几天后"
                  },
                  {
                    label: "地点",
                    value: "摩洛哥，图德拉河谷"
                  },
                  {
                    label: "结果",
                    value: "双方互有胜负\n盟军摧毁了厄普西隆在摩洛哥的基地\n厄普西隆军成功撤离了新型武器的原型机"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "天蝎组织\n被心控的美国部队（可能会被解放）"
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
                    value: "护送乌托邦运输舱、毒蜥空中战舰、巨像、暴君和奥普斯坦克原型机安全进入隧道"
                  },
                  {
                    label: null,
                    value: "消灭厄普西隆部队\n摧毁心灵信标以解放被心控的美国部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "常规天蝎组织军备\n基础美国军备\n辐射工兵"
                  },
                  {
                    label: null,
                    value: "大量欧盟军备"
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
              text: "在盟军启动他们的秘密武器后的几天内，数十座位于西欧的心灵军团基地被摧毁，众多尤里的渗透者也已被消灭掉了。因为惧怕他的武器生产设施可能会成为欧洲联盟的下一个目标，拉什迪也开始变得小心翼翼起来。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "临时行动: 生存本能是厄普西隆军第二幕中的第六个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，厄普西隆的未来现在已经被一朵乌云遮蔽。自从那艘令人担忧的飞行器于伦敦要塞升空以来，我们沿着大西洋海岸线的防线与基地不断遭受着毁灭性打击，损失惨重。这种情况又以伊利比亚半岛与北非为甚。利用安置在那台飞船里的新式超时空传送仪，他们几乎能在瞬间将他们的部队传送到我们的基地附近甚至内部，让我们很难采取有效的反击措施，而他们最新的超时空军团更是让战况雪上加霜，不过我也从这种新式科技上看到了一个机遇。因此，我们必须把注意力放在我们在摩洛哥修建的一座主要研究设施上。拉什迪正在那里制造我们最新的武器，他现在急需我们的帮助。"
                },
                {
                  type: "paragraph",
                  text: "我们的情报无法及时应对可能的威胁，因此我们的目标是把研究成果从基地中转移出去。你需要护送一些原型机到达我们安全的地下隧道，随后他们会被转运到另一个基地。其中的一台原型机装载着我最重要的一部分研究成果，而这研究足以改变战争的结局，因此我们绝对不能失去它。最近我已经担惊受怕了很久，忍受不了更多的惊吓了。由于盟军有能力将军队瞬间传送到我们最坚固的堡垒内，力量的天平已经倾斜向他们一边，我们的时间不多了。你不需要过于关注基地的完好，最重要的目标是将这些原型机运输至安全地点。别让我失望，我的天才，每一台原型机都至关重要，这次任务绝对没有失败的余地。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 护送武器原型机进入隧道"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "原型武器现在都安全了，我们得以在欧洲联盟的反击中保全实力。随着我们的基地接二连三地被盟军摧毁，我们需要移动到一个让他们鞭长莫及的位置，并提前打出我们的王牌。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "所有的原型机武器最终全部被安全运送了出去。虽然丢失了许多重要的据点，但至少厄普西隆军保存了不少实力，其他部队也开始重新整合：一些留在当地与盟军对抗，另外一些则向别的战场转移。尤里意识到如今战局的天平已经渐渐开始不再向其倾斜，因此厄普西隆军现在不得不提前打出他们的“王牌”了。"
                },
                {
                  type: "paragraph",
                  text: "然而祸不单行，就在盟军对厄普西隆军逐步施压的同时，苏联也展开了自己的反击计划：首先是在将军同志的带领下，苏联成功夺取了芝加哥的心灵控制增幅器，重新获得了当地的控制权。而美国反抗军也没有闲着，一支获得了悖论远征军部队支援的美军部队甚至还抢得了正在研发阶段的超级武器。当地的心灵军团部队不得不开始展开反制计划，尽管最终他们重新恢复了对美国乃至于北美洲的控制，但这中间付出的代价以及后续的影响依旧给厄普西隆军对美国的掌控造成了些许的不稳定。"
                },
                {
                  type: "paragraph",
                  text: "其次便是苏俄与中国之间的谈判，心灵军团派出了大量部队前去阻止谈判，但用尽浑身解数也没能阻止谈判的顺利进行。尽管最终中俄的谈判最终还是以失败告终，但双方或多或少都缓和了敌对态势，并且都将厄普西隆军视为主要目标。尤里一直以来都认为逐步崛起的中国将会是他征服世界最大的威胁，因此在新加坡谈判之后，他命令拉恩和一支突击队前往中国位于菲律宾莱特湾的海军基地探查情报，结果无意中发现中国已经察觉到了心灵军团位于托托亚岛的火箭发射基地，并已经派遣绝大多数的中国舰队向托托亚岛发起进攻。尤里顿感不妙：因为“王牌”的太空舱降落地点就是那里，而这座基地显然是无法独自抵抗如此大规模的侵略的。如果托托亚岛的基地被摧毁，那后续一切战局的部署都将变成一纸空文。因此他将这个任务指派给了自己最信任的异教：不惜一切代价坚守托托亚岛的基地直到“王牌”安全降临。"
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
                          text: "心控美军基地内的辐射工兵数量较终结难度增加4名。",
                          children: []
                        },
                        {
                          text: "盟军超时空传送部队的数量最少。",
                          children: []
                        },
                        {
                          text: "左下盟军基地内的两座盟军扩展跑道、一座盟军战争工厂和左上角隧道入口附近的所有迷彩机枪碉堡会被移除。",
                          children: []
                        },
                        {
                          text: "玩家基地里有一座停机坪。",
                          children: []
                        },
                        {
                          text: "欧盟控制的尤里雕像会和其他三座一样变为中立可修复的。",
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
                          text: "心控美军基地内的辐射工兵数量较终结难度增加2名。",
                          children: []
                        },
                        {
                          text: "较休闲难度下盟军超时空传送部队的数量大幅增加。",
                          children: []
                        },
                        {
                          text: "在盟军拥有战争工厂的情况下，盟军会定期有坦克援军从左下的三处地点进入地图。",
                          children: []
                        },
                        {
                          text: "左上角会有额外的四辆冥卫坦克；",
                          children: []
                        },
                        {
                          text: "盟军会自动占领地图左侧的科技医院以及地图所有的科技防空导弹。",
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
                          text: "盟军超时空传送的部队最多。",
                          children: []
                        },
                        {
                          text: "心控美军基地内初始有2名辐射工兵",
                          children: []
                        },
                        {
                          text: "移除了心控美军基地的军械库。",
                          children: []
                        },
                        {
                          text: "在盟军拥有战争工厂的情况下，盟军会定期有坦克援军从左下的三处地点进入地图。",
                          children: []
                        },
                        {
                          text: "较普通难度下地图上会有更多的冥卫坦克。",
                          children: []
                        },
                        {
                          text: "盟军会自动占领地图左侧的科技医院以及地图所有的科技防空导弹。",
                          children: []
                        },
                        {
                          text: "地图中会有额外的盟军巡逻队。",
                          children: []
                        },
                        {
                          text: "盟军会使用蜂鸟支援机。",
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
                      file: "File:E18B.png",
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
                      text: "让工程师维修心灵信标可以获得速度提升工具箱和防御强化工具箱。"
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
                      text: "本任务的英文名“Lizard Brain”直译为“蜥蜴的大脑”。由于蜥蜴的尾部可以自行断裂，并在断裂后自行生长，因此许多蜥蜴在遭遇天敌或严重干扰时，会选择自截尾巴，断尾会不停跳动吸引敌害注意，而自己则逃之夭夭，这便是蜥蜴的“生存本能”。这也对应了本关中面对实力差距过于悬殊的欧洲联盟时，天蝎组织选择放弃位于摩洛哥的基地，保住相对更关键的原型机的行动。",
                      children: [
                        {
                          text: "爬行动物的大脑普遍只进化到能掌控生存本能的地步，而神经科学也将高等动物的脑中掌控生存本能的部分称为“蜥蜴的脑”。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "尽管本关的奥普斯坦克已经获得了攻击能力，但它和尚未获得武装的巨像都无法进入坦克碉堡获得保护。",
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
                          text: "简报内容有少量改写",
                          children: []
                        },
                        {
                          text: "玩家获得了更多初始部队",
                          children: []
                        },
                        {
                          text: "鹞式战机不再会攻击5个需撤离的单位",
                          children: []
                        },
                        {
                          text: "敌军增加了迷彩机枪碉堡防御",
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
                          text: "美化了地形。对任务各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "绿色的SC被换成黄绿色，可修复的雕像的颜色变为深紫色",
                          children: []
                        },
                        {
                          text: "对地图上建筑进行了调整",
                          children: []
                        },
                        {
                          text: "对初始军队进行了调整",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "为玩家增加了美军和EP的重工，以及几名偷车贼",
                              children: []
                            },
                            {
                              text: "增加一个SC的AI盟友",
                              children: []
                            },
                            {
                              text: "美军颜色变为深蓝色，以同欧盟部队区分",
                              children: []
                            },
                            {
                              text: "美军基地的光棱塔变为科技机枪塔",
                              children: []
                            },
                            {
                              text: "敌方增加了防御指挥部",
                              children: []
                            },
                            {
                              text: "美军前哨站里的苏俄单位全部改为美军单位，当信标断电后会解除控制",
                              children: []
                            },
                            {
                              text: "敌方主基地内增加两座巨炮",
                              children: []
                            },
                            {
                              text: "玩家基地的核电被换成满员的生化反应室",
                              children: []
                            },
                            {
                              text: "玩家占领潘多拉枢纽后可以建造氧化者、使用剧毒空袭和劫持者空降了",
                              children: []
                            },
                            {
                              text: "玩家的军械库没有冷冻技能",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "本关获得高级产能加成（步兵0.5x，载具0.65x）",
                          children: []
                        },
                        {
                          text: "调整了初始资金，休闲难度下+10000，中等难度下+5000，终结难度下+2500",
                          children: []
                        },
                        {
                          text: "下调了敌军AI的加成",
                          children: []
                        },
                        {
                          text: "去除了玩家基地里的油桶",
                          children: []
                        },
                        {
                          text: "巨像和暴君的速度下调",
                          children: []
                        },
                        {
                          text: "降低了步兵回收的价格以防止刷钱",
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
                      text: "Version 3.3.1 被添加",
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
          name: "血舞",
          image: "File:Epsilon 19 Danceofblood.png",
          summary: "欧洲联盟仍然是一个严重的威胁，这迫使尤里不得不提前打出他的王牌。一个空降舱将会被送向地球，但太平洋上的中国海军跟踪其着陆位置，找到了一个心灵军团掌控的岛屿。",
          detailPage: {
            title: "血舞",
            url: "https://moapyr.miraheze.org/wiki/%E8%A1%80%E8%88%9E"
          },
          infobox: {
            title: "血舞",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "生存本能"
                  },
                  {
                    label: "下一个",
                    value: "机械首脑"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "隐喻"
                  },
                  {
                    label: "之后",
                    value: "力量嗜欲"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "南太平洋，斐济，托托亚岛"
                  },
                  {
                    label: "结果",
                    value: "决定性的厄普西隆军胜利\n天秤安全着陆地球\n中国军队的进攻被击退"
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
                    value: "中国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "保护降落区直到天秤的空降舱到达\n消灭中国部队\n保证天秤的存活"
                  },
                  {
                    label: null,
                    value: "在空降舱着陆前摧毁发射台\n消灭厄普西隆部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量心灵军团军备\n天秤"
                  },
                  {
                    label: null,
                    value: "大量中国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman"
                  },
                  {
                    label: "触发",
                    value: "Sandman"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "欧洲联盟仍然是一个严重的威胁，这迫使尤里不得不提前打出他的王牌。一个空降舱将会被送向地球，但太平洋上的中国海军跟踪其着陆位置，找到了一个心灵军团掌控的岛屿。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 血舞是厄普西隆军第二幕中的第七个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“由于盟军的新式武器对我们的计划造成了重大威胁，我必须要提早打出我的王牌了。异教，在你准备集结一切兵力和资源进攻莫斯科之前，远在我们那遥不可及的月球要塞中，我一直都在研究某种东西，一种能让这颗星球上的每个人的意志都屈服于我的东西。唉，只是现在已经没有足够的时间来解决这些并发问题了，但是我决不允许盟军的行动再继续下去了。"
                },
                {
                  type: "paragraph",
                  text: "欧洲联盟的威胁并不是我们唯一要面对的问题，我征服中国领土的每一条道路都被堵塞了，而现在他们即将成为我们最大的敌人。他们甚至采取了以消灭任何在他们当中出现的背叛者和破坏者为目的的新策略，这种策略有效地破坏了我试图从内部分裂他们的计策。现在进攻中国不过是空费资源和精力。因而我断定，我研究的这项工程将会是对抗中国的关键。然而不幸的是，载有货物的空降舱已经被在菲律宾海巡逻的中国军队发现了，而且他们成功推算出了空降舱的预定着陆位置，也就是我们位于托托亚岛的基地。为了拦截它，绝大部分的中国海军已经出动了。很显然，这座基地是不适合面对这种规模的侵略的。你必须要死守这座基地直到空降舱成功着陆，当你完成这个任务后，利用“王牌”的力量去好好教训那些阻挡在我们面前的愚蠢的敌军。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 保护降落区域直至空降舱到达\n任务目标二： 消灭入侵的中国部队\n任务目标三： 空降舱里的货物不能被摧毁"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "看起来中国已经意识到了他们的挣扎是多么的无力，并在‘王牌’到来之时就丧失了斗志。你确保了天秤的安全着陆，现在我们获得了致胜拼图中最重要的一块，如果我们需要，我们可以将她投入任何战场。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "中国部队在遭遇了天秤并看到她那非比寻常的可怕力量后放弃了进攻，最终不得不撤离托托亚岛。作为“王牌”的天秤安全降临地球，这意味着厄普西隆军现在拥有了可以扭转战争局势的究极武器，尤里相信天秤必将带领大家走向最后的胜利。"
                },
                {
                  type: "paragraph",
                  text: "不过对异教来说，他还有另一个重要的任务需要处理：厄普西隆军在几天前收到的一条来源不明的情报表明，中国在克什米尔建立了一座巨大的军事研究基地，这座基地中不仅有着各种闻所未闻的新奇武器，还有一台强悍无比的战争机器——百夫长攻城机甲。尤里原本派遣了两支部队前往克什米尔来处理这个问题，但随后传来的消息却让他大为震惊：克什米尔科研基地被一枚MIDAS核弹头夷为平地，当地的拉丁同盟部队、包含科研基地的部队在内的中国守军，以及厄普西隆的部队都因为这场大爆炸而共赴黄泉。"
                },
                {
                  type: "paragraph",
                  text: "尤里对于MIDAS核弹头的爆炸感到大惑不解，但眼下最重要的问题是后续部队带来的情报：根据心灵感应检测，云茹和百夫长攻城机甲依旧健在，并且已经与其他中国部队成功会合。而异教的任务，便是将这名天才科学家与她的杰作一同埋葬。"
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
                          text: "初始资金: $65000",
                          children: []
                        },
                        {
                          text: "中国军队进攻力度最低。",
                          children: []
                        },
                        {
                          text: "中国海军与空军支援部队到达时间更慢。",
                          children: []
                        },
                        {
                          text: "开局不久玩家会得到一支鞭打者坦克和加特林坦克小队支援。",
                          children: []
                        },
                        {
                          text: "发射台西南方有火力强化工具箱和护甲强化工具箱各一个。",
                          children: []
                        },
                        {
                          text: "敌方电磁脉冲支援技能冷却时间：10分钟。",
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
                          text: "初始资金: $35000",
                          children: []
                        },
                        {
                          text: "较休闲难度下中国军队进攻力度大幅增加。",
                          children: []
                        },
                        {
                          text: "开局不久玩家会得到一支鞭打者坦克和加特林坦克小队支援。",
                          children: []
                        },
                        {
                          text: "敌方会派出狐步舞者战机编队直接轰炸几处轮式油桶，这会使玩家盟友的防线更快崩溃。",
                          children: []
                        },
                        {
                          text: "敌方会派遣大量狐步舞者战机轰炸火箭发射台。",
                          children: []
                        },
                        {
                          text: "敌方电磁脉冲支援技能冷却时间：9分钟。",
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
                          text: "中国军队进攻力度最大。",
                          children: []
                        },
                        {
                          text: "敌方会派出狐步舞者战机编队直接轰炸几处轮式油桶，这会使玩家盟友的防线更快崩溃。",
                          children: []
                        },
                        {
                          text: "敌方会派遣大量狐步舞者战机轰炸火箭发射台。",
                          children: []
                        },
                        {
                          text: "战斗进行一段时间后，一队老兵级的女娲加农炮会从岛屿西部登陆并进攻（玩家会收到提示信息）。",
                          children: []
                        },
                        {
                          text: "敌方电磁脉冲支援技能冷却时间：8分钟。",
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
                      file: "File:E19B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Mission dob1.jpg",
                      caption: "预告图1"
                    },
                    {
                      file: "File:Mission dob2.jpg",
                      caption: "预告图2"
                    },
                    {
                      file: "File:Mission dob3.jpg",
                      caption: "预告图3"
                    },
                    {
                      file: "File:Mission dob4.jpg",
                      caption: "预告图4"
                    },
                    {
                      file: "File:Mission dob5.jpg",
                      caption: "预告图5"
                    },
                    {
                      file: "File:Dance of blood.jpg",
                      caption: "预告图6"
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
                      text: "地图上的两个大型哨塔在被占领时会各自产生一个升级工具箱和一个防御强化工具箱。"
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
                      text: "本任务中的岛屿曾名为“伊希利安岛（Exilian）”，后来由于发现现实中的托托亚岛位于其相近的位置，而且该岛的外形也与其相似，在3.3.2补丁发布后，本任务的地点名就被改为了托托亚岛。[1]",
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
                      text: "本任务的背景音乐是由Black Ice 9创作的Relativity。（外部链接）",
                      children: [
                        {
                          text: "在天秤着陆后会播放另一首特殊的背景音乐。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务可以看作是尤里的复仇中苏联战役的第五个任务脱离地心引力的反向复刻。",
                      children: [
                        {
                          text: "2.0版本中厄普西隆战役的第二个任务克隆源泉使用了脱离地心引力的一部分地形，不过流程走向与设计思路与本任务没有什么联系。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务中的天秤没有语音，三轮称这是有意为之。[2]",
                      children: []
                    },
                    {
                      text: "即使玩家刚开始就用各种围追堵截的方式把三辆机动建设车给解决掉了，玩家基地上方仍然会建立起一个中国的前哨站取代掉之前友军的前哨站，并且其中的建筑物被拆除后仍能重建。",
                      children: []
                    },
                    {
                      text: "在天秤降落后，如果玩家故意摧毁火箭发射台，副官会评论道“你为什么要这么做？”，但不会有任何其他事件发生。",
                      children: []
                    },
                    {
                      text: "在玩家获得造船厂的控制权之后，清理完包围港口的中国潜艇可以获得一批增援。",
                      children: []
                    },
                    {
                      text: "不同于遭遇战的中国AI，该战役中的AI使用壁垒杀手时瞄准的是防御建筑集群而非战争工厂。",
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
                      text: "右上中国基地里有一辆用于部署成建筑物的载具由于脚本问题无法部署会卡在那里。在触发卖家冲锋之后它会仍然卡在原地，导致玩家的心灵感应器一直显示一条指向玩家基地的虚线。",
                      children: []
                    },
                    {
                      text: "右上中国基地车有概率会因为部队阻挡而未能成功，如果未能展开一段时间后，海岸线处则会出现凭空建造各种建筑物，但会被立刻卖掉的滑稽场景。",
                      children: []
                    },
                    {
                      text: "可能由于触发作者的疏忽，部分外围阵地的厄普西隆友军（比如右上方隘口的守军）并没有和玩家结盟，导致玩家单位经过时会攻击玩家。",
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
                          text: "任务简报内容有少量扩充",
                          children: []
                        },
                        {
                          text: "心灵之主的建造时间略有增长",
                          children: []
                        },
                        {
                          text: "敌军会逐支开始使用辐射四联空袭攻击玩家",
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
                          text: "优化了地形。对各级任务难度进行了调整",
                          children: []
                        },
                        {
                          text: "光照调整，天秤到来后不再会改光照",
                          children: []
                        },
                        {
                          text: "对中国AI进行了强化，任务难度上升",
                          children: [
                            {
                              text: "现在需要摧毁敌军基地内的重工、雷达、战地情报局、EMP控制站和铁幕装置才能触发卖家冲锋",
                              children: []
                            },
                            {
                              text: "右上角的一家敌军现在会向西南方向延伸基地，修建的防御建筑会威胁到发射台区域",
                              children: []
                            },
                            {
                              text: "敌军会使用伞兵攻击基地",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "根据剧情需要对任务进行调整",
                          children: [
                            {
                              text: "增加了两处地道入口以连通主基地区域和发射台区域",
                              children: []
                            },
                            {
                              text: "强化了玩家的初始部队和支援小队",
                              children: []
                            },
                            {
                              text: "玩家的生化反应室附近不正常的新兵现在已正常出现，且其中一部分改为精怪",
                              children: []
                            },
                            {
                              text: "火箭安全降落后，船坞将移交给玩家",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "调整了初始资金，全难度下+5000",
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
                      text: "Version 3.3.2",
                      children: [
                        {
                          text: "根据现实世界的情况更改了任务地点：南太平洋，托托亚岛",
                          children: []
                        },
                        {
                          text: "禁用了天秤的重力场能力",
                          children: []
                        },
                        {
                          text: "天秤在此任务中没有语音了",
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
                      text: "Version 3.3.1 被添加",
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
                    "https://forums.revora.net/topic/107788-exilian-islands-true-identity/?p=1053916",
                    "https://www.youtube.com/watch?v=sNjviyGUaRQ&lc=z120d1tjjxy3y1cag04cj3prut2utpfj3lg0k.1488239370244330"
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
          name: "机械首脑",
          image: "File:Epsilon 20 Machinehead.png",
          summary: "在新加坡击败尤里后，中国军队又对他最宝贵的“王牌”出手了，还将心灵军团的部队引诱到了克什米尔深处的陷阱之中。尤里派出了他的新武器以摧毁中国的战争机器，确保他们不会再影响到自己的大业。",
          detailPage: {
            title: "机械首脑",
            url: "https://moapyr.miraheze.org/wiki/%E6%9C%BA%E6%A2%B0%E9%A6%96%E8%84%91"
          },
          infobox: {
            title: "机械首脑",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "血舞"
                  },
                  {
                    label: "下一个",
                    value: "黑曜石沙海"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "惧之路"
                  },
                  {
                    label: "之后",
                    value: "血怒"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年"
                  },
                  {
                    label: "地点",
                    value: "克什米尔"
                  },
                  {
                    label: "结果",
                    value: "双方互有胜负\n百夫长攻城机甲被摧毁\n云茹逃离\n天秤失控"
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
                    value: "大反抗军\n中国"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "占领中国空军基地\n渗透中国发电厂以瘫痪地锤防御装置\n搜寻并摧毁铁幕装置和所有铁龙坦克\n摧毁百夫长攻城机甲\n杀死云茹"
                  },
                  {
                    label: null,
                    value: "保护云茹\n保护百夫长攻城机甲"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "包括天秤在内的大部分心灵军团军备\n部分厄普西隆总部守卫军备\n劫持者"
                  },
                  {
                    label: null,
                    value: "大量中国军备\n重装部队\n铁龙坦克"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman"
                  },
                  {
                    label: "触发",
                    value: "Sandman"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在新加坡击败尤里后，中国军队又对他最宝贵的“王牌”出手了，还将心灵军团的部队引诱到了克什米尔深处的陷阱之中。尤里派出了他的新武器以摧毁中国的战争机器，确保他们不会再影响到自己的大业。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 机械首脑是厄普西隆军第二幕中的第八个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“中国拥有庞大的军队以及难缠的科技。异教，假如我们放任不管，他们可能会对我的计划造成威胁。起初我认为他们会一直把进攻的方向放在苏俄身上，但他们对托托亚岛的进攻为我敲响了警钟。中国已是铁了心抵抗到底，这让我别无选择，只能在派出更多的部队进攻他们的领土。"
                },
                {
                  type: "paragraph",
                  text: "几天前我们收到了一条来源不明的情报，中国利用他们入侵日本从金川工业获得的科研成果，在克什米尔建立了一座研究设施并研发新的科技。我没有预见到的是，这竟然会是一个引诱苏联以及我们的军队前往克什米尔，并通过一枚MIDAS炸弹埋葬他们的陷阱。虽然苏联人轻率地相信，由于他们的疏忽，一切都在爆炸中消亡了，但我们的心灵感应器看破了表象。在爆炸过后，克什米尔研究设施的领导，中国科学家云茹设法利用先进的黑客技术和对区域地震运动的操控，阻止了对她最新的科研成果：一种全自动攻城机甲的追踪。"
                },
                {
                  type: "paragraph",
                  text: "无论是它还是云茹可能创造出来的其他科技，放任这些事物在我们的世界上存在是一件太过危险的事。虽然为何云茹要摧毁克什米尔的一切以及中国是如何获得MIDAS这两点让人浮想联翩，但无论如何，百夫长攻城机甲以及它的建造者必须被消灭。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 占领所有的中国空军基地\n任务目标二： 等待进一步的指示"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "事情并没有我预想的那样顺利。的确，百夫长攻城机甲被摧毁了，但云茹设法瘫痪了天秤并再次逃到了隧道中。我们不得不派出更多部队到克什米尔以进行追击和撤回...",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "尽管在行动途中遭到了层层阻碍，百夫长攻城机甲最终还是被摧毁了。然而这对于厄普西隆军来说绝对算不上一场胜利：不但云茹最终设法逃离，她还在逃离前瘫痪了天秤，并导致天秤因此失控陷入了敌我不分的狂暴状态。无奈之下，尤里不得不额外派出几支小队兵分两路行动，其中一些人前去救回“王牌”，而另外一些人则去继续追击那位天才科学家。"
                },
                {
                  type: "paragraph",
                  text: "不久后，厄普西隆军的其他部队从克什米尔地区撤离，而恢复理智的天秤则向尤里揭示了之前使他困惑的种种谜团——原来，拉什迪早就有着自己的算盘。两年前在克麦罗沃州的行动中，那颗最后的MIDAS弹头实际上并没有“在隧道内被摧毁”，而是被拉什迪秘密派遣的部队连车带弹头一同拆解并秘密带出了战场，并作为合作互惠的重要物品被移交给了云茹。而这颗MIDAS弹头正是克什米尔一战引发多方势力溃败的元凶。这种无耻的背叛行径让尤里大为震怒，在尝试利用心灵控制增幅器控制天蝎组织的部队未果后，尤里派出了自己最信任的异教，展开了对叛徒的绞杀行动。"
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
                          text: "中国和大反抗军反击力度最低。",
                          children: []
                        },
                        {
                          text: "移除了大量驻军和巡逻队，并且拦截天秤的部队最少。",
                          children: []
                        },
                        {
                          text: "地图上会有两个额外的金钱工具箱。",
                          children: []
                        },
                        {
                          text: "玩家可以使用暗影环绕和动能屏障支援技能。",
                          children: []
                        },
                        {
                          text: "大反抗军基地内的部分磁爆线圈会被移除。",
                          children: []
                        },
                        {
                          text: "玩家开局部队增加4名心灵精英和4名病毒狙击手。",
                          children: []
                        },
                        {
                          text: "玩家会得到额外两辆磁控坦克。",
                          children: []
                        },
                        {
                          text: "玩家会获得更多载有工程师的毒刺载具支援。",
                          children: []
                        },
                        {
                          text: "玩家能得到更多的心灵之主增援。",
                          children: []
                        },
                        {
                          text: "移除了所有进攻空军基地的中国军队。",
                          children: []
                        },
                        {
                          text: "第三阶段天秤降落区的位置会有速度强化与火力强化工具箱各一个。",
                          children: []
                        },
                        {
                          text: "天秤进入大反抗军基地时，敌军不会向天秤反冲锋。",
                          children: []
                        },
                        {
                          text: "敌方的电磁脉冲控制站会在一段时间后才会启动。",
                          children: []
                        },
                        {
                          text: "地图上有一个额外的科技建筑维护中心。",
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
                          text: "较休闲难度下中国和大反抗军反击力度大幅提升。",
                          children: []
                        },
                        {
                          text: "较休闲难度下移除了更少驻军和巡逻队，并且拦截天秤的部队大幅增加。",
                          children: []
                        },
                        {
                          text: "玩家会获得动能屏障支援技能。",
                          children: []
                        },
                        {
                          text: "玩家会获得更多载有工程师的毒刺载具支援。",
                          children: []
                        },
                        {
                          text: "较休闲难度下玩家会得到减少一辆额外的心灵之主支援。",
                          children: []
                        },
                        {
                          text: "敌方会派遣停泊在机场的狐步舞者战机空袭玩家。",
                          children: []
                        },
                        {
                          text: "大反抗军基地内的8座科技核电站处于运作状态。",
                          children: []
                        },
                        {
                          text: "第一阶段玩家要渗透的中国基地内有更多军犬巡逻。",
                          children: []
                        },
                        {
                          text: "第三阶段天秤降落区的位置会有速度强化与火力强化工具箱各一个。",
                          children: []
                        },
                        {
                          text: "第三阶段敌方会派出大量恐怖机器人来拦截天秤。",
                          children: []
                        },
                        {
                          text: "第三阶段隧道维修完成时间会突然缩短5分钟。",
                          children: []
                        },
                        {
                          text: "在玩家行军到一个敌方的防守点时，敌方会派遣附加铁幕的铁龙坦克进攻玩家。",
                          children: []
                        },
                        {
                          text: "厄普西隆打击大反抗军基地的导弹数量增加，并且在导弹攻击后玩家会获得额外援军。",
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
                          text: "中国和大反抗军反击力度最大。",
                          children: []
                        },
                        {
                          text: "地图上有大量驻军和巡逻队，并且拦截天秤的部队最多。",
                          children: []
                        },
                        {
                          text: "敌方会派遣停泊在机场的狐步舞者战机空袭玩家。",
                          children: []
                        },
                        {
                          text: "在玩家行军到一个敌方的防守点时，敌方会派遣附加铁幕的铁龙坦克进攻玩家。",
                          children: []
                        },
                        {
                          text: "第一阶段玩家要渗透的中国基地内有更多军犬巡逻。",
                          children: []
                        },
                        {
                          text: "大反抗军基地内的8座科技核电站处于运作状态。",
                          children: []
                        },
                        {
                          text: "敌方在第一阶段某个时刻会启用南部基地旁的一座科技导弹发射井（玩家会收到提示信息）。",
                          children: []
                        },
                        {
                          text: "地图上的部分科技防御设施在开局就归敌方所有。",
                          children: []
                        },
                        {
                          text: "第三阶段敌方会派出大量恐怖机器人来拦截天秤。",
                          children: []
                        },
                        {
                          text: "第三阶段隧道维修完成时间会突然缩短5分钟。",
                          children: []
                        },
                        {
                          text: "厄普西隆打击云茹亲卫队基地的导弹数量增加。",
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
                      file: "File:E20B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Machineheadmega.png",
                      caption: "预告图"
                    },
                    {
                      file: "File:Libra KO.png",
                      caption: "被云茹影响而暴走的天秤"
                    },
                    {
                      file: "File:Yunru and Libra.jpg",
                      caption: "本关中的天秤和云茹（同人图），作者为林凯诺夫[1]"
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
                          text: "让天秤用重力场摧毁地图中部河流上的两艘渔船可以获得一次性狂暴技能。",
                          children: []
                        },
                        {
                          text: "摧毁地图西南部的一尊佛像可以获得一些工具箱。",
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
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "任务简报和战后尤里的讯息内容有少量改写",
                          children: []
                        },
                        {
                          text: "现在玩家在任务早期必须摧毁隧道前的地锤才能继续前进",
                          children: []
                        },
                        {
                          text: "为其中一处关卡的批量保护建筑的铁幕效果采用了一种专有动画",
                          children: []
                        },
                        {
                          text: "用于破坏电网的小队中增加两名磁震恶徒",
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
                          text: "对地图的建筑进行了调整",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行调整",
                          children: [
                            {
                              text: "天秤在摧毁百夫长后不再会被意外杀死",
                              children: []
                            },
                            {
                              text: "增加了保险触发以使得某“偏门路线”也可以正常通关",
                              children: []
                            },
                            {
                              text: "锁定了一些不该解锁的CN装备，以使有些玩家不再能通过某种将工程师运至北岸的不正常方法占领基地获取它们",
                              children: []
                            },
                            {
                              text: "修改了结局过场以增加合理性",
                              children: []
                            },
                            {
                              text: "互换了磁控坦克和梦魇行者的出现时间，以防止玩家部队后退时磁控坦克可能带来的游戏崩溃",
                              children: []
                            },
                            {
                              text: "由于科技树调整，玩家全难度下都可以使用治疗剂",
                              children: []
                            },
                            {
                              text: "开局获得的绝大部分单位初始老兵级，掠夺者和心灵之主初始精英级，并增加一辆机动粉碎机",
                              children: []
                            },
                            {
                              text: "增援空降现在不需要电力支持，意味着冷却时间变得更短",
                              children: []
                            },
                            {
                              text: "将自爆摩托替换为其他单位，自爆摩托只有LC才有",
                              children: []
                            },
                            {
                              text: "最后的倒计时现在直到百夫长被摧毁才会消失",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "调整了初始资金，休闲难度下+10000",
                          children: []
                        },
                        {
                          text: "梦魇行者增援中的单位数量由每支2名增至每支3名",
                          children: []
                        },
                        {
                          text: "天秤的血量下降，但攻速提升",
                          children: []
                        },
                        {
                          text: "降低了RA1的老式发电厂的血量",
                          children: []
                        },
                        {
                          text: "提升了一些己方单位的速度",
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
                      text: "Version 3.3.3 被添加",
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
                    "https://www.pixiv.net/artworks/68039103"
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
          name: "黑曜石沙海",
          image: "File:Epsilon 21 Obsidiansands.png",
          summary: "尤里不得不惩戒来自厄普西隆内部的背叛，将曾经同他并肩作战的人埋葬在非洲宫殿的废墟中。在启动附近心灵控制增幅器的计划失败之后，尤里决定用武力来解决问题，并再一次派出了他的“王牌”。",
          detailPage: {
            title: "黑曜石沙海",
            url: "https://moapyr.miraheze.org/wiki/%E9%BB%91%E6%9B%9C%E7%9F%B3%E6%B2%99%E6%B5%B7"
          },
          infobox: {
            title: "黑曜石沙海",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "机械首脑"
                  },
                  {
                    label: "下一个",
                    value: "晴天霹雳"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "血怒"
                  },
                  {
                    label: "平行",
                    value: "转瞬即逝"
                  },
                  {
                    label: "之后",
                    value: "绝命毒师\n金属盛宴"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "几内亚比绍，比绍"
                  },
                  {
                    label: "结果",
                    value: "心灵军团胜利\n击溃了天蝎组织的主力部队\n拉什迪悄悄逃离（被厄普西隆军误认为战死），但失去了与天蝎组织残部的联系"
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
                    value: "天蝎组织"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "消灭天蝎组织部队\n杀死拉什迪"
                  },
                  {
                    label: null,
                    value: "消灭心灵军团部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量心灵军团军备\n天秤\n拉恩\n梦魇行者\n巨像\n斯大林之拳\n雷格机动前哨站"
                  },
                  {
                    label: null,
                    value: "全天蝎组织军备\n部分中国军备\n恶灵基因升腾者\n白杨M发射台"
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
              text: "尤里不得不惩戒来自厄普西隆内部的背叛，将曾经同他并肩作战的人埋葬在非洲宫殿的废墟中。在启动附近心灵控制增幅器的计划失败之后，尤里决定用武力来解决问题，并再一次派出了他的“王牌”。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 黑曜石沙海[注 1]是厄普西隆军第二幕中的第九个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，我们在克什米尔的行动揭示了很多我没有预料到的事。就在天秤的抑制器重新激活前，她下意识的依靠心灵能力读取了包括云茹在内所有人的思想。尽管云茹的抵抗力十分强大，但她的盟友却没这个能力。这个狡猾的科学家与拉什迪秘密签订了一些条约，而拉什迪自从西藏事件以后便一直加强与中国的联系！作为获取先进技术的交换，他则提供了他之前抢下来的MIDAS弹头。我现在还不清楚为什么拉什迪要这么做，但是这就能解释为何我们认为它被摧毁时却找不到弹头的痕迹了。拉什迪的人很可能就在我们眼皮底下拆除了MIDAS，并用一些钻地运输车将其运走了，就像他们拆除老式超时空传送仪那样。在中国部队向克麦罗沃州，也就是我们丢失最后一颗MIDAS弹头的地方进军的时候，拉什迪的部队肯定混杂在了中国部队里。他肯定是利用这些情报来对付我们，这种背叛行径绝对不能就这么算了！"
                },
                {
                  type: "paragraph",
                  text: "无论在非洲的哪个地方部署心灵控制增幅器，都会遭遇他们神出鬼没的抵抗。不，要对付拉什迪，我们需要更直接一些。他很狡猾，惩罚他的唯一方法就是彻底消灭他以及他的追随者们。天秤在克什米尔遭遇云茹并被击倒后，我们找到了她并将她救回，她会成为你登陆部队中先锋团的一员，他们正在前往天蝎组织位于比绍的主要基地。你需要在城市内建造一座前哨站，从那里开始发动进攻，将拉什迪和他的追随者彻底埋葬！片甲不留！”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 消灭天蝎组织的军队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "天蝎组织的主要行动基地已被摧毁，而当我们在拉什迪宫殿的废墟之上重建心灵控制增幅器之时，剩下的散兵游勇也将臣服于我们。在他们被击败后，悖论引擎成为了我们唯一的威胁。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "尽管遭到了天蝎组织的顽强抵抗，但比绍最终还是被平叛大军彻底攻破。心灵军团的部队扫清了一切位于比绍的天蝎组织抵抗者并摧毁了拉什迪的宫殿。厄普西隆军相信随着拉什迪的死亡（至少在他们来看是这样），群龙无首的天蝎组织很难再组织起大规模的反抗了。"
                },
                {
                  type: "paragraph",
                  text: "然而事实却出乎了厄普西隆军的预料。尽管比绍的大本营已经化为了废墟，但除去少部分人主动归降之外，绝大多数天蝎组织都依旧在不停地与厄普西隆军抗争。尤里原本在比绍当地再次部署了一台心灵控制增幅器来“说服”其他抵抗者臣服于尤里的意志，但也因为盟军大部队以及他们的超级武器南下的影响而泡汤了。天蝎组织的幸存者们不仅拒绝投降，还组建起了不少有组织有规划的反抗。为了一劳永逸地将非洲大陆上的麻烦彻底荡平，拉恩在不久之后前往扎伊尔与当地的部队重启了一台废弃的心灵控制增幅器，并就此彻底“收编”了天蝎组织的残余抵抗者。"
                },
                {
                  type: "paragraph",
                  text: "几个星期后，盟军已经南下到了南极洲外围，并已经攻破了威德尔海的防线。作为尤里最信任的异教，他自然要作为最高指挥来组织部队进行防御，不过他还同时要保护好尤里与他正在实施的计划，并伺机反攻。一场硬碰硬的针锋相对在所难免。"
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
                          text: "天蝎组织进攻力度最低。",
                          children: []
                        },
                        {
                          text: "增加了额外的毒蜥空中战舰和一辆雷格机动前哨站增援。",
                          children: []
                        },
                        {
                          text: "天蝎组织不会使用支援技能。",
                          children: []
                        },
                        {
                          text: "移除了敌军大量防御建筑和驻军。",
                          children: []
                        },
                        {
                          text: "移除了所有的暴君攻击。",
                          children: []
                        },
                        {
                          text: "白杨M发射台开始攻击的时间更晚。",
                          children: []
                        },
                        {
                          text: "地图上所有科技建筑为中立状态。",
                          children: []
                        },
                        {
                          text: "天蝎组织的部队会在开局心灵控制增幅器被摧毁的位置建立一座粉碎回收厂。",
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
                          text: "较休闲难度下天蝎组织进攻力度大幅提升。",
                          children: []
                        },
                        {
                          text: "增加了较休闲难度下更少的额外的毒蜥空中战舰和一辆雷格机动前哨站增援。",
                          children: []
                        },
                        {
                          text: "会有更多的科技建筑归属天蝎组织。",
                          children: []
                        },
                        {
                          text: "较休闲难度下移除了更少的防御建筑和驻军。",
                          children: []
                        },
                        {
                          text: "敌方会派遣钻地运输车与工程师组成的偷家队偷袭玩家。",
                          children: []
                        },
                        {
                          text: "开局会有一批毒爆虱从增幅器附近出现并进攻玩家。",
                          children: []
                        },
                        {
                          text: "白杨M发射台开始攻击的时间更晚。",
                          children: []
                        },
                        {
                          text: "天蝎组织使用的辐射四联空袭技能的冷却间隔有延长。",
                          children: []
                        },
                        {
                          text: "天蝎组织的部队会在开局心灵控制增幅器被摧毁的位置建立一座核弹发射井，在拉什迪嘲讽异教无法接近他的宫殿后一段时间倒计时开始。倒计时为25分钟。",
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
                          text: "初始资金：$60000",
                          children: []
                        },
                        {
                          text: "天蝎组织进攻力度最高。",
                          children: []
                        },
                        {
                          text: "几乎所有科技建筑开局归属天蝎组织。",
                          children: []
                        },
                        {
                          text: "敌方会派遣钻地运输车与工程师组成的偷家队偷袭玩家。",
                          children: []
                        },
                        {
                          text: "开局会有一批毒爆虱从增幅器附近出现并进攻玩家。",
                          children: []
                        },
                        {
                          text: "敌军拥有额外的生产设施和幻象核心。",
                          children: []
                        },
                        {
                          text: "天蝎组织会建造一座电磁脉冲控制站。",
                          children: []
                        },
                        {
                          text: "天蝎组织会生产蜻蜓无人机和哨兵防空车，还会训练辐射根除者和旋翼飞行兵。",
                          children: []
                        },
                        {
                          text: "天蝎组织的部队会在开局心灵控制增幅器被摧毁的位置建立一座核弹发射井，在拉什迪嘲讽异教无法接近他的宫殿后一段时间倒计时开始。倒计时为20分钟。",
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
                      file: "File:E21B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Obsidian sands teaser.jpg",
                      caption: "预告图"
                    },
                    {
                      file: "File:Obsidian1.png",
                      caption: "2011年时发布的此任务的早期预告图"
                    },
                    {
                      file: "File:Jackal.png",
                      caption: "从水下隧道逃离的豺狼载具原型机"
                    },
                    {
                      file: "File:News osrework.png",
                      caption: "将在之后版本更新的本任务全景图，其中地图下方增加了大量水域以允许水上作战[1]"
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
                      text: "在心灵控制至少一名辐射根除者的前提下摧毁地图西南部的核子反应炉会导致一些辐射人从中逃出。杀死这些辐射人可以获得一次性无敌技能。"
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
                      text: "此任务在2011年时曾准备作为3.0版本中的一个盟军战役（见相关图片）。[2]",
                      children: []
                    },
                    {
                      text: "在本任务的开发阶段中，拉什迪的宫殿旁没有神经毒素厂（缸）而有一些平民布景建筑“研究模块”（见相关图片）。可能意味着神经毒素厂（缸）的设定是在较晚的时间才加入到任务中的。",
                      children: []
                    },
                    {
                      text: "本任务曾名为“黑曜石之海”，后来由于译名可能引发的歧义故更名为黑曜石沙海，详见此处。",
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
                      text: "在玩家部署机动建设车之后一段时间后，马尔翁会在地图南方的科技航空学院边上现身，接着一路北上离开地图。讽刺的是，这也标志着本任务是目前唯一的厄普西隆军三位常规英雄都出场过的任务，尽管马尔翁是敌方单位而且中途就会离场。",
                      children: []
                    },
                    {
                      text: "在拉什迪的宫殿被摧毁后，玩家可以看到有一辆豺狼突击载具原型机（被标注为“敌军载具”）从宫殿旁的水下隧道悄悄离开。而尤里及其部下均未发现，所以厄普西隆军最终认定并宣布拉什迪已经死亡。",
                      children: [
                        {
                          text: "玩家无法通过常规手段攻击这辆豺狼载具原型机，但使用大量两栖单位彻底围堵住水下隧道口可以让它无法逃脱；天秤的重力场也能将它掀翻摧毁。但这些手段完全不影响剧情按原定的发展。",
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
              title: "历史修改",
              blocks: [
                {
                  type: "list",
                  items: [
                    {
                      text: "Version 3.3.6",
                      children: [
                        {
                          text: "任务简报内容有少量改写",
                          children: []
                        },
                        {
                          text: "天蝎组织不再会训练渗透者，且一并移除了控制敌方渗透者的提示",
                          children: []
                        },
                        {
                          text: "休闲和普通难度下，增加额外一支雷格机动前哨站增援",
                          children: []
                        },
                        {
                          text: "拉什迪宫殿前的哨兵防空车现在被装入了坦克碉堡",
                          children: []
                        },
                        {
                          text: "天蝎组织的核子反应炉加装了核能转换器，同时普通和终结难度下会使用放射装甲伽马和辐射四联空袭，普通难度下的辐射四联空袭冷却时间更长",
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
                          text: "美化了地形，对任务各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "修改了敌方卖家冲锋条件以防止某些情况下无法冲锋",
                          children: []
                        },
                        {
                          text: "根据剧情需要对任务进行了调整",
                          children: [
                            {
                              text: "开局的心灵控制增幅器改为紫色",
                              children: []
                            },
                            {
                              text: "补充了三条拉什迪的开场台词",
                              children: []
                            },
                            {
                              text: "修复了火车系统，现在会一直循环直到被摧毁",
                              children: []
                            },
                            {
                              text: "援军空降方式更改，现在要玩家选择信标进行空降",
                              children: []
                            },
                            {
                              text: "拉恩和增援部队现在不再需要MCV部署就会到来",
                              children: []
                            },
                            {
                              text: "增加了AI盟友，随着玩家的推进不断深入，他们会前来部署斯大林之拳协助进攻",
                              children: []
                            },
                            {
                              text: "当拉恩到来时，玩家还会获得一些梦魇行者和巨像",
                              children: []
                            },
                            {
                              text: "玩家能获得一辆雷格机动多功能哨站（新单位）增援",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "调整了初始资金，休闲难度下+5000，中等难度下-10000，终结难度下-15000",
                          children: []
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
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
                          text: "为玩家提供了魔影坦克的建造权",
                          children: []
                        },
                        {
                          text: "拉什迪在豺狼载具中正确出现了，而不是原来为预防剧透设置的盟军大兵",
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
                          text: "出于剧情的合理性，任务完成后的战后报告进行了更正",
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
                      text: "Version 3.3.2 被添加",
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
                    "“黑曜石沙海”一名为3.3.6版本发布后官方公布的中文名改动，3.3.6版本游戏中名为“黑曜石之海”，修改原因见花絮部分。"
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
                    "https://www.bilibili.com/opus/871997683900874768",
                    "已经从图片库删除，但仍存在的的该预告图及介绍页面"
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
          name: "晴天霹雳",
          image: "File:Epsilon 22 Unthinkable.png",
          summary: "在高效地占领了尤里的数座基地并收集了情报后，盟军发现了隐藏在南极雪地之中的厄普西隆总部。悖论引擎和盟军部队正在逼近南极极点，尤里别无选择，只能开始为他的最终计划做准备。在此期间，异教则要抵御盟军的进攻。",
          detailPage: {
            title: "晴天霹雳",
            url: "https://moapyr.miraheze.org/wiki/%E6%99%B4%E5%A4%A9%E9%9C%B9%E9%9B%B3"
          },
          infobox: {
            title: "晴天霹雳",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "黑曜石沙海"
                  },
                  {
                    label: "下一个",
                    value: "现实与真实"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "永眠（前期）"
                  },
                  {
                    label: "平行",
                    value: "地出"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年，比绍的战斗结束几周后"
                  },
                  {
                    label: "地点",
                    value: "南极洲，彭萨科拉山"
                  },
                  {
                    label: "结果",
                    value: "盟军胜利\n厄普西隆军的前线基地陷落\n老式超时空传送仪被盟军夺回\n不过厄普西隆军也完成了部分目标\n天秤成功脱身，并向心灵终结仪前进\n尤里完成超时空背包的制作，并回到莫斯科"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "厄普西隆总部守卫\n心灵军团"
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
                    value: "保护尤里\n保护超时空传送仪\n消灭盟军部队\n让天秤安全离开这片区域"
                  },
                  {
                    label: null,
                    value: "摧毁厄普西隆基地"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量厄普西隆总部守卫军备\n大量心灵军团军备\n天秤"
                  },
                  {
                    label: null,
                    value: "包括悖论引擎在内的全欧盟军备\n西格弗里德和谭雅\n镇暴部队"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Esther"
                  },
                  {
                    label: "触发",
                    value: "Esther"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在高效地占领了尤里的数座基地并收集了情报后，盟军发现了隐藏在南极雪地之中的厄普西隆总部。悖论引擎和盟军部队正在逼近南极极点，尤里别无选择，只能开始为他的最终计划做准备。在此期间，异教则要抵御盟军的进攻。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "临时行动: 晴天霹雳是厄普西隆军第二幕中的第十个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“异教，该来的还是来了：盟军已经成功登陆南极洲，他们每时每刻都离我们的总部更进一步。他们利用操控时间的把戏迅速瓦解了我们的岸防，而作为我通往理想世界大门的‘终极发明’溢出的心灵能量则使得冰原开始融化，为盟军的舰队提供了前进的通道。值得庆幸的是，这些就是盟军剩余的所有军队了；而天蝎组织已经被我们征服，中国在似乎是由云茹本人引起的内乱中元气大伤，他们已不再是我们的威胁。至于苏俄的以沃尔科夫和契特卡伊为先锋的部队，即使不是永远，也是暂时被困在太空中。在占领了我们的航天区后，他们误入歧途，以为我们的总基地位于月球。"
                },
                {
                  type: "paragraph",
                  text: "异教，你现在必须建立一道牢不可破的防线，阻止盟军再向前推进。超时空传送仪初号机恰好位于悖论引擎必经之路上的一座基地中；它涉及到某项未完成的混合科技计划，我必须赶在敌军到达之前亲手完成它。天秤仍在威德尔海与入侵部队交战，并会尝试对悖论引擎发动进攻，但恐怕在她拥有迈出这一步的资本之前，我得先完成目前的事。"
                },
                {
                  type: "paragraph",
                  text: "在目前的混乱情况下，如果苏联能保持对太空舱的控制，他们不用花多少时间就能重返地球。在他们掌控了月球基地以及里面所有的火箭后，他们一定会把搜寻并猎杀我本人作为他们的最终手段。这将会是一切的终局，但我们不能在南极同时面对两个敌人。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 保护尤里和超时空传送仪\n任务目标二： 消灭入侵的盟军部队"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "盟军摧毁了超时空传送仪，但我的计划成功了。它应该已经在盟军鞭长莫及的地方，但天秤一定能找到它。苏联已经赶来，我已无路可退；但如果我在莫斯科，他们就会来追杀我，而不会到南极洲找你的麻烦。",
                  attribution: "- 尤里的讯息"
                },
                {
                  type: "paragraph",
                  text: "虽然异教拼尽全力阻止悖论引擎和盟军部队的进攻，但这一切无济于事。盟军最终还是攻破了彭萨科拉山的防线，并借助时间静止的力量将这一带地区的所有厄普西隆部队消灭。"
                },
                {
                  type: "paragraph",
                  text: "不过，在异教的努力下，厄普西隆军也顺利完成了一些计划。首先是尤里成功完成了自己的研究，并借助老式传送仪回到了莫斯科。如果苏联在月球基地上发现了厄普西隆军的南极总部，他们必定会将所有部队派往南极。而到达南极后，无论苏联是选择与盟军联手向南极总部发起进攻，还是三方进入全方面的大规模混战，都会对最终的计划造成不利影响。尤里很清楚这一点，所以他必须要回到莫斯科，作为诱饵来吸引苏联的注意力。"
                },
                {
                  type: "paragraph",
                  text: "另一方面便是天秤也安全脱身，并在异教的指挥下与拉恩会合，尤里研究的东西或许也会对天秤之后的战斗起到帮助。但无论如何，接下来他们要向心灵终结仪进发，做好最后的决战准备..."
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
                          text: "初始资金：$100,000",
                          children: []
                        },
                        {
                          text: "盟军的进攻力度最低。",
                          children: []
                        },
                        {
                          text: "玩家能获得一辆额外的雷格机动前哨站。",
                          children: []
                        },
                        {
                          text: "总部守卫援军抵达时间：24分钟（悖论引擎抵达时间：14分钟）",
                          children: []
                        },
                        {
                          text: "玩家基地附近的8座科技建筑开场便归玩家所有。",
                          children: []
                        },
                        {
                          text: "移除了所有超时空军团兵的偷袭。",
                          children: []
                        },
                        {
                          text: "天秤到来后盟军驻军和巡逻队最少。",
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
                          text: "初始资金：$90,000",
                          children: []
                        },
                        {
                          text: "较休闲难度下盟军的进攻力度有所提升。",
                          children: []
                        },
                        {
                          text: "玩家能获得一辆额外的雷格机动前哨站。",
                          children: []
                        },
                        {
                          text: "总部守卫援军抵达时间：28分钟（悖论引擎抵达时间：18分钟）",
                          children: []
                        },
                        {
                          text: "移除了所有超时空军团兵的背刺。",
                          children: []
                        },
                        {
                          text: "会有额外的鹞式战机编队轰炸超时空传送仪。",
                          children: []
                        },
                        {
                          text: "较休闲难度下天秤到来后盟军驻军和巡逻队有所增加。",
                          children: []
                        },
                        {
                          text: "较休闲难度下天秤血量有所下降。",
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
                          text: "初始资金：$70,000",
                          children: []
                        },
                        {
                          text: "盟军的进攻力度最大。",
                          children: []
                        },
                        {
                          text: "总部守卫援军抵达时间：32分钟（悖论引擎抵达时间：22分钟）",
                          children: []
                        },
                        {
                          text: "会有额外的鹞式战机编队轰炸超时空传送仪。",
                          children: []
                        },
                        {
                          text: "天秤到来后盟军驻军和巡逻队最多。",
                          children: []
                        },
                        {
                          text: "天秤的血量最低。",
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
                      file: "File:E22B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Unthinkable.png",
                      caption: "预告图"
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
                          text: "在西南方厄普西隆基地冰山下藏有一艘游轮。当玩家心灵控制游轮后，它会自毁，之后玩家获得一艘火蜥蜴空中战舰。这艘火蜥蜴没有语音，也不具有释放迷惑射线的能力。",
                          children: []
                        },
                        {
                          text: "在地图扩张后的西北部登陆点附近的孤岛上有一堆炮弹。如果玩家使用工程师占领它，它会自毁并给予玩家一次使用战术核弹攻击的机会。",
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
                      text: "在早期开发阶段，本任务的名字叫绝对混乱（Total Confusion）。",
                      children: []
                    },
                    {
                      text: "在3.3.6版本以前，本关有个声名狼藉的名场面。在展示友军的防线后，副官会提到：“这里的总部守卫有着坚实的防线，应该能坚持足够久。”这一名台词，然而实际情况却是这些所谓坚固的防线其实放置了很多的油桶，导致前来进攻的盟军，利用这些油桶引发的连锁爆炸不费吹灰之力迅速建立基地然后开始进攻。紧接上一句又说出了“异教，盟军推进的速度太快了！我们的部队如雪花般消逝！”这一名台词。而在3.3.6版本更新后，由于上述文本过于扯淡且不合理，坚固的防线名台词改为了“我们这里的基地使用了坚实的钢筋混凝土材料建设，它们应该不会受到冰盖融化的影响。”，而雪花消逝则保持不变。",
                      children: [
                        {
                          text: "而值得一提且讽刺的是，在逆流而上中，如果玩家发现了科技建筑群中的油桶架并摧毁，副官会说出“咦？他们终于学会如何妥善保管油桶了。这可真是出乎意料呀…”的嘲讽名台词。",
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
                  text: "干得好，异教。盟军在东部的推进已经被阻止了。\n这样一来，他们可能会在悖论引擎到达之前就消耗掉所有的部队。",
                  attribution: "- 当异教摧毁所有盟军基地后副官对异教的称赞"
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "天秤撤离阶段播放的背景音乐是Frank Klepacki创作的Viratia。",
                      children: []
                    },
                    {
                      text: "正常防守流程下悖论引擎总会在倒计时剩余10分钟时到达战场，因而难度越高，玩家需要防守的时间也越长。",
                      children: []
                    },
                    {
                      text: "本任务是自心灵终结历代版本发布以来，首次存在反作弊措施关卡：如果玩家设法摧毁了悖论引擎或让倒计时成功结束，那么任务会直接失败。",
                      children: []
                    },
                    {
                      text: "当盟军所有的生产建筑被摧毁后，任务目标二会完成，副官会称赞玩家并触发上述文本。不过悖论引擎也会立即抵达，这为玩家们速通提供了条件。",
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
                      text: "在天秤撤离阶段，盟军有时会毫无理由地在地图中央的无人区释放回溯。",
                      children: []
                    },
                    {
                      text: "个别单位有可能在时间静止触发后仍然存活。",
                      children: []
                    },
                    {
                      text: "当友军的指挥权归为玩家时，老式超时空传送仪能够正常被变卖。",
                      children: []
                    },
                    {
                      text: "由于触发缺陷，左上方传送而来的盟军机动建设车在附近存在单位时可能会部署失败，然后它就会直接消失。",
                      children: []
                    },
                    {
                      text: "出于不明原因，盟军在有大量生产建筑的情况下仍然有可能选择卖家冲锋，并完成任务目标二。",
                      children: []
                    },
                    {
                      text: "在悖论引擎启动时停期间，若此时盟军刚好在玩家的基地内测部署了超时空军团兵，则在天秤到来后，他们会去攻击盟军的基地。",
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
                          text: "更新了尤里雕像后侧广场上的厄普西隆标志地形元素",
                          children: []
                        },
                        {
                          text: "恢复了鹞式战机攻击",
                          children: []
                        },
                        {
                          text: "锁定了雷格机动前哨站，仅休闲和普通难度下能获得两辆使用，终结难度下仅一辆",
                          children: []
                        },
                        {
                          text: "敌军增加了迷彩机枪碉堡防御",
                          children: []
                        },
                        {
                          text: "更改了“这里的总部守卫有着坚实的防线， 应该能坚持足够久”的表述",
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
                          text: "移除了所有浮冰。对任务各级难度进行了调整",
                          children: []
                        },
                        {
                          text: "对地图上的建筑有所调整",
                          children: []
                        },
                        {
                          text: "调整了初始资金：由120,000/90,000/60,000变为100,000/90,000/70,000",
                          children: []
                        },
                        {
                          text: "渗透雷达的间谍行动再次提早，玩家在取得作战控制之前雷达就会被其渗透，再也无法将其选中",
                          children: []
                        },
                        {
                          text: "再次改变了彩蛋炮弹的位置",
                          children: []
                        },
                        {
                          text: "悖论引擎现在会攻击玩家的部队",
                          children: []
                        },
                        {
                          text: "不间断的鹞式战机轰炸现被移除",
                          children: []
                        },
                        {
                          text: "初始部队中新增了一辆雷格机动前哨站",
                          children: []
                        },
                        {
                          text: "谭雅和西格弗里德现在可以被击倒，但会被反复传送回战场继续战斗",
                          children: []
                        },
                        {
                          text: "修复了第一阶段左侧盟军莫名其妙卖家以及护送天秤阶段盟军基地断电的BUG",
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
                          text: "快速消灭蓝色欧洲联盟基地不会卡关了",
                          children: []
                        },
                        {
                          text: "调整了初始资金：由100,000/75,000/50,000变为120,000/90,000/60,000（增加了20%）",
                          children: []
                        },
                        {
                          text: "渗透雷达的间谍行动时间略有提早，玩家在取得作战控制时雷达将会被其直接渗透，使玩家来不及卖掉雷达旋塔防止黑雾重置",
                          children: []
                        },
                        {
                          text: "将玩家的心灵专家替换为心灵精英",
                          children: []
                        },
                        {
                          text: "强化了敌方AI并增加了更多进攻部队，特别是海军和空军",
                          children: []
                        },
                        {
                          text: "改变了彩蛋游轮和炮弹的位置",
                          children: []
                        },
                        {
                          text: "悖论引擎到达后会切换BGM",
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
                      text: "Version 3.3.3 被添加",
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
          name: "现实与真实",
          image: "File:Epsilon 23 Realitycheck.png",
          summary: "尽管异教已是倾尽全力阻遏盟军的步伐，但盟军与他们的超级武器朝南极洲毫不留情地进军从未停歇。现在他们正朝着尤里的巨塔前进，那正是他统治整个世界的关键。为了彻底释放它的全部力量，“王牌”必须不顾一切赶在尤里的敌人之前回到巨塔的怀抱。",
          detailPage: {
            title: "现实与真实",
            url: "https://moapyr.miraheze.org/wiki/%E7%8E%B0%E5%AE%9E%E4%B8%8E%E7%9C%9F%E5%AE%9E"
          },
          infobox: {
            title: "现实与真实",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "晴天霹雳"
                  },
                  {
                    label: "下一个",
                    value: "通天之塔"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "永眠（后期）"
                  },
                  {
                    label: "平行",
                    value: "逆流而上\n死神之手"
                  },
                  {
                    label: "之后",
                    value: "罪与罚"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "南极洲，厄普西隆总部"
                  },
                  {
                    label: "结果",
                    value: "厄普西隆军胜利\n天秤取得了对抗悖论引擎的超时空背包并前往极点基地\n遭盟军控制的天秤复制人被全部消灭\n友川纪夫被杀死"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "厄普西隆军"
                  },
                  {
                    label: null,
                    value: "同盟国联军"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "找到尤里留下的超时空背包\n杀死所有复制人以使天秤恢复理智并增强自身的能力\n避开超时空军团的追击并前往极点\n杀死友川纪夫"
                  },
                  {
                    label: null,
                    value: "确保受控制的复制人的安全\n阻止未知女性士兵突破封锁\n设法将未知女性士兵的情报传达给主力部队\n在必要时，掩护战地指挥官通过超时空背包撤回悖论引擎"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "天秤"
                  },
                  {
                    label: null,
                    value: "全盟军军备\n友川纪夫（后牺牲）\n超时空军团兵\n超时空监狱\n狮心王轰炸机[终]\n部分夺取的厄普西隆军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Gigacore & Ollerus & Terumasa"
                  },
                  {
                    label: "触发",
                    value: "Ollerus & Gigacore"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "尽管异教已是倾尽全力阻遏盟军的步伐，但盟军与他们的超级武器朝南极洲毫不留情地进军从未停歇。现在他们正朝着尤里的巨塔前进，那正是他统治整个世界的关键。为了彻底释放它的全部力量，“王牌”必须不顾一切赶在尤里的敌人之前回到巨塔的怀抱。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 现实与真实是厄普西隆军第二幕中的第十一个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“接下来的话你要仔细听好：在苏联成立后不久，我们这些拥有特异功能的人在斯大林的号召下走到了一起。我们接受了使一切反对者的意志臣服的训练，然而失败不期而至，苏联在我们做好准备之前就土崩瓦解了。时间于我们宛若黄金，而盟军却肆意将时间玩弄于股掌之间。虽然时间现在依旧是我们最大的敌人，但我的愿景也即将抵达实现的彼岸。苏联一直以来都很容易被复仇的渴望蒙蔽双眼——我感知到他们随同沃尔科夫一道已经追杀我到莫斯科。半机械人对我而言如芒刺背，将它们彻底销毁的行动的失败更是我长久以来的噩梦。也许我根本就不该多等这十年，某些科技的诞生非但没有因爱因斯坦的死而受到影响，反而随着时间的流逝愈加强大，同时也造就了更多的敌人。"
                },
                {
                  type: "paragraph",
                  text: "位于芝加哥的第一台心灵控制增幅器的毁灭使曾经的最高指挥部放弃了心灵科技并重新依靠核武器和半机械技术。我花了数十年的时间去研究和训练，就是为了能够征服这些钢铁浇筑的意志。而使这些半机械人‘死而复生’者也在后续的行动中自取灭亡：莫拉莱斯死在了夺取半机械人生产设施的冲突中，而鲍里斯已经被扭曲再造为‘王牌’的练习对象。虽然她足以让那钢铁傀儡为她役使，但悖论引擎正在步步紧逼，而我们不可能在南极大陆上同时面对所有敌人。这就是我必须要亲自回到莫斯科保护那里的增幅器的原因：如果增幅器被摧毁，那心灵网络将无法维持完整，但我必须，也只能把他们引到莫斯科来。因为只有我才能对抗沃尔科夫，并操纵那双手把苏联长时间牵制在这里。一旦心灵网络启动，我就会获得胜利，并回到你们所有人身边。"
                },
                {
                  type: "paragraph",
                  text: "去吧，异教，指引她前往心灵终结仪，她必须要实现她的最终目标。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标： 活下来"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "异教，在你的指引下天秤成功摧毁了她前进道路上的所有阻碍。正如尤里所预见的那样，她在栉风沐雨中逐渐成熟，并拥有了愈加强大的力量。这将为我们叩启尤里宏图大业那近在眼前的最后天门。",
                  attribution: "- 战场报告"
                },
                {
                  type: "paragraph",
                  text: "天秤杀死了所有的“妹妹”们，最终在这场血祭中完成了自己的蜕变，她找到了真实的自我；另一边，来自尤里的礼物——超时空背包使得她可以更便捷的回到巨塔，完成尤里宏伟愿景的最后一步。在异教的引导下，天秤一路突破了盟军的重重封锁，并杀死了参与捕获“妹妹”们的盟军战地指挥官和试图前来拦截天秤的友川纪夫。在厄普西隆总部基地设施的通讯干扰下，天秤和“妹妹”们的秘密得以掩盖，使盟军将注意力全部放在了巨塔上，而天秤最终成功和拉恩汇合，他们要在盟军摧毁巨塔前给予盟军最后一击，这将是一场与时间真谛的终极较量..."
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
                          text: "盟军的反击强度较低",
                          children: []
                        },
                        {
                          text: "移除了部分高威胁单位",
                          children: []
                        },
                        {
                          text: "天秤的防御力与攻击力提升50%",
                          children: []
                        },
                        {
                          text: "玩家可以在一阶段找到共三个提供盟军支援技能的工具箱（目标锁定、冰枪、回溯）",
                          children: []
                        },
                        {
                          text: "二阶段截杀盟军指挥官环节无限时",
                          children: []
                        },
                        {
                          text: "二阶段追捕天秤的超时空监狱必定会被一击摧毁",
                          children: []
                        },
                        {
                          text: "纪夫战阶段狂暴支援技能冷却时间：1分钟",
                          children: []
                        },
                        {
                          text: "纪夫战阶段，玩家在击杀200、300和400个敌军单位时分别会获得护甲、速度和火力强化工具箱",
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
                          text: "盟军的反击强度中等",
                          children: []
                        },
                        {
                          text: "移除了部分高威胁单位",
                          children: []
                        },
                        {
                          text: "玩家可以在一阶段找到共三个提供盟军支援技能的工具箱",
                          children: []
                        },
                        {
                          text: "二阶段截杀盟军指挥官环节限时6分钟",
                          children: []
                        },
                        {
                          text: "纪夫战阶段狂暴支援技能冷却时间：1分钟30秒",
                          children: []
                        },
                        {
                          text: "纪夫战阶段，玩家在击杀200、300和400个敌军单位时分别会获得护甲、速度和火力强化工具箱",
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
                          text: "盟军的反击强度最高，高威胁单位比重更大",
                          children: []
                        },
                        {
                          text: "盟军会派遣冷冻直升机尝试冻结天秤",
                          children: []
                        },
                        {
                          text: "盟军会持续呼叫狮心王轰炸机空袭天秤所在位置",
                          children: []
                        },
                        {
                          text: "盟军的部分超时空突袭小队成员会被替换为威胁更高的单位",
                          children: []
                        },
                        {
                          text: "移除一阶段的三处可获得盟军支援技能的工具箱，通向这三处工具箱的道路也会被封锁",
                          children: []
                        },
                        {
                          text: "一阶段区域内增加几支由冷冻直升机和战鹰直升机组成的巡逻小队",
                          children: []
                        },
                        {
                          text: "一阶段结尾高台处盟军基地的视野会完全被黑幕覆盖，且盟军基地内有2座黑幕产生器",
                          children: []
                        },
                        {
                          text: "二阶段需要摧毁的盟军基地内的两座防御指挥部会被力场护盾定时保护",
                          children: []
                        },
                        {
                          text: "二阶段追捕天秤的超时空监狱数量增加两辆",
                          children: []
                        },
                        {
                          text: "二阶段截杀盟军指挥官环节限时3分钟",
                          children: []
                        },
                        {
                          text: "纪夫战阶段，狂暴支援技能冷却时间：2分钟",
                          children: []
                        },
                        {
                          text: "纪夫战阶段，玩家无法通过击杀一定数量的敌军获得额外的强化工具箱",
                          children: []
                        },
                        {
                          text: "纪夫战阶段，会有更多敌方的超时空军团兵参与攻击",
                          children: []
                        },
                        {
                          text: "纪夫战阶段，敌方会额外使用导弹打击、墨丘利激光打击、冰枪和狮心王轰炸等支援技能攻击天秤",
                          children: []
                        },
                        {
                          text: "纪夫战阶段，敌方呼叫黑寡妇干扰机α和部署冷冻地雷的频率增加",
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
                      file: "File:E23B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Promo-rcheck.png",
                      caption: "本任务的预告图"
                    },
                    {
                      file: "File:MO3 Reality Check Captured Base.png",
                      caption: "盟军用于储存克隆人的主基地"
                    },
                    {
                      file: "File:MO3 Reality Check Chrono Legionnaire.png",
                      caption: "正前去追杀天秤的超时空军团"
                    },
                    {
                      file: "File:MO3 Reality Check Libra vs. Norio.png",
                      caption: "天秤与友川纪夫的战斗"
                    },
                    {
                      file: "File:MO3 Reality Check Outro.png",
                      caption: "回到大部队的行列后准备参加接下来的防御战的天秤"
                    },
                    {
                      file: "File:Chrono Commander.png",
                      caption: "本任务中使用超时空背包的敌军指挥官形象，修改自原版红色警戒2中超时空突击队的造型"
                    },
                    {
                      file: "File:Libra and Norio.jpg",
                      caption: "进行殊死决斗的天秤和友川纪夫（同人图），作者为默然的九爷[1]"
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
                          text: "在任务的第一区域，找到7个位于偏僻区域的箱子（仅拾取后除了播放触发彩蛋的音效外没有任何实际奖励的箱子，其中一个箱子需要依次摧毁右下基地的四座实验型传送平台获得）可以在该阶段结束后进入隐藏环节。在这个环节中，一名叫做“梦魇特种兵”的步兵会出现并邀请天秤完成一个在封闭区域内的弹幕攻击中存活的挑战。若该挑战成功，天秤就会在接下来的阶段中得到所有升级效果加成并进入下一阶段，如果挑战失败则直接进入下一阶段。",
                          children: []
                        },
                        {
                          text: "任务的第一区域有三座废弃的尤里雕像。每摧毁每一座废弃尤里雕像就会有一个增强天秤视野和武器射程的强化工具箱出现在原地。",
                          children: []
                        },
                        {
                          text: "任务的第二区域有一些“野生”的重力场分布，用天秤找到并通过部署重力场可以关停它们。如果关闭了所有的“野生”重力场，天秤就会获得自动在周围生成重力场影响附近装甲单位的能力。",
                          children: []
                        },
                        {
                          text: "任务第三区域的左上角和右上角各有一处巨石堆。移动至巨石堆旁可以引诱友川纪夫的导弹攻击波及到这些巨石。移动到巨石堆下的区域能让天秤在两个位置之间快速移动，帮助天秤短时间逃开友川纪夫的攻击。",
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
                      text: "本关任务的设计与起义时刻中的百合子战役有诸多相似之处，如：本关和百合子战役中，玩家始终只操纵天秤或百合子一位心灵能力者（并且她们都一人灭了一整支军队）；无论是本关的天秤还是百合子战役中的百合子，都可以在达成特定任务目标（杀死天秤复制人或找到电脑存储的资料卡片）后获得强化自身能力的机会；本关第一阶段结尾的场景与百合子战役最后一关毁灭与重聚的结尾场景相似（都通过某种方式——炸断桥或摧毁电梯——阻断了退路，有如 Boss 战；敌军都有四座可以源源不断呼叫援军的装置——在本关中是实验型传送平台，而在百合子战役中则是可以运输载具的电梯）；本关结尾的任务目标是杀死追击天秤的友川纪夫，而在百合子战役最后一关结尾，百合子也需要杀死试图压制甚至杀死她的岛田博士以及被解救后意欲除掉她以保证自己“最强心灵能力者”地位的泉。当然，二者的不同之处也很明显：百合子对升阳帝国对自己的利用和摧残深恶痛绝，最后摧毁了神罗研究中心，从曾经的痛苦与困境中解脱并寻找自己未来的出路；而天秤则在完成了心灵的净化之后找到了真实的自我，并拥抱自己的命运为尤里和厄普西隆军的终极理想继续战斗。在时间、地点等方面，二者的差异则更大。",
                      children: []
                    },
                    {
                      text: "本关尤里通过窃取超时空科技而制作出超时空背包这一剧情似乎也在致敬起义时刻中的盟军战役真将军的态度，该任务中，旭日帝国太子达朗也同样掌握了盟军的超时空技术。不同的是，达朗利用超时空技术建造了另一台超时空传送仪并用其向战场传送部队，而尤里则是利用超时空技术为天秤制作了超时空背包。",
                      children: []
                    },
                    {
                      text: "在本关第一阶段，玩家扮演的角色很可能实际上不是异教，而是天秤本人。可以注意到，虽然第一阶段的任务目标就是杀死所有的复制人，但字幕中只有“杀死所有的复制人！”一句话，没有前面的“任务目标一：”字样，而这句话中的感叹号也暗示了这是天秤在自言自语。一个旁证是，在第二阶段开场的时候，异教才通过副官得知天秤复制人已经全部死亡，并且副官表示“我们不知道天秤的此次血祭是否是尤里计划的一部分”。",
                      children: []
                    },
                    {
                      text: "本任务在第二阶段的最后部分中出现的领导抓捕“妹妹们”的盟军战地指挥官就是盟军特殊行动任务永眠中的指挥官，这也是目前唯一一个在主线任务中出现的非主线任务指挥官。这名指挥官使用的模型是原版红色警戒2中超时空突击队的模型的修改版。",
                      children: []
                    },
                    {
                      text: "本任务在第一阶段使用的三段战役专属背景音乐皆出自Black Ice 9的曲目Mysteria Shadan。",
                      children: []
                    },
                    {
                      text: "本关的任务简报风格可能参考了原版红色警戒2苏联战役残兵败将的视频简报。本关的视频简报同样是由尤里本人亲自向玩家阐述关于自身的一些背景故事，同时直接向本人提供任务目标。两者间的区别在于：原版中的尤里认为苏联将军可能会成为一个很大的威胁，而在心灵终结中，则更像是传递给自己最信任的异教的“遗言”。",
                      children: []
                    },
                    {
                      text: "值得注意的是，在完成杀死所有复制人阶段后会播放一段过场动画，而过场动画有一个特别值得注意的画面：在动画播放的途中，会有一段一台早已废弃的时间机器出现的画面，而这台废弃的时间机器也作为彩蛋出现在了罪与罚中。",
                      children: []
                    },
                    {
                      text: "在不进行任何强化，以及不拾取任何攻防工具箱的情况下通关时会分别触发两段彩蛋文本称赞玩家。",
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
                      text: "任务二阶段中，拾取雷神炮艇工具箱后获得的无人机击杀敌方步兵时可以触发终结冲击的恢复效果。",
                      children: []
                    },
                    {
                      text: "不进行任何强化下完成任务时称赞玩家的讯息文本处于缺失状态。",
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
                      text: "Version 3.3.6 被添加",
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
                    "https://www.pixiv.net/artworks/94138013"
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
          name: "通天之塔",
          image: "File:Epsilon 24 Babel.png",
          summary: "终于，数十年风雨兼程的经营和建设，距离尤里为世界描绘的图景几乎只存须臾。在异教的引导下，“王牌”也终于成熟。现在能够真正威胁尤里的巨塔之物仅存一个，而厄普西隆的手中已经掌握了对付它的“武器”。毫无疑问，这将是一场直面时间真谛的博弈。",
          detailPage: {
            title: "通天之塔",
            url: "https://moapyr.miraheze.org/wiki/%E9%80%9A%E5%A4%A9%E4%B9%8B%E5%A1%94"
          },
          infobox: {
            title: "通天之塔",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "现实与真实"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "逆流而上\n死神之手"
                  },
                  {
                    label: "平行",
                    value: "罪与罚\n天涯海角"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年"
                  },
                  {
                    label: "地点",
                    value: "南极洲，厄普西隆总部"
                  },
                  {
                    label: "结果",
                    value: "决定性的厄普西隆军胜利\n悖论引擎被摧毁，但其在坠毁前撞击了巨塔\n心灵终结仪受损，但最后成功启动"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "厄普西隆军\n被心控的苏俄和拉丁同盟部队\n被心控的盟军部队"
                  },
                  {
                    label: null,
                    value: "同盟国联军"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "将天秤带至心灵终结仪处\n防御心灵终结仪直至其启动\n在心灵终结仪被闪电风暴集中攻击前摧毁所有天气控制机\n将渗透者埋伏进盟军建造场并借此进入悖论引擎\n破坏悖论引擎的武器控制系统\n摧毁悖论引擎\n启动心灵终结仪，完成心灵终结"
                  },
                  {
                    label: null,
                    value: "摧毁隐藏的心灵能量源\n通过悖论引擎的时间静止摧毁心灵终结仪\n使用集中的闪电风暴摧毁心灵终结仪\n撤退并坚守至悖论引擎充能完成\n使用悖论引擎摧毁或隔绝心灵终结仪"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "全厄普西隆军备\n天秤\n拉恩\n冥府守护神\n恶灵摄魂师\n全苏俄和拉丁同盟军备\n包含狮心王轰炸机在内的全盟军军备"
                  },
                  {
                    label: null,
                    value: "全盟军军备\n悖论引擎\n谭雅\n西格弗里德\n狮心王轰炸机\n超时空监狱\n部分夺取的厄普西隆车辆和天启坦克"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Sandman & Hanxi & Gigacore"
                  },
                  {
                    label: "触发",
                    value: "Beixya"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "终于，数十年风雨兼程的经营和建设，距离尤里为世界描绘的图景几乎只存须臾。在异教的引导下，“王牌”也终于成熟。现在能够真正威胁尤里的巨塔之物仅存一个，而厄普西隆的手中已经掌握了对付它的“武器”。毫无疑问，这将是一场直面时间真谛的博弈。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "通天之塔是厄普西隆军第二幕中的第十二个任务，也是厄普西隆在第二幕的结局任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "尤里的讯息：“如果你收到了这份讯息，那就说明我已经不在人世了。要想承载我的心灵遗产，你必须了解一切的真相，这是我如今能交付你的最后一样东西。数十年前，当我作为顾问来到克里姆林宫，暗中点燃斯大林心中征服的火种，一场轰轰烈烈的世界革命之路就此启程。在那些被征服的土地上，我的心灵部门搜寻到了更多一样天生拥有非比寻常能力的同胞。然而随着我们对世界的统治黯然落幕，我被迫隐藏起来，直到盟军对俄罗斯的影响江河日下，不得不扶植了一个傀儡总理上台的时候。我才终于回到了克里姆林宫，并重启我的征程，从全世界各地收集同胞。虽然我们在不断的壮大，但我最终意识到这一切不过是徒劳无功，因为我用尽毕生所学也无法参透我们究竟因何而生。多少年的筚路蓝缕，无数次扩大研究，无数次提升自己的能力，但我无法独自一人洞悉一切，仅凭我个人的心灵还远远不够。"
                },
                {
                  type: "paragraph",
                  text: "但一处认知之外的死角让我了然：一旦全世界所有的心灵都被命令与征服，那世间所有的学识、古往今来的一切都将凝聚在一起，我所追寻的终极真相也将浮现。这项科技的曙光已出现在地平线上，天秤就是一个活生生的例子：她是我利用多年所寻找到的心灵能力者们相互倾诉、相互增强能量打造出来的‘原型主脑’，这也是为什么每当一个心灵能力者牺牲她都会因此失控，因为那刻骨铭心的死亡过程也将镌入她的心中。但死亡无法避免，主脑必须要学会承受这份痛楚。凭借栉风沐雨的磨砺，一个终极心灵控制网络将在她手中成型。当巨塔启动时，世界上的一切箴言将藉由天秤领悟并传颂--如果她强大到足以承载这一切，那一切都将变为现实。如果她成功了，异教，那我希望你能代替我来接触这个世界终极的秘密。”"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 让天秤进入心灵终结仪"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "尽管遭遇了种种挫折，尤里的愿景终究化作了现实。世界将再一次传颂同样的言语，世间的知识也都被我们尽收眼底。异教，你已经拥有了继承领袖遗产所需的一切条件。此乃开端，亦乃终结。",
                  attribution: "- 战场报告"
                },
                {
                  type: "paragraph",
                  text: "他们成功了，盟军在猛烈的攻势下节节败退，同时给了渗透者们机会进入悖论引擎内部，瘫痪了悖论引擎的光棱炮。盟军最终决定殊死一搏，使时间静止系统全面过载将南极点隔绝，但在已经成熟的天秤的努力下，盟军最后的破釜沉舟也失败了。尽管谁都没想到悖论引擎最终会坠毁撞向巨塔，但是盟军最强大的战争机器已被摧毁，现在的他们已无任何胜算，厄普西隆军赢得了南极之战的最终胜利。"
                },
                {
                  type: "paragraph",
                  text: "心灵终结仪最终得以成功启动，尤里的遗愿得以实现。虽然通过老式超时空传送仪逃走的盟军幸存者和其他的部队仍在远在地球另一边的希望角反抗，但他们仍然获得了对地球绝大多数区域的控制。厄普西隆纪元就此来临。然而，就在天秤完成“登基”并且异教即将代替尤里接触世间真谛时，一些预料之外的情况发生了..."
                }
              ],
              sections: []
            },
            {
              title: "难度区分",
              blocks: [],
              sections: [
                {
                  title: "休闲",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "敌军的进攻强度较低",
                          children: []
                        },
                        {
                          text: "友军的进攻强度最高，部队规模最大",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "任务一阶段：",
                          children: [
                            {
                              text: "沿途的所有冥卫坦克和超时空军团兵会被移除",
                              children: []
                            },
                            {
                              text: "部分敌方防御设施会被移除",
                              children: []
                            },
                            {
                              text: "移除了两支雷神炮艇巡逻队",
                              children: []
                            },
                            {
                              text: "被劫持的天启坦克不会发起冲锋",
                              children: []
                            },
                            {
                              text: "每摧毁一座欧洲联盟所属建造场以外的盟军建造场将使一个计数器+1，计数器到达2时下阶段进攻部队规模将增大",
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
                          text: "任务二阶段：",
                          children: [
                            {
                              text: "初始资金：$110000",
                              children: []
                            },
                            {
                              text: "守卫盟军扩张基地的部队数量减少",
                              children: []
                            },
                            {
                              text: "不会有狮心王轰炸机参与进攻",
                              children: []
                            },
                            {
                              text: "参与远程炮击的西风火炮数量最少",
                              children: []
                            },
                            {
                              text: "敌方不会部署黑寡妇干扰机阿尔法支援进攻",
                              children: []
                            },
                            {
                              text: "没有针对玩家生产设施的梭鱼轰炸机",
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
                          text: "任务四阶段：",
                          children: [
                            {
                              text: "初始资金：$160000",
                              children: []
                            },
                            {
                              text: "天秤属性弱化：攻击力降低25%",
                              children: []
                            },
                            {
                              text: "其中一座盟军建造场会被盟友渗透，玩家只需再渗透另外两座，且未成功渗透任何一座盟军建造场不会导致任务失败",
                              children: []
                            },
                            {
                              text: "随渗透者到达的机动建设车数量增加一辆",
                              children: []
                            },
                            {
                              text: "玩家将在遭遇战开始6分钟后收到天气控制机开始重新校准的警告，欧洲联盟、太平洋阵线和盟军指挥官的天气控制机分别会在另外18分20秒、28分20秒和41分40秒后开始攻击心灵终结仪的计时",
                              children: []
                            },
                            {
                              text: "天秤在渗透者抵达的25分钟后会返回巨塔进行防御准备",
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
                          text: "任务六阶段：",
                          children: [
                            {
                              text: "玩家会额外获得2架精英级空中要塞伊利卡拉的支援。",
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
                  title: "普通",
                  blocks: [
                    {
                      type: "list",
                      items: [
                        {
                          text: "敌军的进攻强度中等，会派遣更多针对天秤的单位",
                          children: []
                        },
                        {
                          text: "友军的进攻强度和部队规模中等",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "任务一阶段：",
                          children: [
                            {
                              text: "每摧毁一座欧洲联盟所属建造场以外的盟军建造场，以及任何一个盟军所属方的全套生产建筑将使一个计数器+1，计数器到达2，4，5，7时下阶段进攻部队规模将增大",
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
                          text: "任务二阶段：",
                          children: [
                            {
                              text: "初始资金：$80000",
                              children: []
                            },
                            {
                              text: "参与远程炮击的西风火炮数量中等",
                              children: []
                            },
                            {
                              text: "敌方会额外派遣战机轰炸核心区的冥府守护神",
                              children: []
                            },
                            {
                              text: "欧洲联盟与太平洋阵线AI会部署黑寡妇干扰机阿尔法支援进攻",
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
                          text: "任务四阶段：",
                          children: [
                            {
                              text: "初始资金：$140000",
                              children: []
                            },
                            {
                              text: "天秤属性弱化：攻击力降低50%",
                              children: []
                            },
                            {
                              text: "玩家要渗透三座盟军建造场，若未成功渗透至少一座将导致任务失败",
                              children: []
                            },
                            {
                              text: "玩家将在遭遇战开始4分钟后收到天气控制机开始重新校准的警告，欧洲联盟、太平洋阵线和盟军指挥官的天气控制机分别会在另外16分40秒、26分40秒和38分20秒后开始攻击心灵终结仪的计时",
                              children: []
                            },
                            {
                              text: "太平洋阵线基地会部署和补充额外的反间谍单位",
                              children: []
                            },
                            {
                              text: "敌方会持续派遣雷神炮艇和战鹰直升机等空中单位骚扰玩家",
                              children: []
                            },
                            {
                              text: "敌方会持续使用圣骑士增援支援技能并派遣获得的圣骑士猎杀坦克增援守卫基地",
                              children: []
                            },
                            {
                              text: "敌方会使用墨丘利激光打击、冰枪、目标锁定配合狮心王轰炸进行组合攻击",
                              children: []
                            },
                            {
                              text: "敌方会使用超时空传送传送单位偷袭玩家基地",
                              children: []
                            },
                            {
                              text: "天秤在渗透者小队抵达的20分钟后会返回巨塔进行防御准备",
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
                          text: "任务五阶段：",
                          children: [
                            {
                              text: "破解控制面板环节中，在玩家完成前10次点击后，后10次的反应时间将缩短",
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
                          text: "任务六阶段：",
                          children: [
                            {
                              text: "玩家会额外获得一架精英级空中要塞伊利卡拉的支援。",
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
                          text: "敌军的进攻强度最高，会派遣更多针对天秤的单位",
                          children: []
                        },
                        {
                          text: "友军的进攻强度和部队规模较其它两个难度低",
                          children: []
                        },
                        {
                          text: "敌军展开进攻的时间较其它两个难度更早，意味着玩家在相应阶段的准备时间更少",
                          children: []
                        },
                        {
                          text: "玩家在各阶段获得的援军数量减少",
                          children: []
                        }
                      ]
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "任务一阶段：",
                          children: [
                            {
                              text: "每摧毁一座欧洲联盟所属建造场以外的盟军建造场，以及任何一个盟军所属方的全套生产建筑将使一个计数器+1，计数器到达2，4，5，7时下阶段进攻部队规模将增大",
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
                          text: "任务二阶段：",
                          children: [
                            {
                              text: "初始资金：$60000",
                              children: []
                            },
                            {
                              text: "参与远程炮击的西风火炮数量最多，且敌方部署西风定位机器人的频率更高",
                              children: []
                            },
                            {
                              text: "敌方会额外派遣战机轰炸核心区的冥府守护神",
                              children: []
                            },
                            {
                              text: "盟军指挥官会部署黑寡妇干扰机阿尔法支援战斗，其平均冷却时间比其他两个盟军AI更长",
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
                          text: "任务四阶段：",
                          children: [
                            {
                              text: "初始资金：$110000",
                              children: []
                            },
                            {
                              text: "天秤属性弱化：攻击力和防御力降低50%",
                              children: []
                            },
                            {
                              text: "玩家要渗透三座盟军建造场，若未成功渗透至少一座将导致任务失败",
                              children: []
                            },
                            {
                              text: "玩家将在遭遇战开始3分钟后收到天气控制机开始重新校准的警告，欧洲联盟、太平洋阵线和盟军指挥官的天气控制机分别会在另外15、25和35分钟后开始攻击心灵终结仪的计时",
                              children: []
                            },
                            {
                              text: "太平洋阵线和欧洲联盟基地会部署和补充额外的反间谍单位",
                              children: []
                            },
                            {
                              text: "敌方会持续派遣雷神炮艇和战鹰直升机等空中单位骚扰玩家",
                              children: []
                            },
                            {
                              text: "敌方会持续使用圣骑士增援支援技能并派遣获得的圣骑士猎杀坦克增援守卫基地",
                              children: []
                            },
                            {
                              text: "敌方会使用墨丘利激光打击、冰枪、目标锁定配合狮心王轰炸进行组合攻击",
                              children: []
                            },
                            {
                              text: "盟军指挥官会使用超时空传送传送单位偷袭玩家基地，其中包括针对玩家建造场的攻城单位",
                              children: []
                            },
                            {
                              text: "友军不会重建被摧毁的超级武器",
                              children: []
                            },
                            {
                              text: "天秤在渗透者小队抵达的15分钟后会返回巨塔进行防御准备",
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
                          text: "任务五阶段：",
                          children: [
                            {
                              text: "破解控制面板环节中，在玩家完成前10次点击后，后10次的反应时间将缩短；错误或不及时的输入将引起盟军警觉，并派遣机器人坦克追击渗透者",
                              children: []
                            },
                            {
                              text: "高压电网的移动速度更快，一方面会导致容错率降低，另一方面渗透者们可以更快地穿越该区域",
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
                      file: "File:E24B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Promo-babel.png",
                      caption: "本任务的预告图"
                    },
                    {
                      file: "File:MO3 Babel Omega Storm.png",
                      caption: "通过恶灵拦截机投放到战场的天秤正在使用终结风暴攻击"
                    },
                    {
                      file: "File:MO3 Babel Mind Controlled Allies.png",
                      caption: "受先前心灵控制影响倒戈至厄普西隆方的外围盟军正背刺对方盟军指挥官的主基地"
                    },
                    {
                      file: "File:MO3 Babel Prism Conductor.png",
                      caption: "其中一个悖论传导器"
                    },
                    {
                      file: "File:MO3 Babel Final Fury.png",
                      caption: "天秤正在对悖论引擎释放最后一击"
                    },
                    {
                      file: "File:MO3 Babel Dialogue.png",
                      caption: "战斗结束后，拉恩与异教在巨塔下目送天秤完成最后的工作"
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
                      text: "本任务的各个彩蛋流程之间具有一定的连续性。任务第六个阶段的彩蛋内容的触发与否由第五阶段彩蛋的完成情况直接决定。"
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "在任务第一阶段，让天秤在不使用终结冲击、终结风暴和重力场的条件下进入心灵终结仪；",
                          children: []
                        },
                        {
                          text: "在任务第二阶段，找到并杀死三只出现在三个出现了异常的地砖分布的区域的北极熊，可以获得少量额外电力供给；",
                          children: []
                        },
                        {
                          text: "在任务第三阶段，在悖论引擎撤退前摧毁其他所有伴随悖论引擎出现的空军单位，完成后会得到文本提示；",
                          children: []
                        },
                        {
                          text: "在任务第四阶段，建造6座厄普西隆战争工厂，6座停机坪，3座潘多拉枢纽，同时部署两辆雷格机动前哨站，可以获得一些隐藏增援，其中包括7辆精英级极速三轮摩托车；",
                          children: []
                        },
                        {
                          text: "在任务第五阶段，分别找到口袋空间内四个标记有数字“1”、“2”、“4”、“8”的区域，记下这四个区域发出光照的颜色。注意：如果玩家在客户端中开启了“修复存档”选项，这些颜色可能无法正确显示。",
                          children: [
                            {
                              text: "让渗透者进入地图右上角区域，并根据之前记录的颜色，在显示有七种颜色的控制面板处完成15次输入。",
                              children: []
                            },
                            {
                              text: "要求的15次输入为1~15共15个数字对应的颜色。具体的规律为：“1”的颜色、“2”的颜色、“1+2”的颜色、“4”的颜色、“4+1”的颜色、“4+2”的颜色、“4+1+2”的颜色、“8”的颜色、“8+1”的颜色、“8+2”的颜色、“8+1+2”的颜色、“8+4”的颜色、“8+4+1”的颜色、“8+4+2”的颜色、“8+4+3”的颜色。颜色相加的规则为：同色相加仍为原色，红+绿=黄，红+蓝=洋红，绿+蓝=浅蓝，红+绿+蓝=白。",
                              children: []
                            },
                            {
                              text: "完成信息输入后，这片区域对面的闸门会允许通行，进入后可以发现盟军秘密储存起来的生化罐。注意：生化罐前存在一些不会移动的高压电网，不要让渗透者过于靠近它们。",
                              children: []
                            }
                          ]
                        },
                        {
                          text: "在任务第六阶段，根据先前彩蛋流程的完成情况，会出现一些数量不一的火蜥蜴空中战舰协助玩家防御。",
                          children: []
                        },
                        {
                          text: "另外，在任务最后天秤重新进入心灵终结仪前，可以在核心基地附近找到一些闪烁的步兵，让天秤接近这些步兵可以与之对话。",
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
                      text: "本任务的英文原名（Babel）即取自圣经中的巴别塔，战场报告中所言“世界将再一次传颂同样的言语”亦出自此典故。",
                      children: []
                    },
                    {
                      text: "在早期开发阶段，本任务的名字叫Migdal Bavel。这是希伯来语中“巴别塔”一词的拉丁字母转写。现在仍然能在Saved Games文件夹中发现本任务的自动存档名为\"emigdal.sav\"。",
                      children: []
                    },
                    {
                      text: "本任务和罪与罚是目前全游戏中唯一一组地点和发生时间几乎同步的任务组合。也就是说，在这两个任务中，异教和盟军指挥官会同对方正面交锋。",
                      children: []
                    },
                    {
                      text: "任务开始拉恩率领的大部队进场的场景可能是参考了3.0版本的宣传片中的一个厄普西隆总部守卫大部队前进的场景，这个时间段使用的背景音乐（Black Ice 9 - The Mor' Shadan）也和这个片段相同。[1]",
                      children: []
                    },
                    {
                      text: "在防守阶段中，盟军的常规单位火力基本无法摧毁心灵终结仪，不过任何攻击都会使导致启动倒计时延长2-3秒，每两次延长之间有1秒冷却。如果真的通过这种方式被拖延了很长时间，首先会有文本警告玩家恶灵巢已被摧毁，再随后一段时间，会有悖论引擎再次发起进攻的文本警告和屏幕右下角出现悖论引擎出击的5分钟倒计时。该倒计时结束后巨塔启动的倒计时也会一并消失，悖论引擎将完成充能，并向心灵终结仪发起攻击。",
                      children: [
                        {
                          text: "玩家可以看见盟军英雄从冰洞中出现，悖论引擎与护航的飞行器进入战场，然后便因为没有反制其的手段而直接宣告任务失败。可以推测这就是盟军原计划彻底摧毁巨塔的手段。",
                          children: []
                        },
                        {
                          text: "这个失败条件需要大量盟军部队长时间攻击巨塔，通常而言玩家更可能在此之前便失去所有部队而任务失败。一个较稳定的方法是将所有部队，尤其是可以自由移动的两个冥府守护神，移动到拉恩的基地中。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "在盟军两次启动时间静止时，考虑到异教也会被时间静止影响，玩家此时扮演的应该是通过超时空背包抵御时停的天秤。此时的资金会被相应清零，且决战阶段中，悖论引擎成功在时间静止中途摧毁或隔绝巨塔时不会有\"You have lost\"的语音。",
                      children: []
                    },
                    {
                      text: "如果玩家在防守阶段时让心灵终结仪失去了过多耐久度，而又没能成功渗透足够的悖论传导器，是可能在最后决战阶段中“死档”的。",
                      children: []
                    }
                  ]
                },
                {
                  type: "quote",
                  text: "等等...卧槽...他们不见了！巨塔也消失了！",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "即使全部三座悖论传导器都被成功渗透，悖论引擎在决战阶段中成功接近心灵终结仪且保留了较多耐久度时，副官便会发出这段惊叹，然后玩家将失去全部战场视野，小地图断线，任务随之失败。根据作者访谈，这是防止玩家在该阶段中直接“摆烂”的设计。",
                      children: [
                        {
                          text: "可以推测在这种情况下，悖论引擎耐久度较高并且未释放常规时间静止消耗能量，所以能够以更短的时间过载时停装置。天秤也无法在悖论引擎隔绝心灵终结仪之前及时摧毁它，于是在巨塔中的异教随之被隔绝并失去了与外界的联系。任务失败的语音也是\"Battle control offline\"而非\"You have lost\"。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "本任务加载界面使用的背景音乐出自Black Ice 9的曲目The Illitari；开场使用的背景音乐出自Black Ice 9的曲目The Mor'Shadan；任务最后决战期间使用的背景音乐是3.0版本中主菜单页面的背景音乐心灵进行曲。",
                      children: []
                    },
                    {
                      text: "本关任务的战场报告中的结尾语——“此乃开端，亦乃终结”的英文原文为“The end is the beginning”。 这句台词源自于泰伯利亚之日Nod战役最终任务崭新的起点通关后的真人过场中凯恩演讲的经典片段。而在剧情上，无论是原作还是心灵终结中，这一句话都是宣告了一个新时代的开始。只不过这个“新时代”对于非厄普西隆军/Nod兄弟会的成员来说并不是那么“友善”。",
                      children: [
                        {
                          text: "值得一提的是，传承者的任务简介中则有一个与本关任务战场报告中对应的结尾语——“此乃终结，亦乃开端。” 之所以要将这两句文本以对照的方式进行翻译修饰的原因不言而喻。",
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
                      text: "由于触发失误，一阶段沿路的冰冻地雷会在高难度下被移除，而休闲难度不会。",
                      children: []
                    },
                    {
                      text: "在高难度下，一支空军小队会对玩家攻击做出反击，与原本用于骚扰玩家打完撤退的定位不符。",
                      children: []
                    },
                    {
                      text: "第二阶段开始时，异教可能无法正常进入心灵终结仪，而是留在外面。此时异教的行动完全不会影响游戏进程，即使将“他”丢进粉碎回收厂中也是如此。",
                      children: []
                    },
                    {
                      text: "由于不明原因，第一阶段天秤从左侧进入核心区时有小概率不会触发追击天秤的超时空部队，且该触发会持续保留至后续阶段，可能会在第四阶段被触发导致大量盟军坦克部队传送并摧毁尚未重建完成的核心区基地甚至在第七阶段的庆典中“搅局”。",
                      children: []
                    },
                    {
                      text: "如果天秤在移动中使用闪现技能，可能会出现闪现失效或在闪现结束后无视指令与地形向原位置移动的情况。",
                      children: []
                    },
                    {
                      text: "处于隐形状态下的天秤不能闪现。",
                      children: []
                    },
                    {
                      text: "第一阶段拉恩的基地车有极低概率被卡住无法展开，右上基地也无法重建，直到第四阶段将基地指挥权转交给异教时MCV会再次尝试展开。",
                      children: []
                    },
                    {
                      text: "重建核心基地的品红色友军的机动建设车可能会卡住，这会导致核心基地直到决战阶段都得不到重建。",
                      children: []
                    },
                    {
                      text: "即使附近已经没有建筑物，一座发电厂也可能会在盟军指挥官基地右侧的浅蓝色阵地处持续被建造。",
                      children: []
                    },
                    {
                      text: "在天秤对悖论引擎使用终结之怒时，玩家可能在高地上的盟军基地里框选中一些叫做“木材装载机”的空白单位；又或者可能在地图的某些位置发现类似的“建造卡车”。这些都是用于触发条件的假单位。",
                      children: []
                    },
                    {
                      text: "因为地图作者少改了一句代码，本关的狮心王轰炸使用焚风阵营的绿色烟雾弹指示目标，而非盟军的蓝色烟雾弹。",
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
                      text: "Version 3.3.6 被添加",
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
                    "https://www.bilibili.com/read/cv14243913"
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
      name: "焚风反抗军",
      description: "所有焚风起源任务共6个；前三个任务首次发布于3.3.3版本，剩余的任务都更新于后来的扩展包中，并在3.3.6版本全部完成更新并发布。\n其中，背井离乡、亡命之徒和传承者于3.3.0版本便已经被规划其中，帝国飘摇于3.3.3版本开发阶段加入规划，大洋彼岸和天涯海角于3.3.4版本开发阶段被规划入游戏中。",
      missions: [
        {
          order: 1,
          name: "背井离乡",
          image: "File:Foehn 01 Nobodyhome.png",
          summary: "实验型AI终于上线，它发现自己处于必须要保护其创造者生命的情形之下。大反抗军所要迈出的第一步就是护送它年轻的创始人安全抵达巴基斯坦的杰赫勒姆河，远离心灵军团和中国的追击。",
          detailPage: {
            title: "背井离乡",
            url: "https://moapyr.miraheze.org/wiki/%E8%83%8C%E4%BA%95%E7%A6%BB%E4%B9%A1"
          },
          infobox: {
            title: "背井离乡",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "时间胶囊（其模拟事件中时间，前传）"
                  },
                  {
                    label: "下一个",
                    value: "亡命之徒"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "血怒"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1984年，百夫长攻城机甲被摧毁的几天后"
                  },
                  {
                    label: "地点",
                    value: "克什米尔，曼格拉水库"
                  },
                  {
                    label: "结果",
                    value: "大反抗军胜利\n云茹安全撤离克什米尔"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "大反抗军"
                  },
                  {
                    label: null,
                    value: "中国"
                  },
                  {
                    label: null,
                    value: "心灵军团"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "安全撤离云茹"
                  },
                  {
                    label: null,
                    value: "消灭所有心灵军团部队和可疑部队"
                  },
                  {
                    label: null,
                    value: "杀死云茹并消灭中国部队"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量中国军备\n云茹"
                  },
                  {
                    label: null,
                    value: "大量中国军备"
                  },
                  {
                    label: null,
                    value: "大量心灵军团军备\n梦魇行者\n恶灵毒气投放机"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Hanxi"
                  },
                  {
                    label: "触发",
                    value: "Esther"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "实验型AI终于上线，它发现自己处于必须要保护其创造者生命的情形之下。大反抗军所要迈出的第一步就是护送它年轻的创始人安全抵达巴基斯坦的杰赫勒姆河，远离心灵军团和中国的追击。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "行动: 背井离乡是焚风起源的第一个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "传输过程已经完成。已成功从旧核心单位中提取数据。克什米尔母基地的大致人员伤亡情况不明，无法按照创始人的要求收集信息。拉丁同盟部队已被摧毁。心灵军团部队已被摧毁，然而，其增援部队已部署。尤里的心灵感应器仍可能正在监测克什米尔周边地区。中国领导层很快就会意识到，他们的部队中出现了叛徒，因为很多指挥官都站在“我们”这边，并组成了大反抗军的“理事会”。“我们”的部队所使用的新科技必然会被怀疑并视为背叛的铁证，他们肯定会毫不犹豫的对“我们”开火。"
                },
                {
                  type: "paragraph",
                  text: "长久以来，中国一直执着于挑战苏俄的霸权，他们通过将国内的研究设施与他们窃取的技术相结合，力图打造一支属于自己的高科技部队。正因如此，他们拒绝与苏俄重组联盟共同对抗厄普西隆。然而这导致创始人遭受了直接威胁，而他们也无法继续保护她。“我们”得自主行动，向她和其他加入的人证明“我们”的计划可信。目标只有一个：阻止近几年来在中国领土上所有灾难的元凶，神秘部队厄普西隆军的领袖，阴险狡诈的尤里的行动。“我们”已经发现他是对全人类最大的威胁，如果让他放任自如，世界将会被毁灭。由于之前的行动，云茹的生命已处于危难关头，“我们”现在需要引导她前往位于曼格拉湖的撤离区。“我们”尚未发展成型。让她安全到达，对于“我们”的发展和大反抗军的长存至关重要。_"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 让云茹前往曼格拉水库\n任务目标二： 保护云茹直至其载具到达"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "经历了多场战斗，以克什米尔研究设施为代价，云茹终于安全地从这片曾经是她家乡的区域撤离。中国军队已不再构成问题，但尤里的追随者肯定不会善罢甘休。",
                  attribution: "- 状况报告"
                },
                {
                  type: "paragraph",
                  text: "大反抗军的“起家之路”可以说是代价惨重的——不仅损失了诸多追随者，他们的“家”，也就是克什米尔的研究基地也已经化为废墟。但好在创始人云茹最终顺利撤离，其余大反抗军的部队也在后续的接应下安全离开。云茹，还有理事会的计划与目标不会改变：尽最大努力阻止尤里的行动，就算无法完全阻止他，也要设法团结更多的盟友，并做好在未来与厄普西隆军作战的准备。尽管这个过程充满了不确定性与各种苦难，但这也是目前唯一可行的出路。千里之行始于足下，大反抗军迈出了自己计划中的第一步，未来在远方等待着他们..."
                },
                {
                  type: "paragraph",
                  text: "不过现在的当务之急是继续执行云茹和理事会的规划，沃克网和理事会成员推断：中国对于大反抗军不会再构成威胁，但心灵军团必然会继续发起追击。大反抗军的下一步是要与其他的主力部队会合，但以目前被围追堵截的态势来看，要想安全脱困将会是一件十分棘手的事。因此，大反抗军将下一个目标锁定在了中国军队控制下的哈萨克斯坦，那里有一种新式的飞行器可以让云茹安全地撤离，他们要将其夺下，并借此脱离厄普西隆军的包围圈。"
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
                          text: "地图上额外分布有六个医疗工具箱",
                          children: []
                        },
                        {
                          text: "移除了其他少量敌方单位和部分防御设施",
                          children: []
                        },
                        {
                          text: "移除了地图上所有的心灵之主和女娲加农炮",
                          children: []
                        },
                        {
                          text: "防守港口阶段，撤离载具到达时间：3分钟20秒",
                          children: []
                        },
                        {
                          text: "玩家的初始部队和在任务中获得的援军数量最多",
                          children: []
                        },
                        {
                          text: "防守港口阶段，在港口处交战的敌方部队数量较少",
                          children: []
                        },
                        {
                          text: "在云茹抵达港口后，港口处会生成一个医疗工具箱",
                          children: []
                        },
                        {
                          text: "玩家初始位置前方的中国前哨站内有一个升级工具箱",
                          children: []
                        },
                        {
                          text: "玩家初始位置附近有火力强化、护甲强化工具箱各一个",
                          children: []
                        },
                        {
                          text: "地图左上方的科技医院会在玩家部队接近时交付玩家使用",
                          children: []
                        },
                        {
                          text: "减少了玩家在行军至地图右侧某处时伏击玩家的厄普西隆部队数量",
                          children: []
                        },
                        {
                          text: "玩家初始位置前方的中国前哨站会遭到一支小规模厄普西隆部队突袭，这支突袭部队较普通难度增加九名沙丘骑兵",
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
                          text: "移除了地图上的其中五辆女娲加农炮",
                          children: []
                        },
                        {
                          text: "防守港口阶段，撤离载具到达时间：4分钟",
                          children: []
                        },
                        {
                          text: "玩家的初始部队和在任务中获得的援军数量中等",
                          children: []
                        },
                        {
                          text: "防守港口阶段，在港口处交战的敌方部队数量中等",
                          children: []
                        },
                        {
                          text: "地图左上方的科技医院会在玩家部队接近时交付玩家使用",
                          children: []
                        },
                        {
                          text: "玩家初始位置前方的中国前哨站会遭到一支小规模厄普西隆部队突袭",
                          children: []
                        },
                        {
                          text: "在摧毁某座厄普西隆前哨站内的心灵控制塔后，玩家会遭到数辆搭载步兵的钻地运输车突袭，同时收到相应的警告信息",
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
                          text: "移除位于地图左上方的科技医院",
                          children: []
                        },
                        {
                          text: "防守港口阶段，撤离载具到达时间：4分钟25秒",
                          children: []
                        },
                        {
                          text: "玩家的初始部队和在任务中获得的援军数量最少",
                          children: []
                        },
                        {
                          text: "防守港口阶段，在港口处交战的敌方部队数量最多",
                          children: []
                        },
                        {
                          text: "在摧毁某座厄普西隆前哨站内的心灵控制塔后，玩家会遭到数辆搭载步兵的钻地运输车突袭",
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
                      file: "File:Nobodyhome.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Nobodyhometeaser.png",
                      caption: "预告图"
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
                      text: "地图东北部伸向水库的高地尽头处有一座老式火炮建筑，摧毁它可以获得揭示全图工具箱和医疗箱。"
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
                          text: "降低了敌方钻地运输车不撤离或过早撤离的可能性",
                          children: []
                        },
                        {
                          text: "为玩家在所有难度下提供了核能奔涌技能",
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
                          text: "去除了后期光照渲染效果",
                          children: []
                        },
                        {
                          text: "对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "结局过场增加几艘用于运走其他部队的运输艇",
                          children: []
                        },
                        {
                          text: "玩家在休闲和普通难度下获得的初始工程师被移除，并将该设计替换为接近地图左上角时自动占有科技医院",
                          children: []
                        },
                        {
                          text: "本任务中云茹的部分语音有改动，移除了提到百夫长的台词",
                          children: []
                        },
                        {
                          text: "暴君突袭改为钻地车+沙丘骑兵突袭，EP在这个时间点不占有暴君成品",
                          children: []
                        },
                        {
                          text: "增加了任务所处时间提示",
                          children: []
                        },
                        {
                          text: "将一座旧火焰塔替换为哨戒机炮",
                          children: []
                        },
                        {
                          text: "玩家现在可以使用放射性装甲技能",
                          children: []
                        },
                        {
                          text: "云茹的血量降低以对应334的升级加成",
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
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "云茹初始就为精英级",
                          children: []
                        },
                        {
                          text: "玩家的工程师语音由焚风工程师的改为苏联工程师的",
                          children: []
                        },
                        {
                          text: "将结尾的恶灵升腾者改为毒气投放机以保证剧情上的合理性",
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
                      text: "Version 3.3.3 被添加",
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
          name: "亡命之徒",
          image: "File:Foehn 02 Killthemessenger.png",
          summary: "创始人现在已经与位于中控哈萨克斯坦境内的部队会合。他们一直在搜寻铁翼：一种实验性的、坚固的超音速喷气机。这架喷气机是让创始人快速并且安全地前往大反抗军主力部队所在地的唯一方式。",
          detailPage: {
            title: "亡命之徒",
            url: "https://moapyr.miraheze.org/wiki/%E4%BA%A1%E5%91%BD%E4%B9%8B%E5%BE%92"
          },
          infobox: {
            title: "亡命之徒",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "背井离乡"
                  },
                  {
                    label: "下一个",
                    value: "帝国飘摇"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年，从克什米尔逃离的一周后"
                  },
                  {
                    label: "地点",
                    value: "哈萨克斯坦，舍甫琴柯堡"
                  },
                  {
                    label: "结果",
                    value: "大反抗军胜利\n云茹借助铁翼喷气机继续跑路"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "大反抗军"
                  },
                  {
                    label: null,
                    value: "中国"
                  },
                  {
                    label: null,
                    value: "心灵军团\n被心控的苏俄部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "摧毁铁幕装置\n占领空军基地\n护送云茹登上铁翼喷气机"
                  },
                  {
                    label: null,
                    value: "消灭叛军部队"
                  },
                  {
                    label: null,
                    value: "控制中国部队和大反抗军\n杀死云茹"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "一名女猎手\n大量中国军备\n豺狼突击载具原型机\n云茹（之后抵达）"
                  },
                  {
                    label: null,
                    value: "大量中国军备"
                  },
                  {
                    label: null,
                    value: "大量心灵军团军备\n包括一辆斯大林之拳在内的少量苏俄军备\n少量中国军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Ignotus"
                  },
                  {
                    label: "触发",
                    value: "Esther"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "创始人现在已经与位于中控哈萨克斯坦境内的部队会合。他们一直在搜寻铁翼：一种实验性的、坚固的超音速喷气机。这架喷气机是让创始人快速并且安全地前往大反抗军主力部队所在地的唯一方式。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "行动: 亡命之徒是焚风起源的第二个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "创始人已成功从她的家乡克什米尔逃出，把她带到“我们”主力部队的所在地成为了当务之急。中国正部署大量军队进行搜捕，心灵军团在该地区的活动也越来越频繁，因此，“我们”难以利用水路将创始人送到安全地带。云茹认为“我们”的时间已所剩无几，尤里马上就要实施他的核心计划。可以认为，他所拥有的绝对心灵控制能力和相关的研究是极其危险的，而且极有可能就是1982年盟军与苏联开战的导火索，也是导致战争过程中诸多同盟破裂的元凶。全球范围的心灵控制极有可能是尤里所期望的终极愿景。他已在多个地方使用了这种区域性的心灵控制技术。"
                },
                {
                  type: "paragraph",
                  text: "如果“我们”要对抗尤里和他的厄普西隆军，“我们”的部队不仅需要在未来继续开发强大的武器，同时还需要其他合作者。“我们”必须要将理事会的规模进一步壮大。首先，“我们”要劫持金川工业开发的铁翼喷气机原型，它目前位于被中国控制之下的哈萨克斯坦的空军基地，自从厄普西隆突袭莫斯科以后中国就接管了中亚地区。该喷气机能让创始人从敌人的虎口中脱险，安全到达“我们”主力部队的所在地。“我们”在该区域的部队不多，因此，为了夺取铁翼喷气机，“我们”不得不占领当地的一座中国前哨站。注意，这只是一项回收任务，“我们”应尽量避免与中国军队发生冲突。“我们”的目标不是去屠杀，只是去做“我们”应该做的事。_"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁铁幕装置\n任务目标二： 占领空军基地以取得控制码\n任务目标三： 摧毁跑道周围的防御设施\n任务目标四： 让云茹登上铁翼喷气机"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "大反抗军获得了金川工业的铁翼超音速喷气机，云茹可以快速而安全地抵达主力军的当前所在地并继续她的工作。尤里必然会加紧对全世界的心灵控制，必须做好应对的准备。",
                  attribution: "- 状况报告"
                },
                {
                  type: "paragraph",
                  text: "在成功获得铁翼喷气机后，云茹终于可以快速且安全地从中亚地区撤离，并借此机会与大反抗军的其他主力部队会合。在离开哈萨克斯坦之后，理事会决定在进行下一步计划之前，先要前往日本北海道——大反抗军与日本本土的一些金川工业的成员有合作伙伴的关系，而自从大反抗军脱离祖国以后，中国也对与大反抗军相关的设施进行了封锁，而恰好这些设施中还有云茹需要回收的一些科技。为了确保大反抗军未来的发展，也是为了维护与金川工业成员的盟友关系，云茹决定亲自前去北海道进行回收工作。"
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
                          text: "初始资金：$80000",
                          children: []
                        },
                        {
                          text: "敌军的进攻强度较低",
                          children: []
                        },
                        {
                          text: "移除了部分敌方防御设施和单位",
                          children: []
                        },
                        {
                          text: "在摧毁心灵信标后，敌方援军到达时间：10分钟",
                          children: []
                        },
                        {
                          text: "无干预情况下，心灵军团的心灵支配仪会将中国部队锁定为攻击目标",
                          children: []
                        },
                        {
                          text: "移除了一支由旋翼飞行兵和蜻蜓无人机组成的巡逻小队",
                          children: []
                        },
                        {
                          text: "铁幕装置处巡逻的四名辐射根除者被替换为三名动员兵和三名防空步兵",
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
                          text: "初始资金：$50000",
                          children: []
                        },
                        {
                          text: "敌军的进攻强度中等",
                          children: []
                        },
                        {
                          text: "在摧毁心灵信标后，敌方援军到达时间：5分钟",
                          children: []
                        },
                        {
                          text: "无干预情况下，心灵军团的心灵支配仪将中国部队和玩家锁定为攻击目标的概率相等",
                          children: []
                        },
                        {
                          text: "科技机械维修车间初始归中国部队所有，且科技医院会在心灵信标建立后交付心灵军团部队使用",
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
                          text: "敌军的进攻强度最高",
                          children: []
                        },
                        {
                          text: "在摧毁心灵信标后，敌方援军到达时间：2分钟30秒",
                          children: []
                        },
                        {
                          text: "无干预情况下，心灵军团的心灵支配仪会将玩家锁定为攻击目标",
                          children: []
                        },
                        {
                          text: "在心灵信标建立后，敌方将启用铁幕装置旁的科技导弹发射井",
                          children: []
                        },
                        {
                          text: "科技航空学院、科技步兵学院、科技重机械厂和科技机械维修车间初始归中国部队所有，且科技医院会在心灵信标建立后交付心灵军团部队使用",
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
                      file: "File:F02B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Killthemessenger.png",
                      caption: "预告图。可以看到图中的铁翼喷气机"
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
                      text: "地图上有一只隐形的、会在几个特定区域逗留的红魔，找到并杀死它可以获得一种特殊的一次性顶点暴风技能。该顶点暴风技能的图标是血红色的，发动时的光照也是血红色的。"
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
                      text: "在3.3.5之前版本的中等和终结难度下，敌人不会建造第二座铁幕装置，而是一座核弹发射井；而心灵支配仪也不会在简单难度下建造。且在敌人建造超级武器之前，玩家无法建造核弹发射井。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本之前，心灵军团建造的心灵信标会在建造后立即控制地图上的所有中国部队，而玩家的部队将保持不受控制。但由于这个设计与心灵信标建立后需要充能的设定不符，同时也是出于玩家的游戏可玩性考虑。因此3.3.5版本以后将其改动为当前的“信标建立后有充能时间，玩家可以摧毁信标将所有敌人消灭，也可以不管信标专注完成撤离任务”的设计。",
                      children: [
                        {
                          text: "3.3.5版本之后，玩家摧毁心灵信标将会收到心灵军团派出援军的警告，同时右下角出现倒计时。倒计时结束后将有一大批被心控的苏俄和中国部队从玩家基地的后方袭来。而在3.3.5版本以前，如果玩家摧毁了信标那便是解除了控制的中国部队呼叫增援，而且不会显示倒计时，袭击玩家后方的援军自然也没有苏俄的部队。",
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
                      text: "在云茹登上铁翼喷气机后若进行使用大量免疫高级碾压的单位（如女娲突击炮）包围铁翼喷气机阻止其离开的恶趣味操作，将无法触发任务完成。",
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
                      text: "如果玩家设法摧毁了心灵信标，并触发了援军，那么有小概率会有几个蜻蜓无人机卡在地图外而无法被玩家看到。这几个蜻蜓无人机很可能会在玩家占领机场后的过场中(此时玩家无法操控任何单位)瘫痪住云茹乘坐的豺狼载具，导致云茹无法下车，过场不能结束，从而导致卡关。建议消灭援军后部署防空单位到援军出现处并存档，避免因bug而卡关。",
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
                          text: "修复了可以在心灵支配仪附近建造的问题",
                          children: []
                        },
                        {
                          text: "需要摧毁的机场防御设施变成深棕色",
                          children: []
                        },
                        {
                          text: "解锁了精英预备队并附带使用技能的提示",
                          children: []
                        },
                        {
                          text: "为批量保护机场建筑的铁幕效果更换了专有动画",
                          children: []
                        },
                        {
                          text: "由于科技树改动，CN会使用辐射四联空袭攻击玩家",
                          children: []
                        },
                        {
                          text: "左侧背刺部队不再会在玩家建造场处没有物体时攻击这片空地",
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
                          text: "对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "在地图上摆放了新的树种并略微调整了光照",
                          children: []
                        },
                        {
                          text: "更改了心灵信标作用效果",
                          children: []
                        },
                        {
                          text: "现在占领心灵军团基地后可以生产相应军备了",
                          children: []
                        },
                        {
                          text: "遭心控的部队颜色变为深紫色",
                          children: []
                        },
                        {
                          text: "本任务中云茹的部分语音有改动，移除了提到百夫长的台词",
                          children: []
                        },
                        {
                          text: "修复了开局前哨站可能出现新兵、心灵军团会有一辆不部署的机动建设车的问题",
                          children: []
                        },
                        {
                          text: "犰狳载具援军现在搭乘4名根除者和4名破坏者",
                          children: []
                        },
                        {
                          text: "考虑到逻辑上ACT2后期时间应是1985年，增加了任务所处时间的提示",
                          children: []
                        },
                        {
                          text: "遭心控的苏俄部队到来后会揭示地图左上角的视野",
                          children: []
                        },
                        {
                          text: "铁翼的重量改动至9999以防止铁翼被掀翻造成卡关",
                          children: []
                        },
                        {
                          text: "地图上新增科技防卫局、科技重机械厂、科技机场和科技扩张前哨站各一座，以及额外的和科技矿厂和科技钻油井",
                          children: []
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "地图上增加一些可供占领的苏俄载具",
                          children: []
                        },
                        {
                          text: "地图右上角和右下角增加钱箱",
                          children: []
                        },
                        {
                          text: "CN的防御小幅度增强以应对多出来的敌人，并借机改善了其AI",
                          children: []
                        },
                        {
                          text: "CN现在会重建部分被摧毁的建筑",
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
                          text: "铁翼和心灵信标不再会被不免疫高级碾压的单位堵住了（通常是这样）",
                          children: []
                        },
                        {
                          text: "修复了一个摧毁布景使游戏崩溃的bug",
                          children: []
                        },
                        {
                          text: "被心控的苏俄部队现在能正常行动了",
                          children: []
                        },
                        {
                          text: "心灵信标现在不会使初始区域的哨塔变成紫色，MCV被抢夺前也是茶色而不是原来的紫色",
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
                      text: "Version 3.3.3 被添加",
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
          name: "帝国飘摇",
          image: "File:Foehn 03 Taintedempire.png",
          summary: "在中国的据点遭受了一系列的攻击后，他们所控制的金川工业设施都进入了封锁期，这也封闭了大反抗军进行研究的渠道。为了继续研发基于粒子撞击技术的新武器，创始人决定去取回这些科技。",
          detailPage: {
            title: "帝国飘摇",
            url: "https://moapyr.miraheze.org/wiki/%E5%B8%9D%E5%9B%BD%E9%A3%98%E6%91%87"
          },
          infobox: {
            title: "帝国飘摇",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "亡命之徒"
                  },
                  {
                    label: "下一个",
                    value: "大洋彼岸"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年，成功回收铁翼喷气机的几天后"
                  },
                  {
                    label: "地点",
                    value: "日本，北海道，日高山脉"
                  },
                  {
                    label: "结果",
                    value: "大反抗军胜利\n回收了部分金川科技\n获取了尤里的行动信息\n大反抗军赶往白令海"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "大反抗军\n受限制的太平洋阵线"
                  },
                  {
                    label: null,
                    value: "中国"
                  },
                  {
                    label: null,
                    value: "心灵军团\n厄普西隆总部守卫\n被心控的太平洋阵线部队 (后恢复自由)"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "护送云茹到达改良科技中心\n摧毁心灵信标以解救被其影响的太平洋阵线部队\n确保地震平衡杆的安全\n占领被厄普西隆军控制的通讯塔并消灭厄普西隆部队"
                  },
                  {
                    label: null,
                    value: "确保对改良科技中心的控制\n消灭叛军部队\n消灭厄普西隆部队\n保护地震平衡杆"
                  },
                  {
                    label: null,
                    value: "摧毁地震平衡杆并消灭中国部队和大反抗军"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "大量太平洋阵线军备\n多数常规中国军备\n未来坦克X-0\n未来坦克α\n豺狼载具原型机\n云茹（后撤离）"
                  },
                  {
                    label: null,
                    value: "包括传播坦克在内的大量中国军备"
                  },
                  {
                    label: null,
                    value: "大量心灵军团&厄普西隆总部军备\n部分太平洋阵线军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Ollerus"
                  },
                  {
                    label: "触发",
                    value: "Ollerus"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "在中国的据点遭受了一系列的攻击后，他们所控制的金川工业设施都进入了封锁期，这也封闭了大反抗军进行研究的渠道。为了继续研发基于粒子撞击技术的新武器，创始人决定去取回这些科技。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 帝国飘摇是焚风起源的第三个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "舍甫琴科堡的行动获得成功，但是，中国方面似乎开始采取额外的应对措施。在“我们”夺走铁翼喷气机后，他们现在确信军队中出现了叛徒，并开始对各据点进行增援。问题随之出现：他们已开始加强在日本的，被他们所掌控的金川工业设施的防御。这些研究机构和创始人曾经是盟友，还和她的科技团队一起合作开发新科技。为了确保“我们”的可持续发展，也是鉴于“我们”的粒子撞击武器已经在克什米尔遗失，“我们”必须与金川工业进行联系，取回他们在日高山脉研发的粒子撞击武器图纸。"
                },
                {
                  type: "paragraph",
                  text: "尤里同样在该地区部署了大量军队，很明显，厄普西隆军妄图不惜一切代价攻下北海道的地震平衡杆。为了维持“我们”与金川工业和太平洋阵线的盟友关系，对厄普西隆实施反击并将他们驱逐可让“我们”在各个方面上实现利益最大化。这个基地还给“我们”提供了侵入尤里的信息网络的绝佳机会，尤里的军队所占领的盟军通讯塔将有助于“我们”更深刻地了解他的下一步行动。战地侦察表明地震平衡杆依旧在中国的掌控之中。为了“我们”的利益，必须保证它的安全。但无论“我们”做什么，中国军队肯定会不顾一切与“我们”交战。_"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 到达金川工业前哨站\n任务目标二： 等待进一步的指示"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "从厄普西隆通讯网络获得的数据证实了最坏的事：为了应对重组的盟军部队在南半球的持续攻击，尤里已经加快了他的行动。大反抗军必须要尽快抵达白令海。",
                  attribution: "- 状况报告"
                },
                {
                  type: "paragraph",
                  text: "大反抗军顺利回收了自己需要的科技，同时从厄普西隆的通讯网络中得知了一个重要信息——盟军已经做好了对南极洲发动全面进攻的准备，而尤里也加快了他的行动步伐。在战斗中，大反抗军的部队成功消灭了驻扎在北海道的厄普西隆军，许多当地的本土太平洋阵线部队也决定与大反抗军一同并肩作战。在将部队进行整编之后，大反抗军很快锁定了自己的下一个目的地——白令海。他们相信在白令海能找到逃离厄普西隆全球范围心灵控制的方法..."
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
                          text: "初始资金：$80000",
                          children: []
                        },
                        {
                          text: "增加四个医疗工具箱",
                          children: []
                        },
                        {
                          text: "移除了部分敌方的巡逻小队",
                          children: []
                        },
                        {
                          text: "敌军在各阶段的进攻强度较低",
                          children: []
                        },
                        {
                          text: "玩家在任务各阶段获得的援军数量最多",
                          children: []
                        },
                        {
                          text: "厄普西隆军的克隆缸不会刷出梦魇行者",
                          children: []
                        },
                        {
                          text: "遭遇战阶段，厄普西隆部队不会定期空降伞兵攻击",
                          children: []
                        },
                        {
                          text: "通向改良科技中心的小路上的三座哨戒机炮会被移除",
                          children: []
                        },
                        {
                          text: "移除了其他部分防御设施和敌军单位",
                          children: []
                        },
                        {
                          text: "厄普西隆军会在遭遇战阶段开始10分钟后建立第一座心灵支配仪",
                          children: []
                        },
                        {
                          text: "遭遇战阶段开始后，距离改良科技中心最近的一座心灵信标会自毁",
                          children: []
                        },
                        {
                          text: "中国前线基地在遭遇战阶段前30分钟内会重建被摧毁的建筑设施，除非玩家部队推进至该基地",
                          children: []
                        },
                        {
                          text: "当玩家推进至右上角心灵军团或者右下角总部守卫的基地时，太平洋阵线会持续空降伞兵帮助玩家推进",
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
                          text: "初始资金：$50000",
                          children: []
                        },
                        {
                          text: "敌军在各阶段的进攻强度中等",
                          children: []
                        },
                        {
                          text: "玩家在任务各阶段获得的援军数量中等",
                          children: []
                        },
                        {
                          text: "玩家在选择绕路时，增加两支在前进途中伏击玩家的伞兵",
                          children: []
                        },
                        {
                          text: "厄普西隆军会在遭遇战阶段开始5分钟后建立第一座心灵支配仪",
                          children: []
                        },
                        {
                          text: "当玩家推进至右上角心灵军团或者右下角总部守卫的基地时，太平洋阵线会持续空降伞兵帮助玩家推进",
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
                          text: "敌军在各阶段的进攻强度最高",
                          children: []
                        },
                        {
                          text: "玩家在任务各阶段获得的援军数量最少",
                          children: []
                        },
                        {
                          text: "厄普西隆军会在遭遇战阶段开始5分钟后建立第一座心灵支配仪",
                          children: []
                        },
                        {
                          text: "遭遇战阶段经过45分钟后，中国基地会被断电，玩家会收到相应提示信息",
                          children: []
                        },
                        {
                          text: "增加了厄普西隆军的克隆缸每次刷出狂兽人、沙丘骑兵和毒爆虱的数量",
                          children: []
                        },
                        {
                          text: "玩家在选择绕路时，增加两支在前进途中伏击玩家的伞兵和一支伏击玩家的步兵小队",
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
                      file: "File:F03B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Taintedempire.png",
                      caption: "预告图"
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
                          text: "摧毁地图左上角的立柱可以获得钱箱。",
                          children: []
                        },
                        {
                          text: "找到并修复地图上的四座雷达球可以获得地图西部的四辆未来坦克α的控制权。本任务也有对此的提示。",
                          children: []
                        },
                        {
                          text: "接近右下心灵军团基地左侧的河流尽头可以获得几名反转士增援。",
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
                      text: "在3.3.5版本之前，此任务中需占领的目标是雷达旋塔，而不是通讯塔。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本之前，太平洋前哨基地的T3科技建筑是金川工业总部（见相关图片），而不是改良科技中心。",
                      children: []
                    },
                    {
                      text: "在3.3.5版本之前，未来坦克阿尔法的彩蛋没有提示，这意味着玩家需要自行寻找并占领雷达球以获得它们的控制权。",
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
                      text: "本任务的流程设计上有借鉴泰伯利亚战争中Nod战役的最后一个任务凯恩之塔的设计：",
                      children: [
                        {
                          text: "在原任务中，玩家扮演的Nod兄弟会要从GDI的进攻下保护思金人的阈限巨塔的安全，并消灭GDI部队。同时思金人与玩家也处于敌对关系，玩家也可以占领思金人的基地来“帮助”他们保护巨塔。",
                          children: []
                        },
                        {
                          text: "而本任务中，玩家扮演的大反抗军要从厄普西隆的进攻下保护中国控制的地震平衡杆的安全，并在占领通讯塔后消灭厄普西隆的部队，同时中国部队与玩家也处于敌对关系，玩家也可以占领中国部队的基地来“帮助”他们保护地震平衡杆。",
                          children: []
                        },
                        {
                          text: "除此之外，任务过程中敌人建造的两台心灵支配仪实际也是对应原任务中GDI建造的两座离子炮控制中心，它们都会对玩家要保护的目标造成巨大威胁。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "由于在设定上日高山脉属于地质活跃区域，因此在本战役中云茹无法部署“裂地者”装置，玩家和中国AI也不能建造地锤防御装置和使用壁垒杀手导弹支援技能。",
                      children: []
                    },
                    {
                      text: "本任务中的改良科技中心模型修改自3.0版本中中国的科学实验室。",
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
                          text: "修复了可以在心灵支配仪附近建造的问题",
                          children: []
                        },
                        {
                          text: "改写了简报的部分内容",
                          children: []
                        },
                        {
                          text: "解锁了冷冻直升机",
                          children: []
                        },
                        {
                          text: "增加了用于协助轰炸玩家放置的西风机器人的友军西风火炮",
                          children: []
                        },
                        {
                          text: "地图西部的科技核电站被替换为带核能转换器的核子反应炉，并增加占领的提示",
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
                          text: "对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "现在任务目标三需要占领的目标是被EP占有的通讯塔，不再是雷达旋塔",
                          children: []
                        },
                        {
                          text: "地图右侧略有扩张，增加了额外的通往敌方基地的路径并为三座基地增加了正常的雷达旋塔",
                          children: []
                        },
                        {
                          text: "增加任务目标四：摧毁敌方基地",
                          children: []
                        },
                        {
                          text: "本任务的金川工业总部改为使用近似旧版本科学实验室造型的改良科技中心",
                          children: []
                        },
                        {
                          text: "占领EP建造场后可以生产潘多拉枢纽和对应组件了",
                          children: []
                        },
                        {
                          text: "本任务中云茹的部分语音有改动，移除了提到百夫长的台词",
                          children: []
                        },
                        {
                          text: "遭心控的太平洋阵线部队变为浅紫色",
                          children: []
                        },
                        {
                          text: "增加了任务所处时间提示",
                          children: []
                        },
                        {
                          text: "地图上的科技建筑维护中心被移至右上心灵军团基地门口，原位置改为一座科技导弹发射井",
                          children: []
                        },
                        {
                          text: "在开局过场里的CN部队中增加了传播坦克",
                          children: []
                        },
                        {
                          text: "占领通讯塔后有电子入侵的特效",
                          children: []
                        },
                        {
                          text: "如果科技中心被摧毁，电磁脉冲技能也会被停用；不过玩家现在占领CN的基地后可以建造EMP站，以弥补这种情况造成的损失",
                          children: []
                        },
                        {
                          text: "本关获得次级产能加成（步兵0.6x，载具0.8x）",
                          children: []
                        },
                        {
                          text: "距金川工业总部最近的PF前哨站增加机器人控制中心",
                          children: []
                        },
                        {
                          text: "地图西侧的一座科技电厂被替换为解锁空中维修机的秘密科技实验室",
                          children: []
                        },
                        {
                          text: "地图上增加一座额外的科技矿厂",
                          children: []
                        },
                        {
                          text: "经过AI调整后，EP的进攻力度进一步上升",
                          children: []
                        },
                        {
                          text: "CN防御建筑的血量也会和常规建筑一样被下调",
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
                      text: "Version 3.3.4",
                      children: [
                        {
                          text: "改动了东南方心灵军团基地的部队粉碎机的位置，因为心灵支配仪后来会建在那里",
                          children: []
                        },
                        {
                          text: "清理了地图上的部分杂物",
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
                      text: "Version 3.3.3 被添加",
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
          name: "大洋彼岸",
          image: "File:Foehn 04 TheGreatbeyond.png",
          summary: "尽管寻找一个“庇护所”的可能性比预期的还要渺茫，大反抗军依旧继续着他们的行军。根据新发现的情报，大反抗军制定了重组部队的计划，并尽可能地远离尤里的南极洲要塞——可以认为那里就是他的行动主基地。",
          detailPage: {
            title: "大洋彼岸",
            url: "https://moapyr.miraheze.org/wiki/%E5%A4%A7%E6%B4%8B%E5%BD%BC%E5%B2%B8"
          },
          infobox: {
            title: "大洋彼岸",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "帝国飘摇"
                  },
                  {
                    label: "下一个",
                    value: "天涯海角"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年，距离金川工业部队加入大反抗军的三周后"
                  },
                  {
                    label: "地点",
                    value: "白令海"
                  },
                  {
                    label: "结果",
                    value: "大反抗军胜利，但是火箭发射台被厄普西隆销毁\n摧毁了厄普西隆军在白令海的主基地\n大反抗军逃往太空的计划失败"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "大反抗军"
                  },
                  {
                    label: null,
                    value: "心灵军团\n厄普西隆总部守卫\n被心控的苏俄部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "确保纳米离心机和重要人物们的安全\n肃清一座岛屿并扩展基地\n占领火箭发射台\n摧毁厄普西隆主基地"
                  },
                  {
                    label: null,
                    value: "消灭该地区的大反抗军部队\n在必要情况下，销毁火箭发射台以防止其被敌军占领"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "一座核弹发射井\n未来坦克X-0\n大量包含了以下单位原型机的中国&太平洋阵线军备：\n重装部队\n爆裂蜂\n豺狼突击载具\n巨鳄载具\n多智龙火炮\n先锋炮艇机\n传播坦克"
                  },
                  {
                    label: null,
                    value: "大量心灵军团军备\n少量厄普西隆总部军备\n恶灵毒气投放机\n少量苏俄军备"
                  }
                ]
              },
              {
                header: "地图作者",
                fields: [
                  {
                    label: "地形",
                    value: "Ollerus"
                  },
                  {
                    label: "触发",
                    value: "Ollerus"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "尽管寻找一个“庇护所”的可能性比预期的还要渺茫，大反抗军依旧继续着他们的行军。根据新发现的情报，大反抗军制定了重组部队的计划，并尽可能地远离尤里的南极洲要塞——可以认为那里就是他的行动主基地。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动: 大洋彼岸是焚风起源的第四个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "通过接入厄普西隆的通信网络，“我们”已确认：盟军已开始对尤里位于南极洲的基地展开大规模进攻，“我们”也确信那里就是他的总部。无论盟军的空中堡垒到底是什么，它都轻而易举地对尤里的据点进行了毁灭。虽然还无法确认先前在克什米尔袭击“我们”的苏联部队的残部的具体位置，但是可以推测尤里将关于创始人实际行动的信息泄露给了中国。这可以解释：为什么他们将金川工业封锁，并在百夫长攻城机甲被摧毁后对“我们”展开进攻。他们现在视“我们”为威胁。所幸“我们”已重新联系金川工业和太平洋阵线的盟友。他们的所有部队现在已在库页岛集结部署，并正赶往白令海与“我们”的主力部队会合。若关于厄普西隆总部的情报属实，“我们”必须尽快远离它，越远越好。中国长久以来一直追踪着尤里的太空舱，这也许可以让“我们”找到出路。"
                },
                {
                  type: "paragraph",
                  text: "除此之外，“我们”还收到了另一盟友发来的求救信号。他们已逃离了尤里的魔掌，而且在逃亡途中，目击了正在向南方进发的盟军空中堡垒。“我们”需要接应这位可能会成为大反抗军理事会成员的线人，以及他的私人保镖，之后把他们接到“我们”主力军所处的安全地带。云茹认为，他们的贡献将会无比珍贵，而且“我们”也需要尽可能地挖掘更多的盟友。也许“我们”终于可以进一步了解盟军用来对付尤里的武器了。_"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 肃清其中一座岛屿并建立基地\n任务目标二： 占领火箭发射台\n任务目标三： 摧毁厄普西隆主基地"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "“我们”逃往太空的计划失败了，看来尤里已经意识到了这步棋并把这个太空舱报废掉了。大反抗军能够从厄普西隆的全球心灵控制之下逃离的机会已经越来越渺茫，但是\"我们\"依旧可以逃往离厄普西隆总部距离第二远的地方。",
                  attribution: "- 状况报告"
                },
                {
                  type: "paragraph",
                  text: "大反抗军成功摧毁了厄普西隆军在白令海地区的基地，但目前的战局不容乐观。原本大反抗军计划占据厄普西隆军的火箭发射台逃亡太空避难，但似乎尤里已经预料到了这一步，并提前将发射台报废了。大反抗军失去了一个完全逃离全球范围心灵控制的机会。虽然胜利的机会已经愈发渺茫，但他们始终未曾放弃，因为他们坚信天无绝人之路。"
                },
                {
                  type: "paragraph",
                  text: "无论如何，现在摆在大反抗军面前的只有一条路——继续向北进发，逃离到距离厄普西隆南极总部第二远的地方，在那里，他们或许能找到逆转绝境的方法..."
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
                          text: "初始资金：$80000",
                          children: []
                        },
                        {
                          text: "敌军的进攻强度较低",
                          children: []
                        },
                        {
                          text: "部分敌方单位会被移除",
                          children: []
                        },
                        {
                          text: "心灵支配冷却时间：25分钟",
                          children: []
                        },
                        {
                          text: "敌方空中舰队来袭时，不会额外派遣入侵飞碟",
                          children: []
                        },
                        {
                          text: "敌方不会出动部队攻击试图建立前哨站的友军AI",
                          children: []
                        },
                        {
                          text: "太平洋阵线作为盟友时会生产更多的河童悬浮坦克",
                          children: []
                        },
                        {
                          text: "大规模海战结束后以及厄普西隆空中舰队到来以前，玩家会各获得一批舰队增援",
                          children: []
                        },
                        {
                          text: "在摧毁厄普西隆空中舰队后，玩家会获得额外的舰队增援",
                          children: []
                        },
                        {
                          text: "在玩家推进至敌方主基地后，会获得所选阵营的伞兵增援",
                          children: []
                        },
                        {
                          text: "大规模海战结束后，心灵军团会停止派遣掠夺者坦克和入侵飞碟进攻玩家基地",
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
                          text: "初始资金：$50000",
                          children: []
                        },
                        {
                          text: "敌军的进攻强度中等",
                          children: []
                        },
                        {
                          text: "心灵支配冷却时间：20分钟",
                          children: []
                        },
                        {
                          text: "大规模海战结束后以及厄普西隆空中舰队到来以前，玩家会各获得一批舰队增援",
                          children: []
                        },
                        {
                          text: "敌军会使用磁控坦克、恶灵基因升腾者、装载鞭打者坦克和心灵之主的神舟运输艇进攻玩家选择建立前哨站的岛屿",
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
                          text: "敌军的进攻强度最高",
                          children: []
                        },
                        {
                          text: "心灵支配冷却时间：10分钟",
                          children: []
                        },
                        {
                          text: "太平洋阵线作为盟友时，不会训练反转士",
                          children: []
                        },
                        {
                          text: "敌军在机动建设车登陆过程中会尝试反攻岛屿",
                          children: []
                        },
                        {
                          text: "敌军在空中舰队到达时会额外派出两栖部队",
                          children: []
                        },
                        {
                          text: "地图扩展后，盟友不会空降伞兵增援玩家进攻",
                          children: []
                        },
                        {
                          text: "中国作为盟友时生产的基洛夫飞艇和犰狳重型载具减少",
                          children: []
                        },
                        {
                          text: "地图扩展后，心灵军团将启用主基地内的科技导弹发射井",
                          children: []
                        },
                        {
                          text: "移除任务目标二开始后不久获得的其中一批豺狼突击载具原型机援军",
                          children: []
                        },
                        {
                          text: "心灵军团在任务目标一大规模海战后会额外派遣磁控坦克和毒蜥空中战舰进攻玩家基地，直到前哨站建立",
                          children: []
                        },
                        {
                          text: "在第二阶段敌军会派出更多的掠夺者坦克、毒蜥空中战舰和海军进攻玩家选择建立前哨站的岛屿，并会派遣装载鞭打者坦克、心灵之主、奥普斯坦克、魔影坦克和巨像的神舟运输艇发动进攻",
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
              title: "地图彩蛋",
              blocks: [
                {
                  type: "collapsible",
                  title: "剧透警告！",
                  blocks: [
                    {
                      type: "paragraph",
                      text: "左侧可扩张岛屿以北的位置有一座带拖车屋建筑的孤岛。派兵驻扎该拖车屋可以在旁边的海上获得一个钱箱。"
                    }
                  ]
                }
              ],
              sections: []
            },
            {
              title: "相关图片",
              blocks: [
                {
                  type: "gallery",
                  items: [
                    {
                      file: "File:F04B.png",
                      caption: "任务载入界面"
                    },
                    {
                      file: "File:Thegreatbeyond.png",
                      caption: "3.3.4版本开发期间的本任务预览图"
                    },
                    {
                      file: "File:F4 WestIsland.png",
                      caption: "西部岛屿敌军部署情况"
                    },
                    {
                      file: "File:F4 MiddleIsland.png",
                      caption: "中部岛屿敌军部署情况"
                    },
                    {
                      file: "File:F4 EastIsland.png",
                      caption: "东部岛屿敌军部署情况"
                    },
                    {
                      file: "File:DybbukNestGreatBeyond.png",
                      caption: "位于地图中上部的一座恶灵防空巢。玩家需要摧毁所有的心灵感应器来使它停止运作"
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
                      text: "在3.3.4版本中，大反抗军的混合基地混合规模更大，并建有混凝土悬崖（见相关图片），而建造空间比现在更小。由于修筑如此大规模的基地对于此时大反抗军的能力而言有些不合理，因此3.3.5版本更新后进行了更改。",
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
                      text: "在火箭发射台被摧毁后，厄普西隆的空中舰队被消灭前使用的背景音乐是Smiechu的曲目Pure Tension。",
                      children: []
                    },
                    {
                      text: "由于游戏机制问题，如果玩家在很长时间后仍不点击作为扩张目的地的任何一座岛屿的图标，随着时间流逝，三座岛上的金矿面积都会越来越大，这会导致友军AI扩张基地后无法正常建造部分建筑，因为预定进行建设的地面都被金矿占据了。如果玩家拖延了更长时间，甚至会导致全岛都铺满金矿，此时友军AI会连机动建设车都无法部署，导致卡关。若想解决这些多余的金矿，除了派出大量矿车进行采矿工作外，一个更有效率的方法是将可以摧毁围墙的单位运送到岛上，并强制攻击这些金矿将其销毁。具有散射能力的西风火炮效率还会更高。",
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
                      text: "玩家发射的猎杀机器人会攻击包括装饰物在内的中立方单位而造成浪费。",
                      children: []
                    },
                    {
                      text: "如果玩家使用EMP武器瘫痪友军AI的机动建设车，可能导致其不再进入运输艇。",
                      children: []
                    },
                    {
                      text: "如果玩家摧毁还未装载友军AI的机动建设车的运输艇，会导致直接判定扩张任务完成。自此到任务结束前机动建设车被摧毁都将判定任务失败。",
                      children: []
                    },
                    {
                      text: "即使玩家不做任何干涉，友军AI的机动建设车仍有可能被卡住而无法进入运输艇，甚至可能出现原地打转的现象。",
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
                          text: "改动了部分地形",
                          children: []
                        },
                        {
                          text: "任务简介内容有少量改写",
                          children: []
                        },
                        {
                          text: "选择中国的情况下可以使用台风潜艇的第二模式和精英预备队了",
                          children: []
                        },
                        {
                          text: "为太平洋阵线解锁了冷冻直升机和三叉戟战列舰",
                          children: []
                        },
                        {
                          text: "增加了用于协助轰炸西风机器人的友军西风火炮",
                          children: []
                        },
                        {
                          text: "三座供扩张的岛屿上各增加一座科技矿石精炼厂",
                          children: []
                        },
                        {
                          text: "终结难度下的心灵支配冷却时间减为10分钟",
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
                          text: "对各级难度做了调整",
                          children: []
                        },
                        {
                          text: "选择信标现在不再会被碾压和工程师占领",
                          children: []
                        },
                        {
                          text: "占领厄普西隆建造场后可以生产潘多拉枢纽和心灵组件了",
                          children: []
                        },
                        {
                          text: "互换了建筑维护中心和机械维修车间的位置，且初始位置附近增加2座科技钻油井",
                          children: []
                        },
                        {
                          text: "玩家无法控制的两辆未来坦克X-0改为未来坦克α",
                          children: []
                        },
                        {
                          text: "初始基地的规模略有减小并去除了混凝土高墙",
                          children: []
                        },
                        {
                          text: "友军的颜色改为更易辨识的绿色",
                          children: []
                        },
                        {
                          text: "增加了任务所处时间提示",
                          children: []
                        },
                        {
                          text: "AI大型海军中的单位全部改成太平洋阵线的并为浅蓝色，主要是出于剧情合理性考虑",
                          children: []
                        },
                        {
                          text: "现在开局场景中不再会出现黑幕锯齿",
                          children: []
                        },
                        {
                          text: "先锋炮艇机不再会伤害己方单位和建筑",
                          children: []
                        },
                        {
                          text: "选择太平洋阵线现在也能部署维修无人机",
                          children: []
                        },
                        {
                          text: "解锁了水雷",
                          children: []
                        },
                        {
                          text: "参与轰炸的炮艇机数量由6减为4，出于剧情合理性和轰炸位置两方面的考虑",
                          children: []
                        },
                        {
                          text: "地图上增加一座敌方所有的科技医院",
                          children: []
                        },
                        {
                          text: "先锋炮艇机的弹药减少",
                          children: []
                        },
                        {
                          text: "由于剧情原因，本任务不会解锁休伯利安炮",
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
                      text: "Version 3.3.4 被添加",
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
          name: "天涯海角",
          image: "File:Foehn 05 Vanishingpoint.png",
          summary: "尤里识破了大反抗军的计划，从而进一步减少了大反抗军逃离那看似不可避免的灾祸的机会。为了能争取更多的时间，这个意料之外形成的联盟此时只能孤注一掷，尝试夺取阿拉斯加的要塞，以期某些人能在世间一切都落入尤里的魔掌之前做出正确的选择。",
          detailPage: {
            title: "天涯海角",
            url: "https://moapyr.miraheze.org/wiki/%E5%A4%A9%E6%B6%AF%E6%B5%B7%E8%A7%92"
          },
          infobox: {
            title: "天涯海角",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "大洋彼岸"
                  },
                  {
                    label: "下一个",
                    value: "传承者"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "平行",
                    value: "罪与罚\n通天之塔"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年，大反抗军在白令海与拉什迪会合的两周后"
                  },
                  {
                    label: "地点",
                    value: "阿拉斯加州，希望角"
                  },
                  {
                    label: "结果",
                    value: "大反抗军胜利\n攻占了希望角作为大反抗军的最后堡垒\n解放了希望角的美军\n成功联系了南极洲的盟军残部并与其接头"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "大反抗军"
                  },
                  {
                    label: null,
                    value: "厄普西隆军\n被心控的美国部队（后解放）"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "从后方摧毁厄普西隆的生产设施\n在大规模心灵能量爆发后重整态势并再度发动进攻\n摧毁心灵信标解放美军"
                  },
                  {
                    label: null,
                    value: "通过新的心灵能量波及希望角控制反抗军的先头部队（后解放）\n保护希望角的生产设施"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "铁骑兵和长枪战士 (先锋)\n未来坦克X-0\n最后两辆铁龙坦克\n传播坦克\n爆裂蜂原型机\n多智龙火炮原型机\n先锋炮艇机原型机\n巨鳄载具原型机\n乳齿象坦克原型机\n未来坦克阿尔法\n大量中国&太平洋阵线军备"
                  },
                  {
                    label: null,
                    value: "大量厄普西隆军备\n清道夫坦克\n少量美国军备"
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
                    value: "Ollerus"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "尤里识破了大反抗军的计划，从而进一步减少了大反抗军逃离那看似不可避免的灾祸的机会。为了能争取更多的时间，这个意料之外形成的联盟此时只能孤注一掷，尝试夺取阿拉斯加的要塞，以期某些人能在世间一切都落入尤里的魔掌之前做出正确的选择。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动：天涯海角是焚风起源的第五个任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "很明显，尤里早已算到火箭发射台反被“我们”所用的这步棋。中国之前发现的其他火箭已被证实是在地月间往返，而尤里也不会容许任何漏网之鱼利用火箭逃往月球。拉什迪的报告证实了“我们”根据从北海道获得的情报所得出的推论：尤里的终极目的是在南极大陆上启动一种装置以统御这个星球上的所有人；心灵信标和心灵控制增幅器也都是全球心灵控制网络的一部分。因此，这次旅程使“我们”到达了距离南极点最远的地方之一——阿拉斯加。这绝非无心之举，因为直到最近，希望角都是在苏联入侵中屹立不倒的最后一个美军据点。这里的防御极其严密，苏联没有将它当作高优先级的目标，但尤里决心要铲除所有的反抗势力。他也有可能早已料到到这里会是他的心灵控制魔爪最后企及的地方，所以他绝不会容许这里的据点长存。"
                },
                {
                  type: "paragraph",
                  text: "盟军的那台飞行要塞，也就是“我们”在金川工业的盟友所说的“悖论引擎”的能力使拉什迪深感挫败。而“我们”在克什米尔所遭遇的那名似乎失控的心灵能力者的降临，使拉什迪彻底意识到他奋斗的目标同尤里完全悖逆，因此必须分道扬镳。尤里力求支配世间的一切，并且会利用“我们”无法抵抗或理解的力量来消灭任何反抗者。盟军的飞行要塞是否能够在末日降临前终结他的计划实属未知，由于距离原因，“我们”也无法直接帮助他们。因而“我们”必须做好盟军可能失败的应急预案。如果“我们”能够合作，成功的机会将大幅提升，但首先，必须要让盟军知道“我们”在这里，并且依旧在继续战斗。一旦位于希望角的美军从心灵信标的控制中解放出来，他们便可以帮助“我们”与盟军联系。理事会为了实现这一目标，已批准“我们”部署武器库中最为先进的武器。_"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 摧毁厄普西隆位于阿拉斯加的要塞"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "paragraph",
                  text: "距大反抗军从厄普西隆军手中夺得希望角要塞一段时间后，他们在当地美军的帮助下获得了同远处南极的盟军残部联系的可能，并发出了求救信号。意外的是，收到求救信号的盟军居然作出了反应——借助将他们的悖论引擎残骸通过某种方式超远程传送到希望角，由谭雅带领的盟军残部与大反抗军进行了一次不同寻常的接头。更令人惊奇的是，似乎曾藏身于这座希望角要塞的卡维利将军也突然现身并在此关头重新加入了盟军。现在，所有会合在此的各路兵马需要快速结成一个联盟，以应对极难抵抗的共同威胁。"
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
                          text: "敌方的反击强度较低",
                          children: []
                        },
                        {
                          text: "盟友的进攻强度最高",
                          children: []
                        },
                        {
                          text: "初始部队：铁骑兵和长枪战士各12名",
                          children: []
                        },
                        {
                          text: "纳米回复场支援技能冷却时间：1分钟",
                          children: []
                        },
                        {
                          text: "一阶段时，两侧的厄普西隆主要生产设施处各有医疗工具箱和护甲强化工具箱各一个",
                          children: []
                        },
                        {
                          text: "二阶段时，地图上分布有四个医疗工具箱，且两条路线上各分布有三个升级工具箱和一个护甲强化工具箱",
                          children: []
                        },
                        {
                          text: "玩家获得的未来坦克阿尔法数量增加两辆",
                          children: []
                        },
                        {
                          text: "敌方克隆缸生产步兵的时间间隔：3分钟",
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
                          text: "敌方的反击强度中等",
                          children: []
                        },
                        {
                          text: "盟友的进攻强度中等",
                          children: []
                        },
                        {
                          text: "初始部队：铁骑兵和长枪战士各10名",
                          children: []
                        },
                        {
                          text: "纳米回复场支援技能冷却时间：2分钟",
                          children: []
                        },
                        {
                          text: "二阶段时，两条路线上各分布有一个升级工具箱和一个医疗工具箱",
                          children: []
                        },
                        {
                          text: "敌方克隆缸生产步兵的时间间隔：2分钟30秒",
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
                          text: "敌方的反击强度最高",
                          children: []
                        },
                        {
                          text: "盟友的进攻强度相对较低",
                          children: []
                        },
                        {
                          text: "初始部队：10名铁骑兵和8名长枪战士",
                          children: []
                        },
                        {
                          text: "纳米回复场支援技能冷却时间：4分钟",
                          children: []
                        },
                        {
                          text: "玩家获得的多智龙火炮原型机数量减少一辆",
                          children: []
                        },
                        {
                          text: "敌方克隆缸生产步兵的时间间隔：2分钟",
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
                      file: "File:F05B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Promo-vpoint.png",
                      caption: "本任务的预告图，留意尤里雕像下方的两辆清道夫坦克"
                    },
                    {
                      file: "File:MO3 Vanishing Point Outro.png",
                      caption: "云茹的大反抗军与谭雅带领的盟军残余人员的会面"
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
                      text: "有点神奇，“我们” 以为这是极光，没想到居然是正在迫近的陨石风暴。",
                      attribution: null
                    },
                    {
                      type: "paragraph",
                      text: "地图上有4座分布在不同位置的水井。选中每个水井之后，会发生一次陨石风暴协助攻击厄普西隆的基地。"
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
                  text: "看来“我们”的最后一台铁龙坦克也被摧毁了。铁龙坦克已经不复存在了。",
                  attribution: null
                },
                {
                  type: "list",
                  items: [
                    {
                      text: "本关最后的两辆铁龙坦克如果都被摧毁的话，那么附属AI会告知上述语句。但是如果玩家到最后都成功保住这两辆铁龙坦克不被摧毁也没有任何对应的文本，而在这之后的传承者也没有任何有关这两辆铁龙坦克的消息或登场，这是因为在剧情上两辆铁龙坦克的最终结局依旧是被摧毁了。",
                      children: []
                    },
                    {
                      text: "本任务在重新进入战场时使用的背景音乐出自World Beyond的曲目Alternative Route Advised。",
                      children: []
                    },
                    {
                      text: "本任务和暗鸦是目前版本为止仅有的没有战后结算界面的任务。",
                      children: []
                    },
                    {
                      text: "本战役中的心灵信标会阻止玩家在其附近使用先锋炮艇机支援技能。",
                      children: []
                    },
                    {
                      text: "在任务目标一中，如果操作得当，可以利用心灵之主控制一定数量的焚风步兵，并在心灵控制波到来后令心灵之主过载自毁。如此一来，焚风步兵便会解除控制，达成“焚风士兵仍在为自由而战”的壮举。但是他们仍然会被转移到战俘营中，被已被心控的焚风步兵和厄普西隆守卫消灭。",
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
                      text: "Version 3.3.6 被添加",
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
          name: "传承者",
          image: "File:Foehn 06 TheRemnant.png",
          summary: "木已成舟。曾经看似遥不可及的灾祸现在变成了可怕的现实，因此，自由世界的传承者们团结了起来，齐心协力开辟了一条通往美好但遥远的未来之路，这是整个世界希望尚存的火种。此乃终结，亦乃开端。",
          detailPage: {
            title: "传承者",
            url: "https://moapyr.miraheze.org/wiki/%E4%BC%A0%E6%89%BF%E8%80%85"
          },
          infobox: {
            title: "传承者",
            image: null,
            groups: [
              {
                header: "战役次序",
                fields: [
                  {
                    label: "上一个",
                    value: "天涯海角"
                  }
                ]
              },
              {
                header: "时间线",
                fields: [
                  {
                    label: "之前",
                    value: "罪与罚"
                  },
                  {
                    label: "之后",
                    value: "时间胶囊（实际发生时间）"
                  }
                ]
              },
              {
                header: "详情",
                fields: [
                  {
                    label: "发生于",
                    value: "心灵终结战争"
                  },
                  {
                    label: "详细日期",
                    value: "1985年，在悖论引擎残骸被传送到希望角的24小时后"
                  },
                  {
                    label: "地点",
                    value: "阿拉斯加，希望角"
                  },
                  {
                    label: "结果",
                    value: "决定性的大反抗军胜利\n在厄普西隆的大规模进攻下保住了希望角基地\n悖论引擎残骸启动了时间静止屏障\n心灵终结战争宣告结束"
                  }
                ]
              },
              {
                header: "交战方",
                fields: [
                  {
                    label: null,
                    value: "大反抗军\n同盟国联军"
                  },
                  {
                    label: null,
                    value: "厄普西隆军\n被心控的苏俄和拉丁同盟部队\n被心控的美国部队"
                  }
                ]
              },
              {
                header: "任务目标",
                fields: [
                  {
                    label: null,
                    value: "保护悖论引擎残骸\n确保维修设施全部安全送往悖论引擎残骸以缩短时间静止时间\n发动时间静止"
                  },
                  {
                    label: null,
                    value: "消灭或控制大反抗军和盟军幸存者\n摧毁悖论引擎残骸"
                  }
                ]
              },
              {
                header: "兵力",
                fields: [
                  {
                    label: null,
                    value: "包含以下单位的大量中国&盟军军备：\n铁骑兵\n长枪战士\n传播坦克\n巨鳄载具原型机\n乳齿象坦克原型机\n豺狼载具原型机\n爆裂蜂原型机\n多智龙火炮原型机\n未来坦克X-0\n未来坦克阿尔法\n天灾突袭兵"
                  },
                  {
                    label: null,
                    value: "大量厄普西隆军备\n清道夫坦克\n包含天启坦克在内的大量苏俄&拉丁&美国军备"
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
                    value: "Lovalmidas & Ollerus"
                  }
                ]
              }
            ]
          },
          intro: [
            {
              type: "quote",
              text: "木已成舟。曾经看似遥不可及的灾祸现在变成了可怕的现实，因此，自由世界的传承者们团结了起来，齐心协力开辟了一条通往美好但遥远的未来之路，这是整个世界希望尚存的火种。此乃终结，亦乃开端。",
              attribution: "- 任务描述"
            },
            {
              type: "paragraph",
              text: "军事行动：传承者是焚风起源的第六个任务，也是焚风起源的结局任务。"
            }
          ],
          sections: [
            {
              title: "简报",
              blocks: [
                {
                  type: "paragraph",
                  text: "出乎意料，在“我们”认定已是回天乏术之时，远在南极作战的盟军为“我们”争取了足够的时间以建立起不久之后对所有幸存者都至关重要的避风港。位于希望角的美军在被解放后便设法克服了南极的信号干扰并与位于厄普西隆总部的盟军取得了联系，并通过特工谭雅来说服他们在这个至暗时刻与“我们”携起手来。"
                },
                {
                  type: "paragraph",
                  text: "正如“我们”预测的一样，盟军遭受了惨败，悖论引擎也一同被摧毁。但他们依然在最后重创了尤里的那座“巨塔”。很明显，巨塔就是全球心灵控制的核心，全球各地的心灵信标和心灵控制增幅器则作为不断扩展的网络，在阿拉斯加，这种可怕的力量曾在“我们”眼前短暂地显露了冰山一角。在巨塔启动前，德国科学家西格弗里德决定使用老式超时空传送仪将坠毁的悖论引擎送抵此地。在经过短暂的检查之后，“我们”认为引擎自身的传送装置已经在战斗中损毁了，但它的核心武器，也就是时间静止系统还可以正常运行。在听取了聚集在希望角的最为智慧的科学家与工程师们的意见，并与理事会进行讨论后，“我们”一致认为：已经毁坏的引擎已经没有任何实战价值，也无法持久运作。没有超时空传送仪，“我们”便无法直接发动反击。因此，“我们”的首要目标必须放在生存上。谭雅提供的西格弗里德遗留的笔记中记载了一种被称为“焚风理论”的方法，“我们”借此计划出一种可行的方案：当悖论引擎损毁的元件被重新修复后，“我们”便令时间静止系统全面过载，并尽可能将希望角与被尤里支配的世界进行长时间的隔离，直到“我们”做好与他再次对决的准备。_"
                },
                {
                  type: "paragraph",
                  text: "任务目标一： 保护悖论引擎直到它重新充能\n提示： 保护维修设施， 货运火车以及重型卡玛兹卡车可以加速提取进程"
                }
              ],
              sections: []
            },
            {
              title: "结果",
              blocks: [
                {
                  type: "quote",
                  text: "“我们”最后的防线并未沦陷：来自各国的传承者们团结一致，从尤里的阴影下夺回了足够的时间让科学家们的工作顺利完成。时间静止会确保“我们”新家园的安全，而“我们”则必须为未来的灾变做好准备。",
                  attribution: "- 状况报告"
                },
                {
                  type: "paragraph",
                  text: "尽管尤里的巨塔已经启动，厄普西隆军以及被心灵控制的美国和苏联部队也如潮水般向希望角攻来，大反抗军主力、美国幸存者和同盟国联军残部所组成的联盟仍然抵挡住了厄普西隆的攻势，为云茹、拉什迪以及其他科学家和工程师们修复悖论引擎并实现西格弗里德所遗留的“焚风理论”——通过令时间静止系统全面过载，将周边大范围地区的时空与其他地区长时间隔绝——争取到了足够的时间。"
                },
                {
                  type: "paragraph",
                  text: "在希望角防线的核心部分即将被突破之际，悖论引擎终于充能完毕。时间静止系统全面过载，使得希望角地区的时空和外界完全隔绝，从而使该地区逃脱了尤里的全球心灵控制。在这之后数周，没有任何人能够进入希望角地区，大反抗军也获得了宝贵的发展机会。在这里，大反抗军结合各个阵营的技术，进一步发展了属于自己的军备，并在最终成功开发出了属于自己的MCV。每一个自由世界的传承者都知道，外面的世界已经被彻底改变，他们也会在这冰天雪地的世界一角蛰伏更长的时间。但终有一天，他们将回到外面的那个世界，就像那越过高山后冲击地面的“焚风”一般……"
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
                          text: "初始资金：$170000",
                          children: []
                        },
                        {
                          text: "敌方的进攻强度较低",
                          children: []
                        },
                        {
                          text: "从后方偷袭的敌军数量减少",
                          children: []
                        },
                        {
                          text: "针对悖论引擎残骸的敌方空军数量显著减少",
                          children: []
                        },
                        {
                          text: "厄普西隆部队不会建造心灵支配仪",
                          children: []
                        },
                        {
                          text: "被心控的苏联部队不会建造核弹发射井",
                          children: []
                        },
                        {
                          text: "玩家开局持有地图上的所有中立方科技建筑，无需派遣工程师占领",
                          children: []
                        },
                        {
                          text: "来自心灵终结仪的心灵控制波冲击强度变化：第一次30秒，第二次45秒，第三次60秒，第四次75秒，第五次及以后每次90秒",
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
                          text: "初始资金：$120000",
                          children: []
                        },
                        {
                          text: "敌方的进攻强度中等",
                          children: []
                        },
                        {
                          text: "敌方会使用多种支援技能辅助进攻或骚扰",
                          children: []
                        },
                        {
                          text: "敌方不会使用科技飞弹攻击玩家",
                          children: []
                        },
                        {
                          text: "三支厄普西隆部队各会在成功建立前哨基地后建造心灵支配仪，但心灵支配的冷却时间延长至20分钟",
                          children: []
                        },
                        {
                          text: "两支被心控的苏联部队各会在成功建立前哨基地后建造核弹发射井，但战术核弹攻击的冷却时间延长至20分钟",
                          children: []
                        },
                        {
                          text: "玩家要派遣工程师占领地图上的中立方科技建筑",
                          children: []
                        },
                        {
                          text: "来自心灵终结仪的心灵控制波冲击强度变化：第一次45秒，第二次60秒，第三次75秒，第四次及以后每次90秒",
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
                          text: "初始资金：$100000",
                          children: []
                        },
                        {
                          text: "敌方的进攻强度最高",
                          children: []
                        },
                        {
                          text: "辅助AI的生产反击强度降低",
                          children: []
                        },
                        {
                          text: "敌方会频繁使用多种支援技能辅助进攻或骚扰",
                          children: []
                        },
                        {
                          text: "三支厄普西隆部队各会在成功建立前哨基地后建造心灵支配仪",
                          children: []
                        },
                        {
                          text: "两支被心控的苏联部队各会在成功建立前哨基地后建造核弹发射井",
                          children: []
                        },
                        {
                          text: "玩家要派遣工程师占领地图上的中立方科技建筑",
                          children: []
                        },
                        {
                          text: "来自心灵终结仪的心灵控制波冲击强度变化：第一次60秒，第二次75秒，第三次及以后每次90秒",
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
                      file: "File:F06B.png",
                      caption: "任务的载入界面"
                    },
                    {
                      file: "File:Promo theremnant.png",
                      caption: "本任务的预告图"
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
                      text: "在收集了所有主战坦克的资料后，我完成了一款新式的主战坦克。",
                      attribution: "- 拉什迪"
                    },
                    {
                      type: "paragraph",
                      text: "收集本任务中出现的全部9种主战坦克可以解锁一种蛮牛坦克原型机的生产权限，它像螳螂拼装坦克一样在被摧毁时会修复附近的其它蛮牛坦克原型机，但耐久度明显更高(700)，且维修效率是螳螂坦克的4倍。"
                    },
                    {
                      type: "list",
                      items: [
                        {
                          text: "河童坦克和麒麟坦克可以直接由玩家生产，且玩家在首次生产它们中的任意一种后会获得“理论上来说， \"我们\" 在这个战场上可以获得所有的主战坦克。”的提示。",
                          children: []
                        },
                        {
                          text: "其他类型的坦克需要通过让德拉库夫机动监狱抓捕一名心灵精英并带入战地情报局进行逆向工程，然后训练更多心灵精英来实现。",
                          children: []
                        },
                        {
                          text: "骑士坦克需要通过强行控制欧洲联盟AI队友的单位收集；",
                          children: []
                        },
                        {
                          text: "斗牛犬坦克既可以通过强行控制队友现有的，也可以通过控制敌人的来收集；",
                          children: []
                        },
                        {
                          text: "其余的犀牛坦克、捷豹坦克、鞭打者坦克、螳螂坦克和奥普斯坦克则只能通过控制敌人的来收集。",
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
                      text: "在3.3.2到3.3.3版本期间，本任务的名称曾改为遥远未来的愿景（客户端上简称为未来...），在3.3.4版本中又恢复为了原本最初的名字“传承者”。",
                      children: []
                    },
                    {
                      text: "在3.3版本开发阶段，传承者曾作为与罪与罚同位的盟军第24个战役开发，后被移至焚风结局。详见此处或Lovalmidas在Youtube上发布的视频。",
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
                      text: "本任务的英文名（The Remnant）与焚风反抗军的一首音乐的名称相同。",
                      children: []
                    },
                    {
                      text: "本任务的部分地图设计参考了红色警戒2苏联战役最后一个任务北极风暴的地图布局，某种意义上来说，本任务算是对北极风暴的致敬。",
                      children: [
                        {
                          text: "除此之外，2.0版本中厄普西隆战役的第七个任务冰封残烛也采用了一部分北极风暴的地图设计和背景设定。",
                          children: []
                        }
                      ]
                    },
                    {
                      text: "该任务的流程设计参考了本任务作者之一Lovalmidas于2.0时期制作的同人任务Aegis Impervious的任务流程，该任务的地点同样在希望角。在此任务中，玩家作为盟军需要在苏联和厄普西隆的侵略下保护货运卡车和战列舰的货物运输、装卸工作。",
                      children: []
                    },
                    {
                      text: "截至3.3.6版本，本任务是目前所有战役（含主线任务、特殊行动和合作任务）中唯一一个玩家拥有机动建设车量产权限的，尽管本任务进行时焚风反抗军自己的机动建设车尚未开发完成从而只能生产盟军和苏联的机动建设车。",
                      children: []
                    },
                    {
                      text: "为避免被友军单位阻挡，本任务中的重型卡玛兹同样可以碾压玩家和AI盟友的单位，因此最好让单位远离它们的常用路线，避免不必要的损失。",
                      children: []
                    },
                    {
                      text: "截止3.3.6版本，本任务是玩家唯一能够在一个任务中同时使用四个阵营至少一种单位或装备的任务。",
                      children: []
                    },
                    {
                      text: "本任务开头使用的背景音乐出自World Beyond的曲目Land of No Justice；任务中期第一次心灵控制波冲击过去后的背景音乐也出自World Beyond，出自的曲目为Revolt。",
                      children: []
                    },
                    {
                      text: "本战役和上一个战役“天涯海角”的发生地“希望角”，在现实中是一个叫“波因特霍普”的城镇。该地现在的英文名“Point Hope”是由英国皇家海军舰长“弗雷德里克·威廉·比奇（Frederick William Beechey）”命名的，其在1826年8月2日写到此次命名的原因是“为了致敬‘威廉·约翰斯通·霍普男爵（Sir William Johnstone Hope）’。”有趣的是，“Point Hope”在某种程度上也可译为“希望角”，似乎在暗示着阿拉斯加的幸存者们继承了自由世界的最后希望，也预示着大反抗军必将摧毁眼前这个通过心灵控制而建立起的紫色帝国。",
                      children: []
                    },
                    {
                      text: "由于剧情设定上，同盟国联军在南极战役中遗失了大量先进科技，且所有剩余部队均已集结于此，因此玩家不可使用以下科技，AI队友也做了相应限制：",
                      children: []
                    }
                  ]
                },
                {
                  type: "paragraph",
                  text: "建筑/防御设施"
                },
                {
                  type: "paragraph",
                  text: "载具/舰船/飞行器"
                },
                {
                  type: "paragraph",
                  text: "支援技能"
                },
                {
                  type: "image",
                  file: "空降控制站",
                  caption: ""
                },
                {
                  type: "image",
                  file: "雅典娜炮",
                  caption: ""
                },
                {
                  type: "image",
                  file: "墨丘利激光打击",
                  caption: ""
                },
                {
                  type: "image",
                  file: "目标锁定",
                  caption: ""
                },
                {
                  type: "image",
                  file: "实验型传送平台",
                  caption: ""
                },
                {
                  type: "image",
                  file: "冥卫坦克",
                  caption: ""
                },
                {
                  type: "image",
                  file: "空降部队",
                  caption: ""
                },
                {
                  type: "image",
                  file: "空降猎犬小队",
                  caption: ""
                },
                {
                  type: "image",
                  file: "天气控制机",
                  caption: ""
                },
                {
                  type: "image",
                  file: "雷神炮艇",
                  caption: ""
                },
                {
                  type: "image",
                  file: "引雷针",
                  caption: ""
                },
                {
                  type: "image",
                  file: "极限采矿车",
                  caption: ""
                },
                {
                  type: "image",
                  file: "传送节点",
                  caption: ""
                },
                {
                  type: "image",
                  file: "塞壬护卫舰",
                  caption: ""
                },
                {
                  type: "image",
                  file: "圣骑士增援",
                  caption: ""
                },
                {
                  type: "image",
                  file: "王蛇战机",
                  caption: ""
                },
                {
                  type: "image",
                  file: "蜂鸟支援机",
                  caption: ""
                },
                {
                  type: "image",
                  file: "回溯",
                  caption: ""
                },
                {
                  type: "image",
                  file: "超时空起重机",
                  caption: ""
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
                      text: "由于地图师的疏忽，一支原设定循环投放的敌方伞兵只会投放一次。",
                      children: []
                    },
                    {
                      text: "由于地图师的疏忽，部分敌方清道夫坦克会装载天启坦克，并在卸下后与其一同攻击玩家。",
                      children: []
                    },
                    {
                      text: "在本任务中，即使没有建造防御指挥部，玩家也可以生产鹞式战机。",
                      children: []
                    },
                    {
                      text: "尽管本任务中盟军战争工厂可以单独解锁维修无人机，但由于未修改双子维修机的解锁条件，因此若玩家在没有苏联战争工厂的情况下拥有工业工厂，会导致玩家无法使用维修无人机和双子维修机。",
                      children: []
                    },
                    {
                      text: "在运气不佳的情况下，重型卡玛兹可能会被火车碾毙。由于后者免疫一切负面效果，玩家需要设法拖延前者的速度来让两者错开。",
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
                      text: "Version 3.3.6 被添加",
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
