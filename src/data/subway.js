export const tagOptions = ['面试', '大厂', '商场', '美食', '景点'];

export const subwayLines = [
  {
    id: 'line-1',
    name: '1号线',
    color: '#c23b3b',
    description: '东西向主干线，串联金融街、天安门、国贸等城市记忆点。',
    stations: [
      {
        id: 'pingguoyuan',
        name: '苹果园',
        nearby: ['首钢园', '模式口历史街区', '石景山游乐园']
      },
      {
        id: 'fuxingmen',
        name: '复兴门',
        nearby: ['金融街', '百盛购物中心', '民族文化宫']
      },
      {
        id: 'tiananmen-east',
        name: '天安门东',
        nearby: ['天安门广场', '国家博物馆', '劳动人民文化宫']
      },
      {
        id: 'guomao',
        name: '国贸',
        nearby: ['中国尊', '国贸商城', '央视总部']
      }
    ]
  },
  {
    id: 'line-2',
    name: '2号线',
    color: '#2563eb',
    description: '沿二环运行，适合记录老北京城门、胡同和换乘节点。',
    stations: [
      {
        id: 'xizhimen',
        name: '西直门',
        nearby: ['凯德MALL', '北京北站', '动物园商圈']
      },
      {
        id: 'guloudajie',
        name: '鼓楼大街',
        nearby: ['鼓楼', '什刹海', '钟鼓楼文化区']
      },
      {
        id: 'dongzhimen',
        name: '东直门',
        nearby: ['来福士', '簋街', '机场快轨']
      },
      {
        id: 'qianmen',
        name: '前门',
        nearby: ['前门大街', '大栅栏', '北京坊']
      }
    ]
  },
  {
    id: 'line-4',
    name: '4号线',
    color: '#0f9f8f',
    description: '连接高校、图书馆、商圈和北京南站的南北向线路。',
    stations: [
      {
        id: 'zhongguancun',
        name: '中关村',
        nearby: ['中关村创业大街', '海淀黄庄', '微软大厦']
      },
      {
        id: 'national-library',
        name: '国家图书馆',
        nearby: ['国家图书馆', '紫竹院公园', '首都体育馆']
      },
      {
        id: 'xidan',
        name: '西单',
        nearby: ['西单大悦城', '汉光百货', '北京图书大厦']
      },
      {
        id: 'beijing-south',
        name: '北京南站',
        nearby: ['北京南站', '陶然亭公园', '永定门']
      }
    ]
  },
  {
    id: 'line-10',
    name: '10号线',
    color: '#c88911',
    description: '北京大环线，覆盖互联网办公区、使馆区和大型商圈。',
    stations: [
      {
        id: 'haidianhuangzhuang',
        name: '海淀黄庄',
        nearby: ['新中关购物中心', '中关村广场', '高校培训区']
      },
      {
        id: 'sanyuanqiao',
        name: '三元桥',
        nearby: ['凤凰汇', '使馆区', '机场快轨']
      },
      {
        id: 'jinsong',
        name: '劲松',
        nearby: ['潘家园', '富力广场', '劲松社区']
      },
      {
        id: 'caoqiao',
        name: '草桥',
        nearby: ['大兴机场线', '草桥花卉市场', '玉泉营']
      }
    ]
  },
  {
    id: 'line-14',
    name: '14号线',
    color: '#2f8f57',
    description: '连接丽泽、望京、朝阳公园等新旧工作与生活场景。',
    stations: [
      {
        id: 'lize-business-district',
        name: '丽泽商务区',
        nearby: ['丽泽SOHO', '丽泽天街', '丰台站']
      },
      {
        id: 'chaoyang-park',
        name: '朝阳公园',
        nearby: ['朝阳公园', '蓝色港湾', '枣营北里']
      },
      {
        id: 'jiangtai',
        name: '将台',
        nearby: ['颐堤港', '798艺术区', '望京南']
      },
      {
        id: 'wangjing',
        name: '望京',
        nearby: ['望京SOHO', '凯德MALL', '互联网办公区']
      }
    ]
  }
];

export const allStations = subwayLines.flatMap((line) =>
  line.stations.map((station) => ({
    ...station,
    lineId: line.id,
    lineName: line.name,
    lineColor: line.color
  }))
);
