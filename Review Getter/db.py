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
col = db["review"]

webbrowser.open_new("https://www.google.com")

time.sleep(3)

# Read all documents
documents = collection.find()

# Variable Declaration
last = None
pp=1
# Print documents
for dat in documents:
    webbrowser.open_new_tab(dat["branchLink"])
    time.sleep(5)
    key.press("tab")
    time.sleep(0.5)
    key.press("tab")
    time.sleep(0.5)
    key.press("tab")
    time.sleep(0.5)
    key.press("right")
    time.sleep(0.5)
    key.press("right")
    time.sleep(0.5)
    key.press("space")
    time.sleep(3)
    key.press("tab")
    time.sleep(0.5)
    key.press("tab")
    time.sleep(0.5)
    key.press("tab")
    time.sleep(0.5)
    key.press("tab")
    time.sleep(0.5)
    key.press("space")
    time.sleep(0.5)
    key.press("down")
    time.sleep(0.5)
    key.press("space")
    time.sleep(0.5)
    auto.SetCursorPos(120, 400)
    last = None
    datas = []
    same_count = 0
    clast = None
    current = False
    if True:
        key.moveTo(45,495)
        time.sleep(1)
        key.click()
        user = ""
        star = ""
        text = ""

        data = []

        while True:
            key.scroll(-20)
            x, y = auto.GetCursorPos()
            control = auto.ControlFromPoint(x, y)

            if same_count>100:

                break

            if clast == control.Name:

                same_count+=1

            else:
                same_count = 0

            clast  = control.Name

            if control:

                name = control.Name
                if name[:8] == "Photo of":
                    data = []
                    current = False
                    user = name[9:]

                if name[-5:] == "stars" or name[-4:] == "star" :
                    star = int(name[0])


                if "like" == name[-4:].lower() or "like" == name[-5:-1].lower():
                    if text[:3] != "See" :
                        data = [user,star,text]
                        checkdata = {
                            "branchid" : dat["_id"] ,
                            "user" : user ,
                            "ratings" : star ,
                            "comment" : text
                        }

                        exists = col.find_one(checkdata)
                        
                        if exists and not current:
                            break
                            
                        if not current:
                            col.insert_one(checkdata)
                            print("inserted " , checkdata)
                            current = True

                        

                    continue
                    
                
                if name != last and name != "" and name[:5]!="Photo" and name!=user and name[-5:] != "stars" and name[-4:] != "star":
                    
                    text = name

                    last = name

        print(datas)



    ##################################################33
        # key.press("tab")
        # time.sleep(0.5)
        # now = auto.GetFocusedControl()
        
        # if "like" in now.Name.lower():
        #     rect = now.BoundingRectangle
        #     cx = (rect.left + rect.right) // 2
        #     cy = (rect.top + rect.bottom) // 2
        #     auto.SetCursorPos(cx,cy-45)
        #     key.click()
        #     time.sleep(0.5)
        #     print(auto.GetFocusedControl().Name)
        #     time.sleep(0.5)
        #     key.press("tab")
        
        # if "Photo of" == now.Name[:8]:
        #     rect = now.BoundingRectangle
        #     cx = (rect.left + rect.right) // 2
        #     cy = (rect.top + rect.bottom) // 2
        #     key.moveTo(cx,cy+40)
        #     time.sleep(2)
        #     x, y = auto.GetCursorPos()
        #     control = auto.ControlFromPoint(x, y)
        #     print(control)
        #     time.sleep(0.5)

        # if "Photo" == now.Name[:5] and "Photo of" != now.Name[:8]:
        #     break

        # if "Collapse side panel"==auto.GetFocusedControl().Name:
        #     break


    ##################################################33
    # for i in range(300):
    #     x, y = auto.GetCursorPos()
    #     control = auto.ControlFromPoint(x, y)
        
    #     if control:
            
    #         name = control.Name
    #         if name != last:
    #             print(None if name[:11]=="Information" else name)
    #             last = name
    #     if pp%37==0:
    #         pp=1
    #         auto.SetCursorPos(120, 400)
    #         auto.SendKeys('{DOWN}')
    #     else:
    #         auto.SetCursorPos(120, 400+pp)
    #         pp+=4
    #     time.sleep(0.1)
    




    time.sleep(2)
    
    

# Close connection
client.close()
    