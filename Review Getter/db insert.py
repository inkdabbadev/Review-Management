from pymongo import MongoClient

# 🔐 MongoDB Atlas connection string
MONGO_URI = "mongodb+srv://csquaresanthosh_db_user:olCV3LEr2WsoJLxd@reviews.vhpno5q.mongodb.net/Reviews?appName=Reviews"

# Connect
client = MongoClient(MONGO_URI)

# Select database & collection
db = client["Reviews"]
collection = db["branch"]

# Read all documents

collection.insert_one({
    "branchName": input("Enter the Branch Name : "),
    "branchLink": input("Enter the Branch Link : "),
    "active": True
})
# Close connection
client.close()
