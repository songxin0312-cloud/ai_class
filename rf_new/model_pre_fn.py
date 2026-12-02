from .config import Config
import pandas as pd
import jieba
import pickle

def get_model_pre(text):
    conf = Config()
    text = ' '.join(jieba.lcut(text))
    with open(conf.load_model + 'model.pkl', 'rb') as f:
        model = pickle.load(f)

    with open(conf.load_model + 'tfidf.pkl', 'rb') as f:
        tfidf = pickle.load(f)
    feature = tfidf.transform([text])
    class_data = pd.read_csv(conf.class_data,names=['label'])
    res = model.predict(feature)
    return class_data['label'][res[0]]

if __name__ == '__main__':
    print(get_model_pre('2011年高考文科综合试题(重庆卷)'))

