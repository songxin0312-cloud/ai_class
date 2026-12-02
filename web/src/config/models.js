import {
  AppstoreOutlined,
  ThunderboltOutlined,
  ExperimentOutlined,
  RobotOutlined,
} from '@ant-design/icons';

// 后端服务地址；如需更换，修改 .env.local 中的 VITE_API_TARGET 即可
export const API_TARGET = (import.meta.env.VITE_API_TARGET || 'http://127.0.0.1:8000').replace(/\/$/, '');
// 留空表示走 Vite 开发代理（同源 /pre），部署时可填完整域名
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
export const API_DISPLAY_URL = `${API_BASE_URL || API_TARGET}/pre`;

// 后端支持的全部类别（严格按后端列表，不额外添加）
export const LABEL_TYPES = [
  'finance',
  'realty',
  'stocks',
  'education',
  'science',
  'society',
  'politics',
  'sports',
  'game',
  'entertainment',
];

// 仅用于结果区展示中文对照，接口原始标签保持不变
export const LABEL_NAMES = {
  finance: '财经',
  realty: '房产',
  stocks: '股票',
  education: '教育',
  science: '科技',
  society: '社会',
  politics: '时政',
  sports: '体育',
  game: '游戏',
  entertainment: '娱乐',
};

export function toChineseLabel(label) {
  return LABEL_NAMES[String(label).trim().toLowerCase()] || label;
}

// 点击示例标签会把对应类别的新闻文本填入输入框
export const SAMPLE_TAGS = [
  { label: 'finance', text: '央行发布最新金融数据，社会融资规模超预期，市场流动性保持合理充裕。' },
  { label: 'realty', text: '多地优化购房政策，楼市成交回暖，房企积极推出改善型项目。' },
  { label: 'stocks', text: 'A股三大指数集体收涨，新能源与半导体板块领涨，成交额重新站上万亿。' },
  { label: 'education', text: '教育部发布新学期课后服务指南，推动优质教育资源共享。' },
  { label: 'science', text: '我国科研团队在量子计算领域取得新突破，相关成果登上国际期刊。' },
  { label: 'society', text: '社区养老服务中心投入使用，为居民提供日间照料与康复服务。' },
  { label: 'politics', text: '市政协召开专题协商会，围绕城市更新与民生改善建言献策。' },
  { label: 'sports', text: '世预赛最后一轮战罢，国足主场击败对手，提前锁定出线名额。' },
  { label: 'game', text: '国产开放世界新作正式上线，首日流水创新高，玩家社区热度攀升。' },
  { label: 'entertainment', text: '暑期档电影票房持续走高，多部国产新片口碑与排片双双上涨。' },
];

// 四个菜单对应的模型。若后端为不同模型提供了独立接口，
// 只需把这里的 apiPath 改成对应的路径（例如 /rf/pre）即可。
export const MODELS = [
  {
    key: 'rf',
    name: '随机森林模型',
    icon: AppstoreOutlined,
    description: '基于多棵决策树的集成学习方案，稳定、可解释，适合快速验证。',
    apiPath: '/rf/pre',
  },
  {
    key: 'fasttext',
    name: 'FastText模型',
    icon: ThunderboltOutlined,
    description: '轻量高效的词嵌入分类模型，推理速度快，适合海量文本。',
    apiPath: '/fasttext/pre',
    supportTypeSelect: true,
  },
  {
    key: 'bert',
    name: 'BERT模型',
    icon: ExperimentOutlined,
    description: '基于预训练语言模型微调，能够更好地理解上下文语义。',
    apiPath: '/pre',
  },
  {
    key: 'llm',
    name: 'LLM大模型',
    icon: RobotOutlined,
    description: '调用大语言模型零样本分类，泛化能力强，可处理复杂文本。',
    apiPath: '/pre',
  },
];
