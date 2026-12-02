# 数据处理
import pandas as pd
from config import Config
conf = Config()
import jieba

def handle_data(is_char=True):
    processed_dict = {}
    if is_char:
        processed_dict = {
            conf.train_data: conf.process_char_train_data,
            conf.test_data: conf.process_char_test_data,
            conf.dev_data: conf.process_char_dev_data,
        }
    else:
        processed_dict = {
            conf.train_data: conf.process_word_train_data,
            conf.test_data: conf.process_word_test_data,
            conf.dev_data: conf.process_word_dev_data,
        }
    # 先读一下class文件需要映射下
    with open(conf.class_data, 'r', encoding='utf-8') as f:
        class_data = f.read().split('\n')
    for key, val in processed_dict.items():
        data = pd.read_csv(key, sep="\t", names=["feature", "label"])
        if is_char:
            words = [' '.join(list(text)) for text in data['feature']]
        else:
            words = [' '.join(jieba.lcut(text)) for text in data['feature']]


        labels = [f"__label__{class_data[i]}" for i in data['label']]
        lines = list(zip(labels, words))
        for line in lines:
            with open(val, 'a', encoding='utf-8') as f:
                f.write(line[0] + ' ' + line[1] + '\n')

if __name__ == '__main__':
    handle_data()
    # handle_data(is_char=False)
