import fasttext
from .config import Config
import jieba

def pre_fn(text, type='word'):
    conf = Config()
    word = ''
    model = None
    if type == 'word':
        word = ' '.join(jieba.lcut(text))
        model = fasttext.load_model(conf.load_model + 'fasttext_word_model.bin')
    else:
        word = ' '.join(list(text))
        model = fasttext.load_model(conf.load_model + 'fasttext_model.bin')

    res = model.predict(word)
    return res[0][0].replace('__label__', '')


if __name__ == '__main__':
    pre_fn('长安大学怎么样','char')
