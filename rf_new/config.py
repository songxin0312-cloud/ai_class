class Config():
    def __init__(self):
        self.train_data = "../01-data/train.txt"
        self.test_data = "../01-data/test.txt"
        self.dev_data = "../01-data/dev.txt"
        self.class_data = "./01-data/class.txt"
        self.stop_word_data = "../01-data/stopwords.txt"

        self.process_train_data = "./data/train_processed.csv"
        self.process_test_data = "./data/test_processed.csv"
        self.process_dev_data = "./data/dev_processed.csv"

        # 保存的模型
        self.save_model = './models/'
        # 读取模型
        self.load_model = './rf_new/models/'
