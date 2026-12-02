from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from config import Config
import pandas as pd
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import pickle

conf = Config()

data = pd.read_csv(conf.process_train_data, sep=",")
with open(conf.stop_word_data, 'r', encoding='utf-8') as f:
    stopword = f.read().split()

# 特征工程
features = data['words'][:10000]
labels = data['label'][:10000]
# 使用TFIDF向量化

tfidf = TfidfVectorizer(stop_words=stopword)
features = tfidf.fit_transform(features)
# 数据划分
x_train, x_test, y_train, y_test = train_test_split(features, labels, test_size=0.2, random_state=42)

# 准备随机森林模型
model = RandomForestClassifier(random_state=50, n_estimators=180)
model.fit(x_train, y_train)
y_pred = model.predict(x_test)

print("Accuracy:", accuracy_score(y_test, y_pred))
print("Precision:", precision_score(y_test, y_pred, average='micro'))
print("Recall:", recall_score(y_test, y_pred, average='micro'))
print("F1 Score:", f1_score(y_test, y_pred, average='micro'))

# 保存模型
with open(conf.save_model + '/model.pkl', 'wb') as f:
    pickle.dump(model, f)
with open(conf.save_model + '/tfidf.pkl', 'wb') as f:
    pickle.dump(tfidf, f)
