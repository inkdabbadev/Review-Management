from pymongo import MongoClient
import pyautogui as key
import time
import webbrowser
import uiautomation as auto
# 🔐 MongoDB Atlas connection string
MONGO_URI = "mongodb+srv://csquaresanthosh_db_user:olCV3LEr2WsoJLxd@reviews.vhpno5q.mongodb.net/Reviews?appName=Reviews"

# Connect
client = MongoClient(MONGO_URI)

# Select database & collection
db = client["Reviews"]
collection = db["branch"]


# Read all documents
documents = collection.find()


for i in documents:
    print(i["_id"])