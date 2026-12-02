class Config():
    def __init__(self):
        # 原始数据
        self.train_data = '../01-data/train.txt'
        self.test_data = '../01-data/test.txt'
        self.dev_data = '../01-data/dev.txt'
        self.class_data = './01-data/class.txt'

        # 处理过的数据 切字
        self.process_char_train_data = './data/process_char_train_data.txt'
        self.process_char_test_data = './data/process_char_test_data.txt'
        self.process_char_dev_data = './data/process_char_dev_data.txt'

        # 处理过的数据 切词
        self.process_word_train_data = './data/process_word_train_data.txt'
        self.process_word_test_data = './data/process_word_test_data.txt'
        self.process_word_dev_data = './data/process_word_dev_data.txt'

        # 保存的模型
        self.save_model = './models/'
        # 读取模型
        self.load_model = './fasttext_new/models/'

