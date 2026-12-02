from concurrent.futures import thread

import fasttext
from config import Config

conf = Config()

# 词训练模型 - 默认参数
# model1 = fasttext.train_supervised(input=conf.process_word_train_data)
# print("词训练模型默认参数 - 模型测试验证评估开始...")
# res =model1.test(conf.process_word_test_data)
# print(res)
#
# 词训练模型 - 超参数设置
model2 = fasttext.train_supervised(input=conf.process_word_train_data,autotuneValidationFile=conf.process_word_test_data,autotuneDuration=240,thread=8)
print("词训练模型超参数设置 - 模型测试验证评估开始...")
res = model2.test(conf.process_word_test_data)
print(res)

print("模型保存开始...")
model2.save_model(conf.save_model + 'fasttext_word_model.bin')
print("模型保存完成...")

#
# # 字训练模型 - 默认参数
# model3 = fasttext.train_supervised(input=conf.process_char_train_data)
# print("字训练模型默认参数 - 模型测试验证评估开始...")
# res = model3.test(conf.process_char_test_data)
# print(res)

# 字训练模型 - 超参数设置
model4 = fasttext.train_supervised(input=conf.process_char_train_data,autotuneValidationFile=conf.process_char_test_data,autotuneDuration=240,thread=8)
print("字训练模型超参数设置 - 模型测试验证评估开始...")
res = model4.test(conf.process_char_test_data)
print(res)
#
#
print("模型保存开始...")
model4.save_model(conf.save_model + 'fasttext_model.bin')
print("模型保存完成...")



