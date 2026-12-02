from config import Config
import pandas as pd
import jieba

conf = Config()

obj = {
    conf.train_data : conf.process_train_data,
    conf.test_data : conf.process_test_data,
    conf.dev_data : conf.process_dev_data
}

for key,val in obj.items():
    data = pd.read_csv(key, sep="\t", names=["feature", "label"])
    data['words'] = [' '.join(jieba.lcut(text)) for text in data['feature']]
    data.to_csv(val, index=False)

