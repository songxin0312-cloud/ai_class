import { useRef, useState } from 'react';
import { App, Button, Input, Segmented, Space, Tag, Tooltip, Typography } from 'antd';
import {
  AimOutlined,
  ApiOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
  CopyOutlined,
  HistoryOutlined,
  SendOutlined,
} from '@ant-design/icons';
import {
  API_BASE_URL,
  API_DISPLAY_URL,
  API_TARGET,
  SAMPLE_TAGS,
  toChineseLabel,
} from '../config/models';

const { Text, Title, Paragraph } = Typography;
const { TextArea } = Input;

function pickLabel(data) {
  if (typeof data === 'string' || typeof data === 'number') return String(data);
  if (data && typeof data === 'object') {
    const value = data.result ?? data.label ?? data.category ?? data.data;
    if (typeof value === 'string' || typeof value === 'number') return String(value);
    if (value && typeof value === 'object') {
      const label = value.label ?? value.category ?? value.name;
      if (label != null) return String(label);
    }
  }
  return '';
}

export default function ClassifyPanel({ model }) {
  const { message } = App.useApp();
  const inputRef = useRef(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [history, setHistory] = useState([]);
  const [predictType, setPredictType] = useState('word');
  const showTypeSelect = Boolean(model.supportTypeSelect);
  const translation = result ? toChineseLabel(result) : '';

  async function classify() {
    const value = text.trim();
    if (value.length < 2) {
      message.warning('请输入至少 2 个字符的文本');
      inputRef.current?.focus();
      return;
    }

    const payload = { text: value };
    if (showTypeSelect) payload.type = predictType;

    const started = performance.now();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await fetch(`${API_BASE_URL}${model.apiPath}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`接口返回 HTTP ${response.status}`);
      const data = await response.json();
      const label = pickLabel(data);
      if (!label) throw new Error('接口未返回有效的分类结果');
      const cost = Math.round(performance.now() - started);
      setResult(label);
      setElapsed(cost);
      setHistory((prev) => [
        {
          id: Date.now(),
          label,
          text: value,
          elapsed: cost,
          type: showTypeSelect ? predictType : null,
        },
        ...prev,
      ].slice(0, 3));
    } catch (e) {
      const detail = e instanceof TypeError
        ? `无法连接后端服务 ${API_TARGET}，请确认服务已启动`
        : e.message || '请求失败，请稍后重试';
      setError(detail);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      classify();
    }
  }

  return (
    <div className="panel-wrap">
      <div className="hero">
        <div className="hero-badge"><span className="pulse-dot" /> 文本分类引擎</div>
        <Title level={1} className="hero-title">
          头条内容<span className="hero-title-accent">智能分类</span>
        </Title>
        <Paragraph className="hero-subtitle">
          输入一条资讯标题或正文，模型将实时判定它所属的新闻类别
        </Paragraph>
        <div className="hero-model">
          <Tag className="hero-model-tag" bordered={false}>{model.no ? `${model.no} ` : ''}{model.name}</Tag>
          <span>{model.description}</span>
        </div>
      </div>

      <div className="workspace-grid">
        <section className="classify-card">
          <div className="card-head">
            <div className="card-title"><span className="card-title-dot" /> 输入文本</div>
            <Text className="shortcut-tip">⌘ / Ctrl + Enter 快速提交</Text>
          </div>

          {showTypeSelect && (
            <div className="type-row">
              <Text type="secondary">预测类型：</Text>
              <Segmented
                size="small"
                options={[
                  { label: '词预测', value: 'word' },
                  { label: '字预测', value: 'char' },
                ]}
                value={predictType}
                onChange={(value) => setPredictType(value)}
              />
              <Text type="secondary" className="type-tip">请求参数 type = {predictType}</Text>
            </div>
          )}

          <TextArea
            ref={inputRef}
            className="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={500}
            showCount
            autoSize={{ minRows: 4, maxRows: 6 }}
            placeholder="粘贴一条资讯标题或正文，例如：央行发布最新金融数据，社会融资规模超预期。"
          />

          <div className="sample-row">
            <Text type="secondary">示例文案：</Text>
            <Space size={[6, 6]} wrap>
              {SAMPLE_TAGS.map((item) => (
                <Tooltip key={item.text} title={item.text}>
                  <Tag
                    className={`sample-tag sample-text-tag${text === item.text ? ' sample-tag-active' : ''}`}
                    onClick={() => {
                      setText(item.text);
                      inputRef.current?.focus();
                    }}
                  >
                    {item.text.length > 14 ? `${item.text.slice(0, 14)}…` : item.text}
                  </Tag>
                </Tooltip>
              ))}
            </Space>
          </div>

          <Button
            type="primary"
            block
            size="large"
            className="submit-btn"
            loading={loading}
            icon={!loading && <SendOutlined />}
            onClick={classify}
          >
            开始分类
          </Button>

          {error && (
            <div className="error-box">
              <span className="error-icon">!</span>
              <span>{error}</span>
            </div>
          )}

          <div className="api-line">
            <ApiOutlined />
            <span>接口: POST {API_DISPLAY_URL}{showTypeSelect ? ` · type=${predictType}` : ''}</span>
          </div>
        </section>

        <section className="result-card">
          <div className="card-head">
            <div className="card-title"><span className="card-title-dot" /> 预测结果</div>
            <Tag className={`status-tag${result ? ' status-done' : ''}`} bordered={false}>
              {loading ? '预测中…' : result ? '已完成' : '等待输入'}
            </Tag>
          </div>

          {result ? (
            <div className="result-display">
              <div className="result-caption">原始输出 · result</div>
              <div className="result-value-row">
                <span className="result-value">{result}</span>
                {translation && translation !== result && (
                  <span className="result-translation">{translation}</span>
                )}
                <Tooltip title="复制原始标签">
                  <Button
                    type="text"
                    size="small"
                    icon={<CopyOutlined />}
                    onClick={() => {
                      navigator.clipboard?.writeText(result);
                      message.success('原始标签已复制');
                    }}
                  />
                </Tooltip>
              </div>
              <div className="result-meta">
                <ClockCircleOutlined /> {elapsed} ms · {model.name}
                {showTypeSelect && ` · type=${predictType}`}
              </div>
            </div>
          ) : (
            <div className="result-empty">
              <div className="empty-icon"><AimOutlined /></div>
              <div className="empty-title">等待预测</div>
              <div className="empty-desc">在左侧输入文本并点击「开始分类」，模型返回的原始标签会显示在这里。</div>
            </div>
          )}

          <div className="result-divider" />

          <div className="history-head">
            <span><HistoryOutlined /> 最近预测</span>
            <span className="history-tip">最多保留 3 条</span>
          </div>
          {history.length ? (
            <div className="history-list">
              {history.map((item, index) => (
                <button
                  type="button"
                  className="history-item"
                  key={item.id}
                  onClick={() => {
                    setText(item.text);
                    setResult(item.label);
                    setError('');
                    setElapsed(item.elapsed);
                  }}
                >
                  <span className="history-index">{String(history.length - index).padStart(2, '0')}</span>
                  <span className="history-content">
                    <strong>{item.label}{item.type ? ` · ${item.type}` : ''}</strong>
                    <em>{item.text.slice(0, 26)}{item.text.length > 26 ? '…' : ''}</em>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="history-empty">暂无记录，完成一次分类后会自动保留在这里</div>
          )}

          <div className="result-foot"><CheckCircleFilled /> 原始标签取自后端，旁边附中文对照</div>
        </section>
      </div>
    </div>
  );
}
